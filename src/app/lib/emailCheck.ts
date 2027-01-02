// Catches common slips in an email address before it is sent. It only ever
// suggests: an unusual address that is right can still be kept.

const COMMON = [
  "gmail.com", "yahoo.com", "yahoo.in", "yahoo.co.in", "yahoo.co.uk", "ymail.com",
  "hotmail.com", "hotmail.co.uk", "outlook.com", "live.com", "icloud.com", "me.com",
  "rediffmail.com", "protonmail.com", "proton.me", "aol.com", "msn.com",
];

// Real providers that look like a slip of one above.
const REAL = new Set([
  ...COMMON, "mail.com", "email.com", "gmx.com", "googlemail.com", "outlook.in", "live.in",
  "live.co.uk", "yahoo.ca", "yahoo.fr", "yahoo.de", "mac.com", "pm.me", "fmail.com", "zmail.com",
]);

const SWAPS: Record<string, string> = {
  "gmail.in": "gmail.com",
  "gmail.co.in": "gmail.com",
  "gmail.co.uk": "gmail.com",
  "gmail.org": "gmail.com",
  "gmail.net": "gmail.com",
  "gmail": "gmail.com",
  "yahoo": "yahoo.com",
  "hotmail": "hotmail.com",
  "outlook": "outlook.com",
  "icloud": "icloud.com",
};

/** True when one letter is missing, extra, wrong, or two neighbours are swapped. */
function oneSlipApart(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  const restA = a.slice(i);
  const restB = b.slice(i);
  return (
    restA.slice(1) === restB ||
    restA === restB.slice(1) ||
    restA.slice(1) === restB.slice(1) ||
    (restA.length > 1 && restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2))
  );
}

function fixDomain(domain: string) {
  if (REAL.has(domain)) return domain;
  if (SWAPS[domain]) return SWAPS[domain];
  // Short names such as me.com are one letter from too many real addresses.
  const near = COMMON.find((known) => known.length >= 8 && oneSlipApart(domain, known));
  if (near) return near;
  const ending = domain.replace(/\.(con|cmo|ocm|vom|xom|comm)$/, ".com");
  if (ending === domain) return domain;
  return COMMON.find((known) => known.length >= 8 && oneSlipApart(ending, known)) ?? ending;
}

export function tidyEmail(email: string) {
  return email.trim().toLowerCase();
}

/** A likely better spelling, or "" when the address looks fine. */
export function suggestEmail(email: string) {
  const typed = tidyEmail(email);
  const at = typed.lastIndexOf("@");
  if (at < 1) return "";
  const tidyDots = (part: string) => part.replace(/,/g, ".").replace(/\.{2,}/g, ".").replace(/^\.|\.$/g, "");
  const name = tidyDots(typed.slice(0, at));
  const domain = fixDomain(tidyDots(typed.slice(at + 1)));
  const better = `${name}@${domain}`;
  return name && better !== typed ? better : "";
}

/** True when no email service would accept the address as typed. */
export function cannotBeEmail(email: string) {
  const typed = tidyEmail(email);
  return !/^[^\s@,]+@[^\s@,]+\.[a-z0-9-]{2,}$/.test(typed) || /\.\.|^\.|\.@|@\./.test(typed);
}
