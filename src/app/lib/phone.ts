/** Phones and tablets, which cannot run StageFlo. An iPad says it is a Mac, but Macs have no touch. */
export function isPhone(): boolean {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}
