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

const BASEBOARD_BG =
  "linear-gradient(to bottom, #ffffff 0%, #f3f4f6 15%, #ffffff 50%, #e5e7eb 85%, #ffffff 100%)";

const FLOOR_TEXTURE =
  "repeating-linear-gradient(135deg, rgba(0,0,0,0.02) 0px, rgba(0,0,0,0.02) 1px, transparent 1px, transparent 14px)";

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
    <div className="wall-crest absolute left-1/2 top-2 z-20 -translate-x-1/2">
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
    </div>
  );
}

export default function GalleryWall() {
  const [selectedCover, setSelectedCover] = useState<number | null>(null);
  const [musicOpen, setMusicOpen] = useState(false);

  return (
    <section
      className="relative flex h-auto w-full flex-col px-4 py-6 md:h-screen md:min-h-[720px] md:py-10"
      style={{
        backgroundColor: "#f9dfe8",
        backgroundImage: "url('/wallpaper.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "300px",
      }}
    >
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col">
        <div className="gallery-wall relative z-10 min-h-0 flex-1 overflow-hidden rounded-t-2xl shadow-inner">
          <Crest />

          {/* Frame 1 — centerpiece */}
          <Frame
            top="24%"
            left="38%"
            width="24%"
            rotate={0}
            ornate
            onClick={() => setSelectedCover(0)}
          >
            <CoverImage src="/cover1.png" alt="Cover 1" />
          </Frame>

          {/* Frame 2 — oval upper-left */}
          <Frame
            top="10%"
            left="6%"
            width="15%"
            rotate={-1}
            shape="oval"
            onClick={() => setSelectedCover(1)}
          >
            <CoverImage src="/cover2.png" alt="Cover 2" />
          </Frame>

          {/* Frame 3 — oval upper-right */}
          <Frame
            top="8%"
            left="80%"
            width="14%"
            rotate={1}
            shape="oval"
            onClick={() => setSelectedCover(2)}
          >
            <CoverImage src="/cover3.png" alt="Cover 3" />
          </Frame>

          {/* Frame 4 */}
          <Frame
            top="42%"
            left="5%"
            width="17%"
            rotate={-1.5}
            onClick={() => setSelectedCover(3)}
          >
            <CoverImage src="/cover4.png" alt="Cover 4" />
          </Frame>

          {/* Frame 5 — oval */}
          <Frame
            top="46%"
            left="72%"
            width="16%"
            rotate={1}
            shape="oval"
            onClick={() => setSelectedCover(4)}
          >
            <CoverImage src="/cover5.png" alt="Cover 5" />
          </Frame>

          {/* Frame 6 */}
          <Frame
            top="64%"
            left="18%"
            width="16%"
            rotate={-2}
            onClick={() => setSelectedCover(5)}
          >
            <CoverImage src="/cover6.png" alt="Cover 6" />
          </Frame>

          {/* Socials frame */}
          <Frame
            top="14%"
            left="65%"
            width="12%"
            rotate={0}
            onClick={() => {}}
          >
            <div className="flex h-full flex-col items-center justify-center gap-2 bg-white p-2">
              <a
                href={SPOTIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-pink-400"
                aria-label="Spotify"
              >
                <SpotifyIcon className="h-5 w-5 md:h-6 md:w-6" />
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-pink-400"
                aria-label="TikTok"
              >
                <TikTokIcon className="h-5 w-5 md:h-6 md:w-6" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-pink-400"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-5 w-5 md:h-6 md:w-6" />
              </a>
            </div>
          </Frame>

          {/* Music frame */}
          <Frame
            top="74%"
            left="74%"
            width="14%"
            rotate={2}
            onClick={() => setMusicOpen(true)}
          >
            <div className="flex h-full items-center justify-center bg-white">
              <button
                className="relative flex h-10 w-10 items-center justify-center rounded-full bg-pink-300 text-white shadow-lg transition-transform hover:scale-110 md:h-14 md:w-14"
                aria-label="Play music"
              >
                <span className="ml-0.5 text-lg md:text-xl">▶</span>
                <span className="absolute -right-1 -top-1 text-xs md:text-sm">♥</span>
              </button>
            </div>
          </Frame>

          {/* Listeners plaque */}
          <Plaque />
        </div>

        {/* Baseboard */}
        <div
          className="h-5 w-full flex-shrink-0"
          style={{
            background: BASEBOARD_BG,
            borderTop: "1px solid rgba(236, 72, 153, 0.08)",
            borderBottom: "1px solid rgba(236, 72, 153, 0.08)",
          }}
        />

        {/* Floor with furniture */}
        <div
          className="relative z-0 h-[120px] w-full flex-shrink-0 rounded-b-2xl md:h-[140px]"
          style={{
            backgroundColor: "#f7f3ee",
            backgroundImage: FLOOR_TEXTURE,
          }}
        >
          <img
            src="/chair.png"
            alt=""
            className="pointer-events-none absolute bottom-0 left-2 z-0 h-[190px] w-auto select-none object-contain md:left-8"
            draggable={false}
          />
          <img
            src="/mannequin.png"
            alt=""
            className="pointer-events-none absolute bottom-0 right-2 z-0 h-[210px] w-auto select-none object-contain md:right-8"
            draggable={false}
          />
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
  top,
  left,
  width,
  rotate,
  shape = "rect",
  ornate = false,
  children,
  onClick,
}: {
  top: string;
  left: string;
  width: string;
  rotate: number;
  shape?: "rect" | "oval";
  ornate?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const isOval = shape === "oval";
  const outerRadius = isOval ? "50%" : "4px";

  return (
    <div
      onClick={onClick}
      className="gallery-item absolute cursor-pointer"
      style={{
        top,
        left,
        width,
        ["--item-rotate" as string]: `${rotate}deg`,
        transformOrigin: "center center",
      }}
    >
      <div
        className="frame-inner relative overflow-hidden bg-white"
        style={{
          paddingBottom: "130%",
          border: ornate ? "14px ridge #f8f8f8" : "10px ridge #f8f8f8",
          boxShadow: ornate
            ? "inset 0 0 18px rgba(0,0,0,0.18), 0 0 0 5px #d1d5db, 0 0 0 10px #f3f4f6, 0 14px 32px rgba(0,0,0,0.32)"
            : "inset 0 0 14px rgba(0,0,0,0.15), 0 0 0 3px #d1d5db, 0 0 0 6px #f3f4f6, 0 10px 22px rgba(0,0,0,0.28)",
          borderRadius: outerRadius,
        }}
      >
        <div
          className={`absolute inset-0 m-2 overflow-hidden border border-white/60 bg-white ${
            isOval ? "rounded-[50%]" : "rounded-sm"
          }`}
        >
          {children}
        </div>
        <div
          className={`pointer-events-none absolute inset-0 m-2 border-2 border-white/80 ${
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
    </div>
  );
}

function Plaque() {
  return (
    <div
      className="gallery-item absolute cursor-default"
      style={{
        top: "76%",
        left: "39%",
        width: "22%",
        ["--item-rotate" as string]: "0deg",
        transformOrigin: "center center",
      }}
    >
      <div
        className="plaque-inner relative overflow-hidden bg-white p-5 text-center"
        style={{
          border: "8px solid #f8f8f8",
          borderStyle: "ridge",
          boxShadow:
            "inset 0 0 12px rgba(0,0,0,0.1), 0 0 0 2px #d1d5db, 0 0 0 5px #f3f4f6, 0 8px 18px rgba(0,0,0,0.22)",
          borderRadius: "4px",
        }}
      >
        <p
          className="text-4xl font-semibold text-slate-400"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          3,264
        </p>
        <p className="mt-1 text-xs uppercase tracking-widest text-pink-400">
          monthly listeners on Spotify
        </p>
      </div>
    </div>
  );
}
