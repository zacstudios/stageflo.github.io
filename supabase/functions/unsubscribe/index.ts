import { createClient } from "npm:@supabase/supabase-js@2";

// Stops our emails for one person (or starts them again, for a wrong click). Reached from the
// unsubscribe page, and straight from mail programs that show their own Unsubscribe button.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

const TOKEN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Never on GET: mail scanners open links, and would unsubscribe people who did not ask.
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const url = new URL(request.url);
  const token = (url.searchParams.get("t") ?? "").trim();
  const subscribeAgain = url.searchParams.get("again") === "true";

  if (!TOKEN.test(token)) {
    return json({ error: "This link is not complete" }, 400);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return json({ error: "Supabase service configuration is missing" }, 500);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
  const { data, error } = await supabase
    .from("download_leads")
    .update({ unsubscribed_at: subscribeAgain ? null : new Date().toISOString() })
    .eq("unsubscribe_token", token)
    .select("id");

  if (error) return json({ error: "Could not save this" }, 500);
  if (!data || data.length === 0) return json({ error: "This link was not recognised" }, 404);
  return json({ ok: true, subscribed: subscribeAgain });
});
