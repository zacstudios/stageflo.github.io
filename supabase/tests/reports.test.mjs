import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { addRow, emails, env, load, reset, tables } from "./server.mjs";

const usage = await load("capture-app-usage");
const crash = await load("capture-app-crash");
const reports = await load("reports-admin");
const weekly = await load("weekly-report");
const { buildReport } = await import("../functions/_shared/report.ts");
const { compareVersions, groupCrashes, withoutNames } = await import("../functions/_shared/crashProblems.ts");
const { newestDownloadUrl } = await import("../functions/_shared/newestDownload.ts");

const admin = { "x-admin-key": "admin" };
const DAY = 24 * 60 * 60 * 1000;
const ago = (days, from = Date.now()) => new Date(from - days * DAY).toISOString();
const copy = (id, more = {}) =>
  addRow("app_installations", {
    install_id: id, first_seen_at: ago(90), last_seen_at: ago(1), last_version: "2.4.1",
    launch_count: 20, platform: "win32", arch: "x64", ...more,
  });
const oneCrash = (id, message, more = {}) => ({
  installId: id, appVersion: "2.4.1", platform: "win32", kind: "main-unhandled-rejection", message, ...more,
});
const heartbeat = (installId, more = {}) => ({
  body: { eventType: "heartbeat", installId, installedAt: ago(5), firstVersion: "2.4.1", currentVersion: "2.4.1", platform: "win32", packaged: true, ...more },
});

beforeEach(() => {
  reset();
  env.REPORTS_EMAIL = "owner@example.com";
});

test("a day counts each computer once, and keeps that it was on screen", async () => {
  await usage("", heartbeat("a"));
  await usage("", heartbeat("a", { presenting: true }));
  await usage("", heartbeat("a"));
  await usage("", heartbeat("b"));
  assert.deepEqual(tables.app_daily_activity.map((row) => [row.install_id, row.presented]), [["a", true], ["b", false]]);
});

test("a computer with a wrong clock still shows as open", async () => {
  for (const [id, reportedAt] of [["slow", ago(2)], ["fast", ago(-2)]]) await usage("", heartbeat(id, { reportedAt }));
  await usage("", heartbeat("slow", { reportedAt: ago(2) }));
  const report = await buildReport(globalThis.fakeDatabase);
  assert.deepEqual(report.computers.map((computer) => computer.now), ["open", "open"]);
});

test("the report counts regular, stopped, old and test copies as the page says", async () => {
  const now = Date.parse("2026-12-30T12:00:00Z");
  copy("newest", { last_seen_at: ago(0.001, now), is_presenting: true });
  copy("two-back", { last_version: "2.2.2", platform: "darwin", last_seen_at: ago(3, now) });
  copy("previous", { last_version: "2.3.0", last_seen_at: ago(3, now) });
  copy("old", { last_version: "2.1.54", last_seen_at: ago(10, now) });
  copy("older", { last_version: "2.0.1", last_seen_at: ago(10, now) });
  copy("stopped", { last_seen_at: ago(40, now) });
  copy("long gone", { last_seen_at: ago(80, now) });
  copy("only tried", { launch_count: 1, first_seen_at: ago(2, now), last_seen_at: ago(2, now) });
  copy("mine", { is_test: true, first_seen_at: ago(2, now), last_seen_at: ago(0.001, now), is_presenting: true });
  const report = await buildReport(globalThis.fakeDatabase, now);
  assert.deepEqual(report.regular, { total: 5, windows: 4, mac: 1 });
  assert.equal(report.presenting, 1);
  assert.equal(report.open, 1);
  assert.equal(report.stopped, 1);
  assert.equal(report.newThisWeek, 1);
  assert.equal(report.old, 2);
  assert.deepEqual(report.versions, [
    { version: "2.4", older: false, computers: 1 },
    { version: "2.3", older: false, computers: 1 },
    { version: "2.2", older: false, computers: 1 },
    { version: "2.1", older: true, computers: 2 },
  ]);
  assert.equal(report.computers.some((computer) => computer.id === "mine"), false);
});

test("past days and Sundays are counted, and days before the counting are left out", async () => {
  const now = Date.parse("2027-01-13T12:00:00Z"); // a Wednesday
  copy("mine", { is_test: true });
  for (const [day, id, presented] of [
    ["2027-01-02", "a", false], ["2027-01-03", "a", true], ["2027-01-03", "b", true], ["2027-01-03", "c", false],
    ["2027-01-03", "mine", true], ["2027-01-10", "a", true],
  ]) addRow("app_daily_activity", { day, install_id: id, presented });
  const report = await buildReport(globalThis.fakeDatabase, now);
  assert.deepEqual(report.sundays, [
    { day: "2027-01-03", open: 3, presented: 2 },
    { day: "2027-01-10", open: 1, presented: 1 },
  ]);
  assert.equal(report.days[0].day, "2027-01-02");
  assert.equal(report.days.length, 12);
  assert.deepEqual(report.days[3], { day: "2027-01-05", open: 0, presented: 0 });
});

test("sign-ups and new computers are counted side by side for each week from Monday", async () => {
  const now = Date.parse("2027-01-13T12:00:00Z"); // a Wednesday
  for (const time of ["2027-01-10T23:59:59Z", "2027-01-11T00:00:00Z", "2027-01-13T09:00:00Z", "2026-06-01T09:00:00Z"]) {
    addRow("download_leads", { email: `${time}@example.com`, email_status: "sent", created_at: time });
  }
  copy("this week", { first_seen_at: "2027-01-12T09:00:00Z" });
  copy("last week", { first_seen_at: "2027-01-04T00:00:00Z" });
  copy("mine", { is_test: true, first_seen_at: "2027-01-12T09:00:00Z" });
  const { weeks } = await buildReport(globalThis.fakeDatabase, now);
  assert.deepEqual(weeks[0], { from: "2026-06-01", signUps: 1, newComputers: 0 });
  assert.equal(weeks.length, 33);
  assert.deepEqual(weeks.slice(-3), [
    { from: "2026-12-28", signUps: 0, newComputers: 0 },
    { from: "2027-01-04", signUps: 1, newComputers: 1 },
    { from: "2027-01-11", signUps: 2, newComputers: 1 },
  ]);
});

test("the charts can go back a long way, but not without end", async () => {
  const now = Date.parse("2028-06-14T12:00:00Z");
  assert.equal((await buildReport(globalThis.fakeDatabase, now)).weeks.length, 8);
  copy("wrong clock", { first_seen_at: "1970-01-01T00:00:00Z" });
  addRow("download_leads", { email: "a@example.com", email_status: "sent", created_at: "2026-08-01T09:00:00Z" });
  addRow("app_daily_activity", { day: "2027-01-03", install_id: "a", presented: true });
  addRow("app_daily_activity", { day: "2027-08-01", install_id: "a", presented: true });
  const report = await buildReport(globalThis.fakeDatabase, now);
  assert.deepEqual(report.weeks[0], { from: "2026-07-27", signUps: 1, newComputers: 0 });
  assert.equal(report.weeks.at(-1).from, "2028-06-12");
  assert.deepEqual(report.sundays[0], { day: "2027-08-01", open: 1, presented: 1 });
  assert.equal(report.days[0].day, "2027-08-01");
});

test("the counts stay right past a thousand rows", async () => {
  for (let i = 0; i < 2300; i += 1) addRow("download_leads", { email: `${i}@example.com`, email_status: "sent", created_at: ago(1) });
  assert.equal((await buildReport(globalThis.fakeDatabase)).signUps.total, 2300);
});

test("crashes become problems: to look at, fixed, back again, harmless or quiet", () => {
  const now = Date.now();
  const row = (message, more = {}) => ({
    created_at: ago(1), install_id: "a", app_version: "2.1.76", platform: "win32", kind: "child-process-gone", message, stack: "", ...more,
  });
  const status = (...rows) => groupCrashes(rows, now)[0].status;
  assert.equal(status(row("type=GPU, reason=killed, exitCode=1073807364")), "harmless");
  assert.equal(status(row("type=GPU, reason=crashed, exitCode=34")), "harmless");
  assert.equal(status(row("type=GPU, reason=crashed, exitCode=-2147483645")), "look");
  assert.equal(status(row("type=GPU, reason=crashed, exitCode=-2147483645", { created_at: ago(40) })), "quiet");
  const helper = "type=Utility, reason=abnormal-exit, exitCode=65280, name=StageFlo Voice to Verse";
  assert.equal(status(row(helper, { app_version: "2.4.0" })), "harmless");
  assert.equal(status(row(helper, { app_version: "2.4.1" })), "look");
  assert.equal(status(row("FOREIGN KEY constraint failed", { app_version: "2.1.54" })), "fixed");
  assert.equal(status(row("FOREIGN KEY constraint failed", { app_version: "2.4.1" })), "look");
  assert.equal(status(row("spawn Unknown system error -86")), "fixed");
  assert.equal(status(row("spawn Unknown system error -86"), row("spawn Unknown system error -86", { app_version: "2.4.1" })), "look");
  assert.equal(status(row("Something never seen")), "look");
  assert.equal(groupCrashes([row("Could not read slide 12"), row("Could not read slide 7")], now).length, 1);
  assert.ok(compareVersions("2.10.0", "2.9.9") > 0);
});

test("people's computer names never reach the page", () => {
  assert.equal(withoutNames("C:\\Users\\Asha T\\a.txt /Users/asha/b"), "C:\\Users\\…\\a.txt /Users/…/b");
});

test("the owner hears about a serious crash at once, and only once", async () => {
  const report = { body: oneCrash("a", "Cannot read properties of <undefined>", { kind: "main-uncaught-exception" }) };
  assert.equal((await crash("", report)).status, 200);
  assert.equal(emails.length, 1);
  assert.deepEqual(emails[0].to, ["owner@example.com"]);
  assert.match(emails[0].subject, /serious/);
  assert.match(emails[0].html, /&lt;undefined&gt;/);
  await crash("", report);
  assert.equal(emails.length, 1);
});

test("another problem is emailed when a third computer has it", async () => {
  copy("mine", { is_test: true });
  for (const id of ["a", "a", "b", "mine"]) await crash("", { body: oneCrash(id, "The song could not be saved") });
  assert.equal(emails.length, 0);
  await crash("", { body: oneCrash("c", "The song could not be saved") });
  assert.equal(emails.length, 1);
  assert.match(emails[0].subject, /3 computers/);
});

test("Windows shutting down and made-up floods do not fill the inbox", async () => {
  for (const id of ["a", "b", "c", "d"]) {
    await crash("", { body: oneCrash(id, "windowId=1, reason=killed, exitCode=1073807364", { kind: "render-process-gone" }) });
  }
  assert.equal(emails.length, 0);
  for (const word of ["one", "two", "three", "four", "five"]) {
    await crash("", { body: oneCrash("a", `Made up ${word}`, { kind: "main-uncaught-exception" }) });
  }
  assert.equal(emails.length, 3);
});

test("an alert that could not be sent is tried again", async () => {
  delete env.REPORTS_EMAIL;
  const report = { body: oneCrash("a", "Down", { kind: "main-uncaught-exception" }) };
  assert.equal((await crash("", report)).status, 200);
  assert.equal(emails.length, 0);
  env.REPORTS_EMAIL = "owner@example.com";
  await crash("", report);
  assert.equal(emails.length, 1);
});

test("the Monday email has the week in five lines, and needs the key", async () => {
  copy("a");
  assert.equal((await weekly("")).status, 401);
  assert.equal((await reports("", { method: "GET" })).status, 401);
  assert.equal((await weekly("", { headers: admin })).body.email, "sent");
  assert.equal(emails.length, 1);
  assert.match(emails[0].html, /<strong>1<\/strong> computer, 1 Windows and 0 Mac/);
  assert.match(emails[0].html, /counting had not started/);
  const page = await reports("", { method: "GET", headers: admin });
  assert.equal(page.body.regular.total, 1);
});

test("emails link to the newest version for the same kind of computer", () => {
  const file = (name) => `https://github.com/zacstudios/stageflo.github.io/releases/download/v2.1.0/${name}`;
  assert.equal(newestDownloadUrl(file("stageflo-2.1.0-setup.exe")), "https://stageflo.app/get/?for=windows");
  assert.equal(newestDownloadUrl(file("stageflo-2.1.0-arm64.dmg")), "https://stageflo.app/get/?for=mac");
  assert.equal(newestDownloadUrl(file("stageflo-2.1.0-x64.dmg")), "https://stageflo.app/get/?for=mac-intel");
  assert.equal(newestDownloadUrl("https://stageflo.app/downloads/"), "https://stageflo.app/downloads/");
});
