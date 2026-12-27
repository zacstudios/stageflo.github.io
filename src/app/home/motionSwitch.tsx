"use client";

import { setPlaying, usePlaying } from "./motion";
import styles from "./home.module.css";

export function MotionSwitch() {
  const on = usePlaying();
  return (
    <button
      type="button"
      className={`${styles.key} ${styles.motionSwitch}`}
      onPointerDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.stopPropagation();
      }}
      aria-label={on ? "Pause animations" : "Play animations"}
      onClick={() => setPlaying(!on)}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={on ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
      </svg>
    </button>
  );
}
