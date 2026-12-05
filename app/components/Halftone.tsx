"use client";

import { useEffect, useRef } from "react";

export type HalftoneVariant = "vortex" | "rays" | "rings" | "drift";

type Props = {
  variant: HalftoneVariant;
  /** Dot colours, brightest first. */
  palette: [string, string, string];
  /** Grid pitch in CSS pixels. */
  cell?: number;
  /** Resolve from a coarse pixel mosaic the first time it scrolls into view. */
  mosaic?: boolean;
  speed?: number;
  className?: string;
};

const MOSAIC_STEPS = [48, 24, 12, 6, 3];
const MOSAIC_STEP_MS = 120;

function field(variant: HalftoneVariant, x: number, y: number, aspect: number, t: number) {
  // x, y in 0..1; aspect = width / height
  const ax = x * aspect;
  switch (variant) {
    case "vortex": {
      const cx = 0.66 * aspect, cy = 0.46;
      const dx = ax - cx, dy = y - cy;
      const r = Math.hypot(dx, dy) + 0.0001;
      const ang = Math.atan2(dy, dx);
      const arms = 0.5 + 0.5 * Math.sin(ang * 2 + Math.log(r) * 5.2 - t * 0.42);
      const ripple = 0.5 + 0.5 * Math.sin(ax * 7 + Math.sin(y * 5 + t * 0.3) * 1.4 - t * 0.2);
      const eye = Math.min(1, r / 0.09);
      const fall = Math.max(0, 1 - r / (0.95 * Math.max(1, aspect * 0.62)));
      return (arms * 0.78 + ripple * 0.22) * eye * (0.25 + 0.75 * fall);
    }
    case "rays": {
      const bend = Math.sin(y * 2.4 + t * 0.35) * 0.9 + Math.sin(ax * 1.3 - t * 0.2) * 0.6;
      const ray = 0.5 + 0.5 * Math.sin(ax * 13 + bend + t * 0.15);
      const ray2 = 0.5 + 0.5 * Math.sin(ax * 5.3 - bend * 0.7 - t * 0.1);
      const top = Math.pow(1 - y, 1.35);
      return (ray * 0.65 + ray2 * 0.35) * (0.15 + 0.85 * top);
    }
    case "rings": {
      const dx = ax - 0.5 * aspect, dy = y - 1.05;
      const d = Math.hypot(dx * 0.8, dy);
      const band = 0.5 + 0.5 * Math.sin(d * 16 - t * 0.7);
      const glow = Math.max(0, 1 - Math.abs(d - 0.62) * 1.9);
      const horizon = 0.5 + 0.5 * Math.sin(y * 9 + Math.sin(ax * 2 + t * 0.3));
      return band * glow * 0.85 + horizon * 0.15 * glow;
    }
    case "drift":
    default: {
      const w1 = 0.5 + 0.5 * Math.sin(ax * 3.1 + Math.sin(y * 2.2 - t * 0.25) * 1.6 + t * 0.18);
      const w2 = 0.5 + 0.5 * Math.sin(y * 4.4 - ax * 1.2 + Math.sin(ax * 1.7 + t * 0.2) * 1.2);
      const v = w1 * w2;
      return v * v * 1.4;
    }
  }
}

export default function Halftone({ variant, palette, cell = 7, mosaic = false, speed = 1, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const buf = document.createElement("canvas");
    const bctx = buf.getContext("2d")!;
    const tiny = document.createElement("canvas");
    const tctx = tiny.getContext("2d")!;

    let w = 0, h = 0, dpr = 1;
    let raf = 0;
    let visible = false;
    let revealStart = mosaic && !reduce ? -1 : Number.POSITIVE_INFINITY; // -1: waiting for first view
    const start = performance.now() - Math.random() * 20000;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = buf.width = Math.round(w * dpr);
      canvas.height = buf.height = Math.round(h * dpr);
      if (!raf) draw(performance.now());
    };

    const paint = (t: number) => {
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
      const aspect = w / h;
      const paths = [new Path2D(), new Path2D(), new Path2D()];
      for (let j = 0; j < rows; j++) {
        const y = (j + 0.5) / rows;
        for (let i = 0; i < cols; i++) {
          const x = (i + 0.5) / cols;
          let v = field(variant, x, y, aspect, t);
          if (v <= 0.1) continue;
          if (v > 1) v = 1;
          const s = cell * Math.sqrt(v) * 0.92;
          if (s < 0.7) continue;
          const px = i * cell + (cell - s) / 2, py = j * cell + (cell - s) / 2;
          paths[v > 0.62 ? 0 : v > 0.32 ? 1 : 2].rect(px, py, s, s);
        }
      }
      for (let k = 2; k >= 0; k--) { bctx.fillStyle = palette[k]; bctx.fill(paths[k]); }
    };

    const draw = (now: number) => {
      const t = reduce ? 4 : ((now - start) / 1000) * speed;
      paint(t);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let step = -1;
      if (revealStart === -1) step = 0;
      else if (Number.isFinite(revealStart)) {
        step = Math.max(0, Math.floor((now - revealStart) / MOSAIC_STEP_MS));
        if (step >= MOSAIC_STEPS.length) { revealStart = Number.POSITIVE_INFINITY; step = -1; }
      }
      if (step >= 0) {
        const px = MOSAIC_STEPS[step] * dpr;
        tiny.width = Math.max(1, Math.ceil(canvas.width / px));
        tiny.height = Math.max(1, Math.ceil(canvas.height / px));
        tctx.imageSmoothingEnabled = true;
        tctx.drawImage(buf, 0, 0, tiny.width, tiny.height);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(tiny, 0, 0, tiny.width * px, tiny.height * px);
      } else {
        ctx.drawImage(buf, 0, 0);
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible && !reduce ? requestAnimationFrame(loop) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (revealStart === -1) revealStart = performance.now() + 150;
        if (reduce) draw(performance.now());
        else if (!raf) raf = requestAnimationFrame(loop);
      }
    }, { threshold: 0 });

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    io.observe(canvas);
    resize();

    return () => { cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect(); };
  }, [variant, palette, cell, mosaic, speed]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
