"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { isPhone } from "../lib/phone";

const NAMES = { mac: "Mac", "mac-intel": "Intel Mac", windows: "Windows" } as const;
type For = keyof typeof NAMES;

type State = "choose" | "phone" | For;

/** What the address asks for. The page itself is built before anyone opens it, so it cannot know. */
function readState(): State {
  if (isPhone()) return "phone";
  const wanted = new URLSearchParams(window.location.search).get("for") ?? "";
  return Object.hasOwn(NAMES, wanted) ? (wanted as For) : "choose";
}
const never = () => () => {};

export default function GetCard({ files }: { files: Record<For, string> }) {
  const state = useSyncExternalStore<State>(never, readState, () => "choose");
  const started = state !== "choose" && state !== "phone";

  useEffect(() => {
    if (state !== "choose" && state !== "phone") window.location.assign(files[state]);
  }, [state, files]);

  return (
    <section className="hero feedback-hero">
      <h1>{started ? "Your download is starting" : state === "phone" ? "Open this on your computer" : "Download StageFlo"}</h1>
      <p className="lead">
        {started
          ? `This is the newest StageFlo for ${NAMES[state]}. Nothing happening, or another computer? Choose below.`
          : state === "phone"
            ? "StageFlo runs on Mac and Windows. Open the same email there and click the button again."
            : "Choose your computer."}
      </p>
      {state === "phone" ? null : (
        <div className="cta-row" style={{ marginTop: 20 }}>
          {(Object.keys(NAMES) as For[]).map((name) => (
            <a key={name} className={`button ${state === name ? "button-primary" : "button-secondary"}`} href={files[name]}>
              {NAMES[name]}
            </a>
          ))}
        </div>
      )}
      {started ? (
        <p style={{ marginTop: 20 }}>
          <Link href="/guides/fix-a-problem/#installation-troubleshooting">Help with installing</Link>
        </p>
      ) : null}
    </section>
  );
}
