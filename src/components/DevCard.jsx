import { useState } from "react";
import { DEV_PHOTO, WRAP } from "../config";
import Reveal from "./Reveal";

// كارت المطوّرين — النص إنجليزي دايمًا ومش بيتأثر بتبديل اللغة
export default function DevCard() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative pb-12 pt-4">
      <div className={WRAP}>
        <Reveal>
          <div
            dir="ltr"
            lang="en"
            className="mx-auto flex max-w-sm items-center gap-4 rounded-2xl glass p-4 transition duration-300 hover:border-neon/40 hover:shadow-[0_0_30px_rgba(0,255,136,0.18)]"
          >
            {imgFailed ? (
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-neon/10 text-lg font-bold text-neon ring-2 ring-neon/70 shadow-[0_0_20px_rgba(0,255,136,0.4)]">
                AG
              </div>
            ) : (
              <img
                src={DEV_PHOTO}
                alt="Adham Gamal"
                onError={() => setImgFailed(true)}
                className="h-16 w-16 shrink-0 rounded-full object-cover object-top ring-2 ring-neon/70 shadow-[0_0_20px_rgba(0,255,136,0.4)]"
              />
            )}
            <p className="text-sm leading-6 text-gray-400">
              Website created by <span className="font-semibold text-neon">Adham Gamal</span>
              <br />
              with the help of <span className="font-semibold text-neon">Mariam Wael</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
