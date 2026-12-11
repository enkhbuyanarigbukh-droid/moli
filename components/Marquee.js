"use client";

import { useEffect, useRef } from "react";
import { prefersCalm } from "@/hooks/useReducedMotion";
import { MARQUEE } from "@/lib/content";

/** Two ribbons of words that lean with your scrolling speed. */
export default function Marquee() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersCalm()) return undefined;
    let near = false;
    let last = window.scrollY;
    let skew = 0;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      const v = y - last;
      last = y;
      skew += (Math.max(-12, Math.min(12, v * 0.35)) - skew) * 0.12;
      el.style.setProperty("--skew", `${skew.toFixed(2)}deg`);
      raf = near || Math.abs(skew) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near && !raf) {
        last = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const row = (reverse) => (
    <div className={`marquee__row${reverse ? " marquee__row--rev" : ""}`} aria-hidden={reverse ? "true" : undefined}>
      {[0, 1].map((copy) => (
        <div className="marquee__track" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
          {MARQUEE.map((w, i) => (
            <span key={w} className={i % 2 ? "outline" : undefined}>
              {w}
              <em aria-hidden="true">✦</em>
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div className="marquee" ref={ref}>
      {row(false)}
      {row(true)}
    </div>
  );
}
