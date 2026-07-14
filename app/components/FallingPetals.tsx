"use client";

import { useMemo, useSyncExternalStore } from "react";

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

const COLORS = ["#f9a8d4", "#f472b6", "#ec4899", "#cbd5e1", "#94a3b8"];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

interface Particle {
  type: "petal" | "star";
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    return {
      type: seededRandom(i + 42) > 0.55 ? "star" : "petal",
      left: Math.floor(seededRandom(i + 100) * 95) + 2,
      size: 10 + Math.floor(seededRandom(i + 200) * 10),
      duration: 8 + seededRandom(i + 300) * 8,
      delay: seededRandom(i + 400) * 8,
      color: COLORS[Math.floor(seededRandom(i + 500) * COLORS.length)],
    };
  });
}

export default function FallingPetals() {
  const isClient = useIsClient();
  const particles = useMemo(() => generateParticles(15), []);

  if (!isClient) {
    return <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true" />;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: "-5%",
            left: `${p.left}%`,
            animation: `sway ${p.duration}s ease-in-out infinite alternate`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <div
            style={{
              width: `${p.size}px`,
              height: `${p.type === "petal" ? p.size * 1.2 : p.size}px`,
              backgroundColor: p.type === "petal" ? p.color : "transparent",
              borderRadius: p.type === "petal" ? "50% 50% 50% 0" : undefined,
              color: p.type === "star" ? p.color : undefined,
              fontSize: p.type === "star" ? `${p.size}px` : undefined,
              animation: `fall ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
            className={p.type === "star" ? "flex items-center justify-center" : undefined}
          >
            {p.type === "star" && "✦"}
          </div>
        </div>
      ))}
    </div>
  );
}
