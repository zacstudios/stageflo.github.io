/**
 * The link to put in an email instead of the file someone signed up for. It opens a page on our
 * website that starts the newest version, however long the email has been waiting.
 */
export function newestDownloadUrl(signedUpFor: string): string {
  const file = signedUpFor.toLowerCase().split(/[?#]/)[0];
  if (file.endsWith(".exe")) return "https://stageflo.app/get/?for=windows";
  if (file.endsWith(".dmg")) return `https://stageflo.app/get/?for=${/x64|intel/.test(file) ? "mac-intel" : "mac"}`;
  return signedUpFor;
}
