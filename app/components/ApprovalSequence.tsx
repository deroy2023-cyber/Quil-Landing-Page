"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type Stage = { label: string; caption: string; art: ReactNode };

/**
 * A tall track whose inner panel stays pinned while the visitor scrolls through it.
 * Scroll position picks the stage; the stage labels can also be clicked.
 */
export default function ApprovalSequence({ stages, backdrop }: { stages: Stage[]; backdrop: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = track.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
      track.style.setProperty("--seq", p.toFixed(4));
      setActive(Math.min(stages.length - 1, Math.floor(p * stages.length * 0.999)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [stages.length]);

  const jump = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const travel = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY + travel * ((i + 0.5) / stages.length);
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div ref={trackRef} className="seq-track" style={{ height: `${stages.length * 85 + 40}vh` }}>
      <div className="seq-pin">
        <div className="seq-panel">
          {backdrop}
          <ol className="seq-labels">
            {stages.map((s, i) => (
              <li key={s.label}>
                <button className={i === active ? "is-active" : ""} aria-current={i === active ? "step" : undefined} onClick={() => jump(i)}>
                  <sup>{i + 1}</sup>{s.label}
                </button>
              </li>
            ))}
          </ol>
          <div className="glass seq-window">
            <div className="glass-bar"><span className="glass-dot" /><span className="glass-tab">proposal /</span><span className="glass-plus">+</span></div>
            <div className="seq-stage">
              {stages.map((s, i) => (
                <div key={s.label} className={`seq-art${i === active ? " is-active" : ""}${i < active ? " is-past" : ""}`} aria-hidden={i !== active}>{s.art}</div>
              ))}
            </div>
          </div>
          <p className="seq-caption" aria-live="polite">{stages[active].caption}</p>
          <div className="seq-progress" aria-hidden="true"><span /></div>
        </div>
      </div>
    </div>
  );
}
