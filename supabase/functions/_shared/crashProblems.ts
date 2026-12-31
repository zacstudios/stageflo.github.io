// Turns crash reports into problems: one line each, in plain words, with what to do about it.

export type CrashRow = {
  created_at: string;
  install_id: string;
  app_version: string;
  platform: string;
  kind: string;
  message: string;
  stack: string;
};

/** look: needs work. fixed: only seen before the fix. harmless: not a fault. quiet: stopped by itself. */
export type ProblemStatus = "look" | "fixed" | "harmless" | "quiet";

export type Problem = {
  key: string;
  title: string;
  status: ProblemStatus;
  fixedIn: string | null;
  /** Reported again by a version that should have had the fix. */
  cameBack: boolean;
  /** StageFlo itself or one of its windows went down, a church screen included. */
  serious: boolean;
  computers: number;
  reports: number;
  firstSeen: string;
  lastSeen: string;
  platforms: string[];
  newestVersion: string;
  message: string;
  stack: string;
};

type Known = {
  key: string;
  match: RegExp;
  title: string;
  harmless?: true;
  fixedIn?: string;
  /** Understood in this version only; from any other it is a problem of its own. */
  onlyIn?: string;
};

// When a new problem is understood or fixed, add it here.
const KNOWN: Known[] = [
  { key: "windows-closing", match: /exitCode=(1073807364|-1073741205)\b/, title: "Windows was shutting down", harmless: true },
  { key: "connection", match: /net::ERR_|^fetch failed$|^terminated$/, title: "The internet connection dropped", harmless: true },
  { key: "intel-video", match: /system error -86\b/, title: "Video tool would not run on Intel Macs", fixedIn: "2.3.0" },
  { key: "ai-search-missing", match: /AI components are not installed/, title: "AI search was missing", fixedIn: "2.3.0" },
  // Windows took the graphics away for a moment (sleep, a driver update); StageFlo starts them again by itself.
  { key: "windows-graphics-34", match: /type=GPU, reason=crashed, exitCode=34\b/, title: "Windows restarted the graphics", harmless: true },
  { key: "windows-graphics-crash", match: /type=GPU, reason=crashed, exitCode=-2147483645\b/, title: "Graphics crashed on Windows" },
  { key: "window-layout", match: /ResizeObserver loop/, title: "A window took a moment to lay itself out", harmless: true },
  // Reported by our own checks in the minutes before 2.4.0 was published.
  { key: "release-check-2.4.0", match: /exitCode=65280, name=StageFlo Voice to Verse/, title: "Our own check of 2.4.0", harmless: true, onlyIn: "2.4.0" },
  { key: "library-closed", match: /database connection is not open/, title: "Library was closed while still in use", fixedIn: "2.1.58" },
  { key: "library-not-ready", match: /no such table/, title: "Library not ready at start" },
  { key: "library-link", match: /FOREIGN KEY constraint failed/, title: "Something could not be saved in the library", fixedIn: "2.1.58" },
  { key: "update-download", match: /^Cannot download "https:\/\/github\.com/, title: "Update download failed" },
  { key: "phone-link", match: /^Registration failed|[Tt]unnel exited/, title: "Phone link over the internet did not start" },
];

const SERIOUS_KINDS = new Set(["main-uncaught-exception", "render-process-gone"]);
const QUIET_AFTER_MS = 30 * 24 * 60 * 60 * 1000;

/** Below zero when a is older than b. */
export function compareVersions(a: string, b: string): number {
  const parts = (value: string) => value.split(/[.-]/).map((part) => Number.parseInt(part, 10) || 0);
  const [left, right] = [parts(a), parts(b)];
  for (let i = 0; i < 3; i += 1) {
    const difference = (left[i] ?? 0) - (right[i] ?? 0);
    if (difference) return difference;
  }
  return 0;
}

/** Older versions put the computer's user name in file paths. */
export function withoutNames(text: string): string {
  return text.replace(/([\\/](?:Users|home)[\\/]+)[^\\/\n"']+/gi, "$1…");
}

function describe(row: CrashRow): Known {
  const known = KNOWN.find((entry) => entry.match.test(row.message) && (!entry.onlyIn || entry.onlyIn === row.app_version));
  if (known) return known;
  const line = withoutNames(row.message).split("\n")[0].trim();
  // Numbers and ids differ each time, so they do not make it another problem.
  const same = line.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, "#").replace(/\d+/g, "#").slice(0, 120);
  return { key: `${row.kind}: ${same}`, match: /$^/, title: line.slice(0, 90) || "Something failed without a message" };
}

const ORDER: ProblemStatus[] = ["look", "fixed", "quiet", "harmless"];

export function groupCrashes(rows: CrashRow[], now: number): Problem[] {
  const groups = new Map<string, { known: Known; rows: CrashRow[] }>();
  for (const row of rows) {
    const known = describe(row);
    const group = groups.get(known.key) ?? { known, rows: [] };
    group.rows.push(row);
    groups.set(known.key, group);
  }

  return Array.from(groups.values())
    .map(({ known, rows }): Problem => {
      const byTime = rows.toSorted((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
      const last = byTime[byTime.length - 1];
      const newestVersion = rows.map((row) => row.app_version).toSorted(compareVersions).pop() ?? "";
      const cameBack = Boolean(known.fixedIn) && compareVersions(newestVersion, known.fixedIn ?? "") >= 0;
      const status: ProblemStatus = known.harmless
        ? "harmless"
        : known.fixedIn && !cameBack
          ? "fixed"
          : now - Date.parse(last.created_at) > QUIET_AFTER_MS
            ? "quiet"
            : "look";
      return {
        key: known.key,
        title: known.title,
        status,
        fixedIn: known.fixedIn ?? null,
        cameBack,
        serious: rows.some((row) => SERIOUS_KINDS.has(row.kind)),
        computers: new Set(rows.map((row) => row.install_id)).size,
        reports: rows.length,
        firstSeen: byTime[0].created_at,
        lastSeen: last.created_at,
        platforms: Array.from(new Set(rows.map((row) => row.platform))).sort(),
        newestVersion,
        message: withoutNames(last.message).slice(0, 600),
        stack: withoutNames(last.stack).slice(0, 4000),
      };
    })
    .sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status) || Date.parse(b.lastSeen) - Date.parse(a.lastSeen));
}
