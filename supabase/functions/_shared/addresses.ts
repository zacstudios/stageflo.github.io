// The <name>.stageflo.app addresses for the phone remote, and making room when Cloudflare is full.

const DOMAIN = "stageflo.app";
const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
/** Nobody has used an address for this long before it is taken back. */
const UNUSED_DAYS = 60;
/**
 * The same for a copy that was only tried out on one day, as most are. They would fill every place
 * within days of a release, and one that is opened again gets its address back.
 */
const TRIED_ONCE_UNUSED_DAYS = 3;
/** Setting up on Saturday evening for Sunday morning is already more than trying it out. */
const TRIED_ONCE_MS = 12 * HOUR_MS;
/** Cloudflare's "Record quota exceeded". */
const FULL = 81045;
/** How many addresses to look at in one go, so the app is not kept waiting. */
const MAX_CHECKS = 15;
/** How we name an address, now and before. Any other name was chosen by the church itself. */
const OUR_NAME = /^([a-z]+-)?[a-z]+-[0-9a-f]{1,4}$/;

export type Cloudflare = { token: string; accountId: string; zoneId: string };
type Registration = { slug: string; cf_tunnel_id: string };
type Candidate = Registration & { created_at: string; last_connected_at: string };
type Answer<Result> = {
  ok: boolean;
  status: number;
  data: { result?: Result; errors?: Array<{ code?: number }> };
};
type DnsRecord = { id: string; content: string };
type Tunnel = { status?: string; deleted_at?: string | null; conns_active_at?: string | null; conns_inactive_at?: string | null };

// deno-lint-ignore no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Database = any;

export function cloudflareFromEnv(): Cloudflare | null {
  const token = Deno.env.get("CF_API_TOKEN");
  const accountId = Deno.env.get("CF_ACCOUNT_ID");
  const zoneId = Deno.env.get("CF_ZONE_ID");
  return token && accountId && zoneId ? { token, accountId, zoneId } : null;
}

async function ask<Result>(cloudflare: Cloudflare, path: string, method = "GET", body?: unknown): Promise<Answer<Result>> {
  const response = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    method,
    headers: { Authorization: `Bearer ${cloudflare.token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { ok: response.ok, status: response.status, data: await response.json().catch(() => ({})) };
}

const recordsPath = (cloudflare: Cloudflare) => `/zones/${cloudflare.zoneId}/dns_records`;
const target = (tunnelId: string) => `${tunnelId}.cfargotunnel.com`;

async function findRecord(cloudflare: Cloudflare, slug: string): Promise<DnsRecord | null> {
  const { ok, data } = await ask<DnsRecord[]>(cloudflare, `${recordsPath(cloudflare)}?type=CNAME&name=${slug}.${DOMAIN}`);
  if (!ok) throw new Error(`Could not look up the address: ${JSON.stringify(data.errors)}`);
  return data.result?.[0] ?? null;
}

/** Points the address at the tunnel. Answers false when Cloudflare has no room for another one. */
async function writeRecord(cloudflare: Cloudflare, { slug, cf_tunnel_id }: Registration): Promise<boolean> {
  // One can be left from an attempt that failed halfway.
  const existing = await findRecord(cloudflare, slug);
  const { ok, data } = existing
    ? await ask(cloudflare, `${recordsPath(cloudflare)}/${existing.id}`, "PATCH", { content: target(cf_tunnel_id), proxied: true, ttl: 1 })
    : await ask(cloudflare, recordsPath(cloudflare), "POST", {
        type: "CNAME",
        name: `${slug}.${DOMAIN}`,
        content: target(cf_tunnel_id),
        proxied: true,
        ttl: 1,
      });
  if (ok) return true;
  if (data.errors?.some((error) => error.code === FULL)) return false;
  throw new Error(`Could not write the address: ${JSON.stringify(data.errors)}`);
}

/** When the tunnel was last connected: a time, "now", "never", or null when Cloudflare did not say. */
async function lastUsed(cloudflare: Cloudflare, tunnelId: string): Promise<number | "now" | "never" | null> {
  const { ok, status, data } = await ask<Tunnel>(cloudflare, `/accounts/${cloudflare.accountId}/cfd_tunnel/${tunnelId}`);
  if (status === 404 || data.result?.deleted_at) return "never";
  if (!ok || !data.result) return null;
  const tunnel = data.result;
  if (tunnel.status === "healthy" || tunnel.status === "degraded") return "now";
  if (tunnel.conns_active_at && !tunnel.conns_inactive_at) return "now";
  const closed = Date.parse(tunnel.conns_inactive_at ?? "");
  return Number.isFinite(closed) ? closed : tunnel.status === "inactive" ? "never" : null;
}

/** Whether nobody has used this address for long enough, when this was the last time. */
function unusedLongEnough({ slug, created_at }: Candidate, lastUse: number, now: number): boolean {
  const triedOnce = OUR_NAME.test(slug) && lastUse - Date.parse(created_at) < TRIED_ONCE_MS;
  return lastUse <= now - (triedOnce ? TRIED_ONCE_UNUSED_DAYS : UNUSED_DAYS) * DAY_MS;
}

/** Parks the address that has been unused longest. Answers false when all of them are in use. */
async function makeRoom(database: Database, cloudflare: Cloudflare, now: number): Promise<boolean> {
  const { data } = await database
    .from("tunnel_registrations")
    .select("slug, cf_tunnel_id, created_at, last_connected_at")
    .is("parked_at", null)
    .lt("last_connected_at", new Date(now - TRIED_ONCE_UNUSED_DAYS * DAY_MS).toISOString())
    .order("last_connected_at", { ascending: true })
    .limit(500);
  const candidates = ((data ?? []) as Candidate[])
    .filter((address) => unusedLongEnough(address, Date.parse(address.last_connected_at), now))
    .slice(0, MAX_CHECKS);

  for (const address of candidates) {
    const remember = (time: string) =>
      database.from("tunnel_registrations").update({ last_connected_at: time }).eq("slug", address.slug);

    // Older versions of StageFlo do not ask again at each start, so last_connected_at alone proves
    // nothing. Cloudflare knows, also for a church that has turned the usage reports off.
    const used = await lastUsed(cloudflare, address.cf_tunnel_id);
    if (used === null) continue;
    if (used === "now" || (used !== "never" && !unusedLongEnough(address, used, now))) {
      await remember(new Date(used === "now" ? now : used).toISOString());
      continue;
    }

    const { data: recentlySeen } = await database
      .from("app_installations")
      .select("last_seen_at")
      .eq("tunnel_hostname", `${address.slug}.${DOMAIN}`)
      .order("last_seen_at", { ascending: false })
      .limit(1);
    const seen = recentlySeen?.[0]?.last_seen_at;
    if (seen && !unusedLongEnough(address, Date.parse(seen), now)) {
      await remember(seen);
      continue;
    }

    // Marked before the record goes: if this stops halfway, coming back still repairs it.
    const { data: marked } = await database
      .from("tunnel_registrations")
      .update({ parked_at: new Date(now).toISOString() })
      .eq("slug", address.slug)
      .is("parked_at", null)
      .select("slug");
    if (!marked?.length) continue; // Another request is parking this one.

    const record = await findRecord(cloudflare, address.slug);
    // Only ever the record we made for this tunnel, never one somebody set up by hand.
    const ours = record?.content === target(address.cf_tunnel_id);
    if (record && ours && (await ask(cloudflare, `${recordsPath(cloudflare)}/${record.id}`, "DELETE")).ok) return true;
    if (record) await database.from("tunnel_registrations").update({ parked_at: null }).eq("slug", address.slug);
  }
  return false;
}

/** Gives a tunnel its address, taking back an unused one when Cloudflare is full. */
export async function giveAddress(database: Database, cloudflare: Cloudflare, address: Registration, now = Date.now()): Promise<void> {
  // More than once, because another copy may take the room we just made.
  for (let attempt = 0; attempt < 4; attempt += 1) {
    if (await writeRecord(cloudflare, address)) return;
    if (!(await makeRoom(database, cloudflare, now))) break;
  }
  throw new Error("Cloudflare is full, and every address is in use");
}

/** Gives a church that came back the same address again. */
export async function bringBack(database: Database, cloudflare: Cloudflare, address: Registration, now = Date.now()): Promise<void> {
  await giveAddress(database, cloudflare, address, now);
  await database
    .from("tunnel_registrations")
    .update({ parked_at: null, last_connected_at: new Date(now).toISOString() })
    .eq("slug", address.slug);
}

/** For versions before 2.1.65, which open their old address without asking for it again. */
export async function bringBackIfParked(database: Database, hostname: string): Promise<void> {
  if (!hostname.endsWith(`.${DOMAIN}`)) return;
  const { data: parked } = await database
    .from("tunnel_registrations")
    .select("slug, cf_tunnel_id, parked_at")
    .eq("slug", hostname.slice(0, -DOMAIN.length - 1))
    .maybeSingle();
  const cloudflare = parked?.parked_at ? cloudflareFromEnv() : null;
  if (cloudflare) await bringBack(database, cloudflare, parked);
}
