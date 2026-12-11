"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import face0 from "@/assets/moli/face0.webp";
import { INTRO_DONE_EVENT, INTRO_REPLAY_EVENT } from "@/hooks/useIntroDone";
import { TEAM } from "@/lib/content";

const PLAY_MS = 5000; // when the camera flies through the title
const LEAVE_MS = 1000; // length of the fly-through
const CONFETTI = ["#FFC93C", "#FF8FA3", "#B79CFF", "#7B4DFF", "#8FE3D3"];

function makeDust() {
  return Array.from({ length: 46 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: `${1 + Math.random() * 2.6}px`,
    delay: `${-Math.random() * 6}s`,
    dur: `${5 + Math.random() * 6}s`,
    key: i,
  }));
}

function makeConfetti() {
  return Array.from({ length: 56 }, (_, i) => {
    const a = Math.random() * Math.PI * 2;
    const d = 160 + Math.random() * 420;
    return {
      key: i,
      x: `${Math.cos(a) * d}px`,
      y: `${Math.sin(a) * d + 140 * Math.random()}px`,
      r: `${Math.random() * 720 - 360}deg`,
      bg: CONFETTI[i % CONFETTI.length],
      delay: `${3 + Math.random() * 0.25}s`,
    };
  });
}

/** The opening title sequence — plays once per visit, like the start of a film. */
export default function IntroSequence() {
  const [stage, setStage] = useState("idle"); // idle → playing → leaving → gone
  const [run, setRun] = useState(0);
  const [dust, setDust] = useState([]);
  const [confetti, setConfetti] = useState([]);
  const timers = useRef([]);
  const stageRef = useRef(null);
  const oRef = useRef(null);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const finish = useCallback(() => {
    clearTimers();
    const root = document.documentElement;
    root.dataset.intro = "done";
    try {
      sessionStorage.setItem("moli-intro", "1");
    } catch {
      /* private mode: the intro may play again next time, which is fine */
    }
    setStage("gone");
    window.dispatchEvent(new Event(INTRO_DONE_EVENT));
  }, []);

  const leave = useCallback(() => {
    clearTimers();
    // Fly the camera through the middle of the "O".
    const st = stageRef.current;
    const o = oRef.current;
    if (st && o) {
      const s = st.getBoundingClientRect();
      const r = o.getBoundingClientRect();
      st.style.transformOrigin = `${r.left - s.left + r.width / 2}px ${r.top - s.top + r.height * 0.52}px`;
    }
    setStage("leaving");
    timers.current.push(setTimeout(finish, LEAVE_MS));
  }, [finish]);

  const play = useCallback(() => {
    clearTimers();
    setDust(makeDust());
    setConfetti(makeConfetti());
    setRun((n) => n + 1);
    setStage("playing");
    timers.current.push(setTimeout(leave, PLAY_MS));
  }, [leave]);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === "playing") play();
    else setStage("gone");

    const onReplay = () => {
      window.scrollTo(0, 0);
      root.dataset.intro = "playing";
      play();
    };
    window.addEventListener(INTRO_REPLAY_EVENT, onReplay);
    return () => {
      window.removeEventListener(INTRO_REPLAY_EVENT, onReplay);
      clearTimers();
    };
  }, [play]);

  useEffect(() => {
    if (stage !== "playing") return undefined;
    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") leave();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, leave]);

  if (stage === "gone") return null;

  const cls = ["intro", stage === "playing" || stage === "leaving" ? "is-run" : "", stage === "leaving" ? "is-leave" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} role="presentation" key={run}>
      <div className="intro__bg" />
      <div className="intro__rays" />
      <div className="intro__leak" />
      <div className="intro__dust" aria-hidden="true">
        {dust.map((d) => (
          <i key={d.key} style={{ left: d.left, top: d.top, width: d.size, height: d.size, animationDelay: d.delay, animationDuration: d.dur }} />
        ))}
      </div>

      <p className="intro__pre" aria-hidden="true">
        <span>MOLI TEAM PRESENTS</span>
        <b>{TEAM.map((m) => m.name).join(" · ")}</b>
      </p>

      <div className="intro__flash" aria-hidden="true" />

      <div className="intro__stage" ref={stageRef}>
        <span className="intro__burst" aria-hidden="true" />
        <Image className="intro__face" src={face0} alt="" loading="eager" />
        <h2 className="intro__title" aria-label="MOLI">
          {"MOLI".split("").map((c, i) => (
            <span key={c + i} ref={i === 1 ? oRef : undefined} style={{ "--i": i }} aria-hidden="true">
              {c}
            </span>
          ))}
        </h2>
        <p className="intro__sub">ТӨСӨЛ</p>
        <p className="intro__tag">Ирээдүйгээ мэдлэгтэйгээр сонго</p>
      </div>

      <div className="intro__confetti" aria-hidden="true">
        {confetti.map((c) => (
          <i key={c.key} style={{ "--x": c.x, "--y": c.y, "--r": c.r, background: c.bg, animationDelay: c.delay }} />
        ))}
      </div>

      <div className="intro__bar intro__bar--t" aria-hidden="true" />
      <div className="intro__bar intro__bar--b" aria-hidden="true" />
      <button type="button" className="intro__skip" onClick={leave}>
        Алгасах <span aria-hidden="true">⏭</span>
      </button>
    </div>
  );
}
