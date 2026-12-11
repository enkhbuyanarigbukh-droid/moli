"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import pose7 from "@/assets/moli/pose7.webp";
import { useInView } from "@/hooks/useInView";
import { prefersCalm } from "@/hooks/useReducedMotion";
import { INTRO_REPLAY_EVENT } from "@/hooks/useIntroDone";
import { SITE_URL } from "@/lib/content";

const COLORS = ["#FFC93C", "#FF8FA3", "#B79CFF", "#7B4DFF", "#8FE3D3"];

/** Scene 09 — "THE END"… no, the beginning. */
export default function Finale() {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.45 });
  const [step, setStep] = useState(0); // 0 hidden · 1 THE END · 2 crossed out · 3 the beginning
  const [bits, setBits] = useState([]);

  useEffect(() => {
    if (!inView) return undefined;
    if (prefersCalm()) {
      setStep(3);
      return undefined;
    }
    setBits(
      Array.from({ length: 64 }, (_, i) => {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
        const d = 180 + Math.random() * 380;
        return {
          key: i,
          x: `${Math.cos(a) * d}px`,
          y: `${Math.sin(a) * d}px`,
          r: `${Math.random() * 900 - 450}deg`,
          bg: COLORS[i % COLORS.length],
          delay: `${Math.random() * 0.2}s`,
        };
      })
    );
    setStep(1);
    const t1 = setTimeout(() => setStep(2), 1250);
    const t2 = setTimeout(() => setStep(3), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView]);

  const replay = () => window.dispatchEvent(new Event(INTRO_REPLAY_EVENT));

  return (
    <section id="finale" className={`finale step-${step}`} ref={ref}>
      <div className="finale__glow" aria-hidden="true" />
      <div className="finale__inner">
        <p className="kicker kicker--center">
          <span className="kicker__no">SCENE 09</span>
          Эхлэл
        </p>

        <p className="finale__end" aria-hidden="true">
          {"THE END".split("").map((c, i) => (
            <span key={i} style={{ "--i": i }}>
              {c === " " ? " " : c}
            </span>
          ))}
          <i className="finale__strike" />
        </p>

        <h2 className="finale__title">
          <span className="finale__no">…үгүй ээ.</span>
          <span className="finale__yes">
            Энэ бол зөвхөн <span className="grad">эхлэл.</span>
          </span>
        </h2>

        <div className="finale__cta">
          <a className="btn btn--glow btn--lg" href={SITE_URL} target="_blank" rel="noopener noreferrer">
            Moli-г туршиж үзэх <span aria-hidden="true">→</span>
          </a>
          <button type="button" className="btn btn--ghost" onClick={replay}>
            ↺ Нээлтийг дахин үзэх
          </button>
          <div className="finale__confetti" aria-hidden="true">
            {bits.map((b) => (
              <i key={b.key} style={{ "--x": b.x, "--y": b.y, "--r": b.r, background: b.bg, animationDelay: b.delay }} />
            ))}
          </div>
        </div>

        <div className="finale__moli" aria-hidden="true">
          <Image src={pose7} alt="" sizes="(max-width: 860px) 46vw, 300px" />
        </div>
      </div>
    </section>
  );
}
