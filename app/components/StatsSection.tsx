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
    <div className="card-surface flex-1 p-6 text-center">
      <p className="text-5xl font-semibold text-[#3d3a3c]">
        {count.toLocaleString()}
      </p>
      <p className="meta-label mt-2 text-[#8a8288]">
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
    <section ref={sectionRef} className="relative z-10 bg-[#fdfaf8] px-4 py-14 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-label">by the numbers</span>
        <h2 className="section-title mt-2">angel&apos;s reach</h2>
        <p className="section-subtitle mx-auto mt-3 max-w-lg">streams, followers, and releases so far.</p>
      </div>
      <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-6 md:flex-row">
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
