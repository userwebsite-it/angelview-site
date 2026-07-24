"use client";

import { useEffect, useRef, useState } from "react";

type ScaledSectionProps = {
  desktopWidth: number;
  bgClass?: string;
  children: React.ReactNode;
};

export default function ScaledSection({
  desktopWidth,
  bgClass,
  children,
}: ScaledSectionProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);
  const [scale, setScale] = useState(
    typeof window !== "undefined" && window.innerWidth < 768
      ? window.innerWidth / desktopWidth
      : 1
  );

  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      setScale(w < 768 ? w / desktopWidth : 1);
    };

    const updateHeight = () => {
      if (innerRef.current) {
        setContentHeight(innerRef.current.scrollHeight);
      }
    };

    updateScale();
    updateHeight();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && innerRef.current) {
      ro = new ResizeObserver(updateHeight);
      ro.observe(innerRef.current);
    }

    window.addEventListener("resize", updateScale);
    window.addEventListener("resize", updateHeight);
    window.addEventListener("orientationchange", updateScale);
    window.addEventListener("orientationchange", updateHeight);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", updateScale);
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("orientationchange", updateScale);
      window.removeEventListener("orientationchange", updateHeight);
    };
  }, [desktopWidth]);

  return (
    <>
      {/* Mobile: scale the desktop layout to fit the viewport */}
      <div
        className={`relative flex w-full justify-center overflow-hidden md:hidden ${
          bgClass ?? ""
        }`}
        style={{
          ["--scale" as string]: scale.toString(),
          height: contentHeight
            ? `calc(${contentHeight}px * var(--scale))`
            : undefined,
        }}
      >
        <div
          ref={innerRef}
          className="flex-shrink-0"
          style={{
            width: desktopWidth,
            transform: "scale(var(--scale))",
            transformOrigin: "top center",
          }}
        >
          {children}
        </div>
      </div>

      {/* Desktop: render normally */}
      <div className={`hidden md:block ${bgClass ?? ""}`}>{children}</div>
    </>
  );
}
