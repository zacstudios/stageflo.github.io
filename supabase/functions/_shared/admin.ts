import { createClient } from "npm:@supabase/supabase-js@2";

export const adminHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-admin-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: adminHeaders });
}

/** The database for someone with the admin key, or the answer to give everyone else. */
export function openForAdmin(request: Request) {
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const adminKey = Deno.env.get("ADMIN_API_KEY");
  if (!url || !serviceKey || !adminKey) return { refused: json({ error: "The server is not set up" }, 500) };
  if (request.headers.get("x-admin-key")?.trim() !== adminKey) return { refused: json({ error: "Unauthorized" }, 401) };
  return { database: createClient(url, serviceKey, { auth: { persistSession: false } }) };
}
