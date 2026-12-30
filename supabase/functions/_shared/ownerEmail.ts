// Emails to StageFlo's owner. The address is a server setting, because this code is public.

export const REPORTS_PAGE = "https://stageflo.app/admin/";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Lines are HTML: escape anything that came from outside. */
export async function emailOwner(subject: string, lines: string[]): Promise<"sent" | "not set up" | "failed"> {
  const key = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("RESEND_FROM_EMAIL");
  const to = Deno.env.get("REPORTS_EMAIL");
  if (!key || !from || !to) return "not set up";

  const body = lines
    .map((line) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.5;color:#1f2937;">${line}</p>`)
    .join("");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html: `<div style="max-width:560px;margin:0 auto;padding:24px;font-family:-apple-system,Segoe UI,Arial,sans-serif;">${body}<p style="margin:22px 0 0;"><a href="${REPORTS_PAGE}" style="color:#6d28d9;font-weight:700;">Open the reports page</a></p></div>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
