import { createClient } from "npm:@supabase/supabase-js@2";
import { bringBackIfParked } from "../_shared/addresses.ts";

type UsagePayload = {
  eventType?: "launch" | "heartbeat";
  installId?: string;
  installedAt?: string;
  firstVersion?: string;
  lastVersion?: string;
  launchCount?: number;
  currentVersion?: string;
  platform?: string;
  arch?: string;
  electronVersion?: string;
  nodeVersion?: string;
  packaged?: boolean;
  tunnelMode?: "named" | "quick" | null;
  tunnelActive?: boolean;
  tunnelHostname?: string;
  /** Live on its projector at this report (sent from 2.1.71). */
  presenting?: boolean;
  reportedAt?: string;
};

type AppInstallationRow = {
  id: string;
  launch_count: number;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: corsHeaders,
  });
}

function normalizeText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? Math.floor(value)
    : 1;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !serviceRoleKey) {
    return json({ error: "Supabase service configuration is missing" }, 500);
  }

  let payload: UsagePayload;

  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON payload" }, 400);
  }

  const installId = normalizeText(payload.installId);
  const eventType = payload.eventType === "heartbeat" ? "heartbeat" : "launch";
  const installedAt = normalizeText(payload.installedAt);
  const firstVersion = normalizeText(payload.firstVersion);
  const lastVersion = normalizeText(payload.lastVersion) || normalizeText(payload.currentVersion);
  const currentVersion = normalizeText(payload.currentVersion) || lastVersion;
  const platform = normalizeText(payload.platform);
  const arch = normalizeText(payload.arch);
  const electronVersion = normalizeText(payload.electronVersion);
  const nodeVersion = normalizeText(payload.nodeVersion);
  const tunnelMode = payload.tunnelMode === "named" || payload.tunnelMode === "quick" ? payload.tunnelMode : null;
  const tunnelActive = Boolean(payload.tunnelActive);
  const tunnelHostname = normalizeText(payload.tunnelHostname);
  const isPresenting = payload.presenting === true;
  // Our own time, not the computer's: with a wrong clock it would look closed while it is open.
  const reportedAt = new Date().toISOString();
  const launchCount = normalizeCount(payload.launchCount);

  if (!installId) {
    return json({ error: "installId is required" }, 400);
  }

  if (!installedAt) {
    return json({ error: "installedAt is required" }, 400);
  }

  if (!firstVersion) {
    return json({ error: "firstVersion is required" }, 400);
  }

  if (!lastVersion) {
    return json({ error: "currentVersion is required" }, 400);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  // Remember the day as well: the installation itself only keeps the last time it was seen.
  // The server's own date, because a computer with a wrong clock would count on a wrong day.
  const rememberDay = async () => {
    const day = new Date().toISOString().slice(0, 10);
    const { error } = await supabase
      .from("app_daily_activity")
      .upsert({ day, install_id: installId }, { onConflict: "day,install_id", ignoreDuplicates: true });
    if (!error && isPresenting) {
      await supabase.from("app_daily_activity").update({ presented: true }).eq("day", day).eq("install_id", installId);
    }
  };

  if (tunnelMode === "named") {
    try {
      await bringBackIfParked(supabase, tunnelHostname);
    } catch (error) {
      // The next report tries again. This one still has to be counted.
      console.error("Could not bring back a parked address:", error);
    }
  }

  const alreadyKnown = async (justStored = false): Promise<Response | null> => {
    const { data: existingRow, error: lookupError } = await supabase
      .from("app_installations")
      .select("id, launch_count")
      .eq("install_id", installId)
      .maybeSingle<AppInstallationRow>();

    if (lookupError) {
      return json({ error: "Failed to look up installation" }, 500);
    }

    if (!existingRow) return null;

    const nextLaunchCount =
      // Stored a moment ago by the same start, so this is not another one.
      eventType === "launch" && !justStored
        ? Math.max(existingRow.launch_count + 1, launchCount)
        : Math.max(existingRow.launch_count, launchCount);
    const { error: updateError } = await supabase
      .from("app_installations")
      .update({
        last_seen_at: reportedAt,
        last_version: lastVersion,
        launch_count: nextLaunchCount,
        platform,
        arch,
        electron_version: electronVersion,
        node_version: nodeVersion,
        app_name: "StageFlo",
        is_packaged: Boolean(payload.packaged),
        tunnel_mode: tunnelMode,
        tunnel_active: tunnelActive,
        tunnel_hostname: tunnelHostname || null,
        is_presenting: isPresenting,
      })
      .eq("id", existingRow.id);

    if (updateError) {
      return json({ error: "Failed to update installation" }, 500);
    }

    await rememberDay();

    return json({
      ok: true,
      isNewInstall: false,
      eventType,
      installId,
      currentVersion,
      launchCount: nextLaunchCount,
    });
  };

  const known = await alreadyKnown();
  if (known) return known;

  const { error: insertError } = await supabase.from("app_installations").insert({
    install_id: installId,
    created_at: reportedAt,
    first_seen_at: installedAt,
    last_seen_at: reportedAt,
    first_version: firstVersion,
    last_version: lastVersion,
    launch_count: launchCount,
    platform,
    arch,
    electron_version: electronVersion,
    node_version: nodeVersion,
    app_name: "StageFlo",
    is_packaged: Boolean(payload.packaged),
    tunnel_mode: tunnelMode,
    tunnel_active: tunnelActive,
    tunnel_hostname: tunnelHostname || null,
    is_presenting: isPresenting,
  });

  if (insertError) {
    // On its first start StageFlo sends "started" and "running" together. The one that comes
    // second finds the copy already stored, and only has something to add to it.
    if (insertError.code === "23505") {
      const storedMeanwhile = await alreadyKnown(true);
      if (storedMeanwhile) return storedMeanwhile;
    }
    return json({ error: "Failed to store installation" }, 500);
  }

  await rememberDay();

  return json({
    ok: true,
    isNewInstall: true,
    eventType,
    installId,
    currentVersion,
    launchCount,
  });
});
