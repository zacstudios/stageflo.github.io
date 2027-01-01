"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./guideVideo.module.css";
import type { GuideVideo as Video } from "./videos";

const never = () => () => {};

/** The guide's tutorial. Nothing is loaded from YouTube until someone presses play. */
export default function GuideVideo({ video, cover }: { video: Video; cover: string }) {
  const [playing, setPlaying] = useState(false);
  // The pages are built ahead of time, so the visitor's clock decides whether the video is public yet.
  const isPublic = useSyncExternalStore(
    never,
    () => !video.from || Date.now() >= Date.parse(video.from),
    () => !video.from,
  );
  if (!isPublic) return null;

  return (
    <section className={styles.video} aria-label="Video">
      <h2>Watch the video</h2>
      <div className={styles.frame}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" aria-label={`Play video: ${video.title}, ${video.length}`} onClick={() => setPlaying(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover} alt="" width={1280} height={720} loading="lazy" />
            <span className={styles.play} aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className={styles.length} aria-hidden="true">{video.length}</span>
          </button>
        )}
      </div>
      <p>
        Plays from YouTube. <a href={`https://youtu.be/${video.id}`} target="_blank" rel="noopener noreferrer">Open it there ↗</a>
      </p>
    </section>
  );
}
