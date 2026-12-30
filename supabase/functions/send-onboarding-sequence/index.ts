import { createClient } from "npm:@supabase/supabase-js@2";
import { type Tip, tipEmail } from "../_shared/downloadEmails.ts";
import { sendEmail } from "../_shared/email.ts";

type LeadRow = {
  id: string;
  name: string;
  email: string;
  created_at: string;
  download_url: string;
  unsubscribe_token: string;
  onboarding_step_2_sent_at: string | null;
  onboarding_step_3_sent_at: string | null;
  onboarding_step_4_sent_at: string | null;
  onboarding_attempt_count: number;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-admin-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
};

/** Three emails, with room for some failed tries. */
const MAX_ATTEMPTS = 12;

const DAY_MS = 24 * 60 * 60 * 1000;
const STEP_2_DELAY_MS = 1 * DAY_MS;
const STEP_3_DELAY_AFTER_STEP_2_MS = 2 * DAY_MS;
/** The last one is about Sunday, so it waits for a Thursday or Friday. */
const STEP_4_DELAY_AFTER_STEP_3_MS = 1 * DAY_MS;
const isBeforeSunday = (nowMs: number) => [4, 5].includes(new Date(nowMs).getUTCDay());

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

function getDueStep(row: LeadRow, nowMs: number): Tip | null {
  const createdAtMs = Date.parse(row.created_at);
  if (Number.isNaN(createdAtMs)) return null;

  if (!row.onboarding_step_2_sent_at && nowMs >= createdAtMs + STEP_2_DELAY_MS) {
    return 2;
  }

  const step2SentAtMs = row.onboarding_step_2_sent_at
    ? Date.parse(row.onboarding_step_2_sent_at)
    : Number.NaN;

  if (
    row.onboarding_step_2_sent_at &&
    !row.onboarding_step_3_sent_at &&
    !Number.isNaN(step2SentAtMs) &&
    nowMs >= step2SentAtMs + STEP_3_DELAY_AFTER_STEP_2_MS
  ) {
    return 3;
  }

  const step3SentAtMs = row.onboarding_step_3_sent_at
    ? Date.parse(row.onboarding_step_3_sent_at)
    : Number.NaN;

  if (
    row.onboarding_step_3_sent_at &&
    !row.onboarding_step_4_sent_at &&
    !Number.isNaN(step3SentAtMs) &&
    nowMs >= step3SentAtMs + STEP_4_DELAY_AFTER_STEP_3_MS &&
    isBeforeSunday(nowMs)
  ) {
    return 4;
  }

  return null;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const adminApiKey = Deno.env.get("ADMIN_API_KEY");
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const resendFrom = Deno.env.get("RESEND_FROM_EMAIL");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!adminApiKey || !resendApiKey || !resendFrom || !supabaseUrl || !serviceRoleKey) {
    return json({ error: "Required environment variables are missing" }, 500);
  }

  const incomingAdminKey = request.headers.get("x-admin-key")?.trim() ?? "";
  const incomingBearerToken = (request.headers.get("authorization") ?? "")
    .replace(/^Bearer\s+/i, "")
    .trim();

  const isAdminKeyValid = Boolean(incomingAdminKey) && incomingAdminKey === adminApiKey;
  const isServiceRoleKeyValid = Boolean(incomingBearerToken) && incomingBearerToken === serviceRoleKey;

  if (!isAdminKeyValid && !isServiceRoleKeyValid) {
    return json({ error: "Unauthorized" }, 401);
  }

  const url = new URL(request.url);
  const dryRun = url.searchParams.get("dry_run") === "true";
  const batchParam = Number(url.searchParams.get("batch") ?? "100");
  const batchSize = Number.isFinite(batchParam)
    ? Math.min(Math.max(batchParam, 1), 500)
    : 100;

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  const { data: rows, error: dbErr } = await supabase
    .from("download_leads")
    .select("id,name,email,created_at,download_url,unsubscribe_token,onboarding_step_2_sent_at,onboarding_step_3_sent_at,onboarding_step_4_sent_at,onboarding_attempt_count")
    .eq("consent", true)
    .eq("email_status", "sent")
    // Only people who ticked "I want occasional feature and release emails", and still do.
    .eq("marketing_opt_in", true)
    .is("unsubscribed_at", null)
    // Without this, people who had every email long ago filled the list, and new ones got none.
    .is("onboarding_sequence_completed_at", null)
    // An address that keeps refusing is not tried every hour for ever.
    .lt("onboarding_attempt_count", MAX_ATTEMPTS)
    .order("created_at", { ascending: true })
    .limit(1000);

  if (dbErr) {
    return json({ error: "DB query failed", detail: dbErr.message }, 500);
  }

  const nowMs = Date.now();
  const candidates = (rows ?? [])
    .map((row) => ({ row: row as LeadRow, step: getDueStep(row as LeadRow, nowMs) }))
    .filter((item) => item.step !== null)
    .slice(0, batchSize) as Array<{ row: LeadRow; step: Tip }>;

  if (dryRun) {
    return json({
      ok: true,
      dry_run: true,
      eligible_now: candidates.length,
      batch_size: batchSize,
      sample: candidates.slice(0, 10).map((item) => ({
        id: item.row.id,
        email: item.row.email,
        step: item.step,
        created_at: item.row.created_at,
      })),
    });
  }

  let sent = 0;
  let failed = 0;
  let step2Sent = 0;
  let step3Sent = 0;
  let step4Sent = 0;
  const errors: Array<{ email: string; step: Tip; error: string }> = [];

  for (const item of candidates) {
    const nowIso = new Date().toISOString();
    const result = await sendEmail(tipEmail(item.step, item.row.download_url), {
      email: item.row.email,
      name: item.row.name,
      unsubscribeToken: item.row.unsubscribe_token,
    });

    const updatePayload: Record<string, unknown> = {
      onboarding_last_attempt_at: nowIso,
      onboarding_attempt_count: item.row.onboarding_attempt_count + 1,
      onboarding_last_error: result.error,
    };

    if (result.ok) {
      updatePayload[`onboarding_step_${item.step}_sent_at`] = nowIso;
      if (item.step === 4) {
        updatePayload.onboarding_sequence_completed_at = nowIso;
      }
      sent += 1;
      if (item.step === 2) step2Sent += 1;
      if (item.step === 3) step3Sent += 1;
      if (item.step === 4) step4Sent += 1;
    } else {
      failed += 1;
      errors.push({ email: item.row.email, step: item.step, error: result.error });
    }

    await supabase
      .from("download_leads")
      .update(updatePayload)
      .eq("id", item.row.id);

    await supabase
      .from("email_events")
      .insert({
        lead_id: item.row.id,
        email: item.row.email,
        event_family: "onboarding",
        event_name: `onboarding_step_${item.step}`,
        step: item.step,
        status: result.ok ? "sent" : "failed",
        provider: "resend",
        provider_message_id: result.id,
        error_message: result.error,
        attempted_at: nowIso,
      });

    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  return json({
    ok: true,
    processed: candidates.length,
    sent,
    failed,
    sent_by_step: {
      step2: step2Sent,
      step3: step3Sent,
      step4: step4Sent,
    },
    errors: errors.length > 0 ? errors : undefined,
  });
});
