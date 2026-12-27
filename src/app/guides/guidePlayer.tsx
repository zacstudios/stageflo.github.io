"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { usePlaying } from "../home/motion";
import styles from "./guidePlayer.module.css";

/** Left, top, right and bottom, as a percent of the picture. */
export type Box = [number, number, number, number];
type Step = { title: string; src: string; width: number; height: number; boxes: Box[]; kind: "tap" | "look" };

/* A step runs: the whole picture, then for each spot move in and press (or glow). */
const WHOLE = 1300;
const MOVE = 1300;
const PRESS = 1500;
const PAN = 2400;
const NO_SPOT = 3200;
/** Pictures are taken at double size, so half is how the app looks. Never move in on less than that. */
const readable = (step: Step) => (step.height > step.width ? 0.41 : 0.5); // a phone picture fits across

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);

const isWide = (step: Step, box: Box, stage: { w: number }) =>
  ((box[2] - box[0]) / 100) * step.width * readable(step) > stage.w * 0.92;

/** Where the picture sits for a given spot, or whole when there is none. A long row is read from its start to its end. */
function place(step: Step, box: Box | undefined, stage: { w: number; h: number }, atEnd: boolean) {
  const fit = Math.min(stage.w / step.width, stage.h / step.height, 1);
  let scale = fit;
  let centre = { x: step.width / 2, y: step.height / 2 };
  if (box) {
    const w = ((box[2] - box[0]) / 100) * step.width;
    const h = ((box[3] - box[1]) / 100) * step.height;
    const wide = isWide(step, box, stage);
    scale = wide ? Math.max(fit, readable(step)) : clamp(Math.min((stage.w * 0.6) / w, (stage.h * 0.5) / h), Math.max(fit, Math.min(readable(step), (stage.w * 0.92) / w)), Math.max(fit, 1.15));
    const edge = (stage.w * 0.46) / scale;
    const left = (box[0] / 100) * step.width + edge;
    const right = (box[2] / 100) * step.width - edge;
    centre = { x: wide ? (atEnd ? right : left) : ((box[0] + box[2]) / 200) * step.width, y: ((box[1] + box[3]) / 200) * step.height };
  }
  const along = (room: number, length: number, middle: number) =>
    length <= room ? (room - length) / 2 : clamp(room / 2 - middle, room - length, 0);
  return {
    scale,
    x: along(stage.w, step.width * scale, centre.x * scale),
    y: along(stage.h, step.height * scale, centre.y * scale),
  };
}

export default function GuidePlayer({ title, steps }: { title: string; steps: Step[] }) {
  const motion = usePlaying();
  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<{ w: number; h: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(0);
  const [auto, setAuto] = useState(true);

  const step = steps[index];
  const last = index === steps.length - 1;
  const lastPhase = step.boxes.length * 2;
  const finished = last && phase === lastPhase && !auto;
  // Without motion, go straight to the spot.
  const shownPhase = motion ? phase : Math.min(1, lastPhase);
  const spot = shownPhase === 0 ? -1 : Math.floor((shownPhase - 1) / 2);
  const box = step.boxes[spot];
  const pressing = motion && shownPhase > 0 && shownPhase % 2 === 0;
  const wide = Boolean(stage && box && isWide(step, box, stage));

  useEffect(() => {
    const element = stageRef.current;
    if (!element || !root.current) return;
    const resize = new ResizeObserver(() => setStage({ w: element.clientWidth, h: element.clientHeight }));
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    resize.observe(element);
    seen.observe(root.current);
    return () => {
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!motion || !visible) return;
    const wait = lastPhase === 0 ? NO_SPOT : phase === 0 ? WHOLE : phase % 2 ? MOVE : wide ? PAN : PRESS;
    if (phase === lastPhase && !auto) return;
    const id = window.setTimeout(() => {
      if (phase < lastPhase) setPhase(phase + 1);
      else if (last) setAuto(false);
      else {
        setIndex(index + 1);
        setPhase(0);
      }
    }, wait);
    return () => window.clearTimeout(id);
  }, [motion, visible, auto, index, phase, last, lastPhase, wide]);

  const open = (to: number, keepPlaying = false) => {
    setIndex(clamp(to, 0, steps.length - 1));
    setPhase(0);
    setAuto(keepPlaying);
  };

  const at = stage && place(step, box, stage, pressing && step.kind === "look");
  const picture: CSSProperties | undefined = at
    ? { width: step.width, height: step.height, transform: `translate(${at.x}px, ${at.y}px) scale(${at.scale})` }
    : undefined;
  const mark = at && box && {
    left: at.x + (box[0] / 100) * step.width * at.scale,
    top: at.y + (box[1] / 100) * step.height * at.scale,
    width: ((box[2] - box[0]) / 100) * step.width * at.scale,
    height: ((box[3] - box[1]) / 100) * step.height * at.scale,
  };
  const playLabel = finished ? "Play again" : auto ? "Pause" : "Play";

  return (
    <section
      ref={root}
      className={styles.player}
      aria-label={`${title}, step by step`}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") open(index + 1);
        if (event.key === "ArrowLeft") open(index - 1);
      }}
    >
      <p className={styles.caption} aria-live={auto && motion ? "off" : "polite"}>
        <span>
          {index + 1} of {steps.length}
        </span>
        <strong key={index}>{step.title}</strong>
      </p>

      <div ref={stageRef} className={styles.stage}>
        <div key={index} className={styles.picture} style={picture} data-ready={Boolean(at)}>
          {/* The same picture, with its description, is in the steps below. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={step.src} alt="" width={step.width} height={step.height} />
        </div>
        {mark && step.kind === "look" && pressing && <i className={styles.glow} style={mark} aria-hidden="true" />}
        {mark && step.kind === "tap" && motion && (
          <i
            key={`${index}-${spot}`}
            className={styles.finger}
            data-press={pressing}
            style={{
              // Beside the words, not on them.
              left: Math.min(mark.left + mark.width * 0.78, stage!.w * 0.86),
              top: mark.top + mark.height * 0.62,
            }}
            aria-hidden="true"
          >
            <svg width="30" height="30" viewBox="0 0 24 24">
              <path d="M4 2.5 19.5 13l-6.7 1.3L9 20.5z" fill="#fff" stroke="#0b0d1a" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </i>
        )}
        {/* Fetch the next picture early, so steps change without a blank. */}
        {!last && <link rel="preload" as="image" href={steps[index + 1].src} />}
      </div>

      <div className={styles.controls}>
        <button type="button" aria-label="Previous step" disabled={index === 0} onClick={() => open(index - 1)}>
          <Icon d="m15 18-6-6 6-6" />
        </button>
        <div className={styles.track}>
          {steps.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Step ${i + 1}: ${item.title}`}
              aria-current={i === index ? "step" : undefined}
              data-done={i < index}
              onClick={() => open(i)}
            />
          ))}
        </div>
        {motion && (
          <button type="button" aria-label={playLabel} onClick={() => (finished ? open(0, true) : setAuto(!auto))}>
            <Icon filled d={auto ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
          </button>
        )}
        <button type="button" className={styles.next} disabled={last} onClick={() => open(index + 1)}>
          Next <Icon d="m9 18 6-6-6-6" />
        </button>
      </div>
    </section>
  );
}

function Icon({ d, filled = false }: { d: string; filled?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
