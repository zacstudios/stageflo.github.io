"use client";

import { type RefObject, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/* One switch for all movement on the page. Starts off for people who ask for less motion. */
let playing: boolean | null = null;
let round = 1; // goes up with every pause or play, which gives the demos back their own movement
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const read = () => (playing ??= !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const readOnServer = () => false;

const readRound = () => round;

/** Pauses or plays everything that moves on the page. */
export function setPlaying(on: boolean) {
  playing = on;
  round += 1;
  listeners.forEach((listener) => listener());
}

export const usePlaying = () => useSyncExternalStore(subscribe, read, readOnServer);

/** Calls `step` with 0, 1, 2… while the element is on screen, until someone uses it themselves. */
export function useAutoplay(ref: RefObject<HTMLElement | null>, step: (n: number) => void, every: number) {
  const on = usePlaying();
  const [visible, setVisible] = useState(false);
  const now = useSyncExternalStore(subscribe, readRound, readRound);
  const [taken, setTaken] = useState(0);
  const count = useRef(0);
  const latest = useRef(step);

  useEffect(() => {
    latest.current = step;
  });

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  const active = on && visible && taken !== now;
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => latest.current(count.current++), every);
    return () => window.clearInterval(id);
  }, [active, every]);

  return { active, takeOver: useCallback(() => setTaken(round), []) };
}

/** Splits into whole letters, so Malayalam vowel signs never appear on their own. */
const letters = (text: string, lang: string) =>
  typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter(lang).segment(text), (part) => part.segment)
    : Array.from(text);

/** Text that types itself in after `start()`, and is simply there when the page is paused. */
export function useTyped(text: string, lang: string, speed = 55) {
  const on = usePlaying();
  const [typed, setTyped] = useState(Infinity);
  const parts = letters(text, lang);
  const done = !on || typed >= parts.length;

  useEffect(() => {
    if (done) return;
    const id = window.setTimeout(() => setTyped((n) => n + 1), speed);
    return () => window.clearTimeout(id);
  }, [done, typed, speed]);

  return { shown: done ? text : parts.slice(0, typed).join(""), done, start: () => setTyped(0) };
}
