import { groupCrashes, type CrashRow } from "./crashProblems.ts";
import { emailOwner, escapeHtml } from "./ownerEmail.ts";

const DAY_MS = 24 * 60 * 60 * 1000;
const ALERT_COMPUTERS = 3;
/** Anyone can send a crash report, so made-up ones must not be able to fill the owner's inbox. */
const MAX_ALERTS_A_DAY = 3;

/** Emails the owner once about a problem: at once when it is serious, otherwise when several computers have it. */
// deno-lint-ignore no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function alertAboutCrashes(database: any, stored: CrashRow[], now = Date.now()): Promise<void> {
  const reported = new Set(groupCrashes(stored, now).filter((problem) => problem.status === "look").map((problem) => problem.key));
  if (reported.size === 0) return;

  const { data: week } = await database
    .from("crash_reports")
    .select("created_at,install_id,app_version,platform,kind,message,stack")
    .gte("created_at", new Date(now - 7 * DAY_MS).toISOString())
    .order("created_at", { ascending: false })
    .limit(1000);
  const { data: tests } = await database.from("app_installations").select("install_id").eq("is_test", true).limit(1000);
  const testIds = new Set((tests ?? []).map((row: { install_id: string }) => row.install_id));
  const real = ((week ?? []) as CrashRow[]).filter((row) => !testIds.has(row.install_id));

  for (const problem of groupCrashes(real, now)) {
    if (problem.status !== "look" || !reported.has(problem.key)) continue;
    if (!problem.serious && problem.computers < ALERT_COMPUTERS) continue;

    const { data: today } = await database
      .from("crash_alerts")
      .select("problem")
      .gte("sent_at", new Date(now - DAY_MS).toISOString())
      .limit(MAX_ALERTS_A_DAY);
    if ((today ?? []).length >= MAX_ALERTS_A_DAY) return;

    // Stored first: when two reports arrive together, only one of them can store it and send.
    const { error } = await database.from("crash_alerts").insert({ problem: problem.key, sent_at: new Date(now).toISOString() });
    if (error) continue;

    const outcome = await emailOwner(problem.serious ? "StageFlo: a serious crash at a church" : `StageFlo: the same problem on ${problem.computers} computers`, [
      `<strong>${escapeHtml(problem.title)}</strong>`,
      `${problem.computers === 1 ? "1 computer" : `${problem.computers} computers`} reported it this week. The newest version with it is ${escapeHtml(problem.newestVersion)}.${problem.cameBack ? " It was fixed before, and has come back." : ""}`,
    ]);
    // Not sent, so the next report may try again.
    if (outcome !== "sent") await database.from("crash_alerts").delete().eq("problem", problem.key);
  }
}
