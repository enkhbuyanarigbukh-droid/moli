"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import pose0 from "@/assets/moli/pose0.webp";
import { useIntroDone } from "@/hooks/useIntroDone";
import { prefersCalm, useMotionOK } from "@/hooks/useReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { HERO, SITE_URL } from "@/lib/content";

/** Scene 01 — the opening shot after the titles. */
export default function Hero() {
  const on = useIntroDone();
  const motion = useMotionOK();
  const ref = useRef(null);
  const innerRef = useRef(null);
  const visualRef = useRef(null);

  // Camera pulls away as the first scene scrolls off.
  useScrollProgress(
    ref,
    (p) => {
      innerRef.current?.style.setProperty("--p", p.toFixed(4));
    },
    "exit",
    motion
  );

  // Depth: layers drift with the pointer on computers (not on touch screens).
  useEffect(() => {
    const el = visualRef.current;
    const host = ref.current;
    if (!el || !host) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (prefersCalm()) return undefined;
    let raf = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    };
    const onMove = (e) => {
      const r = host.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    host.addEventListener("pointermove", onMove);
    return () => {
      host.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="hero" className={`hero${on ? " is-on" : ""}`} ref={ref}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__inner" ref={innerRef}>
        <div className="hero__copy">
          <p className="kicker">
            <span className="kicker__no">SCENE 01</span>
            {HERO.kicker}
          </p>
          <h1 className="hero__title">
            {HERO.lines.map((line, i) => (
              <span className="line" key={line}>
                <span className={`line__in${i === HERO.accentLine ? " grad" : ""}`} style={{ "--d": i }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero__lead">{HERO.lead}</p>
          <div className="hero__cta">
            <a className="btn btn--glow" href={SITE_URL} target="_blank" rel="noopener noreferrer">
              Moli-г туршиж үзэх <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="#question">
              <span className="play" aria-hidden="true" />
              Үргэлжлүүлэн үзэх
            </a>
          </div>
          <ul className="hero__chips">
            {HERO.chips.map((c) => (
              <li key={c.t}>
                <b>{c.n}</b>
                <span>{c.t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" ref={visualRef} aria-hidden="true">
          <div className="layer" style={{ "--z": 0.25 }}>
            <div className="orbit orbit--a" />
            <div className="orbit orbit--b" />
          </div>
          <div className="layer" style={{ "--z": 0.55 }}>
            <div className="hero__blob" />
          </div>
          <div className="layer hero__moli" style={{ "--z": 1 }}>
            <div className="hero__moli-in">
              <Image src={pose0} alt="" loading="eager" sizes="(max-width: 860px) 60vw, 420px" />
            </div>
          </div>
          <div className="layer" style={{ "--z": 1.7 }}>
            <div className="fcard fcard--a">
              <span className="fcard__ic" style={{ background: "#7B4DFF" }}>🎯</span>
              <div>
                <small>Holland тест</small>
                <b>Судлаач тип</b>
                <i>
                  <em />
                </i>
              </div>
            </div>
            <div className="fcard fcard--b">
              <span className="fcard__ic" style={{ background: "#E5486A" }}>📹</span>
              <div>
                <small>Мэргэжилтэн</small>
                <b>Лхагва 14:00</b>
              </div>
            </div>
            <div className="fcard fcard--c">
              <span className="fcard__ic" style={{ background: "#FFB21C" }}>🔥</span>
              <div>
                <small>Дадал</small>
                <b>7 хоног дараалан</b>
              </div>
            </div>
            <span className="spark spark--1">✦</span>
            <span className="spark spark--2">✦</span>
            <span className="spark spark--3">●</span>
          </div>
        </div>
      </div>

      <a className="scrollcue" href="#question" aria-label="Дараагийн хэсэг рүү">
        <span>Доош гүйлгэ</span>
        <i />
      </a>
    </section>
  );
}
