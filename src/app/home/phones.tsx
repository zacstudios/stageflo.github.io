"use client";

import { useRef, useState } from "react";
import { useAutoplay } from "./motion";
import styles from "./home.module.css";

/* Amazing Grace (public domain), with the chords from StageFlo's own sample song. */
const LINES: { chord?: string; words: string }[][] = [
  [{ chord: "G", words: "Amazing grace, how " }, { chord: "C", words: "sweet the " }, { chord: "G", words: "sound" }],
  [{ words: "That saved a wretch like " }, { chord: "D", words: "me" }],
  [{ chord: "G", words: "I once was lost, but " }, { chord: "C", words: "now am " }, { chord: "G", words: "found" }],
  [{ words: "Was blind, but " }, { chord: "D", words: "now I " }, { chord: "G", words: "see" }],
];
const plain = (i: number) => LINES[i % LINES.length].map((part) => part.words).join("");

/** Press Next on the operator's phone and every phone moves. */
export default function Phones() {
  const root = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState(0);
  const [tapped, setTapped] = useState(false);
  const next = () => setLine((n) => (n + 1) % LINES.length);
  const { active, takeOver } = useAutoplay(
    root,
    () => {
      setTapped(true);
      window.setTimeout(() => setTapped(false), 260);
      next();
    },
    2400,
  );

  return (
    <div ref={root} className={styles.phones} onPointerDown={takeOver} onKeyDown={takeOver}>
      <figure>
        <div className={styles.shell}>
          <div className={styles.phone}>
            <p className={styles.sung} key={line} aria-live={active ? "off" : "polite"}>{plain(line)}</p>
            <p className={styles.dim}>{plain(line + 1)}</p>
          </div>
        </div>
        <figcaption>Singers</figcaption>
      </figure>
      <figure>
        <div className={`${styles.shell} ${styles.lead}`}>
          <div className={styles.phone}>
            <p className={styles.preview} key={line}>{plain(line)}</p>
            <button type="button" className={styles.bigNext} data-tapped={tapped} onClick={next}>
              Next
            </button>
          </div>
        </div>
        <figcaption>Operator</figcaption>
      </figure>
      <figure>
        <div className={styles.shell}>
          <div className={styles.phone}>
            <p className={`${styles.sung} ${styles.chords}`} key={line}>
              {LINES[line].map((part) => (
                <span key={part.words} data-chord={part.chord ?? ""}>{part.words}</span>
              ))}
            </p>
            <div className={styles.tempo}>
              <b>G</b>
              <span><i data-playing={active} />72</span>
            </div>
          </div>
        </div>
        <figcaption>Band leader</figcaption>
      </figure>
    </div>
  );
}
