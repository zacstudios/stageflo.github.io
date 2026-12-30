"use client";

import { useState } from "react";

type State = "asking" | "working" | "stopped" | "started" | "failed";

function endpointUrl(): string {
  const base = (
    process.env.NEXT_PUBLIC_SUPABASE_FUNCTION_URL?.trim() ||
    process.env.NEXT_PUBLIC_DOWNLOAD_LEAD_ENDPOINT?.trim() ||
    ""
  )
    .replace(/\/+$/, "")
    .replace(/\/capture-download-lead$/, "");
  return base && `${base}/unsubscribe`;
}

const TEXT: Record<State, { title: string; body: string }> = {
  asking: {
    title: "Stop StageFlo emails?",
    body: "You will not get our tips and release emails any more. StageFlo itself keeps working and still updates.",
  },
  working: { title: "One moment…", body: "" },
  stopped: { title: "You are unsubscribed", body: "We will not send you tips or release emails again." },
  started: { title: "You are subscribed again", body: "You will get our occasional feature and release emails." },
  failed: {
    title: "That did not work",
    body: "Open the link from the email again, or reply to the email and we will take you off the list.",
  },
};

export default function UnsubscribeCard() {
  const [state, setState] = useState<State>("asking");

  const send = async (again: boolean) => {
    const token = new URLSearchParams(window.location.search).get("t") ?? "";
    const url = endpointUrl();
    if (!token || !url) {
      setState("failed");
      return;
    }
    setState("working");
    try {
      const response = await fetch(`${url}?t=${encodeURIComponent(token)}${again ? "&again=true" : ""}`, {
        method: "POST",
      });
      setState(!response.ok ? "failed" : again ? "started" : "stopped");
    } catch {
      setState("failed");
    }
  };

  return (
    <section className="hero feedback-hero" aria-live="polite">
      <h1>{TEXT[state].title}</h1>
      <p className="lead">{TEXT[state].body}</p>
      {state === "asking" ? (
        <button type="button" className="button button-primary" style={{ marginTop: 20 }} onClick={() => void send(false)}>
          Unsubscribe
        </button>
      ) : null}
      {state === "stopped" ? (
        <button type="button" className="button button-secondary" style={{ marginTop: 20 }} onClick={() => void send(true)}>
          Undo
        </button>
      ) : null}
    </section>
  );
}
