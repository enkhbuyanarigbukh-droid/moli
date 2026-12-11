"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

/**
 * Wraps content that should arrive as it scrolls into view.
 * fx: "up" | "left" | "right" | "zoom" | "flip" | "mask"
 */
export default function Reveal({ as: Tag = "div", fx = "up", delay = 0, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <Tag
      ref={ref}
      className={`rv rv--${fx}${inView ? " is-in" : ""}${className ? ` ${className}` : ""}`}
      style={{ "--delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
