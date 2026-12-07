import { Fragment } from "react";
import { WRAP } from "../config";
import Reveal from "./Reveal";

// بيقسّم الجملة لكلمات وكل كلمة بتدخل بحركة (بالتتابع)
function Words({ text, start = 0, shimmer = false }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="word" style={{ "--i": start + i }}>
        {shimmer ? <span className="shimmer">{word}</span> : word}
      </span>{" "}
    </Fragment>
  ));
}

export default function Hero({ t }) {
  const firstCount = t.hero.h1a.split(" ").length;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16">
      {/* الرقم 0 + حلقات بتلف حواليه */}
      <div
        aria-hidden="true"
        className="hidden md:grid place-items-center absolute end-6 lg:end-16 top-1/2 -translate-y-1/2 h-[20rem] w-[20rem] lg:h-[26rem] lg:w-[26rem]"
      >
        <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-neon/25" />
        <div className="spin-slow-rev absolute inset-10 rounded-full border border-neon/15">
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-neon shadow-[0_0_12px_#00ff88]" />
        </div>
        <span
          className="floaty select-none font-bold leading-none text-transparent text-[13rem] lg:text-[17rem]"
          style={{
            WebkitTextStroke: "1.5px rgba(0,255,136,0.32)",
            textShadow: "0 0 60px rgba(0,255,136,0.15)",
          }}
        >
          0
        </span>
      </div>

      <div className={`${WRAP} relative w-full`}>
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/5 px-4 py-1.5 text-xs sm:text-sm text-neon">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-neon" />
            {t.hero.badge}
          </span>
        </Reveal>

        {/* key عشان الحركة تتعاد لما اللغة تتغير */}
        <h1
          key={t.hero.h1a}
          className="mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.25] text-white [perspective:700px]"
        >
          <Words text={t.hero.h1a} />
          <span className="neon-glow">
            <Words text={t.hero.h1b} start={firstCount} shimmer />
          </span>
        </h1>

        <Reveal delay={450}>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-8 text-gray-400">{t.hero.sub}</p>
        </Reveal>

        <Reveal delay={600}>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#b2b"
              className="shine inline-flex items-center justify-center gap-2 rounded-full bg-neon px-7 py-3.5 font-bold text-ink transition hover:shadow-[0_0_30px_rgba(0,255,136,0.55)] hover:-translate-y-0.5"
            >
              {t.hero.cta1}
            </a>
            <a
              href="#career"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-neon/50 px-7 py-3.5 font-bold text-neon transition hover:bg-neon/10 hover:shadow-[0_0_24px_rgba(0,255,136,0.25)] hover:-translate-y-0.5"
            >
              {t.hero.cta2}
            </a>
          </div>
        </Reveal>
      </div>

      {/* مؤشر النزول */}
      <a
        href="#b2b"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="relative block h-9 w-6 rounded-full border border-neon/50">
          <span className="scroll-dot absolute left-1/2 top-2 h-1.5 w-1 rounded-full bg-neon" />
        </span>
      </a>
    </section>
  );
}
