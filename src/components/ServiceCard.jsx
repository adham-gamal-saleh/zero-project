import { useRef } from "react";
import { WHATSAPP_URL } from "../config";
import { ArrowUpRightIcon, CheckIcon, SERVICE_ICONS } from "./icons";
import Reveal from "./Reveal";

// كارت زجاجي (Glassmorphism): ميل 3D + spotlight بيتبع الماوس + توهج عند الـ hover
export default function ServiceCard({ item, orderLabel, delay = 0, variant = "up" }) {
  const Ico = SERVICE_ICONS[item.icon];
  const card = useRef(null);

  const onMove = (e) => {
    const el = card.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };

  const onLeave = () => {
    const el = card.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Reveal delay={delay} variant={variant} className="h-full">
      <article
        ref={card}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="tilt spot group relative h-full overflow-hidden rounded-3xl glass p-7 sm:p-8 transition duration-300 hover:border-neon/40 hover:shadow-[0_0_45px_rgba(0,255,136,0.16)]"
      >
        {/* توهج عند الـ hover */}
        <div className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-neon/25 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

        <div className="relative flex h-full flex-col">
          <div className="grid h-14 w-14 place-items-center rounded-2xl border border-neon/30 bg-neon/10 text-neon transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-neon group-hover:text-ink group-hover:shadow-[0_0_24px_rgba(0,255,136,0.5)]">
            <Ico className="h-7 w-7" />
          </div>

          <h3 className="mt-6 text-xl sm:text-2xl font-bold text-white">{item.title}</h3>
          <p className="mt-3 leading-7 text-gray-400">{item.desc}</p>

          <ul className="mt-5 space-y-2.5">
            {item.features.map((f, i) => (
              <li key={f} className="feat flex items-start gap-2.5 text-sm text-gray-300" style={{ "--i": i }}>
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-neon" sw={2.4} />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shine mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-neon px-6 py-3 font-bold text-ink transition hover:shadow-[0_0_28px_rgba(0,255,136,0.55)] sm:mt-auto sm:w-auto sm:self-start"
          >
            {orderLabel}
            <ArrowUpRightIcon className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" sw={2.4} />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
