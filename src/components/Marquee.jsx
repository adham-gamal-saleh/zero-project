// شريط خدمات بيجري بشكل مستمر (بيقف لما تحط الماوس عليه)
export default function Marquee({ items }) {
  const row = [...items, ...items]; // تكرار عشان اللفة تبقى متصلة

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="fade-x relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-4"
    >
      <div className="marquee flex w-max">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap px-5 text-sm font-semibold tracking-wide text-gray-400 sm:text-base"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_10px_#00ff88]" />
          </span>
        ))}
      </div>
    </div>
  );
}
