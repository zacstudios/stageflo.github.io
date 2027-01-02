// Hands one finished email to Resend, and to Brevo when Resend cannot take it: on the free plans each
// takes only so many emails a day. Brevo is used only when BREVO_API_KEY is set.

export type Message = {
  from: string;
  to: string[];
  reply_to?: string;
  subject: string;
  html: string;
  text?: string;
  headers?: Record<string, string>;
};

export type Delivery = {
  ok: boolean;
  provider: "resend" | "brevo";
  id: string;
  error: string;
  /** Nobody could take it because the day's or month's emails are used up. Worth trying again later. */
  full: boolean;
};

type Answer = { ok: boolean; id: string; status: number; code: string };

const WAIT_MS = 8000;

async function ask(url: string, headers: Record<string, string>, body: unknown): Promise<Answer> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(WAIT_MS),
    });
    const data = await response.json().catch(() => ({}));
    const text = (value: unknown) => (typeof value === "string" ? value : "");
    return {
      ok: response.ok,
      id: text(data?.id) || text(data?.messageId),
      status: response.status,
      code: text(data?.name) || text(data?.code),
    };
  } catch {
    return { ok: false, id: "", status: 0, code: "no_answer" };
  }
}

/** "StageFlo <hello@example.com>" in two parts, the way Brevo wants it. */
function nameAndAddress(from: string): { name?: string; email: string } {
  const match = /^\s*"?(.*?)"?\s*<(.+)>\s*$/.exec(from);
  if (!match) return { email: from.trim() };
  return match[1] ? { name: match[1], email: match[2] } : { email: match[2] };
}

const askResend = (key: string, message: Message) =>
  ask("https://api.resend.com/emails", { Authorization: `Bearer ${key}` }, message);

const askBrevo = (key: string, message: Message) =>
  ask("https://api.brevo.com/v3/smtp/email", { "api-key": key }, {
    sender: nameAndAddress(message.from),
    to: message.to.map((email) => ({ email })),
    ...(message.reply_to && { replyTo: { email: message.reply_to } }),
    subject: message.subject,
    htmlContent: message.html,
    ...(message.text && { textContent: message.text }),
    ...(message.headers && { headers: message.headers }),
  });

const isFull = ({ status, code }: Answer) => status === 429 || status === 402 || /credits/i.test(code);
/** The email itself is refused, such as an address that cannot exist. Another sender would refuse it too. */
const isBadEmail = (answer: Answer) => [400, 422].includes(answer.status) && !isFull(answer);
const inWords = (name: string, { status, code }: Answer) =>
  `${name} email failed with status ${status}${code ? ` (${code})` : ""}`;

/** Null when no email service is set up. */
export async function deliver(message: Message): Promise<Delivery | null> {
  const resendKey = Deno.env.get("RESEND_API_KEY");
  const brevoKey = Deno.env.get("BREVO_API_KEY");
  const senders = [
    ...(resendKey ? [{ provider: "resend" as const, name: "Resend", send: () => askResend(resendKey, message) }] : []),
    ...(brevoKey ? [{ provider: "brevo" as const, name: "Brevo", send: () => askBrevo(brevoKey, message) }] : []),
  ];
  const errors: string[] = [];
  let full = false;
  let last: Delivery["provider"] | null = null;
  for (const { provider, name, send } of senders) {
    const answer = await send();
    if (answer.ok) return { ok: true, provider, id: answer.id, error: "", full: false };
    last = provider;
    errors.push(inWords(name, answer));
    if (isBadEmail(answer)) {
      full = false;
      break;
    }
    full ||= isFull(answer);
  }
  return last && { ok: false, provider: last, id: "", error: errors.join("; "), full };
}
