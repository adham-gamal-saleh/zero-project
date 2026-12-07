import { WRAP } from "../config";
import Reveal from "./Reveal";

// "طريقة شغلنا": 4 خطوات متوصّلة بخط فيه نبضة نور بتجري
export default function Workflow({ t }) {
  const w = t.workflow;

  return (
    <section id="workflow" className="relative py-20 sm:py-24">
      <div className={WRAP}>
        <Reveal>
          <div className="max-w-2xl">
            <span className="mb-4 block h-1 w-12 rounded-full bg-neon shadow-[0_0_14px_#00ff88]" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{w.title}</h2>
            <p className="mt-3 leading-7 text-gray-400">{w.sub}</p>
          </div>
        </Reveal>

        <div className="relative mt-14">
          {/* الخط الواصل بين الخطوات (ديسكتوب) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[12.5%] top-7 hidden h-px md:block"
          >
            <div className="h-full w-full bg-gradient-to-r from-neon/10 via-neon/50 to-neon/10" />
            <span className="flow-dot absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-neon shadow-[0_0_14px_#00ff88]" />
          </div>

          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {w.steps.map((step, i) => (
              <li key={step.title} className="relative text-center">
                <Reveal delay={i * 150}>
                  <div
                    className="pulse-dot relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border border-neon/50 bg-ink text-lg font-bold text-neon"
                    style={{ animationDelay: `${i * 0.45}s` }}
                  >
                    0{i + 1}
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-6 text-gray-400">{step.desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
