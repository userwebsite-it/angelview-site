"use client";

import { useEffect, useState } from "react";

const SPOTIFY_URL = "https://open.spotify.com/artist/20qltu5Cnhznb1ICESm3hn";

export default function FloatingSpotify() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("room-end");
    if (!sentinel) return;

    const onScroll = () => {
      setVisible(sentinel.getBoundingClientRect().top <= 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={SPOTIFY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 z-50 flex min-h-[48px] max-w-[calc(100vw-2.5rem)] items-center rounded-full bg-[#e0568c] px-5 py-2.5 text-[15px] font-medium text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#c84a78] md:text-sm"
    >
      listen on spotify ♡
    </a>
  );
}
