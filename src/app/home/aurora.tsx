"use client";

import { useEffect, useRef } from "react";
import { usePlaying } from "./motion";

export type Palette = readonly [Rgb, Rgb, Rgb];
type Rgb = readonly [number, number, number];

export const PALETTES = {
  Aurora: [[40, 200, 150], [96, 80, 235], [170, 220, 90]],
  Liquid: [[240, 90, 30], [250, 185, 50], [190, 25, 45]],
  Nebula: [[70, 90, 235], [205, 60, 190], [60, 190, 225]],
} as const satisfies Record<string, Palette>;

const W = 128;
const H = 72;

/** Moving light behind the words. Small canvas, scaled up by CSS; still when the page is paused. */
export default function Aurora({ palette }: { palette: Palette }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const playing = usePlaying();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const image = ctx.createImageData(W, H);
    let frame = 0;
    let last = -100;
    let visible = false;

    const paint = (t: number) => {
      const data = image.data;
      for (let x = 0; x < W; x += 1) {
        const u = x / W;
        const bands = palette.map((color, i) => ({
          color,
          y: 0.34 + i * 0.13 + 0.12 * Math.sin(u * (4 + i) + t * (0.35 + i * 0.1) + i * 2.1) + 0.05 * Math.sin(u * 11 - t * 0.5 + i),
          glow: 0.5 + 0.35 * Math.sin(u * (7 + i * 3) + t * 0.6 + i * 1.7) + 0.15 * Math.sin(u * 41 + t + i),
        }));
        for (let y = 0; y < H; y += 1) {
          const v = y / H;
          let r = 6, g = 7, b = 16;
          for (const band of bands) {
            const d = v - band.y;
            const fall = Math.exp(-(d * d) / (d < 0 ? 0.022 : 0.009)) * band.glow * 0.62;
            r += band.color[0] * fall;
            g += band.color[1] * fall;
            b += band.color[2] * fall;
          }
          const p = (y * W + x) * 4;
          data[p] = r;
          data[p + 1] = g;
          data[p + 2] = b;
          data[p + 3] = 255;
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const loop = (now: number) => {
      if (!visible) return;
      if (now - last > 40) {
        paint(now / 1000);
        last = now;
      }
      frame = requestAnimationFrame(loop);
    };

    paint(performance.now() / 1000);
    if (!playing) return;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    return () => {
      visible = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [palette, playing]);

  return <canvas ref={ref} width={W} height={H} aria-hidden="true" />;
}
