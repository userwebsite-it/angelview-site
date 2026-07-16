/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";

const COVERS = [
  { id: 1, title: "want2erase", embed: "https://open.spotify.com/embed/album/7gldbjrZSoU2VDkd8ouecm" },
  { id: 2, title: "rush", embed: "https://open.spotify.com/embed/album/3vp4Dm9i4YvTMTbvXIJIcc" },
  { id: 3, title: "pinky swear", embed: "https://open.spotify.com/embed/album/1oqBfT9nVCZ7c4VSHkRNvh" },
  { id: 4, title: "Capable", embed: "https://open.spotify.com/embed/album/5mYuuPv6BC8uXfyWCrgFqw" },
  { id: 5, title: "parasite", embed: "https://open.spotify.com/embed/album/0TcAvSe5Pp9UWA4zjRuLRW" },
  { id: 6, title: "♡", embed: null },
];

const SPOTIFY_URL = "https://open.spotify.com/artist/20qltu5Cnhznb1ICESm3hn";
const TIKTOK_URL = "https://www.tiktok.com/@dontwakeangel";
const INSTAGRAM_URL = "#";
const WANT2ERASE_EMBED = "https://open.spotify.com/embed/album/7gldbjrZSoU2VDkd8ouecm";

// EDIT x/y/height HERE to reposition frames
const WALL_LAYOUT: { id: string; x: number; y: number; rotation: number; height?: number; width?: number }[] = [
  { id: "socials", x: 50, y: 14, height: 190, rotation: 0 },
  { id: "cover4", x: 10, y: 14, height: 210, rotation: -2 },
  { id: "cover3", x: 90, y: 14, height: 210, rotation: 2 },
  { id: "cover5", x: 26, y: 42, height: 220, rotation: -1.5 },
  { id: "cover1", x: 50, y: 52, height: 300, rotation: 0 },
  { id: "cover2", x: 74, y: 42, height: 220, rotation: 1.5 },
  { id: "play", x: 88, y: 68, height: 190, rotation: -1 },
  { id: "plaque", x: 12, y: 74, width: 230, rotation: 0 },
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
      className="w-full h-full object-cover"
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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.currentTarget === e.target) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-auto rounded-2xl border-4 border-pink-200 bg-white p-1 shadow-[0_25px_60px_rgba(0,0,0,0.35)]">
        <div
          className="rounded-xl p-8"
          style={{
            border: "2px dashed #f9a8d4",
          }}
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-3 text-2xl text-pink-300 transition-colors hover:text-pink-500"
            aria-label="Close"
          >
            ♡
          </button>
          {children}
        </div>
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
            <stop offset="0%" stopColor="#f3f4f6" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d1d5db" />
          </linearGradient>
        </defs>
        <ellipse
          cx="130"
          cy="35"
          rx="120"
          ry="28"
          fill="url(#crestGrad)"
          stroke="#d1d5db"
          strokeWidth="2"
        />
        <path
          d="M18 35 Q8 18 28 12 M242 35 Q252 18 232 12"
          fill="none"
          stroke="#d1d5db"
          strokeWidth="1.5"
        />
        <text
          x="130"
          y="45"
          textAnchor="middle"
          fill="#db2777"
          fontSize="26"
          style={{ fontFamily: "var(--font-script), cursive" }}
        >
          ♡ Angel View ♡
        </text>
      </svg>
      <p
        className="mt-0.5 text-[10px] tracking-wide text-pink-400 md:text-xs"
        style={{ fontFamily: "var(--font-body), 'Quicksand', sans-serif" }}
      >
        click the frames to hear her songs ♡
      </p>
    </div>
  );
}

export default function GalleryWall() {
  const [selectedCover, setSelectedCover] = useState<number | null>(null);
  const [musicOpen, setMusicOpen] = useState(false);

  return (
    <section
      className="relative flex h-auto w-full flex-col px-4 py-6 md:h-screen md:min-h-[720px] md:py-10"
      style={{ backgroundColor: "#fdf0f5" }}
    >
      <div
        className="relative z-0 mx-auto flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-2xl shadow-2xl"
        style={{
          backgroundColor: "#f9dfe8",
          backgroundImage: "url('/wallpaper.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "220px",
        }}
      >
        {/* Wall with frames */}
        <div className="gallery-wall pointer-events-none relative z-10 min-h-0 flex-1 overflow-hidden">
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
                  <div className="flex h-full flex-col items-center justify-center gap-1 bg-white p-2">
                    <a
                      href={SPOTIFY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 transition-colors hover:text-pink-400"
                      aria-label="Spotify"
                    >
                      <SpotifyIcon className="h-4 w-4 md:h-5 md:w-5" />
                    </a>
                    <a
                      href={TIKTOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 transition-colors hover:text-pink-400"
                      aria-label="TikTok"
                    >
                      <TikTokIcon className="h-4 w-4 md:h-5 md:w-5" />
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 transition-colors hover:text-pink-400"
                      aria-label="Instagram"
                    >
                      <InstagramIcon className="h-4 w-4 md:h-5 md:w-5" />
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
                      className="relative flex h-1/2 w-1/2 min-h-6 min-w-6 items-center justify-center rounded-full bg-pink-300 text-white shadow-lg transition-transform hover:scale-110"
                      aria-label="Play music"
                    >
                      <span className="ml-0.5 text-[10px]">▶</span>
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

        {/* Baseboard */}
        <div
          className="z-0 h-[14px] w-full flex-shrink-0"
          style={{
            background: BASEBOARD_BG,
            borderTop: "1px solid rgba(0, 0, 0, 0.08)",
            boxShadow: "inset 0 2px 0 rgba(0, 0, 0, 0.06)",
          }}
        />

        {/* Floor */}
        <div
          className="z-0 h-[110px] w-full flex-shrink-0"
          style={{
            backgroundColor: "#f1e7d4",
            backgroundImage: FLOOR_TEXTURE,
          }}
        />

        {/* Chair */}
        <div className="pointer-events-none absolute bottom-[110px] left-0 z-[5] hidden max-w-[11%] md:block">
          <img
            src="/chair.png"
            alt=""
            className="h-auto max-h-[240px] w-full select-none object-bottom object-contain"
            draggable={false}
          />
          <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/[0.12] blur-[2px]" aria-hidden="true" />
          {/* Heart-frame sitting on the chair seat */}
          <div className="pointer-events-auto absolute bottom-[45%] left-1/2 z-20 w-[93px] -translate-x-1/2 -rotate-5 origin-bottom">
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
        <div className="pointer-events-none absolute bottom-[110px] right-[2%] z-[5] hidden max-w-[9%] md:block">
          <img
            src="/mannequin.png"
            alt=""
            className="h-auto max-h-[260px] w-full select-none object-bottom object-contain"
            draggable={false}
          />
          <div className="pointer-events-none absolute -bottom-1 left-1/2 z-10 h-2 w-[60%] -translate-x-1/2 rounded-full bg-black/[0.12] blur-[2px]" aria-hidden="true" />
        </div>
      </div>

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
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const isOval = shape === "oval";
  const outerRadius = isOval ? "50%" : "4px";
  const frameWidth = width !== undefined ? `${width}px` : `${(height ?? 200) / 1.3}px`;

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
      <div
        className="frame-inner relative overflow-hidden bg-white"
        style={{
          paddingBottom: "130%",
          border: ornate ? "10px ridge #f8f8f8" : "7px ridge #f8f8f8",
          boxShadow: ornate
            ? "inset 0 0 18px rgba(0,0,0,0.18), 0 0 0 4px #d1d5db, 0 0 0 8px #f3f4f6, 0 14px 32px rgba(0,0,0,0.32)"
            : "inset 0 0 14px rgba(0,0,0,0.15), 0 0 0 2px #d1d5db, 0 0 0 5px #f3f4f6, 0 10px 22px rgba(0,0,0,0.28)",
          borderRadius: outerRadius,
        }}
      >
        <div
          className={`absolute inset-0 m-1.5 overflow-hidden border border-white/60 bg-white ${
            isOval ? "rounded-[50%]" : "rounded-sm"
          }`}
        >
          {children}
        </div>
        <div
          className={`pointer-events-none absolute inset-0 m-1.5 border-2 border-white/80 ${
            isOval ? "rounded-[50%]" : "rounded-sm"
          }`}
          style={{
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)",
          }}
        />
        {ornate && (
          <div
            className="pointer-events-none absolute inset-1 rounded-sm border border-slate-300/40"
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
          className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-white/90 px-2 py-1 text-xs text-pink-400 shadow group-hover:block"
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
}: {
  x: number;
  y: number;
  width: number;
  rotation: number;
}) {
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
        <p className="text-[10px] uppercase tracking-widest text-pink-400 md:text-xs">
          monthly listeners on Spotify
        </p>
      </div>
    </div>
  );
}
