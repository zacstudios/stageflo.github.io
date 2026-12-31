// The numbers for the reports page and the Monday email, so both always say the same.
import { compareVersions, groupCrashes, type CrashRow, type Problem } from "./crashProblems.ts";

const DAY_MS = 24 * 60 * 60 * 1000;
/** The app reports every 5 minutes, so one missed report still counts as open. */
const OPEN_WINDOW_MS = 11 * 60 * 1000;
/** Opened this often, someone is using StageFlo and not only trying it. */
const REGULAR_LAUNCHES = 5;
/** Two releases behind the newest is fine. Further back misses fixes that matter. */
const RECENT_RELEASES = 3;
/** How far back the charts can go. The page shows a part of this at a time. */
const DAYS_KEPT = 365;
const SUNDAYS_KEPT = 52;
const WEEKS_KEPT = 104;
/** A new week chart still has this many weeks, so it never starts as a single bar. */
const FEWEST_WEEKS = 8;
const PAGE_SIZE = 1000;

type InstallRow = {
  install_id: string;
  first_seen_at: string;
  last_seen_at: string;
  last_version: string;
  launch_count: number;
  platform: string;
  arch: string;
  is_presenting: boolean;
};
type LeadRow = { created_at: string; email_status: string; marketing_opt_in: boolean; unsubscribed_at: string | null };
type ActivityRow = { day: string; install_id: string; presented: boolean };

export type Computer = {
  id: string;
  platform: string;
  arch: string;
  version: string;
  launches: number;
  firstSeen: string;
  lastSeen: string;
  now: "presenting" | "open" | "closed";
  regular: boolean;
  stopped: boolean;
  old: boolean;
};

export type DayCount = { day: string; open: number; presented: number };

export type Report = {
  madeAt: string;
  regular: { total: number; windows: number; mac: number };
  open: number;
  presenting: number;
  newThisWeek: number;
  versions: Array<{ version: string; older: boolean; computers: number }>;
  oldVersion: string;
  old: number;
  stopped: number;
  signUps: { total: number; week: number; wantTips: number; failedEmails: number };
  /** Each week from Monday. Totals only: a sign-up has a name, a computer never does. */
  weeks: Array<{ from: string; signUps: number; newComputers: number }>;
  days: DayCount[];
  sundays: DayCount[];
  problems: Problem[];
  computers: Computer[];
};

// deno-lint-ignore no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Database = any;

/** The database answers with 1000 rows at most, so ask until there are no more. */
async function all<Row>(ask: (from: number, to: number) => PromiseLike<{ data: Row[] | null; error: unknown }>): Promise<Row[]> {
  const rows: Row[] = [];
  for (;;) {
    const { data, error } = await ask(rows.length, rows.length + PAGE_SIZE - 1);
    if (error) throw new Error("Failed to load reports");
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) return rows;
  }
}

const release = (version: string) => version.split(".").slice(0, 2).join(".");
const dayOf = (time: number) => new Date(time).toISOString().slice(0, 10);

function countDays(days: string[], activity: ActivityRow[]): DayCount[] {
  const counts = new Map(days.map((day) => [day, { day, open: 0, presented: 0 }]));
  for (const row of activity) {
    const count = counts.get(row.day);
    if (!count) continue;
    count.open += 1;
    if (row.presented) count.presented += 1;
  }
  return Array.from(counts.values());
}

export async function buildReport(database: Database, now = Date.now()): Promise<Report> {
  const activityFrom = dayOf(now - DAYS_KEPT * DAY_MS);
  const [everyInstall, crashes, leads, everyActivity] = await Promise.all([
    all<InstallRow & { is_test: boolean }>((from, to) =>
      database
        .from("app_installations")
        .select("install_id,first_seen_at,last_seen_at,last_version,launch_count,platform,arch,is_presenting,is_test,is_packaged")
        .order("install_id", { ascending: true })
        .range(from, to)),
    all<CrashRow>((from, to) =>
      database
        .from("crash_reports")
        .select("id,created_at,install_id,app_version,platform,kind,message,stack")
        .order("id", { ascending: true })
        .range(from, to)),
    all<LeadRow>((from, to) =>
      database
        .from("download_leads")
        .select("id,created_at,email_status,marketing_opt_in,unsubscribed_at")
        .order("id", { ascending: true })
        .range(from, to)),
    all<ActivityRow>((from, to) =>
      database
        .from("app_daily_activity")
        .select("day,install_id,presented")
        .gte("day", activityFrom)
        .order("day", { ascending: true })
        .order("install_id", { ascending: true })
        .range(from, to)),
  ]);

  const tests = new Set(everyInstall.filter((row) => row.is_test).map((row) => row.install_id));
  const installs = everyInstall.filter((row) => !row.is_test);
  const activity = everyActivity.filter((row) => !tests.has(row.install_id));
  const within = (time: string, days: number) => now - Date.parse(time) <= days * DAY_MS;

  const releases = Array.from(new Set(installs.map((row) => release(row.last_version)))).sort((a, b) => compareVersions(b, a));
  const recent = releases.slice(0, RECENT_RELEASES);
  const oldVersion = releases[RECENT_RELEASES] ?? "";

  const computers = installs
    .map((row): Computer => {
      const isOpen = now - Date.parse(row.last_seen_at) <= OPEN_WINDOW_MS;
      const used = row.launch_count >= REGULAR_LAUNCHES;
      const regular = used && within(row.last_seen_at, 30);
      return {
        id: row.install_id,
        platform: row.platform,
        arch: row.arch,
        version: row.last_version,
        launches: row.launch_count,
        firstSeen: row.first_seen_at,
        lastSeen: row.last_seen_at,
        now: !isOpen ? "closed" : row.is_presenting ? "presenting" : "open",
        regular,
        stopped: used && !regular && within(row.last_seen_at, 60),
        old: regular && !recent.includes(release(row.last_version)),
      };
    })
    .sort((a, b) => Date.parse(b.lastSeen) - Date.parse(a.lastSeen));

  const regular = computers.filter((computer) => computer.regular);
  const onRelease = (version: string) => regular.filter((computer) => release(computer.version) === version).length;
  const old = regular.filter((computer) => computer.old).length;

  const thisMonday = Date.parse(dayOf(now)) - ((new Date(now).getUTCDay() + 6) % 7) * DAY_MS;
  const byWeek = Array.from({ length: WEEKS_KEPT }, (_, index) => ({
    from: dayOf(thisMonday - (WEEKS_KEPT - 1 - index) * 7 * DAY_MS),
    signUps: 0,
    newComputers: 0,
  }));
  const weekOf = (time: string) => byWeek[WEEKS_KEPT - 1 + Math.floor((Date.parse(time) - thisMonday) / (7 * DAY_MS))];
  for (const lead of leads) {
    const week = weekOf(lead.created_at);
    if (week) week.signUps += 1;
  }
  for (const row of installs) {
    const week = weekOf(row.first_seen_at);
    if (week) week.newComputers += 1;
  }
  // Start at the first week that has anyone in it.
  const firstWeek = byWeek.findIndex((week) => week.signUps || week.newComputers);
  const weeks = byWeek.slice(Math.min(firstWeek < 0 ? WEEKS_KEPT : firstWeek, WEEKS_KEPT - FEWEST_WEEKS));

  // Days before the counting began would look like days when nobody used StageFlo.
  const firstDay = activity[0]?.day ?? dayOf(now);
  const days = Array.from({ length: DAYS_KEPT }, (_, index) => dayOf(now - (DAYS_KEPT - 1 - index) * DAY_MS));
  const lastSunday = now - new Date(now).getUTCDay() * DAY_MS;
  const sundays = Array.from({ length: SUNDAYS_KEPT }, (_, index) => dayOf(lastSunday - (SUNDAYS_KEPT - 1 - index) * 7 * DAY_MS));

  return {
    madeAt: new Date(now).toISOString(),
    regular: {
      total: regular.length,
      windows: regular.filter((computer) => computer.platform === "win32").length,
      mac: regular.filter((computer) => computer.platform === "darwin").length,
    },
    open: computers.filter((computer) => computer.now !== "closed").length,
    presenting: computers.filter((computer) => computer.now === "presenting").length,
    newThisWeek: computers.filter((computer) => within(computer.firstSeen, 7)).length,
    versions: [
      ...recent.map((version) => ({ version, older: false, computers: onRelease(version) })),
      ...(oldVersion ? [{ version: oldVersion, older: true, computers: old }] : []),
    ],
    oldVersion,
    old,
    stopped: computers.filter((computer) => computer.stopped).length,
    signUps: {
      total: leads.length,
      week: leads.filter((lead) => within(lead.created_at, 7)).length,
      wantTips: leads.filter((lead) => lead.marketing_opt_in && !lead.unsubscribed_at).length,
      failedEmails: leads.filter((lead) => lead.email_status === "failed").length,
    },
    weeks,
    days: countDays(days.filter((day) => day >= firstDay), activity),
    sundays: countDays(sundays.filter((day) => day >= firstDay), activity),
    problems: groupCrashes(crashes.filter((crash) => !tests.has(crash.install_id)), now),
    computers,
  };
}
