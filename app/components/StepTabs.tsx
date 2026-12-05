"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type Step = { title: string; body: string; art: ReactNode; ms?: number };

const STEP_MS = 7200;

/**
 * Tabs that advance on their own while in view, with a filling progress bar on the
 * active one. Hovering or focusing the list pauses; clicking a tab jumps to it.
 */
export default function StepTabs({ steps, visual, intro }: { steps: Step[]; visual?: ReactNode; intro?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`steps${inView ? " is-running" : ""}`} style={{ ["--step-ms" as string]: `${STEP_MS}ms` }}>
      <div className="steps-side">
      {intro}
      <div className="steps-list" role="tablist" aria-label="How Quil works">
        {steps.map((s, i) => (
          <button
            key={s.title}
            role="tab"
            id={`step-tab-${i}`}
            aria-selected={i === active}
            aria-controls="step-panel"
            className="step-tab"
            onClick={() => setActive(i)}
          >
            <span className="step-bar" aria-hidden="true">
              {i === active && <span className="step-bar-fill" style={s.ms ? { ["--step-ms" as string]: `${s.ms}ms` } : undefined} onAnimationEnd={() => setActive((a) => (a + 1) % steps.length)} />}
            </span>
            <span className="step-title"><span className="step-num">{String(i + 1).padStart(2, "0")}</span>{s.title}</span>
            <span className="step-body"><span>{s.body}</span></span>
          </button>
        ))}
      </div>
      </div>
      <div className="steps-visual" id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} data-step={active}>
        {visual}
        <div className="steps-stage">
          {steps.map((s, i) => (
            <div key={s.title} className={`steps-art${i === active ? " is-active" : ""}`} aria-hidden={i !== active}>{s.art}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
