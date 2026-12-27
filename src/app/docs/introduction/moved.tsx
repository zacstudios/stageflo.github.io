"use client";

import { useEffect } from "react";

const ELSEWHERE: Record<string, string> = {
  "": "/guides/",
  "what-is-stageflo": "/guides/",
  "whats-new": "/guides/whats-new/",
  updates: "/guides/fix-a-problem/#updates",
  "installation-troubleshooting": "/guides/fix-a-problem/#installation-troubleshooting",
  troubleshooting: "/guides/fix-a-problem/",
};

/** Sends an old docs link to the page that now holds that section. */
export default function Moved() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    window.location.replace(ELSEWHERE[id] ?? `/guides/all-settings/#${id}`);
  }, []);
  return null;
}
