"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import face0 from "@/assets/moli/face0.webp";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useMotionOK } from "@/hooks/useReducedMotion";
import { ZONES } from "@/lib/content";

/** Scene 05 — scroll down, travel sideways: one journey from grade 1 to grade 12. */
export default function JourneyScene() {
  const live = useMotionOK();
  const ref = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const riderRef = useRef(null);
  const gradeRef = useRef(null);
  const ticks = useRef([]);
  const panels = useRef([]);
  const dist = useRef(0);

  // The section is as tall as the sideways distance, so scrolling feels 1:1.
  useEffect(() => {
    const sec = ref.current;
    const track = trackRef.current;
    if (!sec || !track) return undefined;
    if (!live) {
      sec.style.height = "";
      track.style.transform = "";
      return undefined;
    }
    const size = () => {
      dist.current = Math.max(0, track.scrollWidth - window.innerWidth);
      sec.style.height = `${dist.current + window.innerHeight}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(track);
    window.addEventListener("resize", size);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", size);
    };
  }, [live]);

  useScrollProgress(
    ref,
    (p) => {
      if (!trackRef.current) return;
      const x = -p * dist.current;
      trackRef.current.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (riderRef.current) riderRef.current.style.left = `${(p * 100).toFixed(2)}%`;
      const grade = 1 + Math.round(p * 11);
      if (gradeRef.current) gradeRef.current.textContent = `${grade}-р анги`;
      ticks.current.forEach((t, i) => t && t.classList.toggle("is-on", i < grade));
      const vw = window.innerWidth;
      panels.current.forEach((el) => {
        if (!el) return;
        const c = el.offsetLeft + el.offsetWidth / 2 + x - vw / 2;
        el.style.setProperty("--off", Math.max(-1.5, Math.min(1.5, c / vw)).toFixed(3));
      });
    },
    "pin",
    live
  );

  return (
    <section id="journey" className={`journey${live ? " is-live" : ""}`} ref={ref}>
      <div className="journey__sticky">
        <div className="journey__track" ref={trackRef}>
          <article className="jpanel jpanel--intro">
            <p className="kicker">
              <span className="kicker__no">SCENE 05</span>
              Шийдэл
            </p>
            <h2 className="h2">
              <span className="nw">1-р ангиас</span> <span className="nw">12-р анги</span> хүртэл <span className="grad">нэг аялал</span>
            </h2>
            <p className="lead">Бүртгүүлэхдээ ангиа сонгоход Moli насанд тохирсон ертөнцийг нээж, жил ирэх тусам хамт өснө.</p>
            <p className="jpanel__hint" aria-hidden="true">
              Гүйлгээд аялаарай <span>→</span>
            </p>
          </article>

          {ZONES.map((z, i) => (
            <article
              key={z.key}
              className={`jpanel jzone jzone--${z.key}`}
              ref={(el) => {
                panels.current[i] = el;
              }}
            >
              <div className="jzone__copy">
                <p className="jzone__grades">
                  {z.grades}
                  <small>-р анги</small>
                </p>
                <h3>{z.name}</h3>
                <p className="jzone__mood">{z.mood}</p>
                <ul>
                  {z.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
              <div className="jzone__art" aria-hidden="true">
                <Image src={z.img} alt="" sizes="(max-width: 860px) 45vw, 340px" />
              </div>
            </article>
          ))}

          <article className="jpanel jpanel--outro">
            <p className="jpanel__big">
              Нэг платформ.
              <br />
              12 жил.
              <br />
              <span className="grad">Олон боломж.</span>
            </p>
          </article>
        </div>

        <div className="road" aria-hidden="true">
          <span className="road__label">
            <b ref={gradeRef}>1-р анги</b>
          </span>
          <div className="road__line">
            <span className="road__fill" ref={fillRef} />
            {Array.from({ length: 12 }, (_, i) => (
              <i
                key={i}
                style={{ left: `${(i / 11) * 100}%` }}
                ref={(el) => {
                  ticks.current[i] = el;
                }}
              />
            ))}
            <span className="road__rider" ref={riderRef}>
              <Image src={face0} alt="" width={40} height={34} />
            </span>
          </div>
          <span className="road__end">12</span>
        </div>
      </div>
    </section>
  );
}
