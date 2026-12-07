// نقاط خضرا صغيرة بتطلع لفوق ببطء (left, top, size, duration, delay)
const PARTICLES = [
  ["8%", "85%", 3, 14, -3],
  ["16%", "60%", 2, 18, -9],
  ["24%", "92%", 4, 12, -6],
  ["33%", "70%", 2, 16, -1],
  ["41%", "88%", 3, 20, -12],
  ["49%", "55%", 2, 15, -5],
  ["57%", "95%", 4, 13, -8],
  ["64%", "75%", 2, 17, -2],
  ["72%", "90%", 3, 19, -14],
  ["80%", "65%", 2, 14, -7],
  ["88%", "85%", 4, 16, -4],
  ["94%", "72%", 2, 18, -10],
  ["12%", "40%", 2, 22, -11],
  ["37%", "30%", 3, 21, -15],
  ["68%", "35%", 2, 24, -6],
  ["84%", "45%", 3, 20, -13],
];

// خلفية: توهج متحرك + شبكة + جسيمات
export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 grid-bg" />
      <div className="blob-a absolute -top-40 -start-40 w-[34rem] h-[34rem] rounded-full bg-neon/20 blur-[140px]" />
      <div className="blob-b absolute top-1/3 -end-48 w-[30rem] h-[30rem] rounded-full bg-emerald-500/15 blur-[150px]" />
      <div className="blob-c absolute -bottom-48 left-1/3 w-[32rem] h-[32rem] rounded-full bg-neon/10 blur-[150px]" />

      {PARTICLES.map(([left, top, size, dur, delay], i) => (
        <span
          key={i}
          className="particle"
          style={{
            left,
            top,
            width: size,
            height: size,
            "--dur": `${dur}s`,
            "--delay": `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
