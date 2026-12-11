"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import face0 from "@/assets/moli/face0.webp";
import Reveal from "@/components/Reveal";
import { useInView } from "@/hooks/useInView";
import { EXPERT } from "@/lib/content";

/** Scene 07 — an incoming video call from a professional connects as you arrive. */
export default function ExpertScene() {
  const phoneRef = useRef(null);
  const inView = useInView(phoneRef, { threshold: 0.45 });
  const [live, setLive] = useState(false);
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const t = setTimeout(() => setLive(true), 2600);
    return () => clearTimeout(t);
  }, [inView]);

  useEffect(() => {
    if (!live) return undefined;
    const t = setInterval(() => setSecs((s) => (s + 1) % 3600), 1000);
    return () => clearInterval(t);
  }, [live]);

  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  const c = EXPERT.caller;
  const k = EXPERT.ticket;

  return (
    <section id="expert" className="expert">
      <div className="wrap expert__grid">
        <div className="expert__copy">
          <Reveal fx="left">
            <p className="kicker kicker--light">
              <span className="kicker__no">SCENE 07</span>
              Мэргэжилтэн
            </p>
            <h2 className="h2">
              {EXPERT.title[0]} <span className="hl-yellow">{EXPERT.title[1]}</span>
            </h2>
            <p className="lead">{EXPERT.lead}</p>
          </Reveal>
          <Reveal fx="up" delay={120}>
            <ol className="steps">
              {EXPERT.steps.map((s, i) => (
                <li key={s}>
                  <b>{i + 1}</b>
                  {s}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal fx="up" delay={220} className="ticket">
            <p className="ticket__row">
              <span aria-hidden="true">📅</span>
              {k.day}
            </p>
            <p className="ticket__row">
              <span aria-hidden="true">⏰</span>
              {k.time}
            </p>
            <p className="ticket__price">{k.price}</p>
            <div className="ticket__foot">
              <span className="ticket__book">Book now</span>
              <small>{k.note}</small>
            </div>
          </Reveal>
        </div>

        <div className="phone-wrap" ref={phoneRef}>
          <div className={`phone${live ? " is-live" : ""}${inView ? " is-in" : ""}`} aria-hidden="true">
            <div className="phone__notch" />
            <div className="phone__screen">
              <div className="phone__top">
                <span className="phone__badge">{live ? "● LIVE" : "Видео дуудлага…"}</span>
                <span className="phone__time">{live ? `${mm}:${ss}` : ""}</span>
              </div>
              <div className="phone__caller">
                <span className="phone__pulse" />
                <span className="phone__pulse phone__pulse--2" />
                <span className="phone__avatar">{c.initial}</span>
              </div>
              <p className="phone__name">{c.name}</p>
              <p className="phone__job">{c.job}</p>
              <div className="phone__self">
                <Image src={face0} alt="" width={64} height={54} />
              </div>
              <div className="phone__actions">
                <span className="phone__btn phone__btn--mute">🎤</span>
                <span className="phone__btn phone__btn--cam">📷</span>
                <span className={`phone__btn ${live ? "phone__btn--end" : "phone__btn--answer"}`}>{live ? "✕" : "✆"}</span>
              </div>
            </div>
          </div>
          <span className="phone-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
