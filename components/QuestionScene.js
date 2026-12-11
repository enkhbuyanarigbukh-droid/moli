"use client";

import Image from "next/image";
import { useRef } from "react";
import pose2 from "@/assets/moli/pose2.webp";
import { easeOut, range, useScrollProgress } from "@/hooks/useScrollProgress";
import { useMotionOK } from "@/hooks/useReducedMotion";
import { QUESTION } from "@/lib/content";

// Where the thought bubbles float: desktop x/y, then phone x/y (percent of the screen).
const SPOTS = [
  [12, 22, 5, 12],
  [80, 16, 62, 14],
  [87, 40, 55, 68],
  [7, 60, 4, 66],
  [23, 80, 14, 78],
  [40, 11, 22, 24],
];

/** Scene 02 — the question every student hears, lit word by word as you scroll. */
export default function QuestionScene() {
  const live = useMotionOK();
  const ref = useRef(null);
  const stageRef = useRef(null);
  const words = useRef([]);
  const bubbles = useRef([]);
  const outroRef = useRef(null);
  const moliRef = useRef(null);

  useScrollProgress(
    ref,
    (p) => {
      if (!stageRef.current) return;
      stageRef.current.style.setProperty("--p", p.toFixed(4));
      words.current.forEach((el, i) => {
        if (!el) return;
        const t = easeOut(range(p, 0.05 + i * 0.07, 0.17 + i * 0.07));
        el.style.opacity = (0.1 + 0.9 * t).toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - t) * 0.4).toFixed(3)}em, 0)`;
        el.style.filter = t > 0.99 ? "none" : `blur(${((1 - t) * 10).toFixed(1)}px)`;
      });
      bubbles.current.forEach((el, i) => {
        if (!el) return;
        const t = easeOut(range(p, 0.52 + i * 0.045, 0.6 + i * 0.045));
        el.style.opacity = t.toFixed(3);
        el.style.setProperty("--t", t.toFixed(3));
      });
      const m = easeOut(range(p, 0.15, 0.5));
      moliRef.current?.style.setProperty("--t", m.toFixed(3));
      const o = easeOut(range(p, 0.84, 0.94));
      if (outroRef.current) {
        outroRef.current.style.opacity = o.toFixed(3);
        outroRef.current.style.transform = `translate3d(0, ${((1 - o) * 24).toFixed(1)}px, 0)`;
      }
    },
    "pin",
    live
  );

  return (
    <section id="question" className={`qscene${live ? " is-live" : ""}`} ref={ref}>
      <div className="qscene__sticky" ref={stageRef}>
        <div className="qscene__spot" aria-hidden="true" />
        <p className="kicker kicker--center">
          <span className="kicker__no">SCENE 02</span>
          Асуулт
        </p>

        <h2 className="qscene__q">
          {QUESTION.words.map((w, i) => (
            <span
              key={w + i}
              className={`qword${QUESTION.accent.includes(i) ? " grad" : ""}`}
              ref={(el) => {
                words.current[i] = el;
              }}
            >
              {w}
            </span>
          ))}
        </h2>

        <div className="qscene__bubbles" aria-hidden="true">
          {QUESTION.bubbles.map((b, i) => (
            <span
              key={b}
              className="bubble"
              style={{ "--x": `${SPOTS[i][0]}%`, "--y": `${SPOTS[i][1]}%`, "--mx": `${SPOTS[i][2]}%`, "--my": `${SPOTS[i][3]}%`, "--k": i }}
              ref={(el) => {
                bubbles.current[i] = el;
              }}
            >
              {b}
            </span>
          ))}
        </div>

        <p className="qscene__outro" ref={outroRef}>
          {QUESTION.outro}
        </p>

        <div className="qscene__moli" ref={moliRef} aria-hidden="true">
          <Image src={pose2} alt="" sizes="200px" />
        </div>
      </div>
    </section>
  );
}
