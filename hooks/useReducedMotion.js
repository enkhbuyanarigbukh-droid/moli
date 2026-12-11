"use client";

import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** true right now if the visitor asked their device for less motion (safe to call in event handlers). */
export function prefersCalm() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

/**
 * false on the server and on the first render, then true once we know the
 * visitor is fine with motion. Scroll-driven scenes switch on only when true,
 * so everyone else gets a calm, fully readable page.
 */
export function useMotionOK() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) {
      setOk(true);
      return undefined;
    }
    const mq = window.matchMedia(QUERY);
    const update = () => setOk(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return ok;
}
