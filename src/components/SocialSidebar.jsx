import { Fragment } from "react";
import { FACEBOOK_URL, INSTAGRAM_URL, WHATSAPP_URL } from "../config";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

const items = [
  { name: "Facebook", href: FACEBOOK_URL, Icon: FacebookIcon },
  { name: "Instagram", href: INSTAGRAM_URL, Icon: InstagramIcon },
  { name: "WhatsApp", href: WHATSAPP_URL, Icon: WhatsAppIcon },
];

const glowLine = "draw-line block w-px bg-neon shadow-[0_0_8px_#00ff88,0_0_16px_rgba(0,255,136,0.5)]";

// شريط اجتماعي عائم على الشمال في منتصف الشاشة
export default function SocialSidebar() {
  return (
    <aside
      dir="ltr"
      aria-label="Social links"
      className="fixed left-2 sm:left-5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center"
    >
      {/* نبضة نور بتجري على الخط */}
      <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 overflow-hidden">
        <span className="travel-dot absolute left-0 h-16 w-px bg-gradient-to-b from-transparent via-white to-transparent" />
      </span>

      <span
        className="draw-line block w-px h-12 sm:h-20 bg-gradient-to-b from-transparent to-neon shadow-[0_0_8px_#00ff88]"
        style={{ "--d": "100ms" }}
      />

      {items.map(({ name, href, Icon }, i) => {
        const external = href.startsWith("http");
        return (
          <Fragment key={name}>
            <a
              href={href}
              aria-label={name}
              title={name}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              style={{ "--d": `${400 + i * 250}ms` }}
              className="pop-in relative z-10 grid place-items-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-ink border border-neon/50 text-neon shadow-[0_0_14px_rgba(0,255,136,0.25)] transition hover:bg-neon hover:text-ink hover:shadow-[0_0_24px_#00ff88] hover:scale-110"
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            {i < items.length - 1 && (
              <span className={`${glowLine} h-8 sm:h-12`} style={{ "--d": `${650 + i * 250}ms` }} />
            )}
          </Fragment>
        );
      })}

      <span
        className="draw-line block w-px h-12 sm:h-20 bg-gradient-to-t from-transparent to-neon shadow-[0_0_8px_#00ff88]"
        style={{ "--d": "1100ms", transformOrigin: "bottom" }}
      />
    </aside>
  );
}
