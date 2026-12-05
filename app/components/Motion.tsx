"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Page-wide motion: inertial scrolling (Lenis) and scroll reveals for [data-reveal].
 * Both stay off when the visitor prefers reduced motion.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("js");

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let io: IntersectionObserver | null = null;
    if (reduce) {
      targets.forEach((el) => el.classList.add("is-in"));
    } else {
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io?.unobserve(e.target); }
        }
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.01 });
      targets.forEach((el) => io!.observe(el));
    }

    let lenis: Lenis | null = null;
    let raf = 0;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -72 } });
      (window as Window & { __lenis?: Lenis }).__lenis = lenis;
      const tick = (time: number) => { lenis!.raf(time); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }

    const header = document.querySelector<HTMLElement>(".nav");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
      lenis?.destroy();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
