"use client";

import { useEffect, useRef } from "react";

/**
 * Calls `onProgress(p, rect)` with a 0–1 value while `ref` is near the screen.
 *
 * mode "pin":     0 when the section's top reaches the top of the screen,
 *                 1 when its bottom reaches the bottom (for sticky scenes).
 * mode "exit":    0 while the section's top is at the top of the screen,
 *                 1 when the section has scrolled fully away (for the first scene).
 * mode "through": 0 when the section enters at the bottom,
 *                 1 when it has left at the top.
 *
 * Work is done once per animation frame, and only while the section is close
 * to the viewport, so long pages stay smooth on phones. Pass enabled=false to
 * switch the scene off (for visitors who prefer less motion).
 */
export function useScrollProgress(ref, onProgress, mode = "pin", enabled = true) {
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;
    let raf = 0;
    let near = false;

    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p;
      if (mode === "pin") {
        const total = r.height - vh;
        p = total > 0 ? -r.top / total : r.top < 0 ? 1 : 0;
      } else if (mode === "exit") {
        p = -r.top / r.height;
      } else {
        p = (vh - r.top) / (vh + r.height);
      }
      cb.current(Math.min(1, Math.max(0, p)), r);
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const onScroll = () => {
      if (near) request();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        request(); // one last measure on leaving, so the scene settles at 0 or 1
      },
      { rootMargin: "25% 0px 25% 0px" }
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", request);
    request();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", request);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, mode, enabled]);
}

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Maps p from [a, b] to [0, 1]. */
export const range = (p, a, b) => clamp01((p - a) / (b - a));
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
