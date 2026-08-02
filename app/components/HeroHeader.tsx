const SPARKLES = [
  { top: "15%", left: "18%", color: "#f5c6d6", delay: "0s", size: "clamp(0.65rem, 2.2vw, 1.125rem)" },
  { top: "22%", left: "78%", color: "#8a8288", delay: "0.4s", size: "clamp(0.55rem, 1.8vw, 0.875rem)" },
  { top: "8%", left: "65%", color: "#e0568c", delay: "0.8s", size: "clamp(0.65rem, 2.2vw, 1rem)" },
  { top: "70%", left: "25%", color: "#8a8288", delay: "1.2s", size: "clamp(0.55rem, 1.8vw, 0.875rem)" },
  { top: "65%", left: "72%", color: "#f5c6d6", delay: "1.6s", size: "clamp(0.65rem, 2.2vw, 1.125rem)" },
  { top: "40%", left: "88%", color: "#fadde6", delay: "2s", size: "clamp(0.5rem, 1.5vw, 0.75rem)" },
];

function CornerFlourish({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      viewBox="0 0 180 180"
      className="h-[90px] w-[90px] sm:h-[140px] sm:w-[140px] md:h-[180px] md:w-[180px]"
      style={{ transform: mirrored ? "scaleX(-1)" : undefined }}
      fill="none"
      stroke="#e89ab6"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M8 8 C 8 60, 8 100, 60 100 C 100 100, 120 100, 120 140" opacity="0.8" />
      <path d="M8 8 C 60 8, 100 8, 100 60 C 100 100, 100 120, 140 120" opacity="0.8" />
      <path d="M8 30 C 30 30, 45 45, 30 60 C 15 75, 30 90, 8 90" opacity="0.6" />
      <path d="M30 8 C 30 30, 45 45, 60 30 C 75 15, 90 30, 90 8" opacity="0.6" />
      <circle cx="60" cy="100" r="4" fill="#e89ab6" stroke="none" opacity="0.7" />
      <circle cx="100" cy="60" r="4" fill="#e89ab6" stroke="none" opacity="0.7" />
      <path
        d="M40 118 c -4 -6 -14 -4 -14 3 c 0 6 8 10 14 15 c 6 -5 14 -9 14 -15 c 0 -7 -10 -9 -14 -3 z"
        fill="#e89ab6"
        stroke="none"
        opacity="0.6"
      />
      <path
        d="M118 40 c -6 -4 -4 -14 3 -14 c 6 0 10 8 15 14 c -5 6 -9 14 -15 14 c -7 0 -9 -10 -3 -14 z"
        fill="#e89ab6"
        stroke="none"
        opacity="0.6"
      />
      <path d="M8 8 C 8 30, 20 40, 40 40" opacity="0.5" />
      <path d="M8 8 C 30 8, 40 20, 40 40" opacity="0.5" />
    </svg>
  );
}

export default function HeroHeader() {
  return (
    <section className="relative z-10 flex h-[40vh] min-h-[260px] w-full flex-col items-center justify-center overflow-hidden bg-[#fce7ef] px-4">
      <div className="pointer-events-none absolute left-0 top-0 z-0 opacity-70" aria-hidden="true">
        <CornerFlourish />
      </div>
      <div className="pointer-events-none absolute right-0 top-0 z-0 opacity-70" aria-hidden="true">
        <CornerFlourish mirrored />
      </div>
      <div className="relative z-10">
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
      <p className="relative z-10 mt-4 text-[0.8rem] uppercase tracking-[0.15em] text-[#e0568c]">
        music & artwork ♡
      </p>
    </section>
  );
}
