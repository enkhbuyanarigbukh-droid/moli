"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import face0 from "@/assets/moli/face0.webp";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useMotionOK } from "@/hooks/useReducedMotion";
import { ADVISOR, TEAM } from "@/lib/content";

/** Scene 08 — end credits that roll up as you scroll. */
export default function CreditsScene() {
  const live = useMotionOK();
  const ref = useRef(null);
  const listRef = useRef(null);
  const listH = useRef(0);

  useEffect(() => {
    const sec = ref.current;
    const list = listRef.current;
    if (!sec || !list) return undefined;
    if (!live) {
      sec.style.height = "";
      list.style.transform = "";
      return undefined;
    }
    const size = () => {
      listH.current = list.offsetHeight;
      // Reading speed: about 1.25 px of scroll per px of credits.
      sec.style.height = `${Math.round(listH.current * 1.25 + window.innerHeight * 1.6)}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(list);
    window.addEventListener("resize", size);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", size);
    };
  }, [live]);

  useScrollProgress(
    ref,
    (p) => {
      if (!listRef.current) return;
      const vh = window.innerHeight;
      const y = vh * 0.92 - p * (listH.current + vh * 0.92);
      listRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    },
    "pin",
    live
  );

  return (
    <section id="credits" className={`credits${live ? " is-live" : ""}`} ref={ref}>
      <div className="credits__sticky">
        <div className="credits__list" ref={listRef}>
          <p className="kicker kicker--center">
            <span className="kicker__no">SCENE 08</span>
            Баг
          </p>
          <p className="credits__presents">A MOLI TEAM PRODUCTION</p>
          <h2 className="credits__title">
            Moli-г <span className="grad">бүтээгчид</span>
          </h2>

          <ul className="credits__team">
            {TEAM.map((m) => (
              <li key={m.name} className={m.lead ? "is-lead" : undefined}>
                <span className="credits__role">{m.role}</span>
                <span className="credits__who">
                  <Image src={m.face} alt="" width={56} height={47} />
                  <b>{m.name}</b>
                </span>
              </li>
            ))}
          </ul>

          <div className="credits__block">
            <span className="credits__role">{ADVISOR.role}</span>
            <b className="credits__thanks">{ADVISOR.name}</b>
          </div>

          <div className="credits__block">
            <span className="credits__role">Гол дүрд</span>
            <span className="credits__star">
              <Image src={face0} alt="" width={120} height={100} />
              <b>Moli</b>
            </span>
          </div>

          <div className="credits__block">
            <span className="credits__role">Тусгай талархал</span>
            <b className="credits__thanks">Үзэж байгаа танд</b>
          </div>

          <p className="credits__fin" aria-hidden="true">
            © 2026 · Ulaanbaatar
          </p>
        </div>
      </div>
    </section>
  );
}
