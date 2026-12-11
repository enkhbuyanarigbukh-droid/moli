"use client";

import { useRef } from "react";
import { easeOut, range, useScrollProgress } from "@/hooks/useScrollProgress";
import { useMotionOK } from "@/hooks/useReducedMotion";
import { STATS, STATS_SOURCE } from "@/lib/content";

const R = 88;
const C = 2 * Math.PI * R;

/** Scene 03 — three numbers, one per shot, counted and drawn by your scroll. */
export default function StatsScene() {
  const live = useMotionOK();
  const ref = useRef(null);
  const slides = useRef([]);
  const nums = useRef([]);
  const arcs = useRef([]);
  const dots = useRef([]);

  useScrollProgress(
    ref,
    (p) => {
      const n = STATS.length;
      STATS.forEach((s, i) => {
        const local = range(p, i / n, (i + 1) / n);
        const grow = easeOut(range(local, 0.05, 0.5));
        const fadeIn = i === 0 ? 1 : easeOut(range(local, 0, 0.14));
        const fadeOut = i === n - 1 ? 1 : 1 - easeOut(range(local, 0.86, 1));
        const vis = Math.min(fadeIn, fadeOut);
        const slide = slides.current[i];
        if (slide) {
          const y = local < 0.5 ? (1 - fadeIn) * 60 : -(1 - fadeOut) * 60;
          slide.style.opacity = vis.toFixed(3);
          slide.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(0.94 + 0.06 * vis).toFixed(3)})`;
          slide.style.visibility = vis < 0.01 ? "hidden" : "visible";
        }
        if (nums.current[i]) nums.current[i].textContent = (s.value * grow).toFixed(s.decimals);
        if (arcs.current[i]) arcs.current[i].style.strokeDashoffset = (C - (C * s.value * grow) / 100).toFixed(1);
        if (dots.current[i]) dots.current[i].classList.toggle("is-on", p >= i / n - 0.001);
      });
    },
    "pin",
    live
  );

  return (
    <section id="numbers" className={`stats${live ? " is-live" : ""}`} ref={ref}>
      <div className="stats__sticky">
        <div className="stats__head">
          <p className="kicker">
            <span className="kicker__no">SCENE 03</span>
            Тоо баримт
          </p>
          <h2 className="stats__title">
            Үр дүн нь <span className="grad">ажлын байранд</span> илэрдэг
          </h2>
        </div>

        <div className="stats__stage">
          {STATS.map((s, i) => (
            <figure
              className="stat"
              key={s.pre}
              style={{ "--c": s.color }}
              ref={(el) => {
                slides.current[i] = el;
              }}
            >
              <p className="stat__pre" aria-hidden="true">
                {s.pre}
              </p>
              <div className="stat__ring" aria-hidden="true">
                <svg viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r={R} className="stat__track" />
                  <circle
                    cx="100"
                    cy="100"
                    r={R}
                    className="stat__arc"
                    strokeDasharray={C.toFixed(1)}
                    strokeDashoffset={(C - (C * s.value) / 100).toFixed(1)}
                    ref={(el) => {
                      arcs.current[i] = el;
                    }}
                  />
                </svg>
                <p className="stat__num">
                  <span
                    ref={(el) => {
                      nums.current[i] = el;
                    }}
                  >
                    {s.value.toFixed(s.decimals)}
                  </span>
                  <small>%</small>
                </p>
              </div>
              <figcaption>
                <span className="sr-only">
                  {s.pre} {s.value}%{" "}
                </span>
                {s.text}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="stats__dots" aria-hidden="true">
          {STATS.map((s, i) => (
            <i
              key={s.pre}
              ref={(el) => {
                dots.current[i] = el;
              }}
            />
          ))}
        </div>
        <p className="stats__src">{STATS_SOURCE}</p>
      </div>
    </section>
  );
}
