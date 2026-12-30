// Everything the reports page shows, in one answer. Names and emails are not in it:
// the Sign-ups tab asks download-leads-admin for those.
import { adminHeaders, json, openForAdmin } from "../_shared/admin.ts";
import { buildReport } from "../_shared/report.ts";

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { headers: adminHeaders });
  if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);

  const { refused, database } = openForAdmin(request);
  if (refused) return refused;

  try {
    return json(await buildReport(database));
  } catch {
    return json({ error: "Failed to load reports" }, 500);
  }
});
