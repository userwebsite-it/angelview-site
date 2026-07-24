"use client";

import { useEffect, useRef, useState } from "react";

interface DollhouseIntroProps {
  onEnter: () => void;
}

export default function DollhouseIntro({ onEnter }: DollhouseIntroProps) {
  const [hovered, setHovered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const enter = () => {
    if (exiting) return;
    setExiting(true);
    timeoutRef.current = setTimeout(() => {
      onEnter();
    }, 900);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const doorAngle = exiting ? -95 : hovered ? -55 : -25;
  const lightOpacity = exiting ? 0.9 : hovered ? 0.7 : 0.45;
  const lightWidth = exiting ? 110 : hovered ? 80 : 48;

  return (
    <section
      className={`fixed inset-0 z-40 flex items-center justify-center transition-all duration-[900ms] ease-out ${
        exiting
          ? "pointer-events-none scale-110 opacity-0"
          : "scale-100 opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at center, #fdf0f5 0%, #f6dce8 100%)",
      }}
      aria-label="Dollhouse entrance"
    >
      <div className="relative w-full min-w-[300px] max-w-[80vw]">
        <svg
          className="pointer-events-none block h-auto max-h-[80vh] w-full"
          viewBox="0 0 600 700"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdf7f2" />
            <stop offset="100%" stopColor="#f5e6df" />
          </linearGradient>
          <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c96f8f" />
            <stop offset="100%" stopColor="#b55f7f" />
          </linearGradient>
          <linearGradient id="eaveShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c07a94" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c07a94" stopOpacity="0" />
          </linearGradient>
          <filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          </filter>
          <filter id="windowGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ground shadow */}
        <ellipse
          cx="300"
          cy="665"
          rx="210"
          ry="18"
          fill="#c999ab"
          opacity="0.25"
          filter="url(#softBlur)"
        />

        {/* chimney */}
        <rect x="430" y="110" width="32" height="82" fill="#c07a94" rx="2" />
        <rect x="424" y="100" width="44" height="14" fill="#b06a88" rx="2" />

        {/* roof */}
        <path
          d="M100 268 L300 85 L500 268 Z"
          fill="url(#roofGrad)"
          stroke="#a55371"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* shingle rows */}
        <g opacity="0.55" stroke="#e8a6bf" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M190 182 Q300 192 410 182" />
          <path d="M160 212 Q300 222 440 212" />
          <path d="M130 242 Q300 252 470 242" />
        </g>

        {/* house body */}
        <rect
          x="110"
          y="268"
          width="380"
          height="375"
          rx="5"
          fill="url(#bodyGrad)"
          stroke="#e6c0d0"
          strokeWidth="2"
        />

        {/* inner shadow under eaves */}
        <rect x="115" y="268" width="370" height="48" fill="url(#eaveShadow)" />

        {/* vertical siding */}
        <g opacity="0.3" stroke="#f0b6c9" strokeWidth="2">
          {Array.from({ length: 13 }).map((_, i) => (
            <line
              key={i}
              x1={135 + i * 28}
              y1="278"
              x2={135 + i * 28}
              y2="623"
            />
          ))}
        </g>

        {/* corner boards */}
        <rect x="120" y="275" width="14" height="350" fill="#ffffff" opacity="0.9" rx="2" />
        <rect x="466" y="275" width="14" height="350" fill="#ffffff" opacity="0.9" rx="2" />
        <rect x="120" y="275" width="14" height="350" fill="none" stroke="#c0c0c0" strokeWidth="1" rx="2" />
        <rect x="466" y="275" width="14" height="350" fill="none" stroke="#c0c0c0" strokeWidth="1" rx="2" />

        {/* upstairs windows */}
        <Window x={205} y={295} />
        <Window x={335} y={295} />

        {/* side window */}
        <Window x={415} y={405} />

        {/* door frame shadow */}
        <rect x="256" y="419" width="96" height="204" fill="#c0a0ac" opacity="0.35" filter="url(#softBlur)" />

        {/* door frame */}
        <rect
          x="252"
          y="415"
          width="96"
          height="205"
          rx="3"
          fill="#fdf7f2"
          stroke="#f0b6c9"
          strokeWidth="4"
        />

        {/* warm light spill from door */}
        <polygon
          points={`260,430 340,430 ${340 + lightWidth / 2},635 ${260 - lightWidth / 2},635`}
          fill="#ffe9c9"
          opacity={lightOpacity}
          filter="url(#windowGlow)"
          className="transition-all duration-500"
        />

        {/* stepping-stone path */}
        <g fill="#f8f8fa" stroke="#c0c0c0" strokeWidth="1" opacity="0.9">
          <ellipse cx="300" cy="645" rx="28" ry="9" />
          <ellipse cx="300" cy="665" rx="22" ry="7" />
          <ellipse cx="300" cy="682" rx="16" ry="5" />
        </g>

        {/* sparkles near the door gap */}
        <g opacity={exiting ? 0.2 : 0.7} fill="#ffe9c9">
          <text x="355" y="520" fontSize="10" style={{ fontFamily: "serif" }}>✦</text>
          <text x="370" y="545" fontSize="8" style={{ fontFamily: "serif" }}>✦</text>
          <text x="340" y="565" fontSize="9" style={{ fontFamily: "serif" }}>✦</text>
        </g>
      </svg>

        {/* 3D hinged door overlay */}
        <div
          className="pointer-events-auto absolute z-10"
          style={{
            left: "42%",
            top: "59.3%",
            width: "16%",
            height: "29.3%",
            perspective: "800px",
          }}
        >
          <button
            type="button"
            onClick={enter}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative h-full w-full overflow-visible border-0 outline-none"
            style={{
              background: "linear-gradient(135deg, #c07a94 0%, #a55d78 100%)",
              borderRadius: "2px",
              boxShadow:
                "inset -6px 0 10px rgba(0,0,0,0.15), 2px 2px 8px rgba(0,0,0,0.2)",
              transform: `rotateY(${doorAngle}deg)`,
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              transition: "transform 500ms ease-out",
              cursor: "pointer",
            }}
            aria-label="Enter site"
          >
            <div className="absolute left-[10%] top-[8%] h-[34%] w-[80%] rounded-sm bg-[#9e5c76] opacity-30" />
            <div className="absolute left-[10%] top-[52%] h-[40%] w-[80%] rounded-sm bg-[#9e5c76] opacity-30" />
            <div className="absolute right-[10%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#fff8f5] shadow-sm" />
            <div className="absolute left-1/2 top-[32%] -translate-x-1/2">
              <div
                className="text-2xl text-pink-300"
                style={{
                  textShadow: "0 1px 2px rgba(0,0,0,0.15)",
                  fontFamily: "Georgia, serif",
                }}
              >
                ♡
              </div>
              <div className="mx-auto mt-[2px] h-[10px] w-[2px] bg-pink-300 opacity-70" />
            </div>
          </button>
        </div>

        {/* come in label */}
        <div
          className="pointer-events-none absolute z-10 animate-pulse text-center text-[15px] text-pink-500 sm:text-lg md:text-2xl"
          style={{
            left: "35%",
            top: "48.6%",
            width: "30%",
            fontFamily: "var(--font-script), cursive",
          }}
        >
          come in ♡
        </div>
      </div>

      <button
        type="button"
        onClick={enter}
        className="absolute bottom-4 right-4 flex min-h-[44px] min-w-[44px] items-center justify-end text-[15px] text-slate-400 transition-colors hover:text-pink-400 sm:bottom-6 sm:right-6 sm:text-base"
      >
        skip →
      </button>
    </section>
  );
}

function Window({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 6} y={y + 80} width={72} height={8} fill="#c0a0ac" opacity="0.25" filter="url(#softBlur)" />
      <rect x={x + 5} y={y + 5} width="50" height="70" rx="2" fill="#ffe9c9" opacity="0.45" filter="url(#windowGlow)" />
      <rect x={x} y={y} width="60" height="80" rx="3" fill="#ffffff" stroke="#c0c0c0" strokeWidth="1.5" />
      <line x1={x + 4} y1={y + 40} x2={x + 56} y2={y + 40} stroke="#e2e8f0" strokeWidth="2.5" />
      <line x1={x + 30} y1={y + 4} x2={x + 30} y2={y + 76} stroke="#e2e8f0" strokeWidth="2.5" />
      <rect x={x - 4} y={y + 80} width="68" height="16" rx="2" fill="#ffffff" stroke="#c0c0c0" strokeWidth="1" />
      <g>
        <ellipse cx={x + 12} cy={y + 86} rx="5" ry="3.5" fill="#e06c91" />
        <circle cx={x + 12} cy={y + 86} r="1.5" fill="#fff0f5" />
      </g>
      <g>
        <ellipse cx={x + 30} cy={y + 84} rx="5.5" ry="3.5" fill="#f7a8c1" />
        <circle cx={x + 30} cy={y + 84} r="1.5" fill="#fff0f5" />
      </g>
      <g>
        <ellipse cx={x + 48} cy={y + 86} rx="5" ry="3.5" fill="#e06c91" />
        <circle cx={x + 48} cy={y + 86} r="1.5" fill="#fff0f5" />
      </g>
    </g>
  );
}
