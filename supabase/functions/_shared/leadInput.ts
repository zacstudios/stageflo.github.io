// The download form is open to anyone, and what it is sent ends up in an email from StageFlo.
// So an email only ever carries our own download links and something that is plainly a name.

const DOWNLOAD_PATHS = [
  "/zacstudios/stageflo.github.io/releases/",
  "/zacstudios/stageflo.app/releases/",
];

/** The link if it is one of StageFlo's own downloads, otherwise null. */
export function officialDownloadUrl(value: string): string | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
  if (url.hostname === "stageflo.app") return url.href;
  // GitHub does not mind capitals, and older links have them.
  const path = url.pathname.toLowerCase();
  // An encoded slash or dot could climb out of our own folder.
  if (url.hostname !== "github.com" || path.includes("%")) return null;
  return DOWNLOAD_PATHS.some((start) => path.startsWith(start)) ? url.href : null;
}

/** The name to greet someone with, or "there" when it could be a message or a link. */
export function greetingName(value: string): string {
  const name = value.replace(/\s+/g, " ").trim();
  const plain = /^[\p{L}\p{M}\p{Zs}.'’&()\-\u200c\u200d]{1,50}$/u.test(name);
  // "evil.com" would turn into a link in most mail programs. "St. John" does not.
  const linkLike = /\.\p{L}{2,}/u.test(name);
  return plain && !linkLike ? name : "there";
}

/** How long before the same address is sent its download link again. */
const REPEAT_EMAIL_GAP_MS = 60 * 60 * 1000;

/** True while the last download email is recent, so the form cannot fill someone's inbox. */
export function emailedRecently(lastEmails: Array<string | null | undefined>, now: number): boolean {
  return lastEmails.some((at) => {
    const time = Date.parse(at ?? "");
    return Number.isFinite(time) && now - time < REPEAT_EMAIL_GAP_MS;
  });
}
