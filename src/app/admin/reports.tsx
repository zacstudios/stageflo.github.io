"use client";

import { FormEvent, KeyboardEvent, ReactNode, useCallback, useEffect, useState } from "react";
// Types only, so the page and the server cannot disagree about what is in a report.
import type { Problem } from "../../../supabase/functions/_shared/crashProblems";
import type { Computer, Report } from "../../../supabase/functions/_shared/report";
import { functionUrl } from "../lib/functions";
import styles from "./reports.module.css";

const TABS = [
  ["overview", "Overview"],
  ["computers", "Computers"],
  ["crashes", "Crashes"],
  ["sign-ups", "Sign-ups"],
] as const;
type Tab = (typeof TABS)[number][0];

const GROUPS = [
  ["all", "All"],
  ["regular", "In regular use"],
  ["now", "Open now"],
  ["old", "Old versions"],
  ["stopped", "Stopped"],
] as const;
type Group = (typeof GROUPS)[number][0];

/** What is on the page, read from the address, so Back and bookmarks work: "computers/old", "computers/week/2026-12-21". */
type View = { tab: Tab; group: Group; version: string; week: string };

function viewFrom(hash: string): View {
  const [tab, kind = "", value = ""] = hash.replace(/^#/, "").split("/");
  return {
    tab: TABS.find(([id]) => id === tab)?.[0] ?? "overview",
    group: GROUPS.find(([id]) => id === kind)?.[0] ?? "regular",
    version: kind === "version" ? value : "",
    week: kind === "week" && !Number.isNaN(Date.parse(value)) ? value : "",
  };
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const inWeek = (time: string, week: string) => Date.parse(time) >= Date.parse(week) && Date.parse(time) < Date.parse(week) + WEEK_MS;
const release = (version: string) => version.split(".").slice(0, 2).join(".");

type SignUp = {
  id: string;
  created_at: string;
  name: string;
  church: string;
  email: string;
  download_url: string;
  email_status: string;
  email_error: string;
  marketing_opt_in: boolean;
  unsubscribed_at: string | null;
  onboarding_step_2_sent_at: string | null;
  onboarding_step_3_sent_at: string | null;
  onboarding_step_4_sent_at: string | null;
};

const KEY_STORE = "stageflo-reports-key";
const UPDATE_EVERY_MS = 60 * 1000;

const count = (total: number, one: string, many = `${one}s`) => `${total} ${total === 1 ? one : many}`;
const shortDay = (value: string) => new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: value.length === 10 ? "UTC" : undefined });
/** With the year when it is not this one, since the charts go back that far. */
const fullDay = (value: string) =>
  new Date(value).getUTCFullYear() === new Date().getFullYear() ? shortDay(value) : `${shortDay(value)} ${new Date(value).getUTCFullYear()}`;
const computerType = (platform: string, arch = "") =>
  platform === "win32" ? "Windows" : platform === "darwin" ? (arch === "x64" ? "Mac (Intel)" : "Mac") : platform;

async function ask<T>(name: string, key: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(functionUrl(name), { ...init, headers: { ...init.headers, "x-admin-key": key } });
  if (response.status === 401) throw new Error("That key is not right.");
  if (!response.ok) throw new Error("The reports could not be loaded. Please try again.");
  return (await response.json()) as T;
}

type Bar = { id: string; name: string; values: number[]; said: string; more?: ReactNode };

// How far back each chart is, so it is still there after opening a list and coming Back.
const places = new Map<string, number>();

/**
 * Point at a bar to read it; click it, or use the arrow keys, to keep it chosen. The newest is chosen at first.
 * Shows `size` bars at a time, with Earlier and Later when there are more.
 */
function Bars({ title, label, all, size, children }: { title: string; label: string; all: Bar[]; size: number; children?: ReactNode }) {
  const [back, setBack] = useState(() => places.get(title) ?? 0);
  const [chosen, setChosen] = useState("");
  const [pointed, setPointed] = useState("");
  const furthest = Math.max(0, all.length - size);
  const end = all.length - Math.min(back, furthest);
  const bars = all.slice(Math.max(0, end - size), end);
  // The same scale for every page, so a tall bar means the same wherever you are.
  const highest = Math.max(1, ...all.flatMap((bar) => bar.values));
  // A number on each of thirty bars cannot be read. The line below says it instead.
  const few = bars.length <= 12;
  const kept = bars.find((bar) => bar.id === chosen) ?? bars[bars.length - 1];
  const read = bars.find((bar) => bar.id === pointed) ?? kept;

  const turn = (by: number) => {
    const next = Math.min(furthest, Math.max(0, back + by));
    places.set(title, next);
    setBack(next);
    setChosen("");
  };

  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const at = bars.indexOf(kept);
    const next = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: bars.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    if (!bars[next]) return;
    setChosen(bars[next].id);
    (event.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <>
      <div className={styles.title}>
        <h2>{title}</h2>
        {furthest ? (
          <span>
            <button type="button" aria-label={`${title}: earlier`} aria-disabled={back >= furthest} onClick={() => turn(size)}>‹ Earlier</button>
            <button type="button" aria-label={`${title}: later`} aria-disabled={back <= 0} onClick={() => turn(-size)}>Later ›</button>
          </span>
        ) : null}
      </div>
      {children}
      <div
        className={`${styles.bars} ${few ? "" : styles.many} ${few && bars.length > 8 ? styles.dense : ""} ${bars[0].values.length > 1 ? styles.pairs : ""}`}
        role="group"
        aria-label={label}
        onKeyDown={move}
        onPointerLeave={() => setPointed("")}
      >
        {bars.map((bar, index) => (
          <button
            key={bar.id}
            type="button"
            className={styles.bar}
            aria-label={bar.said}
            aria-pressed={bar === kept}
            tabIndex={bar === kept ? 0 : -1}
            onClick={() => setChosen(bar.id)}
            // A finger has no "pointing at", so a touch only chooses.
            onPointerEnter={(event) => setPointed(event.pointerType === "mouse" ? bar.id : "")}
          >
            <span className={styles.plot}>
              {bar.values.map((value, which) => (
                <span key={which} className={styles.column}>
                  {few ? <b>{value}</b> : null}
                  <i className={which ? styles.second : undefined} style={{ height: `calc((100% - 1.4rem) * ${value / highest})` }} />
                </span>
              ))}
            </span>
            <span className={styles.name}>{few || index === 0 || index === bars.length - 1 ? bar.name : ""}</span>
          </button>
        ))}
      </div>
      <p className={styles.read}>
        <span>{read.said}</span>
        {read.more}
      </p>
    </>
  );
}

/** Two bars for each week, so people who asked for StageFlo can be compared with those who opened it. */
function WeekBars({ weeks }: { weeks: Report["weeks"] }) {
  return (
    <Bars
      title="New each week"
      label="Sign-ups and new computers each week"
      size={8}
      all={weeks.map((week, index) => {
        const latest = index === weeks.length - 1;
        return {
          id: week.from,
          name: latest ? "This week" : shortDay(week.from),
          values: [week.signUps, week.newComputers],
          said: latest ? "This week" : `Week of ${fullDay(week.from)}`,
          more: (
            <>
              {week.signUps ? <a href={`#sign-ups/week/${week.from}`}>{count(week.signUps, "sign-up")} ›</a> : <span>0 sign-ups</span>}
              {week.newComputers ? <a href={`#computers/week/${week.from}`}>{count(week.newComputers, "new computer")} ›</a> : <span>0 new computers</span>}
            </>
          ),
        };
      })}
    >
      <p className={styles.legend} aria-hidden="true">
        <span><i /> Sign-ups</span>
        <span><i className={styles.second} /> New computers</span>
      </p>
    </Bars>
  );
}

const STATUS = {
  look: "! Look at",
  fixed: "✓ Fixed",
  quiet: "Not seen lately",
  harmless: "Harmless",
} as const;

function ProblemLine({ problem }: { problem: Problem }) {
  const label = problem.cameBack ? "! Came back" : problem.status === "fixed" ? `✓ Fixed in ${problem.fixedIn}` : STATUS[problem.status];
  return (
    <details className={styles.problem}>
      <summary>
        <span className={`${styles.chip} ${styles[problem.status]}`}>{label}</span>
        <span className={styles.grow}>
          <strong>{problem.title}</strong>
          <small>
            {count(problem.computers, "computer")}, newest version {problem.newestVersion || "unknown"}
          </small>
        </span>
        <time dateTime={problem.lastSeen}>{shortDay(problem.lastSeen)}</time>
      </summary>
      <p>
        {count(problem.reports, "report")} from {problem.platforms.map((platform) => computerType(platform)).join(" and ")}, first on {shortDay(problem.firstSeen)}
      </p>
      <pre>{[problem.message, problem.stack].filter(Boolean).join("\n\n")}</pre>
    </details>
  );
}

function Overview({ report }: { report: Report }) {
  const look = report.problems.filter((problem) => problem.status === "look");
  const newest = report.versions[0]?.version;
  const mostUsed = Math.max(1, ...report.versions.map((version) => version.computers));
  return (
    <>
      <section className={styles.tiles}>
        <a href="#computers/regular" className={styles.card}>
          <b>{report.regular.total}</b>in regular use
          <small>{report.regular.windows} Windows, {report.regular.mac} Mac, last 30 days</small>
        </a>
        <a href="#computers/now" className={styles.card}>
          <b>{report.presenting}</b>
          <span>{report.presenting ? <i className={styles.dot} /> : null}on screen now</span>
          <small>{report.open} {report.open === 1 ? "has" : "have"} StageFlo open</small>
        </a>
        <a href="#sign-ups" className={styles.card}>
          <b>{report.signUps.week}</b>{report.signUps.week === 1 ? "sign-up" : "sign-ups"} in 7 days
          <small>{count(report.newThisWeek, "new computer")}</small>
        </a>
        <a href="#crashes" className={styles.card}>
          <b>{look.length}</b>{look.length === 1 ? "crash" : "crashes"} to look at
          <small>{look.length ? "listed below" : "nothing new"}</small>
        </a>
      </section>

      {report.old || report.stopped || report.signUps.failedEmails ? (
        <section className={`${styles.card} ${styles.todo}`}>
          <h2>Needs you</h2>
          {report.old ? (
            <p>
              {count(report.old, "computer")} in regular use {report.old === 1 ? "is" : "are"} still on {report.oldVersion} or older
              <a href="#computers/old">Show them ›</a>
            </p>
          ) : null}
          {report.stopped ? (
            <p>
              {count(report.stopped, "computer")} used it regularly, then stopped over a month ago
              <a href="#computers/stopped">Show them ›</a>
            </p>
          ) : null}
          {report.signUps.failedEmails ? (
            <p>
              {count(report.signUps.failedEmails, "welcome email")} did not arrive
              <a href="#sign-ups">Send again ›</a>
            </p>
          ) : null}
        </section>
      ) : null}

      <section className={styles.two}>
        <div className={styles.card}>
          {report.sundays.length ? (
            <Bars
              title="On screen each Sunday"
              size={12}
              label="Computers that showed StageFlo on screen each Sunday"
              all={report.sundays.map((day) => ({ id: day.day, name: shortDay(day.day), values: [day.presented], said: `${fullDay(day.day)}: ${day.presented} on screen, ${day.open} open` }))}
            />
          ) : (
            <>
              <h2>On screen each Sunday</h2>
              <p className={styles.empty}>The first Sunday will show here once it is over.</p>
            </>
          )}
        </div>
        <div className={styles.card}>
          <h2>Version in regular use</h2>
          {report.versions.map((version) => (
            <a key={version.version} href={version.older ? "#computers/old" : `#computers/version/${version.version}`} className={styles.version}>
              <span>
                {version.version}
                {version.older ? " or older" : ""} {version.version === newest ? <small>newest</small> : null}
              </span>
              <span><i style={{ width: `${(version.computers / mostUsed) * 100}%` }} /></span>
              <b>{version.computers}</b>
            </a>
          ))}
        </div>
        <div className={styles.card}>
          {report.days.length > 1 ? (
            <Bars
              title="Open each day"
              size={30}
              label="Computers with StageFlo open each day"
              all={report.days.map((day) => ({ id: day.day, name: shortDay(day.day), values: [day.open], said: `${fullDay(day.day)}: ${day.open} open, ${day.presented} on screen` }))}
            />
          ) : (
            <>
              <h2>Open each day</h2>
              <p className={styles.empty}>Counting has just started. Days fill in from here.</p>
            </>
          )}
        </div>
        <div className={styles.card}>
          <WeekBars weeks={report.weeks} />
        </div>
      </section>

      {look.length ? (
        <section className={styles.card}>
          <h2>Crashes to look at</h2>
          {look.map((problem) => <ProblemLine key={problem.key} problem={problem} />)}
          <a href="#crashes" className={styles.more}>All crashes ›</a>
        </section>
      ) : null}
    </>
  );
}

function belongs(computer: Computer, group: Group): boolean {
  if (group === "all") return true;
  if (group === "now") return computer.now !== "closed";
  return computer[group];
}

function Computers({ computers, view }: { computers: Computer[]; view: View }) {
  // Coming from a bar on the overview, that week or version is one more choice, until another is picked.
  const picked = view.version ? `In regular use on ${view.version}` : view.week ? `New in the week of ${fullDay(view.week)}` : "";
  const shown = computers.filter((computer) =>
    view.version ? computer.regular && release(computer.version) === view.version
      : view.week ? inWeek(computer.firstSeen, view.week)
        : belongs(computer, view.group));
  return (
    <section className={styles.card}>
      <div className={styles.filters}>
        {GROUPS.map(([id, name]) => (
          <a key={id} href={`#computers/${id}`} aria-current={!picked && view.group === id ? "true" : undefined}>
            {name} {computers.filter((computer) => belongs(computer, id)).length}
          </a>
        ))}
        {picked ? <span aria-current="true">{picked} {shown.length}</span> : null}
      </div>
      {shown.map((computer) => (
        <div key={computer.id} className={styles.line}>
          <span className={styles.grow}>
            <strong>{computerType(computer.platform, computer.arch)}</strong>
            <small>{computer.id.slice(0, 8)}, opened {count(computer.launches, "time")} since {shortDay(computer.firstSeen)}</small>
          </span>
          <span>{computer.version}</span>
          <time dateTime={computer.lastSeen}>
            {computer.now === "closed" ? shortDay(computer.lastSeen) : <><i className={styles.dot} />{computer.now === "presenting" ? "On screen" : "Open"}</>}
          </time>
        </div>
      ))}
      {shown.length ? null : <p className={styles.empty}>None right now.</p>}
      <p className={styles.note}>Reports carry a random number and no name, so they cannot say which church it is.</p>
    </section>
  );
}

function Crashes({ problems }: { problems: Problem[] }) {
  const harmless = problems.filter((problem) => problem.status === "harmless");
  const rest = problems.filter((problem) => problem.status !== "harmless");
  return (
    <section className={styles.card}>
      {rest.length ? rest.map((problem) => <ProblemLine key={problem.key} problem={problem} />) : <p className={styles.empty}>No crashes reported.</p>}
      {harmless.length ? (
        <details className={styles.harmlessList}>
          <summary>{count(harmless.length, "harmless one")}</summary>
          {harmless.map((problem) => <ProblemLine key={problem.key} problem={problem} />)}
        </details>
      ) : null}
    </section>
  );
}

function SignUps({ adminKey, week, changed }: { adminKey: string; week: string; changed: () => void }) {
  const [people, setPeople] = useState<SignUp[] | null>(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState("");

  const load = useCallback(async () => {
    try {
      setPeople((await ask<{ leads: SignUp[] }>("download-leads-admin?limit=1000", adminKey)).leads);
    } catch (error) {
      setMessage((error as Error).message);
    }
  }, [adminKey]);

  useEffect(() => {
    void load();
  }, [load]);

  const sendAgain = async (person: SignUp) => {
    if (!window.confirm(`Send the welcome email to ${person.email} again?`)) return;
    setSending(person.id);
    setMessage("");
    try {
      const answer = await ask<{ ok: boolean }>("download-leads-admin", adminKey, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: person.id }),
      });
      setMessage(answer.ok ? `Sent to ${person.email}.` : `The email to ${person.email} did not go out.`);
      await load();
      changed();
    } catch {
      setMessage(`The email to ${person.email} did not go out.`);
    } finally {
      setSending("");
    }
  };

  const words = search.trim().toLowerCase();
  const failed = (person: SignUp) => person.email_status === "failed";
  // Those that need something come first; the rest stay newest first.
  const shown = (people ?? [])
    .filter((person) => !week || inWeek(person.created_at, week))
    .filter((person) => `${person.name} ${person.church} ${person.email}`.toLowerCase().includes(words))
    .toSorted((a, b) => Number(failed(b)) - Number(failed(a)));

  return (
    <section className={styles.card}>
      <input className={styles.search} type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, church or email" aria-label="Search name, church or email" />
      <p role="status" className={styles.note}>
        {message || (people ? `${count(shown.length, "person", "people")}${week ? ` in the week of ${fullDay(week)}` : ""}` : "Loading…")}
        {week ? <a href="#sign-ups">Show everyone ›</a> : null}
      </p>
      {shown.map((person) => {
        const tips = [person.onboarding_step_2_sent_at, person.onboarding_step_3_sent_at, person.onboarding_step_4_sent_at].filter(Boolean).length;
        const wants = person.unsubscribed_at ? "Unsubscribed" : person.marketing_opt_in ? `Tips sent: ${tips} of 3` : "No tips wanted";
        return (
          <div key={person.id} className={styles.line}>
            <span className={styles.grow}>
              <strong>{person.name}</strong>
              {person.church ? <span>{person.church}</span> : null}
              <small>{person.email}</small>
              <small>{failed(person) ? <span className={`${styles.chip} ${styles.look}`}>! Welcome email did not arrive</span> : wants}</small>
            </span>
            <time dateTime={person.created_at}>{shortDay(person.created_at)}</time>
            <button type="button" className={styles.quiet} disabled={sending === person.id} onClick={() => void sendAgain(person)}>
              {sending === person.id ? "Sending…" : "Send again"}
            </button>
          </div>
        );
      })}
    </section>
  );
}

export default function Reports() {
  const [key, setKey] = useState("");
  const [typed, setTyped] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [view, setView] = useState<View>(() => viewFrom(""));
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (withKey: string) => {
    setLoading(true);
    setMessage("");
    try {
      setReport(await ask<Report>("reports-admin", withKey));
      setKey(withKey);
      // Kept until this browser tab closes, so a reload does not ask again.
      window.sessionStorage.setItem(KEY_STORE, withKey);
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const kept = window.sessionStorage.getItem(KEY_STORE);
    if (kept) void load(kept);
    const show = () => setView(viewFrom(window.location.hash));
    const follow = () => {
      show();
      window.scrollTo(0, 0);
    };
    show();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [load]);

  // Who is open changes all the time, so keep up while someone is looking.
  useEffect(() => {
    if (!key) return;
    const update = () => {
      if (document.visibilityState === "visible") void load(key);
    };
    const timer = window.setInterval(update, UPDATE_EVERY_MS);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [key, load]);

  const signIn = (event: FormEvent) => {
    event.preventDefault();
    void load(typed.trim());
  };

  const signOut = () => {
    window.sessionStorage.removeItem(KEY_STORE);
    setReport(null);
    setKey("");
    setTyped("");
  };

  if (!report) {
    return (
      <main className={styles.page}>
        <form className={`${styles.card} ${styles.signIn}`} onSubmit={signIn}>
          <h1>StageFlo reports</h1>
          {/* A name for the key, so the browser can offer to remember it. */}
          <input type="text" name="username" autoComplete="username" value="StageFlo reports" readOnly hidden />
          <label htmlFor="reports-key">Admin key</label>
          <input id="reports-key" name="password" type="password" autoComplete="current-password" required value={typed} onChange={(event) => setTyped(event.target.value)} />
          {message ? <p role="alert" className={styles.problemText}>{message}</p> : null}
          <button type="submit" className="button button-primary" disabled={loading}>{loading ? "Opening…" : "Open reports"}</button>
        </form>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>StageFlo reports</h1>
          <small>
            {message || `Updated ${new Date(report.madeAt).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`}
            <button type="button" disabled={loading} onClick={() => void load(key)}>{loading ? "Updating…" : "Update"}</button>
            <button type="button" onClick={signOut}>Sign out</button>
          </small>
        </div>
        <nav aria-label="Reports">
          {TABS.map(([id, name]) => (
            <a key={id} href={`#${id}`} aria-current={view.tab === id ? "page" : undefined}>{name}</a>
          ))}
        </nav>
      </header>
      {view.tab === "overview" ? <Overview report={report} /> : null}
      {view.tab === "computers" ? <Computers computers={report.computers} view={view} /> : null}
      {view.tab === "crashes" ? <Crashes problems={report.problems} /> : null}
      {view.tab === "sign-ups" ? <SignUps adminKey={key} week={view.week} changed={() => void load(key)} /> : null}
    </main>
  );
}
