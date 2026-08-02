/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import MazeGame from "./MazeGame";

const COVERS = [
  { id: 1, title: "want2erase", embed: "https://open.spotify.com/embed/album/7gldbjrZSoU2VDkd8ouecm" },
  { id: 2, title: "Rush", embed: "https://open.spotify.com/embed/album/3vp4Dm9i4YvTMTbvXIJIcc" },
  { id: 3, title: "pinky swear", embed: "https://open.spotify.com/embed/album/1oqBfT9nVCZ7c4VSHkRNvh" },
  { id: 4, title: "Capable", embed: "https://open.spotify.com/embed/album/5mYuuPv6BC8uXfyWCrgFqw" },
  { id: 5, title: "parasite", embed: "https://open.spotify.com/embed/album/0TcAvSe5Pp9UWA4zjRuLRW" },
  { id: 6, title: "♡", embed: null },
];

const SPOTIFY_URL = "https://open.spotify.com/artist/20qltu5Cnhznb1ICESm3hn";
const TIKTOK_URL = "https://www.tiktok.com/@dontwakeangel";
const INSTAGRAM_URL = "https://www.instagram.com/dontwakeangel";
const WANT2ERASE_EMBED = "https://open.spotify.com/embed/album/7gldbjrZSoU2VDkd8ouecm";

// EDIT x/y/height HERE to reposition frames
const WALL_LAYOUT: { id: string; x: number; y: number; rotation: number; height?: number; width?: number }[] = [
  { id: "socials", x: 30, y: 16, height: 126, rotation: 0 },
  { id: "cover4", x: 84, y: 16, height: 150, rotation: 2 },
  { id: "cover3", x: 72, y: 38, height: 150, rotation: 1 },
  { id: "cover2", x: 24, y: 45, height: 155, rotation: -1.5 },
  { id: "cover1", x: 50, y: 42, height: 210, rotation: 0 },
  { id: "play", x: 82, y: 62, height: 135, rotation: -1 },
  { id: "plaque", x: 42, y: 80, width: 200, rotation: 0 },
];

const BASEBOARD_BG = "#ffffff";

const FLOOR_TEXTURE = `repeating-linear-gradient(
    45deg,
    #f1e7d4 0px,
    #f1e7d4 38px,
    #e6dac2 38px,
    #e6dac2 40px,
    #f3ead9 40px,
    #f3ead9 78px,
    #e6dac2 78px,
    #e6dac2 80px
  )`;

function CoverImage({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className="block !h-full !w-full object-cover object-top"
      onError={() => {
        if (!triedFallback) {
          const fallback = src.replace(/\.png$/i, ".jpg");
          if (fallback !== src) {
            setImgSrc(fallback);
            setTriedFallback(true);
          }
        }
      }}
    />
  );
}

function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.622.622 0 0 1-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.624.624 0 0 1-.277-1.215c3.809-.87 7.076-.496 9.712 1.115a.625.625 0 0 1 .207.857zm1.223-2.722a.78.78 0 0 1-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.782.782 0 0 1-.98-.519.784.784 0 0 1 .52-.98c3.632-1.104 8.147-.568 11.24 1.336a.782.782 0 0 1 .257 1.072zm.105-2.835c-3.223-1.914-8.54-2.09-11.62-1.156a.937.937 0 1 1-.549-1.793c3.521-1.069 9.374-.865 13.115 1.356a.938.938 0 0 1-.946 1.617z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

function SpotifyEmbed({ src, title }: { src: string; title?: string }) {
  return (
    <iframe
      src={src}
      width="100%"
      height="152"
      style={{ border: "none", borderRadius: "12px" }}
      allow="encrypted-media"
      loading="lazy"
      title={title || "Spotify player"}
    />
  );
}

function Modal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/60 p-5 backdrop-blur-sm"
      onClick={(e) => {
        if (e.currentTarget === e.target) onClose();
      }}
    >
      <div className="card-surface relative max-h-[85vh] w-full max-w-[92vw] overflow-auto rounded-2xl p-5 sm:max-w-xl">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex min-h-[48px] min-w-[48px] items-center justify-center text-2xl text-[#f5c6d6] transition-colors hover:text-[#e0568c]"
          aria-label="Close"
        >
          ♡
        </button>
        <div className="rounded-2xl p-5 pt-10 sm:p-8 sm:pt-12">
          {children}
        </div>
      </div>
    </div>
  );
}

function HangingSign() {
  return (
    <div className="mx-auto mb-4 w-full text-center md:mb-6" style={{ maxWidth: "320px" }} aria-hidden="true">
      {/* nails */}
      <div className="mx-auto flex justify-between" style={{ width: "260px" }}>
        <span className="inline-block h-2 w-2 rounded-full bg-[#c9a48f] shadow-sm" />
        <span className="inline-block h-2 w-2 rounded-full bg-[#c9a48f] shadow-sm" />
      </div>
      {/* hanging strings */}
      <svg width="260" height="20" className="mx-auto block" aria-hidden="true">
        <line x1="10" y1="0" x2="55" y2="20" stroke="#c9a48f" strokeWidth="1.5" />
        <line x1="250" y1="0" x2="205" y2="20" stroke="#c9a48f" strokeWidth="1.5" />
      </svg>
      {/* ribbon plaque */}
      <div
        className="mx-auto flex items-center justify-center px-5 py-2.5 shadow-md"
        style={{
          background: "linear-gradient(180deg, #fffaf6 0%, #f6e3d3 100%)",
          border: "3px solid #e0b98f",
          borderRadius: "4px",
          width: "320px",
        }}
      >
        <span
          className="whitespace-nowrap text-[1.4rem] leading-none text-[#e0568c]"
          style={{ fontFamily: "var(--font-script), cursive" }}
        >
          click the frames to sample ♡
        </span>
      </div>
    </div>
  );
}

function Crest() {
  return (
    <div className="wall-crest absolute left-1/2 top-2 z-20 -translate-x-1/2 text-center">
      <svg
        width="260"
        height="70"
        viewBox="0 0 260 70"
        role="img"
        aria-label="Angel View crest"
      >
        <defs>
          <linearGradient id="crestGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#fdfaf8" />
            <stop offset="100%" stopColor="#f5c6d6" />
          </linearGradient>
        </defs>
        <ellipse
          cx="130"
          cy="35"
          rx="120"
          ry="28"
          fill="url(#crestGrad)"
          stroke="#f0e4e8"
          strokeWidth="2"
        />
        <path
          d="M18 35 Q8 18 28 12 M242 35 Q252 18 232 12"
          fill="none"
          stroke="#f0e4e8"
          strokeWidth="1.5"
        />
        <text
          x="130"
          y="45"
          textAnchor="middle"
          fill="#e0568c"
          fontSize="26"
          style={{ fontFamily: "var(--font-script), cursive" }}
        >
          ♡ Angel View ♡
        </text>
      </svg>
      <p
        className="mt-0.5 text-[15px] tracking-wide text-[#8a8288] md:text-sm"
        style={{ fontFamily: "var(--font-body), 'Quicksand', sans-serif" }}
      >
        click the frames to hear her songs ♡
      </p>
    </div>
  );
}

function MobileRoom({
  onSelectCover,
  onOpenMusic,
  onOpenGame,
}: {
  onSelectCover: (index: number) => void;
  onOpenMusic: () => void;
  onOpenGame: () => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  const DESIGN_WIDTH = 900;
  const DESIGN_HEIGHT = 640;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const h = el.clientHeight;
      const s = h / DESIGN_HEIGHT;
      setScale(s);
      requestAnimationFrame(() => {
        const scaledW = DESIGN_WIDTH * s;
        const centerX = scaledW * 0.5; // cover1 sits at x = 50%
        const maxScroll = Math.max(0, scaledW - el.clientWidth);
        el.scrollLeft = Math.max(0, Math.min(centerX - el.clientWidth / 2, maxScroll));
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="relative z-0 h-[70vh] w-full overflow-x-auto overflow-y-hidden rounded-2xl shadow-2xl md:hidden"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-[30px] bg-gradient-to-r from-[#fdeef4] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-[30px] bg-gradient-to-l from-[#fdeef4] to-transparent" />

        <div
          className="relative h-full flex-shrink-0"
          style={{ width: DESIGN_WIDTH * scale }}
        >
          <div
            className="absolute left-0 top-0 flex flex-col"
            style={{
              width: DESIGN_WIDTH,
              height: DESIGN_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            {/* Wallpaper */}
            <div
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                backgroundImage: "url('/wallpaper.png')",
                backgroundRepeat: "repeat",
                backgroundSize: "240px 400px",
                filter: "saturate(1.2)",
              }}
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 z-[1] bg-[#fff0f5]/25" aria-hidden="true" />

            {/* Wall with frames */}
            <div className="gallery-wall pointer-events-none relative z-10 min-h-0 flex-1 overflow-hidden pt-8">
              <Crest />

              {WALL_LAYOUT.map((item) => {
                if (item.id === "plaque") {
                  return (
                    <Plaque
                      key={item.id}
                      x={item.x}
                      y={item.y}
                      width={item.width!}
                      rotation={item.rotation}
                    />
                  );
                }

                if (item.id === "socials") {
                  return (
                    <Frame
                      key={item.id}
                      x={item.x}
                      y={item.y}
                      height={item.height!}
                      rotation={item.rotation}
                      onClick={() => {}}
                    >
                      <div className="flex h-full flex-col items-center justify-center gap-1 bg-white p-1">
                        <a
                          href={SPOTIFY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[#8a8288] transition-colors hover:bg-pink-50 hover:text-[#e0568c]"
                          aria-label="Spotify"
                        >
                          <SpotifyIcon className="h-3 w-3" />
                        </a>
                        <a
                          href={TIKTOK_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[#8a8288] transition-colors hover:bg-pink-50 hover:text-[#e0568c]"
                          aria-label="TikTok"
                        >
                          <TikTokIcon className="h-3 w-3" />
                        </a>
                        <a
                          href={INSTAGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[#8a8288] transition-colors hover:bg-pink-50 hover:text-[#e0568c]"
                          aria-label="Instagram"
                        >
                          <InstagramIcon className="h-3 w-3" />
                        </a>
                      </div>
                    </Frame>
                  );
                }

                if (item.id === "play") {
                  return (
                    <Frame
                      key={item.id}
                      x={item.x}
                      y={item.y}
                      height={item.height!}
                      rotation={item.rotation}
                      onClick={onOpenMusic}
                    >
                      <div className="flex h-full items-center justify-center bg-white">
                        <button
                          className="relative flex h-1/2 w-1/2 min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#e0568c] text-white shadow-lg transition-transform hover:scale-110"
                          aria-label="Play music"
                        >
                          <span className="ml-0.5 text-sm">▶</span>
                        </button>
                      </div>
                    </Frame>
                  );
                }

                const coverIndex = parseInt(item.id.replace("cover", ""), 10) - 1;
                const isOval = item.id === "cover2" || item.id === "cover3" || item.id === "cover4";
                const isOrnate = item.id === "cover1";

                return (
                  <Frame
                    key={item.id}
                    x={item.x}
                    y={item.y}
                    height={item.height!}
                    rotation={item.rotation}
                    shape={isOval ? "oval" : "rect"}
                    ornate={isOrnate}
                    badge
                    onClick={() => onSelectCover(coverIndex)}
                  >
                    <CoverImage
                      src={`/cover${coverIndex + 1}.png`}
                      alt={`Cover ${coverIndex + 1}`}
                    />
                  </Frame>
                );
              })}
            </div>

            {/* Baseboard + floor + furniture: own positioning context so furniture bases anchor to the floor, not the (flex-grown) wall */}
            <div className="relative z-0 flex-shrink-0">
              {/* Baseboard */}
              <div
                className="z-0 h-[10px] w-full"
                style={{ background: BASEBOARD_BG }}
              />

              {/* Floor */}
              <div
                className="z-0 h-[90px] w-full"
                style={{
                  backgroundColor: "#f1e7d4",
                  backgroundImage: FLOOR_TEXTURE,
                }}
              />

              {/* Chair */}
              <div className="pointer-events-none absolute bottom-[80px] left-0 z-[5] w-[18%]">
                <img
                  src="/chair.png"
                  alt=""
                  className="h-auto max-h-[240px] w-full select-none object-bottom object-contain"
                  draggable={false}
                />
                <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/10 blur-[3px]" aria-hidden="true" />
                {/* Heart-frame leaning on the corner of the chair seat */}
                <div className="pointer-events-auto absolute bottom-[20%] left-[calc(70%+35px)] z-20 w-[64px] -translate-x-1/2 -rotate-5 origin-bottom">
                  <div
                    className="pointer-events-none absolute -bottom-1 left-1/2 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/10 blur-[2px]"
                    aria-hidden="true"
                  />
                  <Frame
                    x={50}
                    y={50}
                    height={120}
                    rotation={0}
                    badge
                    onClick={() => onSelectCover(5)}
                  >
                    <CoverImage src="/cover6.png" alt="Cover 6" />
                  </Frame>
                </div>
              </div>

              {/* Mannequin */}
              <div className="pointer-events-none absolute bottom-[80px] right-[2%] z-[5] w-[15%]">
                <img
                  src="/mannequin.png"
                  alt=""
                  className="h-auto max-h-[260px] w-full select-none object-bottom object-contain"
                  draggable={false}
                />
                <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/10 blur-[3px]" aria-hidden="true" />
              </div>

              {/* Arcade cabinet */}
              <div className="pointer-events-auto absolute bottom-[80px] left-[4%] z-[6] w-[34%] group">
                <div className="relative h-full w-auto transition-transform duration-300 ease-out group-hover:scale-[1.04]">
                  <img
                    src="/arcade.png"
                    alt="Arcade cabinet"
                    className="h-auto max-h-[230px] w-auto select-none object-bottom object-contain"
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[70%] -translate-x-1/2 rounded-full bg-black/10 blur-[3px]" aria-hidden="true" />
                  <div
                    className="pointer-events-none absolute top-[18%] left-1/2 z-20 h-[22%] w-[54%] -translate-x-1/2 rounded-sm bg-pink-400/20 animate-pulse shadow-[0_0_14px_rgba(236,72,153,0.65)] blur-[1px]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -top-10 left-1/2 z-30 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-white/95 px-2 py-1 text-sm text-pink-400 shadow group-hover:block md:block"
                    style={{ fontFamily: "var(--font-script), cursive" }}
                  >
                    play angel&apos;s maze ♡
                  </div>
                </div>
                <button
                  type="button"
                  className="absolute inset-0 cursor-pointer"
                  aria-label="Play angel's maze"
                  onClick={onOpenGame}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p
        className="mt-3 text-center text-[0.85rem] text-[#e0568c] md:hidden"
        style={{ fontFamily: "var(--font-script), cursive" }}
      >
        swipe to explore the room →
      </p>
    </>
  );
}

export default function GalleryWall() {
  const [selectedCover, setSelectedCover] = useState<number | null>(null);
  const [musicOpen, setMusicOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const closeGame = useCallback(() => setGameOpen(false), []);

  return (
    <section
      className="relative flex h-auto w-full flex-col px-4 py-6 md:py-10"
    >
      <HangingSign />

      <div
        className="relative z-0 mx-auto hidden h-auto min-h-[520px] w-full max-w-6xl flex-col overflow-hidden rounded-2xl shadow-2xl md:flex md:min-h-[640px]"
      >
        {/* Saturated wallpaper layer */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/wallpaper.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "240px 400px",
            filter: "saturate(1.2)",
          }}
          aria-hidden="true"
        />
        {/* Soft pink wallpaper overlay */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[#fff0f5]/25" aria-hidden="true" />

        {/* Wall with frames */}
        <div className="gallery-wall pointer-events-none relative z-10 min-h-[280px] flex-1 overflow-hidden md:min-h-0">
          <Crest />

          {WALL_LAYOUT.map((item) => {
            if (item.id === "plaque") {
              return (
                <Plaque
                  key={item.id}
                  x={item.x}
                  y={item.y}
                  width={item.width!}
                  rotation={item.rotation}
                />
              );
            }

            if (item.id === "socials") {
              return (
                <Frame
                  key={item.id}
                  x={item.x}
                  y={item.y}
                  height={item.height!}
                  rotation={item.rotation}
                  onClick={() => {}}
                >
                  <div className="flex h-full flex-col items-center justify-center gap-1 bg-white p-1">
                    <a
                      href={SPOTIFY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[#8a8288] transition-colors hover:bg-pink-50 hover:text-[#e0568c]"
                      aria-label="Spotify"
                    >
                      <SpotifyIcon className="h-3 w-3" />
                    </a>
                    <a
                      href={TIKTOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[#8a8288] transition-colors hover:bg-pink-50 hover:text-[#e0568c]"
                      aria-label="TikTok"
                    >
                      <TikTokIcon className="h-3 w-3" />
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[#8a8288] transition-colors hover:bg-pink-50 hover:text-[#e0568c]"
                      aria-label="Instagram"
                    >
                      <InstagramIcon className="h-3 w-3" />
                    </a>
                  </div>
                </Frame>
              );
            }

            if (item.id === "play") {
              return (
                <Frame
                  key={item.id}
                  x={item.x}
                  y={item.y}
                  height={item.height!}
                  rotation={item.rotation}
                  onClick={() => setMusicOpen(true)}
                >
                  <div className="flex h-full items-center justify-center bg-white">
                    <button
                      className="relative flex h-1/2 w-1/2 min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#e0568c] text-white shadow-lg transition-transform hover:scale-110"
                      aria-label="Play music"
                    >
                      <span className="ml-0.5 text-sm">▶</span>
                    </button>
                  </div>
                </Frame>
              );
            }

            const coverIndex = parseInt(item.id.replace("cover", ""), 10) - 1;
            const isOval = item.id === "cover2" || item.id === "cover3" || item.id === "cover4";
            const isOrnate = item.id === "cover1";

            return (
              <Frame
                key={item.id}
                x={item.x}
                y={item.y}
                height={item.height!}
                rotation={item.rotation}
                shape={isOval ? "oval" : "rect"}
                ornate={isOrnate}
                badge
                onClick={() => setSelectedCover(coverIndex)}
              >
                <CoverImage
                  src={`/cover${coverIndex + 1}.png`}
                  alt={`Cover ${coverIndex + 1}`}
                />
              </Frame>
            );
          })}
        </div>

        {/* Baseboard + floor + furniture: own positioning context so furniture bases anchor to the floor, not the (flex-grown) wall */}
        <div className="relative z-0 flex-shrink-0">
          {/* Baseboard */}
          <div
            className="z-0 h-[10px] w-full md:h-[14px]"
            style={{
              background: BASEBOARD_BG,
            }}
          />

          {/* Floor */}
          <div
            className="z-0 h-[90px] w-full md:h-[110px]"
            style={{
              backgroundColor: "#f1e7d4",
              backgroundImage: FLOOR_TEXTURE,
            }}
          />

          {/* Chair */}
          <div className="pointer-events-none absolute bottom-[80px] left-0 z-[5] hidden max-w-[18%] sm:bottom-[80px] sm:block sm:max-w-[14%] md:bottom-[100px] md:max-w-[11%]">
            <img
              src="/chair.png"
              alt=""
              className="h-auto max-h-[240px] w-full select-none object-bottom object-contain"
              draggable={false}
            />
            <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/10 blur-[3px]" aria-hidden="true" />
            {/* Heart-frame leaning on the corner of the chair seat */}
            <div className="pointer-events-auto absolute bottom-[20%] left-[calc(70%+35px)] z-20 w-[64px] -translate-x-1/2 -rotate-5 origin-bottom">
              <div
                className="pointer-events-none absolute -bottom-1 left-1/2 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/10 blur-[2px]"
                aria-hidden="true"
              />
              <Frame
                x={50}
                y={50}
                height={120}
                rotation={0}
                badge
                onClick={() => setSelectedCover(5)}
              >
                <CoverImage src="/cover6.png" alt="Cover 6" />
              </Frame>
            </div>
          </div>

          {/* Mannequin */}
          <div className="pointer-events-none absolute bottom-[80px] right-[2%] z-[5] hidden max-w-[15%] sm:bottom-[80px] sm:block sm:max-w-[11%] md:bottom-[100px] md:max-w-[9%]">
            <img
              src="/mannequin.png"
              alt=""
              className="h-auto max-h-[260px] w-full select-none object-bottom object-contain"
              draggable={false}
            />
            <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/10 blur-[3px]" aria-hidden="true" />
          </div>

          {/* Arcade cabinet */}
          <div className="pointer-events-auto absolute bottom-[80px] left-[4%] z-[6] block max-h-[150px] max-w-[34%] sm:bottom-[80px] sm:left-[8%] sm:max-h-[190px] sm:max-w-[28%] md:bottom-[100px] md:left-[14%] md:max-h-[230px] md:max-w-[22%] group">
            <div className="relative h-full w-auto transition-transform duration-300 ease-out group-hover:scale-[1.04]">
              <img
                src="/arcade.png"
                alt="Arcade cabinet"
                className="h-auto max-h-[230px] w-auto select-none object-bottom object-contain"
                draggable={false}
              />
              <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[70%] -translate-x-1/2 rounded-full bg-black/10 blur-[3px]" aria-hidden="true" />
              <div
                className="pointer-events-none absolute top-[18%] left-1/2 z-20 h-[22%] w-[54%] -translate-x-1/2 rounded-sm bg-pink-400/20 animate-pulse shadow-[0_0_14px_rgba(236,72,153,0.65)] blur-[1px]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-10 left-1/2 z-30 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-white/95 px-2 py-1 text-sm text-pink-400 shadow group-hover:block"
                style={{ fontFamily: "var(--font-script), cursive" }}
              >
                play angel&apos;s maze ♡
              </div>
            </div>
            <button
              type="button"
              className="absolute inset-0 cursor-pointer"
              aria-label="Play angel's maze"
              onClick={() => setGameOpen(true)}
            />
          </div>
        </div>
      </div>

      <MobileRoom
        onSelectCover={setSelectedCover}
        onOpenMusic={() => setMusicOpen(true)}
        onOpenGame={() => setGameOpen(true)}
      />

      {/* Cover modal */}
      <Modal open={selectedCover !== null} onClose={() => setSelectedCover(null)}>
        {selectedCover !== null && (
          <div className="flex w-full flex-col items-center gap-4 text-center">
            {COVERS[selectedCover].embed ? (
              <>
                <div className="h-[200px] w-[150px] overflow-hidden rounded-lg border-8 border-white shadow-md">
                  <CoverImage
                    src={`/cover${selectedCover + 1}.png`}
                    alt={COVERS[selectedCover].title}
                  />
                </div>
                <h2 className="modal-song-title">
                  {COVERS[selectedCover].title}
                </h2>
                <SpotifyEmbed
                  src={COVERS[selectedCover].embed}
                  title={`${COVERS[selectedCover].title} on Spotify`}
                />
              </>
            ) : (
              <div className="aspect-[3/4] w-full max-w-xs overflow-hidden rounded-lg border-8 border-white shadow-md">
                <CoverImage src="/cover6.png" alt="heart art" />
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Music modal */}
      <Modal open={musicOpen} onClose={() => setMusicOpen(false)}>
        <SpotifyEmbed src={WANT2ERASE_EMBED} />
      </Modal>

      <MazeGame open={gameOpen} onClose={closeGame} />
    </section>
  );
}

function Frame({
  x,
  y,
  height,
  rotation,
  width,
  shape = "rect",
  ornate = false,
  badge = false,
  stacked = false,
  stackedClassName = "",
  children,
  onClick,
}: {
  x: number;
  y: number;
  height?: number;
  rotation: number;
  width?: number;
  shape?: "rect" | "oval";
  ornate?: boolean;
  badge?: boolean;
  stacked?: boolean;
  stackedClassName?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const isOval = shape === "oval";
  const frameWidth = width !== undefined ? `${width}px` : `${(height ?? 200) / 1.3}px`;
  const aspectRatio = width !== undefined && height !== undefined ? width / height : 1 / 1.3;

  if (stacked) {
    return (
      <div
        onClick={onClick}
        className={`group pointer-events-auto relative cursor-pointer ${stackedClassName}`}
        style={{ transformOrigin: "center center" }}
      >
        <div
          className="frame-inner frame-outer relative w-full overflow-hidden bg-[#f8f8f8]"
          style={{
            padding: "14px",
            border: ornate ? "8px solid #d1d5db" : "6px solid #d1d5db",
            borderRadius: isOval ? "50%" : "4px",
            boxShadow: ornate
              ? "inset 0 0 10px rgba(0,0,0,0.12), 0 0 0 4px #f3f4f6, 0 14px 32px rgba(0,0,0,0.32)"
              : "inset 0 0 8px rgba(0,0,0,0.10), 0 0 0 2px #f3f4f6, 0 10px 22px rgba(0,0,0,0.28)",
          }}
        >
          <div
            className="relative aspect-[3/4] w-full overflow-hidden bg-white"
            style={{
              padding: "10px",
              borderRadius: isOval ? "50%" : "2px",
            }}
          >
            <div
              className={`absolute inset-[10px] overflow-hidden ${
                isOval ? "rounded-[50%]" : "rounded-sm"
              }`}
            >
              <div className="relative h-full w-full">{children}</div>
            </div>
          </div>
          {ornate && (
            <div
              className="pointer-events-none absolute inset-3 rounded-sm border border-slate-300/40"
              style={{ borderRadius: isOval ? "50%" : "2px" }}
            />
          )}
        </div>

        {badge && (
          <div
            className="pointer-events-none absolute bottom-1 right-1 z-10 flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-pink-300 bg-white text-pink-400 shadow-sm note-pulse"
            aria-hidden="true"
          >
            <span className="text-sm leading-none">♪</span>
          </div>
        )}

        {badge && (
          <div
            className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-white/90 px-2 py-1 text-sm text-pink-400 shadow group-hover:block md:block"
            style={{ fontFamily: "var(--font-script), cursive" }}
          >
            click to listen ♡
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="gallery-item group pointer-events-auto absolute cursor-pointer"
      style={{
        top: `${y}%`,
        left: `${x}%`,
        width: frameWidth,
        ["--item-rotate" as string]: `${rotation}deg`,
        transformOrigin: "center center",
      }}
    >
      {/* Outer frame */}
      <div
        className="frame-inner frame-outer relative overflow-hidden bg-[#f8f8f8]"
        style={{
          padding: "14px",
          border: ornate ? "8px solid #d1d5db" : "6px solid #d1d5db",
          borderRadius: isOval ? "50%" : "4px",
          boxShadow: ornate
            ? "inset 0 0 10px rgba(0,0,0,0.12), 0 0 0 4px #f3f4f6, 0 14px 32px rgba(0,0,0,0.32)"
            : "inset 0 0 8px rgba(0,0,0,0.10), 0 0 0 2px #f3f4f6, 0 10px 22px rgba(0,0,0,0.28)",
        }}
      >
        {/* Inner mat / photo area */}
        <div
          className="relative aspect-[3/4] w-full overflow-hidden bg-white"
          style={{
            padding: "10px",
            borderRadius: isOval ? "50%" : "2px",
          }}
        >
          <div
            className={`absolute inset-[10px] overflow-hidden ${
              isOval ? "rounded-[50%]" : "rounded-sm"
            }`}
          >
            <div className="relative h-full w-full">{children}</div>
          </div>
        </div>
        {ornate && (
          <div
            className="pointer-events-none absolute inset-3 rounded-sm border border-slate-300/40"
            style={{ borderRadius: isOval ? "50%" : "2px" }}
          />
        )}
      </div>

      {badge && (
        <div
          className="pointer-events-none absolute bottom-1 right-1 z-10 flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-pink-300 bg-white text-pink-400 shadow-sm note-pulse"
          aria-hidden="true"
        >
          <span className="text-sm leading-none">♪</span>
        </div>
      )}

      {badge && (
        <div
          className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-white/90 px-2 py-1 text-sm text-pink-400 shadow group-hover:block"
          style={{ fontFamily: "var(--font-script), cursive" }}
        >
          click to listen ♡
        </div>
      )}
    </div>
  );
}

function Plaque({
  x,
  y,
  width,
  rotation,
  stacked = false,
}: {
  x: number;
  y: number;
  width: number;
  rotation: number;
  stacked?: boolean;
}) {
  const content = (
    <div
      className="plaque-inner relative overflow-hidden bg-white p-2 text-center"
      style={{
        border: "5px solid #f8f8f8",
        borderStyle: "ridge",
        boxShadow:
          "inset 0 0 12px rgba(0,0,0,0.1), 0 0 0 2px #d1d5db, 0 0 0 5px #f3f4f6, 0 8px 18px rgba(0,0,0,0.22)",
        borderRadius: "4px",
      }}
    >
      <p
        className="text-2xl font-semibold text-slate-400"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        3,264
      </p>
      <p className="text-[15px] uppercase tracking-widest text-pink-400 md:text-sm">
        monthly listeners on Spotify
      </p>
    </div>
  );

  if (stacked) {
    return <div className="w-full">{content}</div>;
  }

  return (
    <div
      className="gallery-item pointer-events-none absolute cursor-default"
      style={{
        top: `${y}%`,
        left: `${x}%`,
        width: `${width}px`,
        ["--item-rotate" as string]: `${rotation}deg`,
        transformOrigin: "center center",
      }}
    >
      {content}
    </div>
  );
}
