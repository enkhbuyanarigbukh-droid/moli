"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import face0 from "@/assets/moli/face0.webp";
import { useIntroDone } from "@/hooks/useIntroDone";
import { SCENES, SITE_URL } from "@/lib/content";

const FILM_SECONDS = 299; // the whole page plays like a ~5 minute film

function timecode(p) {
  const t = p * FILM_SECONDS;
  const pad = (n) => String(Math.floor(n)).padStart(2, "0");
  return `${pad(t / 3600)}:${pad((t / 60) % 60)}:${pad(t % 60)}:${pad((t % 1) * 24)}`;
}

/** Film grain, vignette, progress strip and the top bar with the current scene. */
export default function Chrome() {
  const introDone = useIntroDone();
  const [scene, setScene] = useState(SCENES[0]);
  const barRef = useRef(null);
  const tcRef = useRef(null);
  const headRef = useRef(null);

  // Which scene is in the middle of the screen?
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const s = SCENES.find((x) => x.id === e.target.id);
          if (s) setScene(s);
        });
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    SCENES.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Progress strip, timecode and the header's glass background.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (tcRef.current) tcRef.current.textContent = timecode(p);
      if (headRef.current) headRef.current.classList.toggle("is-glass", window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div className="filmbar" aria-hidden="true">
        <span ref={barRef} />
      </div>

      <header className={`hud${introDone ? " is-on" : ""}`} ref={headRef}>
        <a className="hud__brand" href="#hero" aria-label="Moli — эхлэл">
          <Image src={face0} alt="" width={42} height={35} />
          <span className="wordmark">moli</span>
        </a>

        <div className="hud__scene" aria-hidden="true">
          <span className="hud__no">{scene.no}</span>
          <span className="hud__of">/ {String(SCENES.length).padStart(2, "0")}</span>
          <span className="hud__title" key={scene.id}>
            {scene.title}
          </span>
        </div>

        <div className="hud__right">
          <div className="hud__rec" aria-hidden="true">
            <i />
            REC <span ref={tcRef}>00:00:00:00</span>
          </div>
          <a className="btn btn--glow btn--sm hud__cta" href={SITE_URL} target="_blank" rel="noopener noreferrer">
            <span className="hud__cta-long">Сайт руу орох</span>
            <span className="hud__cta-short">Сайт</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>
    </>
  );
}
