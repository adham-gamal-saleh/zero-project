import { WHATSAPP_URL, WRAP } from "../config";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function Contact({ t }) {
  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className={WRAP}>
        <Reveal variant="zoom">
          <div className="relative overflow-hidden rounded-3xl glass px-6 py-12 text-center sm:px-12">
            <div className="blob-a pointer-events-none absolute left-1/2 top-0 h-56 w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/25 blur-3xl" />
            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white">{t.contact.title}</h2>
            <p className="relative mx-auto mt-3 max-w-xl leading-7 text-gray-400">{t.contact.sub}</p>

            {/* الحلقة النابضة حوالين الزرار */}
            <span className="pulse-ring relative mt-8 inline-flex">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shine relative inline-flex items-center justify-center gap-2 rounded-full bg-neon px-8 py-3.5 font-bold text-ink transition hover:shadow-[0_0_30px_rgba(0,255,136,0.55)] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t.contact.cta}
              </a>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
