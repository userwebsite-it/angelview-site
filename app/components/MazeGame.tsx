"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";

const SPOTIFY_URL = "https://open.spotify.com/artist/20qltu5Cnhznb1ICESm3hn";

const COLS = 19;
const ROWS = 17;
const CELL = 24;
const CANVAS_W = COLS * CELL; // 456
const CANVAS_H = ROWS * CELL; // 408

const BG_COLOR = "#2a1a26";
const WALL_STROKE = "#ff9ec4";
const PELLET_COLOR = "#ffeaf2";
const ENEMY_COLOR = "#9ca3af";

const PLAYER_SPEED = 5.5; // cells per second
const ENEMY_SPEED = 4.5;  // cells per second
const CHASE_RANGE_CELLS = 5;
const ENEMY_HIT_CELLS = 0.45;

const TUNNEL_ROWS = [5, 13];

const MAZE_MAP: string[] = [
  "###################",
  "#.................#",
  "#.#.###.#.#.###.#.#",
  "#.......#.#.......#",
  "#.###.#.#.#.#.###.#",
  "......#.#.#.#......",
  "#.#.#.#.#.#.#.#.#.#",
  "#...#.........#...#",
  "###.#.#.....#.#.###",
  "#.................#",
  "#.###.#.###.#.###.#",
  "#.................#",
  "#.#.#.#.###.#.#.#.#",
  "..................#",
  "#.#.#.#.###.#.#.#.#",
  "#.................#",
  "###################",
];

const COVER_TOKENS: { cover: number; title: string; audio: string; r: number; c: number }[] = [
  { cover: 1, title: "want2erase", audio: "/want2erase.mp3", r: 1, c: 1 },
  { cover: 2, title: "Rush", audio: "/rush.mp3", r: 1, c: 17 },
  { cover: 3, title: "pinky swear", audio: "/pinkyswear.mp3", r: 15, c: 1 },
  { cover: 4, title: "Capable", audio: "/capable.mp3", r: 15, c: 17 },
  { cover: 5, title: "parasite", audio: "/parasite.mp3", r: 8, c: 9 },
];

type Cell = { r: number; c: number };
type Point = { x: number; y: number };

type Actor = {
  cell: Cell;
  target: Cell;
  pixel: Point;
  dir: Cell | null;
  moving: boolean;
  progress: number;
};

const DIRS: Cell[] = [
  { r: -1, c: 0 },
  { r: 1, c: 0 },
  { r: 0, c: -1 },
  { r: 0, c: 1 },
];

const KEY_MAP: Record<string, string> = {
  arrowup: "up",
  w: "up",
  arrowdown: "down",
  s: "down",
  arrowleft: "left",
  a: "left",
  arrowright: "right",
  d: "right",
};

const DIR_INPUTS: Record<string, Cell> = {
  up: { r: -1, c: 0 },
  down: { r: 1, c: 0 },
  left: { r: 0, c: -1 },
  right: { r: 0, c: 1 },
};

function buildGrid(): boolean[][] {
  return MAZE_MAP.map((row) => row.split("").map((ch) => ch === "#"));
}

function inGrid(r: number, c: number): boolean {
  return r >= 0 && r < ROWS && c >= 0 && c < COLS;
}

function isTunnelEdge(r: number, c: number): boolean {
  return TUNNEL_ROWS.includes(r) && (c === 0 || c === COLS - 1);
}

function cellCenter(cell: Cell): Point {
  return { x: cell.c * CELL + CELL / 2, y: cell.r * CELL + CELL / 2 };
}

function sameDir(a: Cell, b: Cell): boolean {
  return a.r === b.r && a.c === b.c;
}

function getMoveTarget(cell: Cell, dir: Cell): Cell {
  let r = cell.r + dir.r;
  let c = cell.c + dir.c;
  if (TUNNEL_ROWS.includes(cell.r) && cell.c === 0 && dir.c === -1) {
    c = COLS - 1;
  } else if (TUNNEL_ROWS.includes(cell.r) && cell.c === COLS - 1 && dir.c === 1) {
    c = 0;
  }
  return { r, c };
}

function isLegal(grid: boolean[][], cell: Cell, dir: Cell): boolean {
  const t = getMoveTarget(cell, dir);
  return inGrid(t.r, t.c) && !grid[t.r][t.c];
}

function isWrapped(cell: Cell, target: Cell): boolean {
  return Math.abs(target.c - cell.c) > 1 || Math.abs(target.r - cell.r) > 1;
}

function MazeGame({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<boolean[][]>([]);
  const pelletsRef = useRef<Set<string>>(new Set());
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef(0);
  const onCloseRef = useRef(onClose);
  const lastTimeRef = useRef<number | null>(null);
  const lastRenderRef = useRef<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadingAudioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef(0);
  const mountedRef = useRef(false);

  // All per-frame game state lives in refs; only rare UI screens use useState.
  const scoreRef = useRef(0);
  const songsFoundRef = useRef(0);
  const gameOverRef = useRef(false);
  const wonRef = useRef(false);
  const toastRef = useRef<string | null>(null);
  const toastTimeoutRef = useRef(0);
  const uiFlushTimeoutRef = useRef(0);

  const playerRef = useRef<Actor>({
    cell: { r: 1, c: 1 },
    target: { r: 1, c: 1 },
    pixel: cellCenter({ r: 1, c: 1 }),
    dir: null,
    moving: false,
    progress: 0,
  });
  const heldStackRef = useRef<string[]>([]);
  const desiredDirRef = useRef<Cell | null>(null);

  const enemiesRef = useRef<Actor[]>([
    {
      cell: { r: 15, c: 9 },
      target: { r: 15, c: 9 },
      pixel: cellCenter({ r: 15, c: 9 }),
      dir: { r: 0, c: -1 },
      moving: false,
      progress: 0,
    },
    {
      cell: { r: 8, c: 3 },
      target: { r: 8, c: 3 },
      pixel: cellCenter({ r: 8, c: 3 }),
      dir: { r: 0, c: 1 },
      moving: false,
      progress: 0,
    },
  ]);

  const collectiblesRef = useRef([...COVER_TOKENS]);
  const [uiTick, setUiTick] = useState(0);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const [resetKey, setResetKey] = useState(0);

  onCloseRef.current = onClose;

  function flushUi() {
    if (uiFlushTimeoutRef.current) {
      window.clearTimeout(uiFlushTimeoutRef.current);
      uiFlushTimeoutRef.current = 0;
    }
    setUiTick((t) => t + 1);
  }

  function scheduleScoreFlush() {
    if (uiFlushTimeoutRef.current) return;
    uiFlushTimeoutRef.current = window.setTimeout(() => {
      uiFlushTimeoutRef.current = 0;
      setUiTick((t) => t + 1);
    }, 120);
  }

  function showToast(title: string) {
    toastRef.current = title;
    if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = window.setTimeout(() => {
      toastRef.current = null;
      setUiTick((t) => t + 1);
    }, 2500);
    flushUi();
  }

  function stopAudio() {
    cancelAnimationFrame(fadeRafRef.current);
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {}
      audioRef.current = null;
    }
    if (fadingAudioRef.current) {
      try {
        fadingAudioRef.current.pause();
      } catch {}
      fadingAudioRef.current = null;
    }
  }

  function fadeOutAudio(audio: HTMLAudioElement) {
    cancelAnimationFrame(fadeRafRef.current);
    const start = audio.volume;
    const startTime = performance.now();
    const duration = 300;

    const fade = (now: number) => {
      const elapsed = now - startTime;
      const nextVol = Math.max(0, start * (1 - elapsed / duration));
      audio.volume = nextVol;
      if (elapsed < duration && fadingAudioRef.current === audio) {
        fadeRafRef.current = requestAnimationFrame(fade);
      } else {
        try {
          audio.pause();
        } catch {}
        if (fadingAudioRef.current === audio) fadingAudioRef.current = null;
      }
    };
    fadeRafRef.current = requestAnimationFrame(fade);
  }

  function playTrack(src: string) {
    if (fadingAudioRef.current) {
      cancelAnimationFrame(fadeRafRef.current);
      try {
        fadingAudioRef.current.pause();
      } catch {}
      fadingAudioRef.current = null;
    }

    const previous = audioRef.current;
    const audio = new Audio(src);
    audio.volume = mutedRef.current ? 0 : 1;
    audioRef.current = audio;
    audio.play().catch(() => {
      // Missing file or autoplay restriction — fail silently
    });

    if (previous && previous !== audio) {
      fadingAudioRef.current = previous;
      fadeOutAudio(previous);
    }
  }

  function resetGame() {
    stopAudio();
    setResetKey((k) => k + 1);
  }

  useEffect(() => {
    if (!open) return;
    mountedRef.current = true;

    // Reset game state
    gridRef.current = buildGrid();
    const pellets = new Set<string>();
    for (let r = 1; r < ROWS - 1; r++) {
      for (let c = 1; c < COLS - 1; c++) {
        if (!gridRef.current[r][c] && (r + c) % 2 === 0) {
          pellets.add(`${r},${c}`);
        }
      }
    }
    pellets.delete("1,1");
    COVER_TOKENS.forEach((t) => pellets.delete(`${t.r},${t.c}`));
    pelletsRef.current = pellets;

    playerRef.current = {
      cell: { r: 1, c: 1 },
      target: { r: 1, c: 1 },
      pixel: cellCenter({ r: 1, c: 1 }),
      dir: null,
      moving: false,
      progress: 0,
    };
    heldStackRef.current = [];
    desiredDirRef.current = null;

    enemiesRef.current = [
      {
        cell: { r: 15, c: 9 },
        target: { r: 15, c: 9 },
        pixel: cellCenter({ r: 15, c: 9 }),
        dir: { r: 0, c: -1 },
        moving: false,
        progress: 0,
      },
      {
        cell: { r: 8, c: 3 },
        target: { r: 8, c: 3 },
        pixel: cellCenter({ r: 8, c: 3 }),
        dir: { r: 0, c: 1 },
        moving: false,
        progress: 0,
      },
    ];

    collectiblesRef.current = [...COVER_TOKENS];
    lastTimeRef.current = null;
    lastRenderRef.current = 0;

    scoreRef.current = 0;
    songsFoundRef.current = 0;
    gameOverRef.current = false;
    wonRef.current = false;
    toastRef.current = null;
    flushUi();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    ctxRef.current = ctx;

    const offscreen = document.createElement("canvas");
    offscreen.width = CANVAS_W;
    offscreen.height = CANVAS_H;
    const offCtx = offscreen.getContext("2d", { alpha: false });
    if (!offCtx) return;
    offscreenRef.current = offscreen;

    // Background
    offCtx.fillStyle = BG_COLOR;
    offCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Flat walls — no shadow/glow
    offCtx.strokeStyle = WALL_STROKE;
    offCtx.lineWidth = 2;

    const grid = gridRef.current;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c]) continue;
        const x1 = c * CELL;
        const y1 = r * CELL;
        const x2 = x1 + CELL;
        const y2 = y1 + CELL;

        const top = !inGrid(r - 1, c) || grid[r - 1][c];
        const bottom = !inGrid(r + 1, c) || grid[r + 1][c];
        const left = !(isTunnelEdge(r, c) && c === 0) && (!inGrid(r, c - 1) || grid[r][c - 1]);
        const right = !(isTunnelEdge(r, c) && c === COLS - 1) && (!inGrid(r, c + 1) || grid[r][c + 1]);

        offCtx.beginPath();
        if (top) {
          offCtx.moveTo(x1, y1);
          offCtx.lineTo(x2, y1);
        }
        if (bottom) {
          offCtx.moveTo(x1, y2);
          offCtx.lineTo(x2, y2);
        }
        if (left) {
          offCtx.moveTo(x1, y1);
          offCtx.lineTo(x1, y2);
        }
        if (right) {
          offCtx.moveTo(x2, y1);
          offCtx.lineTo(x2, y2);
        }
        offCtx.stroke();
      }
    }

    function loadImages() {
      if (imagesRef.current.length === 5) return Promise.resolve();
      imagesRef.current = [];
      const promises: Promise<void>[] = [];
      for (let i = 1; i <= 5; i++) {
        const img = new Image();
        img.src = `/cover${i}.png`;
        imagesRef.current.push(img);
        promises.push(
          new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
        );
      }
      return Promise.all(promises);
    }

    const pushHeld = (name: string) => {
      const stack = heldStackRef.current;
      if (!stack.includes(name)) stack.push(name);
      desiredDirRef.current = DIR_INPUTS[name];
    };

    const removeHeld = (name: string) => {
      const stack = heldStackRef.current;
      const idx = stack.indexOf(name);
      if (idx >= 0) stack.splice(idx, 1);
      desiredDirRef.current = stack.length > 0 ? DIR_INPUTS[stack[stack.length - 1]] : null;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      const name = KEY_MAP[e.key.toLowerCase()];
      if (name) {
        e.preventDefault();
        pushHeld(name);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const name = KEY_MAP[e.key.toLowerCase()];
      if (name) {
        e.preventDefault();
        removeHeld(name);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    function chooseEnemyDirection(enemy: Actor): Cell | null {
      const grid = gridRef.current;
      const legal = DIRS.filter((d) => isLegal(grid, enemy.cell, d));
      if (legal.length === 0) return null;

      const reverse = enemy.dir ? { r: -enemy.dir.r, c: -enemy.dir.c } : null;
      const nonReverse = reverse
        ? legal.filter((d) => !sameDir(d, reverse))
        : legal;
      const pool = nonReverse.length > 0 ? nonReverse : legal;

      const player = playerRef.current;
      const distCells = Math.hypot(
        player.cell.c - enemy.cell.c,
        player.cell.r - enemy.cell.r
      );
      const chasing = distCells < CHASE_RANGE_CELLS;

      if (chasing) {
        let best: Cell | null = null;
        let bestDist = Infinity;
        for (const d of pool) {
          const t = getMoveTarget(enemy.cell, d);
          const nd = Math.hypot(player.cell.c - t.c, player.cell.r - t.r);
          if (nd < bestDist) {
            bestDist = nd;
            best = d;
          }
        }
        if (best && Math.random() < 0.6) return best;
        return pool[Math.floor(Math.random() * pool.length)];
      }

      return pool[Math.floor(Math.random() * pool.length)];
    }

    function advanceActor(
      actor: Actor,
      speed: number,
      dt: number,
      chooseDir: () => Cell | null
    ) {
      const grid = gridRef.current;

      if (!actor.moving) {
        const dir = chooseDir();
        if (dir && isLegal(grid, actor.cell, dir)) {
          actor.dir = dir;
          actor.target = getMoveTarget(actor.cell, dir);
          actor.moving = true;
          actor.progress = 0;
          if (isWrapped(actor.cell, actor.target)) {
            actor.cell = { ...actor.target };
          }
        }
      }

      if (actor.moving) {
        actor.progress += speed * dt;
        while (actor.progress >= 1) {
          actor.progress -= 1;
          actor.cell = { ...actor.target };
          const dir = chooseDir();
          if (dir && isLegal(grid, actor.cell, dir)) {
            actor.dir = dir;
            actor.target = getMoveTarget(actor.cell, dir);
            if (isWrapped(actor.cell, actor.target)) {
              actor.cell = { ...actor.target };
            }
          } else {
            actor.moving = false;
            actor.dir = null;
            actor.progress = 0;
            break;
          }
        }
      }

      if (actor.moving) {
        actor.pixel = {
          x: actor.cell.c * CELL + CELL / 2 + (actor.target.c - actor.cell.c) * CELL * actor.progress,
          y: actor.cell.r * CELL + CELL / 2 + (actor.target.r - actor.cell.r) * CELL * actor.progress,
        };
      } else {
        actor.pixel = cellCenter(actor.cell);
      }
    }

    const update = (dt: number) => {
      if (gameOverRef.current || wonRef.current) return;

      const playerChooseDir = () => {
        const grid = gridRef.current;
        const player = playerRef.current;
        const desired = desiredDirRef.current;
        const current = player.dir;
        if (desired && isLegal(grid, player.cell, desired)) return desired;
        if (
          current &&
          heldStackRef.current.some((name) => sameDir(DIR_INPUTS[name], current)) &&
          isLegal(grid, player.cell, current)
        ) {
          return current;
        }
        return null;
      };
      advanceActor(playerRef.current, PLAYER_SPEED, dt, playerChooseDir);

      const player = playerRef.current;

      // Pellet collection
      const pelletKey = `${player.cell.r},${player.cell.c}`;
      if (pelletsRef.current.has(pelletKey)) {
        pelletsRef.current.delete(pelletKey);
        scoreRef.current += 10;
        scheduleScoreFlush();
      }

      // Cover collection
      const remaining = collectiblesRef.current.filter((item) => {
        if (player.cell.r === item.r && player.cell.c === item.c) {
          scoreRef.current += 100;
          songsFoundRef.current += 1;
          showToast(item.title);
          playTrack(item.audio);
          if (songsFoundRef.current === 5) {
            wonRef.current = true;
          }
          return false;
        }
        return true;
      });
      if (remaining.length !== collectiblesRef.current.length) {
        collectiblesRef.current = remaining;
        flushUi();
      }

      // Enemies
      enemiesRef.current.forEach((enemy) => {
        advanceActor(enemy, ENEMY_SPEED, dt, () => chooseEnemyDirection(enemy));
        const hitDist = Math.hypot(
          player.pixel.x - enemy.pixel.x,
          player.pixel.y - enemy.pixel.y
        );
        if (hitDist < CELL * ENEMY_HIT_CELLS) {
          gameOverRef.current = true;
          flushUi();
        }
      });
    };

    const draw = () => {
      const ctx = ctxRef.current;
      const offscreen = offscreenRef.current;
      if (!ctx || !offscreen) return;

      // Static layer only
      ctx.drawImage(offscreen, 0, 0);

      // Pellets as small rects
      ctx.fillStyle = PELLET_COLOR;
      pelletsRef.current.forEach((key) => {
        const [r, c] = key.split(",").map(Number);
        const x = c * CELL + CELL / 2 - 1.5;
        const y = r * CELL + CELL / 2 - 1.5;
        ctx.fillRect(x, y, 3, 3);
      });

      // Cover tokens
      collectiblesRef.current.forEach((item) => {
        const center = cellCenter(item);
        const img = imagesRef.current[item.cover - 1];

        ctx.save();
        ctx.beginPath();
        ctx.arc(center.x, center.y, 10, 0, Math.PI * 2);
        ctx.strokeStyle = "#f472b6";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.clip();
        if (img && img.complete && img.naturalWidth) {
          ctx.drawImage(img, center.x - 10, center.y - 10, 20, 20);
        } else {
          ctx.fillStyle = "#f9a8d4";
          ctx.fill();
        }
        ctx.restore();
      });

      // Enemies
      ctx.font = '20px "Quicksand", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = ENEMY_COLOR;
      enemiesRef.current.forEach((enemy) => {
        ctx.save();
        ctx.translate(enemy.pixel.x, enemy.pixel.y);
        ctx.fillText("👿", 0, 0);
        ctx.restore();
      });

      // Flat player orb
      const p = playerRef.current.pixel;
      ctx.fillStyle = "#fffdf8";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = (time: number) => {
      if (!mountedRef.current || !open) return;

      const dt = lastTimeRef.current ? Math.min((time - lastTimeRef.current) / 1000, 0.1) : 0;
      lastTimeRef.current = time;
      update(dt);

      // Cap render rate at ~30fps
      if (time - lastRenderRef.current >= 33) {
        lastRenderRef.current = time;
        draw();
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    loadImages().then(() => {
      if (!mountedRef.current || !open) return;
      rafRef.current = requestAnimationFrame(loop);
    });

    return () => {
      mountedRef.current = false;
      cancelAnimationFrame(rafRef.current);
      cancelAnimationFrame(fadeRafRef.current);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
      if (uiFlushTimeoutRef.current) window.clearTimeout(uiFlushTimeoutRef.current);
      stopAudio();
    };
  }, [open, resetKey]);

  const pushHeldButton = (name: string) => {
    const stack = heldStackRef.current;
    if (!stack.includes(name)) stack.push(name);
    desiredDirRef.current = DIR_INPUTS[name];
  };
  const removeHeldButton = (name: string) => {
    const stack = heldStackRef.current;
    const idx = stack.indexOf(name);
    if (idx >= 0) stack.splice(idx, 1);
    desiredDirRef.current = stack.length > 0 ? DIR_INPUTS[stack[stack.length - 1]] : null;
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/60 p-5 backdrop-blur-sm"
      onClick={(e) => {
        if (e.currentTarget === e.target) onClose();
      }}
    >
      <div className="relative flex max-h-[85vh] w-full max-w-[92vw] flex-col items-center overflow-auto rounded-2xl border-4 border-pink-100 bg-white p-5 shadow-2xl sm:max-w-3xl">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex min-h-[48px] min-w-[48px] items-center justify-center text-2xl text-pink-300 transition-colors hover:text-pink-500"
          aria-label="Close"
        >
          ♡
        </button>

        <button
          onClick={() => setMuted((m) => !m)}
          className="absolute left-3 top-3 z-20 flex min-h-[48px] min-w-[48px] items-center justify-center text-lg text-pink-400 transition-colors hover:text-pink-600"
          aria-label={muted ? "Unmute" : "Mute"}
          title={muted ? "Unmute" : "Mute"}
        >
          {muted ? "♪̶" : "♪"}
        </button>

        <div className="relative w-full max-w-full rounded-xl bg-[#2a1a26] p-2 pt-12 sm:max-w-[640px] sm:p-4 sm:pt-14">
          <div className="mb-2 flex items-center justify-between font-mono text-[15px] uppercase tracking-widest text-pink-400 md:text-sm">
            <span>score {scoreRef.current}</span>
            <span>songs found: {songsFoundRef.current} / 5</span>
          </div>

          {toastRef.current && (
            <p
              className="absolute left-0 right-0 top-10 z-10 text-center text-2xl text-pink-300"
              style={{ fontFamily: "var(--font-script), cursive" }}
            >
              {toastRef.current}
            </p>
          )}

          <div className="relative">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="h-auto w-full rounded-lg border-2 border-pink-900/30"
            />

            {gameOverRef.current && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-[#2a1a26]/90 p-4 text-center">
                <p
                  className="text-3xl text-pink-400"
                  style={{ fontFamily: "var(--font-script), cursive" }}
                >
                  you woke angel!! ( ⊙_⊙)
                </p>
                <button
                  onClick={resetGame}
                  className="mt-4 flex min-h-[48px] items-center rounded-full bg-pink-400 px-6 py-2 text-[15px] font-medium text-white shadow transition-transform hover:scale-105 md:text-sm"
                >
                  try again ♡
                </button>
              </div>
            )}

            {wonRef.current && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-[#2a1a26]/90 p-4 text-center">
                <p
                  className="text-3xl text-pink-400"
                  style={{ fontFamily: "var(--font-script), cursive" }}
                >
                  you found all her songs ♡
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={SPOTIFY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] items-center rounded-full bg-pink-400 px-5 py-2 text-[15px] font-medium text-white shadow transition-transform hover:scale-105 md:text-sm"
                  >
                    listen on spotify
                  </a>
                  <button
                    onClick={resetGame}
                    className="flex min-h-[48px] items-center rounded-full bg-white px-5 py-2 text-[15px] font-medium text-pink-400 shadow ring-1 ring-pink-200 transition-transform hover:scale-105 md:text-sm"
                  >
                    play again ♡
                  </button>
                </div>
              </div>
            )}
          </div>

          <p className="mt-2 text-center text-[15px] text-slate-400 md:text-sm">
            hold arrow keys or WASD to move • collect dots & songs • avoid the 👿 clouds
          </p>

          <div className="mt-4 grid select-none grid-cols-3 gap-4 md:hidden">
            <div />
            <button
              className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-pink-900/60 text-pink-200 shadow active:bg-pink-800"
              onPointerDown={() => pushHeldButton("up")}
              onPointerUp={() => removeHeldButton("up")}
              onPointerLeave={() => removeHeldButton("up")}
              aria-label="Up"
            >
              ↑
            </button>
            <div />
            <button
              className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-pink-900/60 text-pink-200 shadow active:bg-pink-800"
              onPointerDown={() => pushHeldButton("left")}
              onPointerUp={() => removeHeldButton("left")}
              onPointerLeave={() => removeHeldButton("left")}
              aria-label="Left"
            >
              ←
            </button>
            <button
              className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-pink-900/60 text-pink-200 shadow active:bg-pink-800"
              onPointerDown={() => pushHeldButton("down")}
              onPointerUp={() => removeHeldButton("down")}
              onPointerLeave={() => removeHeldButton("down")}
              aria-label="Down"
            >
              ↓
            </button>
            <button
              className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-pink-900/60 text-pink-200 shadow active:bg-pink-800"
              onPointerDown={() => pushHeldButton("right")}
              onPointerUp={() => removeHeldButton("right")}
              onPointerLeave={() => removeHeldButton("right")}
              aria-label="Right"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(MazeGame);
