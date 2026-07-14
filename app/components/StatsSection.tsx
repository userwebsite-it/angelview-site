"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { label: "monthly listeners", value: 3264 },
  { label: "spotify followers", value: 321 },
  { label: "releases", value: 8 },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let raf = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(target * eased));

      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);

  return count;
}

function StatCard({
  label,
  value,
  start,
}: {
  label: string;
  value: number;
  start: boolean;
}) {
  const count = useCountUp(value, 2000, start);

  return (
    <div className="flex-1 rounded-xl border-t-4 border-slate-300 bg-white p-6 text-center shadow-md">
      <p
        className="text-5xl font-semibold text-slate-400"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        {count.toLocaleString()}
      </p>
      <p className="mt-2 text-xs uppercase tracking-widest text-pink-400">
        {label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 px-4 py-16 sm:py-20">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 md:flex-row">
        {STATS.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            start={inView}
          />
        ))}
      </div>
    </section>
  );
}
