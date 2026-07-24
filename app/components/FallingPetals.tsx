"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

interface Palette {
  stem: string;
  mid: string;
  tip: string;
  edge: string;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  depth: number;
  opacity: number;
  vx: number;
  vy: number;
  speed: number;
  swayAmpX: number;
  swayFreqX: number;
  swayPhaseX: number;
  rotation: number;
  rotationSpeed: number;
  spin: number;
  spinSpeed: number;
  paletteIndex: number;
}

const PALETTE_VARIANTS: { spring: Palette; autumn: Palette }[] = [
  {
    spring: { stem: "#fadde6", mid: "#f5c6d6", tip: "#fff6f9", edge: "#efb3c8" },
    autumn: { stem: "#b8402f", mid: "#e8a020", tip: "#f5c56b", edge: "#8c301f" },
  },
  {
    spring: { stem: "#f5c6d6", mid: "#efb3c8", tip: "#fff6f9", edge: "#fadde6" },
    autumn: { stem: "#d9722f", mid: "#f5c56b", tip: "#ffe8a8", edge: "#a85a2a" },
  },
  {
    spring: { stem: "#efb3c8", mid: "#fadde6", tip: "#fff6f9", edge: "#f5c6d6" },
    autumn: { stem: "#a85a2a", mid: "#d9722f", tip: "#e8b95c", edge: "#7a3d1f" },
  },
  {
    spring: { stem: "#fadde6", mid: "#fff6f9", tip: "#f5c6d6", edge: "#efb3c8" },
    autumn: { stem: "#a85a2a", mid: "#e8b95c", tip: "#f5dcb0", edge: "#8c4a1f" },
  },
];

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function hexToRgb(hex: string) {
  const cleaned = hex.replace("#", "");
  const bigint = parseInt(cleaned, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b]
    .map((v) => Math.round(v).toString(16).padStart(2, "0"))
    .join("")}`;
}

function lerpColor(a: string, b: string, t: number) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex(
    ca.r + (cb.r - ca.r) * t,
    ca.g + (cb.g - ca.g) * t,
    ca.b + (cb.b - ca.b) * t
  );
}

function paletteForSeason(season: number): Palette[] {
  return PALETTE_VARIANTS.map((v) => ({
    stem: lerpColor(v.spring.stem, v.autumn.stem, season),
    mid: lerpColor(v.spring.mid, v.autumn.mid, season),
    tip: lerpColor(v.spring.tip, v.autumn.tip, season),
    edge: lerpColor(v.spring.edge, v.autumn.edge, season),
  }));
}

function createPetal(w: number, h: number, yOffset = 0): Petal {
  const depth = 0.3 + Math.random() * 0.7;
  const vy = 25 + Math.random() * 55 * depth; // downward only, ~25-80 px/s
  const vx = (Math.random() * 2 - 1) * 25; // -25 to +25 px/s

  return {
    x: Math.random() * w,
    y: yOffset - Math.random() * h,
    size: (6 + Math.random() * 8) * depth,
    depth,
    opacity: 0.55 + Math.random() * 0.3,
    vx,
    vy,
    speed: Math.sqrt(vx * vx + vy * vy),
    swayAmpX: (3 + Math.random() * 10) * depth,
    swayFreqX: 0.12 + Math.random() * 0.24,
    swayPhaseX: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.7,
    spin: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 0.6,
    paletteIndex: Math.floor(Math.random() * PALETTE_VARIANTS.length),
  };
}

function drawPetalPath(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.55);
  ctx.bezierCurveTo(
    size * 0.75,
    size * 0.45,
    size * 0.85,
    -size * 0.55,
    size * 0.22,
    -size * 0.92
  );
  ctx.quadraticCurveTo(0, -size * 1.15, -size * 0.22, -size * 0.92);
  ctx.bezierCurveTo(
    -size * 0.85,
    -size * 0.55,
    -size * 0.75,
    size * 0.45,
    0,
    size * 0.55
  );
  ctx.closePath();
}

function drawLeafPath(ctx: CanvasRenderingContext2D, size: number) {
  const s = size;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.55); // stem
  ctx.quadraticCurveTo(s * 0.48, s * 0.45, s * 0.58, s * 0.15);
  ctx.quadraticCurveTo(s * 0.62, -s * 0.15, s * 0.38, -s * 0.55);
  ctx.quadraticCurveTo(s * 0.18, -s * 0.82, 0, -s); // tip
  ctx.quadraticCurveTo(-s * 0.18, -s * 0.82, -s * 0.38, -s * 0.55);
  ctx.quadraticCurveTo(-s * 0.62, -s * 0.15, -s * 0.58, s * 0.15);
  ctx.quadraticCurveTo(-s * 0.48, s * 0.45, 0, s * 0.55);
  ctx.closePath();
}

function drawLeafVeins(ctx: CanvasRenderingContext2D, size: number) {
  const s = size;
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.lineTo(0, -s * 0.85);
  ctx.stroke();

  const positions = [-0.1, -0.3, -0.55, -0.75];
  const len = s * 0.32;
  for (const y of positions) {
    const yy = y * s;
    ctx.save();
    ctx.translate(0, yy);
    ctx.rotate(Math.PI / 5);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, 0);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(0, yy);
    ctx.rotate(-Math.PI / 5);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, 0);
    ctx.stroke();
    ctx.restore();
  }
}

function PetalCanvas({ className, intro }: { className?: string; intro?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const dprRef = useRef(1);
  const petalsRef = useRef<Petal[]>([]);
  const dimsRef = useRef({ w: 0, h: 0 });
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const reducedRef = useRef(false);
  const seasonRef = useRef(0);
  const gustRef = useRef({
    active: false,
    elapsed: 0,
    duration: 3500,
    nextTime: 0,
    angle: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    ctxRef.current = ctx;
    ctx.imageSmoothingEnabled = false;

    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
      dprRef.current = dpr;
      dimsRef.current = { w, h };

      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = w < 768 ? 50 : 120;
      const count = intro ? Math.floor(targetCount * 0.4) : targetCount;
      petalsRef.current = Array.from({ length: count }, () => createPetal(w, h));

      if (reducedRef.current) {
        draw();
      }
    }

    function updateSeason() {
      const scrollH = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollH <= 0) {
        seasonRef.current = 0;
        return;
      }
      seasonRef.current = Math.min(1, Math.max(0, window.scrollY / scrollH));
    }

    function drawPetalShape(p: Petal, palette: Palette, season: number) {
      const ctx = ctxRef.current!;
      const { size } = p;
      const leafiness = season > 0.4 ? Math.min(1, (season - 0.4) / 0.6) : 0;

      const px = p.depth < 0.6 ? Math.round(p.x) : p.x;
      const py = p.depth < 0.6 ? Math.round(p.y) : p.y;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(p.rotation);
      ctx.scale(Math.cos(p.spin), 1);

      const grad = ctx.createLinearGradient(0, size * 0.55, 0, -size * 0.95);
      grad.addColorStop(0, palette.stem);
      grad.addColorStop(0.55, palette.mid);
      grad.addColorStop(1, palette.tip);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = grad;

      if (season > 0.4) {
        drawLeafPath(ctx, size);
      } else {
        drawPetalPath(ctx, size);
      }
      ctx.fill();

      ctx.lineWidth = 0.75;
      ctx.strokeStyle = palette.edge;
      ctx.stroke();

      if (season > 0.4) {
        ctx.strokeStyle = `rgba(80, 40, 20, ${0.15 + leafiness * 0.2})`;
        drawLeafVeins(ctx, size);
      } else {
        ctx.strokeStyle = "rgba(170, 70, 105, 0.35)";
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(0, size * 0.45);
        ctx.quadraticCurveTo(size * 0.05, -size * 0.1, 0, -size * 0.85);
        ctx.stroke();
      }

      ctx.restore();
    }

    function draw() {
      const ctx = ctxRef.current;
      const { w, h } = dimsRef.current;
      if (!ctx) return;

      const season = seasonRef.current;
      const palettes = paletteForSeason(season);
      const isLeaf = season > 0.4;

      ctx.clearRect(0, 0, w, h);

      for (const p of petalsRef.current) {
        // Leaves tumble more heavily: slow fall, wider sway, more rotation
        if (isLeaf) {
          p.swayAmpX = Math.max(p.swayAmpX, (6 + Math.random() * 20.4) * p.depth * 1.6);
          p.rotationSpeed *= 1.005;
        }
        drawPetalShape(p, palettes[p.paletteIndex], season);
      }
    }

    function easeInOutSine(t: number) {
      return -(Math.cos(Math.PI * t) - 1) / 2;
    }

    function gustMultiplier(elapsed: number, duration: number, rampMs: number) {
      if (elapsed < rampMs) {
        return easeInOutSine(elapsed / rampMs);
      }
      if (elapsed > duration - rampMs) {
        return easeInOutSine((duration - elapsed) / rampMs);
      }
      return 1;
    }

    function loop(time: number) {
      rafRef.current = requestAnimationFrame(loop);

      const dt = lastTimeRef.current ? Math.min((time - lastTimeRef.current) / 1000, 0.05) : 0;
      lastTimeRef.current = time;

      updateSeason();

      const { w, h } = dimsRef.current;
      const season = seasonRef.current;
      const leafiness = season > 0.4 ? Math.min(1, (season - 0.4) / 0.6) : 0;
      const gust = gustRef.current;

      if (gust.active) {
        gust.elapsed += dt * 1000;
        if (gust.elapsed >= gust.duration) {
          gust.active = false;
          gust.nextTime = time + 7000 + Math.random() * 3000;
        }
      } else if (time >= gust.nextTime) {
        gust.active = true;
        gust.elapsed = 0;
        gust.angle = Math.random() * Math.PI * 2;
      }

      const rampMs = 1200;
      const m = gust.active
        ? gustMultiplier(gust.elapsed, gust.duration, rampMs)
        : 0;
      const gustMult = 1 + m * 0.15; // downward up to 1.15x
      const gustPush = m * 0.15; // horizontal push factor
      const gustDirX = Math.cos(gust.angle);

      for (const p of petalsRef.current) {
        const t = time / 1000;
        const turbVx = Math.sin(t * p.swayFreqX + p.swayPhaseX) * p.swayAmpX * (1 + leafiness * 0.5);
        const gustVx = gustDirX * p.speed * gustPush;

        p.x += (p.vx + turbVx + gustVx) * dt;
        p.y += p.vy * (1 - leafiness * 0.2) * gustMult * dt;
        p.rotation += p.rotationSpeed * (1 + leafiness * 0.5) * gustMult * dt;
        p.spin += p.spinSpeed * gustMult * dt;

        if (p.x < -p.size) {
          p.x = w + p.size;
        } else if (p.x > w + p.size) {
          p.x = -p.size;
        }

        if (p.y > h + p.size) {
          Object.assign(p, createPetal(w, h, 0));
        }
      }

      draw();
    }

    resize();
    updateSeason();
    window.addEventListener("resize", resize);

    if (!reducedRef.current) {
      gustRef.current.nextTime = performance.now() + 7000 + Math.random() * 3000;
      rafRef.current = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className ?? "pointer-events-none fixed inset-0 z-[1] h-full w-full"}
      aria-hidden="true"
    />
  );
}

export default function FallingPetals({ className, intro }: { className?: string; intro?: boolean }) {
  const isClient = useIsClient();

  if (!isClient) {
    return (
      <div
        className={className ?? "pointer-events-none fixed inset-0 z-[1]"}
        aria-hidden="true"
      />
    );
  }

  return <PetalCanvas className={className} intro={intro} />;
}
