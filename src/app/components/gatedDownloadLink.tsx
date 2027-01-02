"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cannotBeEmail, suggestEmail, tidyEmail } from "../lib/emailCheck";
import { useOnPhone } from "../lib/phone";
import MacOpenHelp from "./macOpenHelp";
import WatchLink from "./watchLink";

type GatedDownloadLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  formTitle?: string;
  source: "desktop" | "resource";
};

type SubmitState = "idle" | "submitting" | "success" | "error";
// What to ask about the email before it is sent.
type EmailQuestion = "" | "fix" | "broken" | "confirm";

function getEndpointUrl() {
  const explicit = process.env.NEXT_PUBLIC_DOWNLOAD_LEAD_ENDPOINT?.trim() ?? "";
  if (explicit) return explicit;

  const base = process.env.NEXT_PUBLIC_SUPABASE_FUNCTION_URL?.trim() ?? "";
  if (!base) return "";

  if (base.endsWith("/capture-download-lead")) {
    return base;
  }

  if (base.endsWith("/capture-download-lead/")) {
    return base.slice(0, -1);
  }

  if (base.includes(".functions.supabase.co")) {
    return `${base.replace(/\/+$/, "")}/capture-download-lead`;
  }

  return base;
}

const ENDPOINT_URL = getEndpointUrl();
const INSTALLATION_TROUBLESHOOTING_URL = "/guides/fix-a-problem/#installation-troubleshooting";

/** Brings a question at the bottom of a small screen fully into view. */
function showWhole(question: HTMLElement | null) {
  question?.scrollIntoView({ block: "center" });
}

async function wait(ms: number) {
  await new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default function GatedDownloadLink({
  href,
  children,
  className,
  formTitle = "Get your download",
  source,
}: GatedDownloadLinkProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [church, setChurch] = useState("");
  const [email, setEmail] = useState("");
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [consent, setConsent] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [emailQuestion, setEmailQuestion] = useState<EmailQuestion>("");
  // The address they said is right, so they are asked only once.
  const [emailKept, setEmailKept] = useState("");
  const emailInput = useRef<HTMLInputElement>(null);
  const onPhone = useOnPhone();
  const betterEmail = suggestEmail(email);
  // Only the help for the computer they chose. A file for neither gets both.
  const forMac = !/\.exe$/i.test(href);
  const forWindows = !/\.dmg$/i.test(href);
  const dialog = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog.current) return;
      // Keep Tab inside the dialog.
      const stops = Array.from(
        dialog.current.querySelectorAll<HTMLElement>("a[href], button:not(:disabled), input:not(:disabled)"),
      ).filter((stop) => stop.tabIndex >= 0);
      const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge || !dialog.current.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? stops[stops.length - 1] : stops[0])?.focus();
      }
    };

    const opener = document.activeElement;
    (dialog.current?.querySelector<HTMLElement>("#download-name") ?? dialog.current?.querySelector("button"))?.focus();

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen]);

  const endpointAvailable = useMemo(() => Boolean(ENDPOINT_URL), []);

  const resetAndClose = () => {
    setIsOpen(false);
    setSubmitState("idle");
    setErrorMessage("");
    setEmailQuestion("");
  };

  const findEmailQuestion = (): EmailQuestion => {
    if (emailKept === tidyEmail(email) && !cannotBeEmail(email)) return "";
    if (betterEmail) return "fix";
    return cannotBeEmail(email) ? "broken" : "";
  };

  const changeEmail = () => {
    setEmailQuestion("");
    emailInput.current?.focus();
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // On a phone the email is the only way they get StageFlo, so they check it once more.
    const question = findEmailQuestion() || (onPhone && emailKept !== tidyEmail(email) ? "confirm" : "");
    setEmailQuestion(question);
    if (question === "fix" || question === "broken") emailInput.current?.focus();
    if (!question) void send();
  };

  const send = async () => {

    if (!ENDPOINT_URL) {
      setSubmitState("error");
      setErrorMessage("Download form is not configured yet. Please try again shortly.");
      return;
    }

    setSubmitState("submitting");
    setErrorMessage("");

    const payload = {
      name: name.trim(),
      church: church.trim(),
      email: tidyEmail(email),
      marketingOptIn,
      consent,
      source,
      downloadUrl: href,
      page: typeof window !== "undefined" ? window.location.href : "",
      submittedAt: new Date().toISOString(),
      userAgent: typeof window !== "undefined" ? window.navigator.userAgent : "",
    };

    try {
      let response: Response | null = null;
      let lastError: unknown = null;

      for (let attempt = 0; attempt < 2; attempt += 1) {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 12000);

        try {
          response = await fetch(ENDPOINT_URL, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
          });
        } catch (error) {
          lastError = error;
        } finally {
          window.clearTimeout(timeout);
        }

        const shouldRetry = !response || response.status >= 500 || response.status === 429;
        if (!shouldRetry) break;

        if (attempt < 1) {
          await wait(500);
        }
      }

      if (!response) {
        throw lastError instanceof Error ? lastError : new Error("Network request failed");
      }

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const message = typeof (data as { error?: unknown }).error === "string"
          ? (data as { error: string }).error
          : "Submission failed";
        throw new Error(`${message} (status ${response.status})`);
      }

      if (onPhone) {
        const answer = (await response.json().catch(() => ({}))) as { emailStatus?: string };
        // The email is all they get here, so do not say it is on its way when it is not.
        if (answer.emailStatus === "failed") throw new Error("The email did not go out");
      }

      setSubmitState("success");
      if (!onPhone) window.open(href, "_blank", "noopener,noreferrer");
    } catch {
      setSubmitState("error");
      setErrorMessage(
        onPhone
          ? "We could not send the email right now. Please try again."
          : "We could not submit your details right now. Please try again, or continue to download.",
      );
    }
  };

  return (
    <>
      {/* A button, not a link: right-clicking a link to the file would skip the form. */}
      <button
        type="button"
        className={className ?? "download-gate-inline-link"}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        {children}
      </button>

      {isOpen && isMounted
        ? createPortal(
        <div className="download-gate-overlay" role="presentation" onClick={resetAndClose}>
          <section
            ref={dialog}
            className="download-gate-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="download-gate-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="download-gate-title">{formTitle}</h3>
            <button
              type="button"
              className="download-gate-close"
              aria-label="Close download form"
              onClick={resetAndClose}
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <p>
              {onPhone
                ? "StageFlo runs on Mac and Windows. We will email you the link to open on your computer."
                : "Share your name and email to continue. We will use this to send download updates and important fixes."}
            </p>
            {/* Phones get less, so the button to send stays on the screen. */}
            {onPhone ? null : (
              <p className="download-gate-helper">We respect your privacy. You can unsubscribe from emails anytime.</p>
            )}

            {!endpointAvailable ? (
              <p className="download-gate-error">
                Form endpoint is missing. Set NEXT_PUBLIC_SUPABASE_FUNCTION_URL in your site environment.
              </p>
            ) : null}

            {submitState === "success" && onPhone ? (
              <div className="download-confirmation">
                <div className="download-confirmation-status" role="status" aria-live="polite">
                  <span className="download-confirmation-check" aria-hidden="true">✓</span>
                  <div>
                    <p className="download-confirmation-kicker">Check your email</p>
                    <p>We sent the link to {email.trim()}. Open it on the computer you will use.</p>
                  </div>
                </div>
                <div className="download-gate-actions download-confirmation-actions">
                  <button type="button" className="button button-primary" onClick={resetAndClose}>
                    Done
                  </button>
                </div>
              </div>
            ) : submitState === "success" ? (
              <div className="download-confirmation">
                <div className="download-confirmation-status" role="status" aria-live="polite">
                  <span className="download-confirmation-check" aria-hidden="true">✓</span>
                  <div>
                    <p className="download-confirmation-kicker">Download ready</p>
                    <p>Your download is starting in a new tab. Keep this handy if your computer asks for permission.</p>
                  </div>
                </div>
                <div className="download-confirmation-panel">
                  <div className="download-confirmation-panel-header">
                    <div>
                      <p className="download-confirmation-kicker">Install notes</p>
                      <h4>Quick permission steps</h4>
                    </div>
                    <a href={INSTALLATION_TROUBLESHOOTING_URL}>Full guide</a>
                  </div>
                  <div className="download-confirmation-steps">
                    {forMac ? (
                      <section className="download-confirmation-card" aria-label="macOS installation help">
                        <span aria-hidden="true">Mac</span>
                        <p>Move StageFlo to Applications and open it once. Your Mac will stop it, so close that message and allow StageFlo here:</p>
                        <MacOpenHelp />
                        <WatchLink computer="mac" />
                      </section>
                    ) : null}
                    {forWindows ? (
                      <section className="download-confirmation-card" aria-label="Windows installation help">
                        <span aria-hidden="true">Windows</span>
                        <p>If SmartScreen appears, choose More info, then Run anyway.</p>
                        <WatchLink computer="windows" />
                      </section>
                    ) : null}
                  </div>
                </div>
                <div className="download-gate-actions download-confirmation-actions">
                  <button type="button" className="button button-secondary" onClick={resetAndClose}>
                    Close
                  </button>
                  <button
                    type="button"
                    className="button button-primary download-gate-submit"
                    onClick={() => {
                      window.open(href, "_blank", "noopener,noreferrer");
                    }}
                  >
                    Download Again
                  </button>
                </div>
              </div>
            ) : (
              <form className="download-gate-form" onSubmit={onSubmit}>
                <label htmlFor="download-name">Name</label>
                <input
                  id="download-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  disabled={submitState === "submitting"}
                />

                <label htmlFor="download-church">Church (optional)</label>
                <input
                  id="download-church"
                  name="organization"
                  type="text"
                  value={church}
                  onChange={(event) => setChurch(event.target.value)}
                  autoComplete="organization"
                  maxLength={120}
                  disabled={submitState === "submitting"}
                />

                <label htmlFor="download-email">Email</label>
                <input
                  ref={emailInput}
                  id="download-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setEmailQuestion("");
                  }}
                  onBlur={() => {
                    // A moment later, so the form does not move under the click that left this box.
                    if (email.trim() && findEmailQuestion() === "fix") {
                      window.setTimeout(() => setEmailQuestion((now) => now || "fix"), 250);
                    }
                  }}
                  aria-describedby="download-email-check"
                  aria-invalid={emailQuestion === "broken" || undefined}
                  required
                  autoComplete="email"
                  maxLength={120}
                  disabled={submitState === "submitting"}
                />
                <div id="download-email-check" role="status" aria-live="polite">
                  {emailQuestion === "fix" && betterEmail ? (
                    <div className="download-email-check">
                      <p>
                        Did you mean <strong>{betterEmail}</strong>?
                      </p>
                      <div className="download-email-check-actions">
                        <button
                          type="button"
                          onClick={() => {
                            setEmail(betterEmail);
                            setEmailKept(betterEmail);
                            setEmailQuestion("");
                          }}
                        >
                          Yes, use this
                        </button>
                        {cannotBeEmail(email) ? null : (
                          <button
                            type="button"
                            onClick={() => {
                              setEmailKept(tidyEmail(email));
                              setEmailQuestion("");
                            }}
                          >
                            No, mine is right
                          </button>
                        )}
                      </div>
                    </div>
                  ) : emailQuestion === "broken" ? (
                    <p className="download-gate-error">This email address looks unfinished. Please check it.</p>
                  ) : null}
                </div>

                <label className="download-gate-checkbox">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    required
                    disabled={submitState === "submitting"}
                  />
                  <span>
                    I agree that StageFlo can store this information for download delivery and product updates, as described in
                    <a href="/privacy/" target="_blank" rel="noopener noreferrer"> Privacy Policy</a>.
                  </span>
                </label>

                <label className="download-gate-checkbox">
                  <input
                    type="checkbox"
                    checked={marketingOptIn}
                    onChange={(event) => setMarketingOptIn(event.target.checked)}
                    disabled={submitState === "submitting"}
                  />
                  <span>I want occasional feature and release emails.</span>
                </label>

                {submitState === "error" ? <p className="download-gate-error">{errorMessage}</p> : null}

                {emailQuestion === "confirm" ? (
                  <div ref={showWhole} className="download-email-check" role="status" aria-live="polite">
                    <p>
                      We will send the link to <strong>{tidyEmail(email)}</strong>. Is that right?
                    </p>
                    <div className="download-email-check-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setEmailKept(tidyEmail(email));
                          setEmailQuestion("");
                          void send();
                        }}
                      >
                        Yes, send it
                      </button>
                      <button type="button" onClick={changeEmail}>
                        Change it
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="download-gate-actions">
                    {onPhone ? null : (
                      <button type="button" className="button button-secondary" onClick={resetAndClose} disabled={submitState === "submitting"}>
                        Cancel
                      </button>
                    )}
                    {submitState === "error" && !onPhone ? (
                      <button
                        type="button"
                        className="button button-secondary"
                        onClick={() => {
                          window.open(href, "_blank", "noopener,noreferrer");
                          resetAndClose();
                        }}
                      >
                        Download Anyway
                      </button>
                    ) : null}
                    <button
                      type="submit"
                      className="button button-primary download-gate-submit"
                      disabled={submitState === "submitting" || !endpointAvailable}
                    >
                      <span className="download-gate-submit-copy">
                        {submitState === "submitting" ? "Submitting..." : onPhone ? "Email me the link" : "Continue to Download"}
                      </span>
                      <span className="download-gate-submit-arrow" aria-hidden="true">
                        {submitState === "submitting" ? "..." : "→"}
                      </span>
                    </button>
                  </div>
                )}
              </form>
            )}
          </section>
        </div>
          , document.body)
        : null}
    </>
  );
}
