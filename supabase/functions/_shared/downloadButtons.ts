import { newestDownloadUrl } from "./newestDownload.ts";

const escapeAttribute = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const button = (url: string, label: string) =>
  `<a href="${escapeAttribute(url)}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 18px;border-radius:999px;background:#7c3aed;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;">${label}</a>`;

/** Someone signed up on a phone, so we do not know which computer it is for. */
const forAnyComputer = (url: string) => /^https:\/\/stageflo\.app\/get\/?$/.test(url);

/** The download part of an email: one button, or one for each computer after a sign-up on a phone. */
export function downloadButtonsHtml(signedUpFor: string, label: string): string {
  if (!forAnyComputer(signedUpFor)) {
    return `<p style="margin:0 0 12px;">${button(newestDownloadUrl(signedUpFor), label)}</p>`;
  }
  const get = (computer: string) => `https://stageflo.app/get/?for=${computer}`;
  return `
                  <p style="margin:0 0 12px;font-size:15px;line-height:1.7;color:#111827;font-weight:700;">Open this email on the computer you will use for StageFlo, then choose:</p>
                  <p style="margin:0 0 4px;">${button(get("mac"), "Download for Mac")}${button(get("windows"), "Download for Windows")}</p>
                  <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#374151;">Mac from 2020 or earlier? It may need the <a href="${get("mac-intel")}" style="color:#6d28d9;text-decoration:none;font-weight:700;">Intel Mac version</a>. Apple menu, then About This Mac, shows which chip it has.</p>`;
}
