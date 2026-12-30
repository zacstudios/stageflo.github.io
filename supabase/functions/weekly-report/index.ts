// The Monday email to StageFlo's owner. A scheduled job in the database asks for it.
import { adminHeaders, json, openForAdmin } from "../_shared/admin.ts";
import { emailOwner, escapeHtml } from "../_shared/ownerEmail.ts";
import { buildReport, type Report } from "../_shared/report.ts";

const plural = (count: number, one: string, many = `${one}s`) => `<strong>${count}</strong> ${count === 1 ? one : many}`;

export function weeklyLines(report: Report): string[] {
  const sunday = report.sundays.at(-1);
  const before = report.sundays.at(-2);
  const look = report.problems.filter((problem) => problem.status === "look");
  return [
    sunday
      ? `Sunday: ${plural(sunday.presented, "computer")} showed StageFlo on screen${before ? ` (the Sunday before: ${before.presented})` : ""}. ${sunday.open} had it open.`
      : "Sunday: the counting had not started yet.",
    `In regular use: ${plural(report.regular.total, "computer")}, ${report.regular.windows} Windows and ${report.regular.mac} Mac.`,
    `New this week: ${plural(report.signUps.week, "sign-up")} and ${plural(report.newThisWeek, "new computer")}.`,
    look.length
      ? `Crashes to look at: ${look.slice(0, 5).map((problem) => `${escapeHtml(problem.title)} (${problem.computers})`).join(", ")}.`
      : "Crashes to look at: none.",
    `Stopped using it over a month ago: ${plural(report.stopped, "computer")}.${report.old ? ` Still on ${report.oldVersion} or older: ${report.old}.` : ""}`,
  ];
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { headers: adminHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const { refused, database } = openForAdmin(request);
  if (refused) return refused;

  try {
    const report = await buildReport(database);
    const email = await emailOwner("StageFlo this week", weeklyLines(report));
    return json({ ok: email === "sent", email }, email === "failed" ? 502 : 200);
  } catch {
    return json({ error: "Failed to make the weekly report" }, 500);
  }
});
