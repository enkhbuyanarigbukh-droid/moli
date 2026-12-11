"use client";

import { useEffect, useState } from "react";

/** true once the element has scrolled into view (and stays true). */
export function useInView(ref, { threshold = 0.2, rootMargin = "0px 0px -8% 0px" } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, inView, threshold, rootMargin]);

  return inView;
}
