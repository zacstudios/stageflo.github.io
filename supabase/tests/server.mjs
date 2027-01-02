// Runs our Supabase functions in Node with a pretend database and a pretend email service, so
// they can be tested without Deno, Docker or the real server.
import { registerHooks } from "node:module";
import { randomUUID } from "node:crypto";

const FAKE = "data:text/javascript,export const createClient = () => globalThis.fakeDatabase;";
registerHooks({
  resolve: (specifier, context, next) =>
    specifier.startsWith("npm:@supabase/supabase-js")
      ? { url: FAKE, shortCircuit: true }
      : next(specifier, context),
});

export const tables = {};
export const emails = [];
/** `full`: Resend has used up its emails. `brevo`: what Brevo answers with, when it is set up. */
export const emailService = { down: false, full: false, brevo: null };
export const brevoEmails = [];
/** Runs just before the next insert: what another request does at the same moment. */
export const meanwhile = { insert: null };

const UNIQUE = {
  download_leads: ["email"],
  app_installations: ["install_id"],
  app_daily_activity: ["day", "install_id"],
  crash_alerts: ["problem"],
  tunnel_registrations: ["device_id"],
};
const DEFAULTS = {
  app_daily_activity: () => ({ presented: false }),
  app_installations: () => ({ is_test: false, is_presenting: false }),
  crash_reports: () => ({ created_at: new Date().toISOString() }),
  download_leads: () => ({
    created_at: new Date().toISOString(),
    unsubscribe_token: randomUUID(),
    unsubscribed_at: null,
    church: "",
    onboarding_step_2_sent_at: null,
    onboarding_step_3_sent_at: null,
    onboarding_step_4_sent_at: null,
    onboarding_sequence_completed_at: null,
    onboarding_attempt_count: 0,
    redownload_count: 0,
    last_redownload_at: null,
  }),
};

export function addRow(table, row) {
  const full = { id: randomUUID(), ...DEFAULTS[table]?.(), ...row };
  (tables[table] ??= []).push(full);
  return full;
}

class Query {
  constructor(table) {
    Object.assign(this, { table, action: "select", filters: [], from: 0, max: Infinity, sort: null, one: false });
  }
  select() { return this; }
  returns() { return this; }
  insert(values) { return Object.assign(this, { action: "insert", values }); }
  update(values) { return Object.assign(this, { action: "update", values }); }
  upsert(values) { return Object.assign(this, { action: "insert", values, skipKnown: true }); }
  delete() { return Object.assign(this, { action: "delete" }); }
  gte(column, value) { this.filters.push((row) => row[column] >= value); return this; }
  range(from, to) { this.from = from; this.max = to - from + 1; return this; }
  eq(column, value) { this.filters.push((row) => row[column] === value); return this; }
  is(column, value) { this.filters.push((row) => (row[column] ?? null) === value); return this; }
  lt(column, value) { this.filters.push((row) => row[column] < value); return this; }
  order(column, { ascending }) { this.sort ??= { column, ascending }; return this; }
  limit(max) { this.max = max; return this; }
  maybeSingle() { this.one = true; return this; }
  single() { return this.maybeSingle(); }
  run() {
    if (this.action === "insert") {
      const before = meanwhile.insert;
      meanwhile.insert = null;
      before?.();
      const key = UNIQUE[this.table];
      const known = (values) => key && tables[this.table]?.some((row) => key.every((name) => row[name] === values[name]));
      const wanted = [this.values].flat();
      if (wanted.some(known)) return { data: null, error: this.skipKnown ? null : { code: "23505" } };
      const rows = wanted.map((values) => addRow(this.table, values));
      return { data: this.one ? rows[0] : rows, error: null };
    }
    let rows = (tables[this.table] ?? []).filter((row) => this.filters.every((keep) => keep(row)));
    if (this.action === "update") rows.forEach((row) => Object.assign(row, this.values));
    if (this.action === "delete") tables[this.table] = (tables[this.table] ?? []).filter((row) => !rows.includes(row));
    if (this.sort) {
      const { column, ascending } = this.sort;
      rows = rows.toSorted((a, b) => String(a[column]).localeCompare(String(b[column])) * (ascending ? 1 : -1));
    }
    rows = rows.slice(this.from, this.from + Math.min(this.max, 1000)); // The real one never answers with more either.
    return { data: this.one ? (rows[0] ?? null) : rows, error: null };
  }
  then(resolve, reject) { return Promise.resolve().then(() => this.run()).then(resolve, reject); }
}

globalThis.fakeDatabase = { from: (table) => new Query(table) };

/** A pretend Cloudflare: its DNS records by name, its tunnels by id, and room for so many records. */
export const cloudflare = { records: new Map(), tunnels: new Map(), room: Infinity, down: false };

function askCloudflare(url, { method = "GET", body } = {}) {
  if (cloudflare.down) return Response.json({ errors: [{ code: 1 }] }, { status: 500 });
  const { pathname, searchParams } = new URL(url);
  const id = pathname.split("/").at(-1);
  const good = (result) => Response.json({ result });
  if (pathname.includes("/cfd_tunnel")) {
    if (id === "token") return good("secret");
    if (method === "DELETE") return cloudflare.tunnels.delete(id), good({});
    if (method === "GET") {
      const tunnel = cloudflare.tunnels.get(id);
      return tunnel ? good(tunnel) : Response.json({ errors: [{ code: 1003 }] }, { status: 404 });
    }
    const tunnel = { id: randomUUID(), status: "inactive", conns_active_at: null, conns_inactive_at: new Date().toISOString() };
    cloudflare.tunnels.set(tunnel.id, tunnel);
    return good(tunnel);
  }
  const name = searchParams.get("name");
  if (name) return good(cloudflare.records.has(name) ? [{ id: name, content: cloudflare.records.get(name) }] : []);
  if (method === "DELETE") return cloudflare.records.delete(id), good({});
  const record = JSON.parse(body);
  if (method === "PATCH") return cloudflare.records.set(id, record.content), good({});
  if (cloudflare.records.size >= cloudflare.room) return Response.json({ errors: [{ code: 81045 }] }, { status: 400 });
  cloudflare.records.set(record.name, record.content);
  return good({});
}

export const env = {
  CF_API_TOKEN: "cloudflare",
  CF_ACCOUNT_ID: "account",
  CF_ZONE_ID: "zone",
  SUPABASE_URL: "https://project.example",
  SUPABASE_SERVICE_ROLE_KEY: "service",
  ADMIN_API_KEY: "admin",
  RESEND_API_KEY: "resend",
  RESEND_FROM_EMAIL: "StageFlo <hello@example.com>",
  REPORTS_EMAIL: "owner@example.com",
};
let handler;
globalThis.Deno = { env: { get: (name) => env[name] }, serve: (handle) => (handler = handle) };
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith("https://api.cloudflare.com/")) return askCloudflare(url, init);
  if (String(url) === "https://api.brevo.com/v3/smtp/email") {
    if (emailService.brevo) return Response.json(emailService.brevo.body, { status: emailService.brevo.status });
    brevoEmails.push({ key: init.headers["api-key"], ...JSON.parse(init.body) });
    return Response.json({ messageId: `<brevo-${brevoEmails.length}>` }, { status: 201 });
  }
  if (String(url) !== "https://api.resend.com/emails") throw new Error(`Unexpected request to ${url}`);
  if (emailService.down) return Response.json({}, { status: 500 });
  if (emailService.full) return Response.json({ name: "daily_quota_exceeded" }, { status: 429 });
  emails.push(JSON.parse(init.body));
  return Response.json({ id: `email-${emails.length}` });
};

export async function load(name) {
  await import(new URL(`../functions/${name}/index.ts`, import.meta.url).href);
  const own = handler;
  return async (path = "", { method = "POST", body, headers } = {}) => {
    const response = await own(
      new Request(`https://project.example/functions/v1/${name}${path}`, {
        method,
        headers: { "x-forwarded-for": randomUUID(), ...headers },
        body: body && JSON.stringify(body),
      }),
    );
    return { status: response.status, body: await response.json() };
  };
}

export function reset() {
  for (const name of Object.keys(tables)) delete tables[name];
  emails.length = 0;
  brevoEmails.length = 0;
  Object.assign(emailService, { down: false, full: false, brevo: null });
  delete env.BREVO_API_KEY;
  cloudflare.records.clear();
  cloudflare.tunnels.clear();
  Object.assign(cloudflare, { room: Infinity, down: false });
}
