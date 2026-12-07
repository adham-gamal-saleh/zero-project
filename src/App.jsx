import { useEffect, useState } from "react";
import { translations } from "./data/translations";
import AmbientBackground from "./components/AmbientBackground";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import SocialSidebar from "./components/SocialSidebar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import ServiceSection from "./components/ServiceSection";
import Workflow from "./components/Workflow";
import Contact from "./components/Contact";
import DevCard from "./components/DevCard";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("zp-lang") || "ar";
    } catch {
      return "ar";
    }
  });
  const t = translations[lang];

  // تبديل اللغة والاتجاه (RTL / LTR) فورًا بدون ريفريش
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title =
      lang === "ar" ? "ZERO PROJECT | حلول رقمية متكاملة" : "ZERO PROJECT | Complete Digital Solutions";
    try {
      localStorage.setItem("zp-lang", lang);
    } catch {
      /* تجاهل */
    }
  }, [lang]);

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <CursorGlow />
      <ScrollProgress />
      <SocialSidebar />

      <div className="relative z-10">
        <Navbar lang={lang} setLang={setLang} t={t} />
        {/* key عشان الأقسام تعمل حركة دخول جديدة لما اللغة تتبدل */}
        <main key={lang} className="lang-fade">
          <Hero t={t} />
          <Marquee items={t.marquee} />
          <ServiceSection id="b2b" data={t.b2b} orderLabel={t.order} />
          <ServiceSection id="career" data={t.career} orderLabel={t.order} />
          <Workflow t={t} />
          <Contact t={t} />
        </main>
        <DevCard />
        <Footer t={t} />
      </div>
    </div>
  );
}
