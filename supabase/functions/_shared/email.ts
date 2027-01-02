// The one design for every email to people who downloaded StageFlo, and the one place that sends them.
// An email is a list of parts, so the designed version and the plain-text version always say the same.

import { greetingName } from "./leadInput.ts";
import { unsubscribeHeaders, unsubscribePageUrl } from "./unsubscribe.ts";

/** In any text: **bold** and [a link](https://…). */
export type Part =
  | { text: string }
  | { heading: string }
  | { steps: string[] }
  | { list: string[] }
  | { buttons: Array<{ label: string; url: string }> }
  /** A button with a red play sign, so a video is not missed among the words. */
  | { video: string; url: string }
  | { image: string; alt: string; width: number };

export type Email = {
  subject: string;
  /** The grey words after the subject in a list of emails. */
  preview: string;
  title: string;
  parts: Part[];
  /** Why they get it, just before Unsubscribe. */
  reason: string;
};

type Person = { name: string; email: string; unsubscribeToken: string };
export type EmailResult = { ok: boolean; status: "sent" | "failed" | "skipped"; id: string; error: string };

/** A person reads what is sent here. The address is on the website too. */
const REPLY_TO = "zac@stageflo.app";

// The website's and the app's colours and letters (src/app/globals.css). Mail programs that do not
// load fonts, such as Gmail, use their own.
const PAGE = "#161a2e";
const CARD = "#1e233d";
const INK = "#f1f3fb";
const MUTED = "#a7aec8";
const LINK = "#bba6ff";
const FONT = "font-family:'Sora',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;";
const FONT_FILE = `@font-face{font-family:'Sora';font-weight:100 800;src:url(https://stageflo.app/email/sora.woff2) format('woff2');}`;

const escapeHtml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

const inlineHtml = (value: string) =>
  escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, `<strong style="color:${INK};font-weight:600;">$1</strong>`)
    .replace(/\[(.+?)\]\((https:.+?)\)/g, `<a href="$2" style="color:${LINK};">$1</a>`);
const inlineText = (value: string) => value.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((https:.+?)\)/g, "$1 ($2)");

function partHtml(part: Part): string {
  const size = `font-size:16px;line-height:1.6;color:${MUTED};`;
  if ("text" in part) return `<p style="margin:0 0 16px;${size}">${inlineHtml(part.text)}</p>`;
  if ("heading" in part) return `<h2 style="margin:28px 0 10px;font-size:18px;font-weight:600;line-height:1.4;color:${INK};">${escapeHtml(part.heading)}</h2>`;
  if ("image" in part) {
    return `<p style="margin:24px 0;"><img src="${escapeHtml(part.image)}" alt="${escapeHtml(part.alt)}" width="${part.width}" style="display:block;width:100%;max-width:${part.width}px;height:auto;border:0;border-radius:14px;font-size:14px;color:${MUTED};"></p>`;
  }
  if ("video" in part) {
    return `<p style="margin:0 0 24px;"><a href="${escapeHtml(part.url)}" style="display:inline-block;padding:12px 18px;border:1px solid #4a5285;border-radius:14px;background:#2a3054;color:${INK};text-decoration:none;font-weight:600;font-size:16px;line-height:20px;"><img src="https://stageflo.app/email/play.png" alt="▶" width="28" height="20" style="vertical-align:middle;border:0;margin-right:10px;">${escapeHtml(part.video)}</a></p>`;
  }
  if ("buttons" in part) {
    const buttons = part.buttons.map(
      ({ label, url }) =>
        `<a href="${escapeHtml(url)}" style="display:inline-block;margin:0 8px 8px 0;padding:14px 22px;border-radius:14px;background:#7c3aed;color:#ffffff;text-decoration:none;font-weight:600;font-size:16px;line-height:1.2;">${escapeHtml(label)}</a>`,
    );
    return `<p style="margin:20px 0 16px;">${buttons.join("")}</p>`;
  }
  const [tag, items] = "steps" in part ? ["ol", part.steps] : ["ul", part.list];
  const lines = items.map((item) => `<li style="margin:0 0 8px;padding-left:4px;">${inlineHtml(item)}</li>`);
  return `<${tag} style="margin:0 0 16px;padding-left:24px;${size}">${lines.join("")}</${tag}>`;
}

function partText(part: Part): string {
  if ("text" in part) return inlineText(part.text);
  if ("heading" in part) return part.heading.toUpperCase();
  if ("image" in part) return "";
  if ("video" in part) return `${part.video}:\n${part.url}`;
  if ("buttons" in part) return part.buttons.map(({ label, url }) => `${label}:\n${url}`).join("\n\n");
  if ("steps" in part) return part.steps.map((step, index) => `${index + 1}. ${inlineText(step)}`).join("\n");
  return part.list.map((item) => `- ${inlineText(item)}`).join("\n");
}

export function renderEmail(email: Email, person: Pick<Person, "name" | "unsubscribeToken">): { html: string; text: string } {
  const hello = `Hi ${greetingName(person.name)},`;
  const stop = unsubscribePageUrl(person.unsubscribeToken);
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${escapeHtml(email.subject)}</title><style>${FONT_FILE}</style></head>
<body bgcolor="${PAGE}" style="margin:0;padding:0;background:${PAGE};${FONT}">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(email.preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${PAGE}" style="background:${PAGE};"><tr><td align="center" style="padding:24px 12px;${FONT}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;text-align:left;">
<tr><td style="padding:0 8px 16px;${FONT}"><a href="https://stageflo.app/" style="color:${INK};text-decoration:none;font-weight:600;font-size:17px;"><img src="https://stageflo.app/email/logo.png" alt="" width="32" height="32" style="vertical-align:middle;border:0;border-radius:8px;margin-right:10px;">StageFlo</a></td></tr>
<tr><td bgcolor="${CARD}" style="padding:32px 24px 16px;background:${CARD};border:1px solid #2f365a;border-radius:20px;${FONT}">
<h1 style="margin:0 0 20px;font-size:26px;font-weight:600;line-height:1.25;color:${INK};">${escapeHtml(email.title)}</h1>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${MUTED};">${escapeHtml(hello)}</p>
${email.parts.map(partHtml).join("\n")}
</td></tr>
<tr><td style="padding:20px 8px;font-size:13px;line-height:1.6;color:${MUTED};${FONT}">${escapeHtml(email.reason)} <a href="${escapeHtml(stop)}" style="color:${MUTED};">Unsubscribe</a></td></tr>
</table>
</td></tr></table>
</body>
</html>`;
  const text = [email.title, hello, ...email.parts.map(partText), `--\nStageFlo, https://stageflo.app/\n${email.reason}\nUnsubscribe: ${stop}`]
    .filter(Boolean)
    .join("\n\n");
  return { html, text };
}

export async function sendEmail(email: Email, person: Person): Promise<EmailResult> {
  const key = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("RESEND_FROM_EMAIL");
  if (!key || !from) return { ok: false, status: "skipped", id: "", error: "Resend is not configured" };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [person.email],
      reply_to: REPLY_TO,
      subject: email.subject,
      ...renderEmail(email, person),
      headers: unsubscribeHeaders(person.unsubscribeToken),
    }),
  });
  const data = await response.json().catch(() => ({}));
  return response.ok
    ? { ok: true, status: "sent", id: typeof data?.id === "string" ? data.id : "", error: "" }
    : { ok: false, status: "failed", id: "", error: `Resend email failed with status ${response.status}` };
}
