"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./help.module.css";

/** Search over the folded topics inside it, and open the one the address points to. */
export default function TopicList({ label, children }: { label: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [found, setFound] = useState<number | null>(null);

  useEffect(() => {
    const openTarget = () => {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (!(target instanceof HTMLDetailsElement)) return;
      target.open = true;
      target.scrollIntoView();
    };
    openTarget();
    window.addEventListener("hashchange", openTarget);
    return () => window.removeEventListener("hashchange", openTarget);
  }, []);

  const search = (text: string) => {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    root.current?.querySelectorAll("details").forEach((topic) => {
      const content = topic.textContent?.toLowerCase() ?? "";
      const match = words.every((word) => content.includes(word));
      topic.hidden = !match;
      if (match) count += 1;
    });
    root.current?.querySelectorAll<HTMLElement>("[data-group]").forEach((group) => {
      group.hidden = !group.querySelector("details:not([hidden])");
    });
    setFound(words.length ? count : null);
  };

  return (
    <>
      <div className={styles.search}>
        <label htmlFor="topic-search">{label}</label>
        <input id="topic-search" type="search" autoComplete="off" onChange={(event) => search(event.target.value)} />
        <p role="status">{found === null ? "" : found === 0 ? "Nothing found. Try another word." : `${found} found`}</p>
      </div>
      <div ref={root} className={styles.topics}>
        {children}
      </div>
    </>
  );
}
