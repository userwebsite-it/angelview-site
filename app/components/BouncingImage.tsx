"use client";

import { useEffect, useRef } from "react";

interface BouncingImageProps {
  src: string;
  width?: number;
  speed?: number;
  rotationSpeed?: number;
  alt?: string;
  className?: string;
}

export default function BouncingImage({
  src,
  width = 70,
  speed = 60,
  rotationSpeed = 8,
  alt = "",
  className = "",
}: BouncingImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const rotRef = useRef(0);
  const dimsRef = useRef({ cw: 0, ch: 0, iw: 0, ih: 0 });
  const startedRef = useRef(false);

  const setup = () => {
    const wrap = wrapperRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const cw = wrap.clientWidth;
    const ch = wrap.clientHeight;
    const iw = img.offsetWidth || width;
    const ih = img.offsetHeight || width;
    dimsRef.current = { cw, ch, iw, ih };

    if (!startedRef.current) {
      startedRef.current = true;
      posRef.current.x = Math.max(0, Math.random() * Math.max(1, cw - iw));
      posRef.current.y = Math.max(0, Math.random() * Math.max(1, ch - ih));
      const angle = Math.random() * Math.PI * 2;
      velRef.current = {
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
      };
    } else {
      posRef.current.x = Math.min(
        Math.max(posRef.current.x, 0),
        Math.max(0, cw - iw)
      );
      posRef.current.y = Math.min(
        Math.max(posRef.current.y, 0),
        Math.max(0, ch - ih)
      );
    }
  };

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    if (img.complete) {
      setup();
    } else {
      img.onload = setup;
    }

    const handleResize = () => setup();
    window.addEventListener("resize", handleResize);

    const loop = (time: number) => {
      rafRef.current = requestAnimationFrame(loop);

      if (!lastTimeRef.current) lastTimeRef.current = time;
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;

      const { cw, ch, iw, ih } = dimsRef.current;
      if (cw === 0 || ch === 0) return;

      posRef.current.x += velRef.current.x * dt;
      posRef.current.y += velRef.current.y * dt;
      rotRef.current = (rotRef.current + rotationSpeed * dt) % 360;

      const maxX = Math.max(0, cw - iw);
      const maxY = Math.max(0, ch - ih);

      if (posRef.current.x <= 0) {
        posRef.current.x = 0;
        velRef.current.x = Math.abs(velRef.current.x);
      } else if (posRef.current.x >= maxX) {
        posRef.current.x = maxX;
        velRef.current.x = -Math.abs(velRef.current.x);
      }

      if (posRef.current.y <= 0) {
        posRef.current.y = 0;
        velRef.current.y = Math.abs(velRef.current.y);
      } else if (posRef.current.y >= maxY) {
        posRef.current.y = maxY;
        velRef.current.y = -Math.abs(velRef.current.y);
      }

      img.style.left = `${posRef.current.x}px`;
      img.style.top = `${posRef.current.y}px`;
      img.style.transform = `rotate(${rotRef.current}deg)`;
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [speed, rotationSpeed, width]);

  return (
    <div
      ref={wrapperRef}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute h-auto will-change-transform"
        style={{ width: `${width}px` }}
      />
    </div>
  );
}
