import { useEffect, useRef } from "react";

// ظهور تدريجي عند النزول للقسم
// variant: "up" (افتراضي) | "start" | "end" | "zoom"
// start/end بيتقلبوا تلقائي مع RTL
export default function Reveal({ children, className = "", delay = 0, variant = "up" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${variant !== "up" ? `reveal-${variant}` : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
