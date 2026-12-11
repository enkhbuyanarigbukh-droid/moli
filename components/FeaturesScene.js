"use client";

import { useCallback } from "react";
import Reveal from "@/components/Reveal";
import { FEATURES } from "@/lib/content";

/** Scene 06 — what's inside Moli. Cards tilt toward the pointer on computers. */
export default function FeaturesScene() {
  const onMove = useCallback((e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  }, []);
  const onLeave = useCallback((e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }, []);

  return (
    <section id="features" className="features">
      <div className="wrap">
        <Reveal fx="left">
          <p className="kicker">
            <span className="kicker__no">SCENE 06</span>
            Боломжууд
          </p>
          <h2 className="h2">
            Moli-д юу <span className="grad">байдаг вэ?</span>
          </h2>
        </Reveal>

        <div className="features__grid">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} fx="flip" delay={(i % 3) * 110} className="fcell">
              <article className="feat" onPointerMove={onMove} onPointerLeave={onLeave}>
                <span className="feat__ic" aria-hidden="true">
                  {f.icon}
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
