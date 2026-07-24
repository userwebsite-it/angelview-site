const SPARKLES = [
  { top: "15%", left: "18%", color: "#f5c6d6", delay: "0s", size: "clamp(0.65rem, 2.2vw, 1.125rem)" },
  { top: "22%", left: "78%", color: "#8a8288", delay: "0.4s", size: "clamp(0.55rem, 1.8vw, 0.875rem)" },
  { top: "8%", left: "65%", color: "#e0568c", delay: "0.8s", size: "clamp(0.65rem, 2.2vw, 1rem)" },
  { top: "70%", left: "25%", color: "#8a8288", delay: "1.2s", size: "clamp(0.55rem, 1.8vw, 0.875rem)" },
  { top: "65%", left: "72%", color: "#f5c6d6", delay: "1.6s", size: "clamp(0.65rem, 2.2vw, 1.125rem)" },
  { top: "40%", left: "88%", color: "#fadde6", delay: "2s", size: "clamp(0.5rem, 1.5vw, 0.75rem)" },
];

export default function HeroHeader() {
  return (
    <section className="relative z-10 flex h-[40vh] min-h-[260px] w-full flex-col items-center justify-center bg-[#fce7ef] px-4">
      <div className="relative">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="sparkle absolute"
            style={{ top: s.top, left: s.left, animationDelay: s.delay, fontSize: s.size, color: s.color }}
          >
            ✦
          </span>
        ))}
        <h1
          className="hero-title font-script text-[2.4rem] leading-tight tracking-wide text-[#d94f86] sm:text-6xl md:text-7xl lg:text-[5rem]"
          style={{ textShadow: "0 0 18px rgba(217, 79, 134, 0.35)" }}
        >
          Angel View
        </h1>
      </div>
      <p className="mt-4 text-[0.8rem] uppercase tracking-[0.15em] text-[#e0568c]">
        music & artwork ♡
      </p>
    </section>
  );
}
