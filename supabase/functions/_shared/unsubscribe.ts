/** The page where someone stops our emails. It asks first: mail scanners open every link. */
export function unsubscribePageUrl(token: string): string {
  return `https://stageflo.app/unsubscribe/?t=${encodeURIComponent(token)}`;
}

/** Puts the mail program's own Unsubscribe button on the email. */
export function unsubscribeHeaders(token: string): Record<string, string> {
  const base = (Deno.env.get("SUPABASE_URL") ?? "").replace(/\/+$/, "");
  return {
    "List-Unsubscribe": `<${base}/functions/v1/unsubscribe?t=${encodeURIComponent(token)}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}

export function unsubscribeLinkHtml(token: string, color = "#6d28d9"): string {
  return `<a href="${unsubscribePageUrl(token)}" style="color:${color};text-decoration:underline;">Unsubscribe</a>`;
}
