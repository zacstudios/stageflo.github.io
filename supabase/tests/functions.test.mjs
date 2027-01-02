import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { addRow, brevoEmails, emails, emailService, env, load, meanwhile, reset, tables } from "./server.mjs";

const signUp = await load("capture-download-lead");
const unsubscribe = await load("unsubscribe");
const onboarding = await load("send-onboarding-sequence");
const announce = await load("send-release-announcement");
const leadsAdmin = await load("download-leads-admin");
const usage = await load("capture-app-usage");
const { greetingName, officialDownloadUrl } = await import("../functions/_shared/leadInput.ts");

const DOWNLOAD =
  "https://github.com/zacstudios/stageflo.github.io/releases/download/v2.4.1/stageflo-2.4.1-setup.exe";
const admin = { "x-admin-key": "admin" };
const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
// A new address each time: the form takes only a few tries a minute from one.
let people = 0;
const form = (more = {}) => ({
  body: { name: "Asha Thomas", email: `asha${(people += 1)}@example.com`, consent: true, source: "desktop", downloadUrl: DOWNLOAD, ...more },
});
const lead = (number, more = {}) =>
  addRow("download_leads", {
    name: "Asha",
    email: `person${number}@example.com`,
    consent: true,
    marketing_opt_in: true,
    email_status: "sent",
    download_url: DOWNLOAD,
    created_at: daysAgo(3),
    ...more,
  });

beforeEach(reset);

test("a sign-up gets the welcome email, with our link and a way out", async () => {
  assert.equal((await signUp("", form())).status, 200);
  assert.equal(emails.length, 1);
  const token = tables.download_leads[0].unsubscribe_token;
  assert.match(emails[0].html, /Hi Asha Thomas,/);
  assert.ok(emails[0].html.includes("https://stageflo.app/get/?for=windows"), "the newest version, not the one of today");
  assert.ok(emails[0].html.includes(`https://stageflo.app/unsubscribe/?t=${token}`));
  assert.ok(emails[0].html.includes("https://youtu.be/TcjlZFhvd-I"), "the Windows video");
  assert.ok(!emails[0].html.includes("https://youtu.be/8-NPAGBu-to"), "not the Mac one");
  assert.equal(
    emails[0].headers["List-Unsubscribe"],
    `<https://project.example/functions/v1/unsubscribe?t=${token}>`,
  );
});

test("a link that is not ours is refused, and nothing is sent or stored", async () => {
  for (const downloadUrl of [
    "https://evil.example/stageflo.exe",
    "https://github.com/someone/else/releases/download/v1/a.exe",
    "https://github.com/zacstudios/stageflo.github.io/releases/../../../someone/else",
    "https://github.com/zacstudios/stageflo.github.io/releases/%2e%2e/%2e%2e/x",
    "https://github.com@evil.example/zacstudios/stageflo.github.io/releases/a",
    "https://stageflo.app.evil.example/",
    "http://stageflo.app/",
    "javascript:alert(1)",
    "",
  ]) {
    assert.equal((await signUp("", form({ downloadUrl }))).status, 400, downloadUrl);
  }
  assert.equal(emails.length, 0);
  assert.equal(tables.download_leads, undefined);
});

test("every download link the website has used is still accepted", () => {
  for (const url of [
    DOWNLOAD,
    "https://github.com/zacstudios/Stageflo.app/releases/download/v1.0.0/stageflo-1.0.0.dmg",
    "https://github.com/zacstudios/stageflo.github.io/releases/latest/download/stageflo.dmg",
    "https://stageflo.app/downloads/",
  ]) {
    assert.equal(officialDownloadUrl(url), url);
  }
});

test("a name is used in the greeting only when it is plainly a name", () => {
  for (const name of ["Asha", "St. John's Church", "ആശ തോമസ്", "Anne-Marie O’Neil", "क्षितिज"]) {
    assert.equal(greetingName(name), name);
  }
  for (const name of ["visit evil.com now", "Win £500", "http://x.y", "call 0123456", "a".repeat(60), ""]) {
    assert.equal(greetingName(name), "there");
  }
});

test("asking again straight away does not send a second email", async () => {
  const asha = form();
  await signUp("", asha);
  const again = await signUp("", asha);
  assert.equal(again.status, 200);
  assert.equal(emails.length, 1);

  tables.download_leads[0].email_sent_at = daysAgo(1);
  await signUp("", asha);
  assert.equal(emails.length, 2);
  assert.match(emails[1].html, /Unsubscribe/);
});

test("unsubscribing stops tips and release emails, and can be undone", async () => {
  const person = lead(1);
  const link = `?t=${person.unsubscribe_token}`;
  assert.equal((await unsubscribe(link, { method: "GET" })).status, 405);
  assert.equal(person.unsubscribed_at, null);

  assert.equal((await unsubscribe(link)).status, 200);
  await onboarding("", { headers: admin });
  await announce("?release=2.1.68", { headers: admin });
  assert.equal(emails.length, 0);

  await unsubscribe(`${link}&again=true`);
  await onboarding("", { headers: admin });
  await announce("?release=2.1.68", { headers: admin });
  assert.equal(emails.length, 2);
  for (const email of emails) assert.ok(email.html.includes(person.unsubscribe_token));
});

test("a wrong or cut-off unsubscribe link changes nothing", async () => {
  const person = lead(1);
  assert.equal((await unsubscribe("?t=abc")).status, 400);
  assert.equal((await unsubscribe("?t=00000000-0000-4000-8000-000000000000")).status, 404);
  assert.equal(person.unsubscribed_at, null);
});

test("someone new still gets the tips after hundreds of earlier sign-ups", async () => {
  for (let number = 0; number < 400; number += 1) {
    lead(number, {
      created_at: daysAgo(100),
      onboarding_step_2_sent_at: daysAgo(99),
      onboarding_step_3_sent_at: daysAgo(97),
      onboarding_step_4_sent_at: daysAgo(94),
      onboarding_sequence_completed_at: daysAgo(94),
    });
  }
  lead("new");
  await onboarding("", { headers: admin });
  assert.deepEqual(emails.map((email) => email.to[0]), ["personnew@example.com"]);
});

test("tips go only to people who ticked the box, and not for ever to a dead address", async () => {
  lead(1, { marketing_opt_in: false });
  lead(2, { onboarding_attempt_count: 12 });
  await onboarding("", { headers: admin });
  assert.equal(emails.length, 0);
});

test("sending the welcome email again from the leads page still works", async () => {
  const person = lead(1, { email_attempt_count: 1 });
  assert.equal((await leadsAdmin("", { headers: admin, body: { id: person.id } })).status, 200);
  assert.ok(emails[0].html.includes(person.unsubscribe_token));
});

test("a new copy that sends two messages at once is counted once, without an error", async () => {
  const message = (eventType) => ({
    body: {
      eventType,
      installId: "copy-1",
      installedAt: daysAgo(0),
      firstVersion: "2.4.1",
      currentVersion: "2.4.1",
      launchCount: 1,
      presenting: true,
    },
  });
  meanwhile.insert = () =>
    addRow("app_installations", { install_id: "copy-1", launch_count: 1, is_presenting: false });
  const second = await usage("", message("launch"));
  assert.equal(second.status, 200);
  assert.equal(tables.app_installations.length, 1);
  assert.equal(tables.app_installations[0].launch_count, 1);
  assert.equal(tables.app_installations[0].is_presenting, true);

  // The next real start is one more.
  await usage("", message("launch"));
  assert.equal(tables.app_installations[0].launch_count, 2);
});

test("the form is told when the email did not go out, because a phone gets nothing else", async () => {
  assert.equal((await signUp("", form())).body.emailStatus, "sent");
  emailService.down = true;
  assert.equal((await signUp("", form())).body.emailStatus, "failed");
});

test("the church is kept when it is given, and nobody can change it afterwards", async () => {
  const asha = form();
  assert.equal((await signUp("", asha)).status, 200);
  assert.equal(tables.download_leads[0].church, "");
  await signUp("", { body: { ...asha.body, church: "  Grace   Church " } });
  assert.equal(tables.download_leads[0].church, "Grace Church");
  await signUp("", { body: { ...asha.body, church: "Another Church" } });
  assert.equal(tables.download_leads[0].church, "Grace Church");
  await signUp("", form({ church: { odd: true } }));
  assert.equal(tables.download_leads[1].church, "");
});

test("a sign-up on a phone gets the email with every version to choose from", async () => {
  const phone = form({ downloadUrl: "https://stageflo.app/get/" });
  const choices = ["mac", "windows", "mac-intel"].map((computer) => `https://stageflo.app/get/?for=${computer}"`);
  assert.equal((await signUp("", phone)).status, 200);
  for (const choice of choices) assert.ok(emails[0].html.includes(choice), choice);

  tables.download_leads[0].email_sent_at = daysAgo(1);
  await signUp("", phone);
  for (const choice of choices) assert.ok(emails[1].html.includes(choice), `asking again: ${choice}`);

  await signUp("", form());
  assert.ok(emails[2].html.includes(choices[1]));
  assert.ok(!emails[2].html.includes(choices[0]), "on a computer only the one they asked for");
});

test("every email has a plain version, somewhere to reply, and one way out", async () => {
  await signUp("", form());
  const person = lead(1);
  for (const step of [2, 3]) {
    await onboarding("", { headers: admin });
    person[`onboarding_step_${step}_sent_at`] = daysAgo(3);
  }
  assert.deepEqual(
    emails.map((email) => email.subject),
    ["Your StageFlo download", "Put your first song on the screen", "Bring your songs with you"],
  );
  for (const email of emails) {
    assert.equal(email.reply_to, "zac@stageflo.app");
    assert.match(email.text, /Unsubscribe: https:\/\/stageflo\.app\/unsubscribe\/\?t=/);
    for (const version of [email.text, email.html]) {
      assert.ok(!/\*\*|\]\(|undefined/.test(version), "no leftover marks");
    }
  }
});

test("the email about Sunday waits for a Thursday or Friday", async (context) => {
  // 2027-01-04 is a Monday.
  const sentOn = (day) => {
    reset();
    context.mock.timers.setTime(Date.parse(`2027-01-${day}T10:00:00Z`));
    lead(1, { onboarding_step_2_sent_at: "2027-01-02T10:00:00Z", onboarding_step_3_sent_at: "2027-01-04T10:00:00Z" });
    return onboarding("", { headers: admin }).then(() => emails.map((email) => email.subject));
  };
  context.mock.timers.enable({ apis: ["Date"] });
  assert.deepEqual(await sentOn("05"), []);
  assert.deepEqual(await sentOn("06"), []);
  assert.deepEqual(await sentOn("07"), ["Ready for Sunday?"]);
  assert.deepEqual(await sentOn("08"), ["Ready for Sunday?"]);
  assert.deepEqual(await sentOn("10"), []);
});

test("Brevo sends the email when Resend has used up its emails or is down", async () => {
  env.BREVO_API_KEY = "brevo";
  await signUp("", form());
  assert.equal(brevoEmails.length, 0, "Resend goes first");

  for (const problem of ["full", "down"]) {
    emailService[problem] = true;
    assert.equal((await signUp("", form())).body.emailStatus, "sent");
    emailService[problem] = false;
  }
  assert.equal(emails.length, 1);
  assert.equal(brevoEmails.length, 2);
  const [email] = brevoEmails;
  const row = tables.download_leads[1];
  assert.equal(email.key, "brevo");
  assert.deepEqual(email.sender, { name: "StageFlo", email: "hello@example.com" });
  assert.deepEqual(email.to, [{ email: row.email }]);
  assert.deepEqual(email.replyTo, { email: "zac@stageflo.app" });
  assert.ok(email.htmlContent.includes(row.unsubscribe_token) && email.textContent.includes(row.unsubscribe_token));
  assert.ok(email.headers["List-Unsubscribe"].includes(row.unsubscribe_token));
  assert.equal(row.email_provider, "brevo");
  assert.equal(row.email_provider_message_id, "<brevo-1>");
});

test("a first email that could not go out is sent the next hour, once, and before any tips", async () => {
  emailService.full = true;
  assert.equal((await signUp("", form())).body.emailStatus, "failed");
  const waiting = lead(1);

  // Still full: nobody uses up one of their tries.
  for (let hour = 0; hour < 20; hour += 1) await onboarding("", { headers: admin });
  assert.equal(tables.download_leads[0].email_attempt_count, 1);
  assert.equal(waiting.onboarding_attempt_count, 0);

  emailService.full = false;
  await onboarding("", { headers: admin });
  await onboarding("", { headers: admin });
  assert.deepEqual(emails.map((email) => email.subject), ["Your StageFlo download", "Put your first song on the screen"]);
  assert.equal(tables.download_leads[0].email_status, "sent");
});

test("tips stop for the hour when both services are full, and use up no tries", async () => {
  env.BREVO_API_KEY = "brevo";
  emailService.full = true;
  emailService.brevo = { status: 400, body: { code: "not_enough_credits" } };
  const people = [lead(1), lead(2)];
  await onboarding("", { headers: admin });
  assert.deepEqual(people.map((person) => person.onboarding_attempt_count), [0, 0]);
  assert.equal(tables.email_events.length, 1);
});

test("an address that is refused, an old sign-up and someone who unsubscribed are not tried for ever", async () => {
  const failed = { email_status: "failed", email_attempt_count: 1, created_at: daysAgo(1) };
  lead(1, { ...failed, email_attempt_count: 5 });
  lead(2, { ...failed, created_at: daysAgo(8) });
  lead(3, { ...failed, unsubscribed_at: daysAgo(0) });
  lead(4, { ...failed, last_redownload_email_status: "sent" });
  await onboarding("", { headers: admin });
  assert.equal(emails.length, 0);

  env.BREVO_API_KEY = "brevo";
  emailService.down = true;
  emailService.brevo = { status: 400, body: { code: "invalid_parameter" } };
  const refused = lead(5, failed);
  for (let hour = 0; hour < 10; hour += 1) await onboarding("", { headers: admin });
  assert.equal(refused.email_attempt_count, 5);
});
