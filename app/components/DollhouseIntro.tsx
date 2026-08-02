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

  const doorAngle = exiting ? -95 : hovered ? -55 : -18;

  return (
    <section
      className={`fixed inset-0 z-40 flex items-center justify-center transition-all duration-[900ms] ease-out ${
        exiting
          ? "pointer-events-none scale-110 opacity-0"
          : "scale-100 opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at center, #fdf0f5 0%, #f6dce8 65%, #edc3d9 100%)",
      }}
      aria-label="Dollhouse entrance"
    >
      <div
        className="relative mx-auto w-full"
        style={{ maxWidth: "460px" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <button
          type="button"
          onClick={enter}
          className="block w-full cursor-pointer border-0 bg-transparent p-0 outline-none"
          aria-label="Enter site"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/house_nodoor.png"
            alt="A cozy pink dollhouse"
            className="block w-full select-none"
            style={{
              height: "auto",
              maxHeight: "80vh",
              objectFit: "contain",
              transform: hovered ? "scale(1.03)" : "scale(1)",
              filter: hovered ? "brightness(1.08)" : "brightness(1)",
              transition: "transform 400ms ease-out, filter 400ms ease-out",
            }}
            draggable={false}
          />
        </button>

        {/* hinged door overlay, positioned in the doorway opening */}
        <div
          className="pointer-events-auto absolute"
          style={{
            left: "34%",
            top: "58%",
            width: "26%",
            perspective: "1000px",
          }}
        >
          <button
            type="button"
            onClick={enter}
            className="block w-full cursor-pointer border-0 bg-transparent p-0 outline-none"
            style={{ transformStyle: "preserve-3d" }}
            aria-label="Open the door"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/door.png"
              alt=""
              className="block w-full select-none"
              style={{
                height: "auto",
                transformOrigin: "left center",
                transform: `rotateY(${doorAngle}deg)`,
                transition: "transform 400ms ease-out",
              }}
              draggable={false}
            />
          </button>
        </div>

        {/* come in label, near the door */}
        <div
          className="pointer-events-none absolute z-10 animate-pulse text-center text-[15px] text-pink-500 sm:text-lg md:text-2xl"
          style={{
            left: "22%",
            top: "48%",
            width: "56%",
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
