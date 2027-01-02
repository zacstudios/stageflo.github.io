import { createClient } from "npm:@supabase/supabase-js@2";
import { welcomeEmail } from "../_shared/downloadEmails.ts";
import { sendEmail } from "../_shared/email.ts";

type RetryRequest = {
  id?: string;
};

type LeadRecord = {
  id: string;
  name: string;
  email: string;
  download_url: string;
  email_attempt_count: number;
  unsubscribe_token: string;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-admin-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: corsHeaders,
  });
}

function getEnv() {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const adminApiKey = Deno.env.get("ADMIN_API_KEY");

  if (!supabaseUrl || !serviceRoleKey) {
    return { error: "Supabase service configuration is missing" };
  }

  if (!adminApiKey) {
    return { error: "ADMIN_API_KEY is not configured" };
  }

  return { supabaseUrl, serviceRoleKey, adminApiKey };
}

function isAuthorized(request: Request, adminApiKey: string) {
  const key = request.headers.get("x-admin-key")?.trim();
  return Boolean(key) && key === adminApiKey;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const env = getEnv();

  if ("error" in env) {
    return json({ error: env.error }, 500);
  }

  if (!isAuthorized(request, env.adminApiKey)) {
    return json({ error: "Unauthorized" }, 401);
  }

  const supabase = createClient(env.supabaseUrl, env.serviceRoleKey, {
    auth: { persistSession: false },
  });

  if (request.method === "GET") {
    const url = new URL(request.url);
    const limitParam = Number(url.searchParams.get("limit") ?? "50");
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 1000) : 50;
    const statusFilter = (url.searchParams.get("status") ?? "").trim();
    const search = (url.searchParams.get("q") ?? "").trim().toLowerCase();

    let query = supabase
      .from("download_leads")
      .select("id,created_at,name,church,email,source,download_url,page,email_status,email_attempt_count,email_last_attempt_at,email_sent_at,email_error,email_provider_message_id,onboarding_step_2_sent_at,onboarding_step_3_sent_at,onboarding_step_4_sent_at,onboarding_sequence_completed_at,onboarding_attempt_count,onboarding_last_attempt_at,onboarding_last_error,marketing_opt_in,unsubscribed_at,redownload_count")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (statusFilter) {
      query = query.eq("email_status", statusFilter);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    }

    const { data, error } = await query;

    if (error) {
      return json({ error: "Failed to load leads" }, 500);
    }

    return json({ ok: true, leads: data ?? [] });
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let payload: RetryRequest;

  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON payload" }, 400);
  }

  const leadId = payload.id?.trim() ?? "";

  if (!leadId) {
    return json({ error: "Lead id is required" }, 400);
  }

  const { data: lead, error: leadError } = await supabase
    .from("download_leads")
    .select("id,name,email,download_url,email_attempt_count,unsubscribe_token")
    .eq("id", leadId)
    .single<LeadRecord>();

  if (leadError || !lead) {
    return json({ error: "Lead not found" }, 404);
  }

  const emailResult = await sendEmail(welcomeEmail(lead.download_url), {
    email: lead.email,
    name: lead.name,
    unsubscribeToken: lead.unsubscribe_token,
  });
  const attemptAt = new Date().toISOString();
  const nextAttemptCount = (lead.email_attempt_count ?? 0) + 1;

  const { error: updateError } = await supabase
    .from("download_leads")
    .update({
      email_status: emailResult.status,
      email_attempt_count: nextAttemptCount,
      email_last_attempt_at: attemptAt,
      email_sent_at: emailResult.ok ? attemptAt : null,
      email_error: emailResult.error,
      email_provider: emailResult.provider,
      email_provider_message_id: emailResult.id,
    })
    .eq("id", lead.id);

  if (updateError) {
    return json({ error: "Failed to update retry status" }, 500);
  }

  await supabase
    .from("email_events")
    .insert({
      lead_id: lead.id,
      email: lead.email,
      event_family: "resend",
      event_name: "welcome_resend",
      status: emailResult.status,
      provider: emailResult.provider,
      provider_message_id: emailResult.id,
      error_message: emailResult.error,
      attempted_at: attemptAt,
      metadata: {
        source: "download-leads-admin",
      },
    });

  return json({
    ok: true,
    emailQueued: emailResult.ok,
    emailStatus: emailResult.status,
    attempts: nextAttemptCount,
  });
});
