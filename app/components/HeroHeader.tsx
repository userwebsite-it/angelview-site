const SPARKLES = [
  { top: "15%", left: "18%", color: "text-pink-300", delay: "0s", size: "text-lg" },
  { top: "22%", left: "78%", color: "text-slate-300", delay: "0.4s", size: "text-sm" },
  { top: "8%", left: "65%", color: "text-pink-400", delay: "0.8s", size: "text-base" },
  { top: "70%", left: "25%", color: "text-slate-300", delay: "1.2s", size: "text-sm" },
  { top: "65%", left: "72%", color: "text-pink-300", delay: "1.6s", size: "text-lg" },
  { top: "40%", left: "88%", color: "text-pink-200", delay: "2s", size: "text-xs" },
];

export default function HeroHeader() {
  return (
    <section className="relative z-10 flex h-[40vh] min-h-[260px] w-full flex-col items-center justify-center px-4">
      <div className="relative">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className={`sparkle absolute ${s.color} ${s.size}`}
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          >
            ✦
          </span>
        ))}
        <h1 className="hero-title font-script text-5xl leading-tight tracking-wide bg-gradient-to-b from-slate-100 via-white to-slate-400 bg-clip-text text-transparent sm:text-6xl md:text-7xl lg:text-[5rem]">
          Angel View
        </h1>
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.3em] text-pink-400 sm:text-sm">
        music & artwork ♡
      </p>
    </section>
  );
}
