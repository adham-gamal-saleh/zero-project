import { WRAP } from "../config";
import Reveal from "./Reveal";
import ServiceCard from "./ServiceCard";

export default function ServiceSection({ id, data, orderLabel }) {
  return (
    <section id={id} className="relative py-20 sm:py-24">
      <div className={WRAP}>
        <Reveal>
          <div className="max-w-2xl">
            <span className="mb-4 block h-1 w-12 rounded-full bg-neon shadow-[0_0_14px_#00ff88]" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{data.title}</h2>
            <p className="mt-3 leading-7 text-gray-400">{data.sub}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {data.items.map((item, i) => (
            <ServiceCard
              key={item.title}
              item={item}
              orderLabel={orderLabel}
              delay={i * 120}
              variant={i % 2 === 0 ? "start" : "end"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
