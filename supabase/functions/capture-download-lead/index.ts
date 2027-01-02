import { createClient } from "npm:@supabase/supabase-js@2";
import { downloadAgainEmail, welcomeEmail } from "../_shared/downloadEmails.ts";
import { sendEmail } from "../_shared/email.ts";
import { emailedRecently, officialDownloadUrl } from "../_shared/leadInput.ts";

type LeadPayload = {
  name?: string;
  /** Optional. The form's hidden "company" box is only there to catch robots. */
  church?: string;
  email?: string;
  marketingOptIn?: boolean;
  consent?: boolean;
  source?: "desktop" | "resource";
  downloadUrl?: string;
  page?: string;
  submittedAt?: string;
  userAgent?: string;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_IP_PER_WINDOW = 30;
const MAX_REQUESTS_PER_EMAIL_PER_WINDOW = 5;
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: corsHeaders,
  });
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const firstForwarded = forwarded.split(",")[0]?.trim();
  if (firstForwarded) return firstForwarded;
  return request.headers.get("cf-connecting-ip")?.trim() || "unknown";
}

function isRateLimited(key: string, limit: number, windowMs = RATE_LIMIT_WINDOW_MS): boolean {
  const now = Date.now();
  const current = rateLimitBuckets.get(key);

  if (!current || current.resetAt <= now) {
    rateLimitBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  current.count += 1;
  if (current.count > limit) {
    return true;
  }

  return false;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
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

  const clientIp = getClientIp(request);
  if (isRateLimited(`ip:${clientIp}`, MAX_REQUESTS_PER_IP_PER_WINDOW)) {
    return json({ error: "Too many requests" }, 429);
  }

  let payload: LeadPayload;

  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON payload" }, 400);
  }

  const name = payload.name?.trim() ?? "";
  const church = typeof payload.church === "string" ? payload.church.replace(/\s+/g, " ").trim().slice(0, 120) : "";
  const email = payload.email?.trim().toLowerCase() ?? "";
  const source = payload.source ?? "desktop";
  const downloadUrl = officialDownloadUrl(payload.downloadUrl?.trim() ?? "");
  const page = (payload.page?.trim() ?? "").slice(0, 500);
  const submittedAt = payload.submittedAt ?? new Date().toISOString();
  const userAgent = (payload.userAgent?.trim() || request.headers.get("user-agent") || "").slice(0, 500);
  const referrer = request.headers.get("referer") || "";

  if (name.length < 2 || name.length > 80) {
    return json({ error: "Name must be between 2 and 80 characters" }, 400);
  }

  if (!isValidEmail(email)) {
    return json({ error: "Email address is invalid" }, 400);
  }

  if (isRateLimited(`email:${email}`, MAX_REQUESTS_PER_EMAIL_PER_WINDOW)) {
    return json({ error: "Too many requests" }, 429);
  }

  if (source !== "desktop" && source !== "resource") {
    return json({ error: "Source is invalid" }, 400);
  }

  if (!downloadUrl) {
    return json({ error: "Download URL is not one of ours" }, 400);
  }

  if (!payload.consent) {
    return json({ error: "Consent is required" }, 400);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  const { data: insertedLead, error } = await supabase
    .from("download_leads")
    .insert({
      name,
      church,
      email,
      marketing_opt_in: Boolean(payload.marketingOptIn),
      consent: true,
      source,
      download_url: downloadUrl,
      page,
      submitted_at: submittedAt,
      user_agent: userAgent,
      referrer,
      email_status: "pending",
    })
    .select("id, unsubscribe_token")
    .maybeSingle();

  // Email already registered — update the lead and send a redownload confirmation instead
  if (error?.code === "23505") {
    const { data: existingLead, error: lookupError } = await supabase
      .from("download_leads")
      .select("id, redownload_count, email_sent_at, last_redownload_at, unsubscribe_token")
      .eq("email", email)
      .maybeSingle();

    if (lookupError || !existingLead) {
      return json({ error: "Failed to store lead" }, 500);
    }

    // Only when it was still empty: anyone can type someone else's email address into the form.
    if (church) {
      await supabase.from("download_leads").update({ church }).eq("id", existingLead.id).eq("church", "");
    }

    // The download itself has started in the browser either way.
    if (emailedRecently([existingLead.email_sent_at, existingLead.last_redownload_at], Date.now())) {
      return json({ ok: true, accepted: true, emailQueued: false, emailStatus: "skipped", repeat: true });
    }

    const emailResult = await sendEmail(downloadAgainEmail(downloadUrl), {
      email,
      name,
      unsubscribeToken: existingLead.unsubscribe_token,
    });
    const attemptAt = new Date().toISOString();

    await supabase
      .from("download_leads")
      .update({
        download_url: downloadUrl,
        page,
        submitted_at: submittedAt,
        user_agent: userAgent,
        referrer,
        redownload_count: (existingLead.redownload_count ?? 0) + 1,
        last_redownload_at: attemptAt,
        last_redownload_email_status: emailResult.status,
        last_redownload_error: emailResult.error,
      })
      .eq("id", existingLead.id);

    await supabase
      .from("email_events")
      .insert({
        lead_id: existingLead.id,
        email,
        event_family: "redownload",
        event_name: "redownload_email",
        status: emailResult.status,
        provider: emailResult.provider,
        provider_message_id: emailResult.id,
        error_message: emailResult.error,
        attempted_at: attemptAt,
        metadata: { source },
      });

    return json({ ok: true, accepted: true, emailQueued: true, emailStatus: emailResult.status, repeat: true });
  }

  if (error || !insertedLead) {
    return json({ error: "Failed to store lead" }, 500);
  }

  const emailResult = await sendEmail(welcomeEmail(downloadUrl), {
    email,
    name,
    unsubscribeToken: insertedLead.unsubscribe_token,
  });
  const attemptAt = new Date().toISOString();

  await supabase
    .from("download_leads")
    .update({
      email_status: emailResult.status,
      email_attempt_count: 1,
      email_last_attempt_at: attemptAt,
      email_sent_at: emailResult.ok ? attemptAt : null,
      email_error: emailResult.error,
      email_provider: emailResult.provider,
      email_provider_message_id: emailResult.id,
    })
    .eq("id", insertedLead.id);

  await supabase
    .from("email_events")
    .insert({
      lead_id: insertedLead.id,
      email,
      event_family: "welcome",
      event_name: "welcome_email",
      status: emailResult.status,
      provider: emailResult.provider,
      provider_message_id: emailResult.id,
      error_message: emailResult.error,
      attempted_at: attemptAt,
      metadata: {
        source,
      },
    });

  return json({ ok: true, accepted: true, emailQueued: true, emailStatus: emailResult.status });
});
