import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "../config";
import { CloseIcon, GlobeIcon, MenuIcon, WhatsAppIcon } from "./icons";

const SECTION_IDS = ["home", "b2b", "career", "contact"];

export default function Navbar({ lang, setLang, t }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // تمييز القسم الحالي في الـ Navbar (بيتعاد مع تغيير اللغة لأن الأقسام بتتبني من جديد)
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  const links = [
    ["home", t.nav.home],
    ["b2b", t.nav.b2b],
    ["career", t.nav.career],
    ["contact", t.nav.contact],
  ];

  return (
    <header
      className={`slide-down fixed top-0 inset-x-0 z-40 transition ${
        scrolled || open ? "bg-ink/75 backdrop-blur-xl border-b border-white/10" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* اللوجو + النقطة النابضة */}
        <a href="#home" className="flex items-center gap-2.5 shrink-0" dir="ltr">
          <span className="relative flex h-2.5 w-2.5">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-neon" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon" />
          </span>
          <span className="text-lg sm:text-xl font-bold tracking-[0.18em] text-white">
            ZERO <span className="text-neon">PROJECT</span>
          </span>
        </a>

        {/* روابط الديسكتوب */}
        <ul className="hidden md:flex items-center gap-7 text-sm">
          {links.map(([id, label]) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative py-1 transition hover:text-neon after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:bg-neon after:shadow-[0_0_8px_#00ff88] after:transition hover:after:scale-x-100 ${
                    isActive ? "text-neon after:scale-x-100" : "text-gray-300 after:scale-x-0"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* الأزرار */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-2 text-sm font-semibold text-gray-200 transition hover:border-neon hover:text-neon"
            aria-label="Toggle language"
          >
            <GlobeIcon className="w-4 h-4" />
            {t.nav.toggle}
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shine flex items-center gap-1.5 rounded-full bg-neon px-3 sm:px-4 py-2 text-sm font-bold text-ink transition hover:shadow-[0_0_24px_rgba(0,255,136,0.6)] hover:scale-105"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span className="hidden sm:inline">{t.nav.whatsapp}</span>
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-white/15 text-gray-200"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* قايمة الموبايل */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          <ul className="glass rounded-2xl p-2 flex flex-col">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 transition hover:bg-white/5 hover:text-neon ${
                    active === id ? "text-neon" : "text-gray-200"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
