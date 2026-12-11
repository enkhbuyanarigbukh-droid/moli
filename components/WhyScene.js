import Image from "next/image";
import pose6 from "@/assets/moli/pose6.webp";
import Reveal from "@/components/Reveal";
import { REASONS } from "@/lib/content";

/** Scene 04 — why it happens: three reasons, cut in like title cards. */
export default function WhyScene() {
  return (
    <section id="why" className="why">
      <div className="wrap">
        <Reveal fx="left" className="why__head">
          <p className="kicker">
            <span className="kicker__no">SCENE 04</span>
            Шалтгаан
          </p>
          <h2 className="h2">
            <span className="grad">Яагаад</span> ийм байна вэ?
          </h2>
        </Reveal>

        <ol className="why__list">
          {REASONS.map((r, i) => (
            <li key={r.title} className="why__row">
              <Reveal fx="mask" className="why__no" delay={i * 60}>
                <span>{String(i + 1).padStart(2, "0")}</span>
              </Reveal>
              <Reveal fx="right" className="why__text" delay={120 + i * 60}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Reveal>
              <Reveal fx="line" className="why__rule" delay={200 + i * 60} />
            </li>
          ))}
        </ol>

        <Reveal fx="zoom" className="why__moli" delay={150} aria-hidden="true">
          <Image src={pose6} alt="" sizes="(max-width: 860px) 40vw, 260px" />
        </Reveal>
      </div>
    </section>
  );
}
