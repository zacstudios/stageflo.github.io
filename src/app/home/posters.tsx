"use client";

import { useRef, useState } from "react";
import Aurora, { PALETTES } from "./aurora";
import { useAutoplay, useTyped } from "./motion";
import styles from "./home.module.css";

const SEARCHES = [
  { query: "women at the well", lang: "en", result: "John 4:1–26" },
  { query: "prodigal son", lang: "en", result: "Luke 15:11–32" },
  { query: "ദൈവ സ്നേഹം", lang: "ml", result: "Malayalam songs" },
  { query: "grace and mercy", lang: "en", result: "Songs and Psalms" },
] as const;

/** A search types itself in, then the passage lands. */
export function SearchPoster() {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { query, lang, result } = SEARCHES[index];
  const { shown, done, start } = useTyped(query, lang);

  const search = (i: number) => {
    setIndex(i);
    start();
  };
  const { active, takeOver } = useAutoplay(root, () => search((index + 1) % SEARCHES.length), 3800);

  return (
    <div ref={root} className={styles.search} onPointerDown={takeOver} onKeyDown={takeOver}>
      <p className={styles.field}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <span lang={lang}>{shown}</span>
        <i className={styles.caret} aria-hidden="true" />
      </p>
      <p className={styles.result} aria-live={active ? "off" : "polite"}>
        {done && <span key={index}>{result}</span>}
      </p>
      <div className={styles.queries} role="group" aria-label="Example searches">
        {SEARCHES.map((item, i) => (
          <button key={item.query} type="button" lang={item.lang} className={styles.key} aria-pressed={i === index} onClick={() => search(i)}>
            {item.query}
          </button>
        ))}
      </div>
    </div>
  );
}

const PLAN = [
  { name: "Welcome", minutes: 5 },
  { name: "Worship", minutes: 25 },
  { name: "Bible reading", minutes: 5 },
  { name: "Announcements", minutes: 5 },
];

/** The service runs itself down the plan. */
export function PlanPoster() {
  const root = useRef<HTMLOListElement>(null);
  const [live, setLive] = useState(1);
  const { active } = useAutoplay(root, () => setLive((n) => (n + 1) % PLAN.length), 2600);
  return (
    <ol ref={root} className={styles.plan} data-playing={active}>
      {PLAN.map((item, i) => (
        <li key={item.name} className={i === live ? styles.live : undefined}>
          {item.name} <span>{item.minutes} min</span>
        </li>
      ))}
    </ol>
  );
}

const HYMN = ["Holy, holy, holy, Lord God Almighty", "Early in the morning our song shall rise to Thee"];

/** The signal drops; the slides keep moving. */
export function OfflinePoster() {
  const root = useRef<HTMLDivElement>(null);
  const [beat, setBeat] = useState(3);
  useAutoplay(root, () => setBeat((n) => n + 1), 1000);
  const signal = Math.max(0, 3 - (beat % 8));
  return (
    <div ref={root} className={styles.offline} aria-hidden="true">
      <div className={styles.dial}>
        <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M12 19.5h.01" />
          {["M8.5 16.4a5 5 0 0 1 7 0", "M5 12.9a10 10 0 0 1 14 0", "M2 9.2a15 15 0 0 1 20 0"].map((d, i) => (
            <path key={d} d={d} className={styles.arc} data-on={signal > i} />
          ))}
          <path d="M4 3.5 20 20.5" className={styles.arc} data-on={signal === 0} />
        </svg>
      </div>
      <p className={styles.slide} key={Math.floor(beat / 3) % HYMN.length}>
        {HYMN[Math.floor(beat / 3) % HYMN.length]}
      </p>
    </div>
  );
}

type Preset = keyof typeof PALETTES;

/** Pick a moving background. */
export function VisualsPoster() {
  const root = useRef<HTMLDivElement>(null);
  const names = Object.keys(PALETTES) as Preset[];
  const [preset, setPreset] = useState<Preset>("Nebula");
  const { takeOver } = useAutoplay(root, () => setPreset((now) => names[(names.indexOf(now) + 1) % names.length]), 4200);
  return (
    <div ref={root} className={styles.visuals} onPointerDown={takeOver} onKeyDown={takeOver}>
      <div className={styles.visual}>
        <Aurora palette={PALETTES[preset]} />
      </div>
      <div className={styles.tray} role="group" aria-label="Background">
        {names.map((name) => (
          <button key={name} type="button" aria-pressed={preset === name} onClick={() => setPreset(name)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Say what you need; the plan fills itself. */
export function ClaudePoster() {
  const root = useRef<HTMLDivElement>(null);
  const { shown, done, start } = useTyped("Two hymns, then Psalm 23", "en");
  useAutoplay(root, start, 5200);
  return (
    <div ref={root} className={styles.claude}>
      <p className={styles.field}>
        <span>{shown}</span>
        <i className={styles.caret} aria-hidden="true" />
      </p>
      <ol className={styles.plan} data-shown={done}>
        <li>Holy, Holy, Holy</li>
        <li>Amazing Grace</li>
        <li>Psalm 23</li>
      </ol>
    </div>
  );
}

const NOTICES = ["Lunch in the hall after the service", "Shalom: peace, wholeness"];

/** Type it, and it's up. */
export function QuickTextPoster() {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { shown, start } = useTyped(NOTICES[index], "en");
  useAutoplay(
    root,
    () => {
      setIndex((n) => (n + 1) % NOTICES.length);
      start();
    },
    4600,
  );
  return (
    <div ref={root} className={styles.quick}>
      <p>{shown}</p>
      <span className={styles.letter} aria-hidden="true">T</span>
    </div>
  );
}
