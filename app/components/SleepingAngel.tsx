"use client";

import { useState } from "react";

export default function SleepingAngel() {
  const [awake, setAwake] = useState(false);

  const wake = () => {
    if (awake) return;
    setAwake(true);
    setTimeout(() => setAwake(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={wake}
      className="fixed bottom-4 right-4 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/80 shadow-lg backdrop-blur-sm transition-transform hover:scale-110"
      title="don't wake angel..."
      aria-label="don't wake angel"
    >
      <span className="relative">
        <span className="text-2xl">{awake ? "😳" : "😴"}</span>
        {!awake && (
          <span className="zzz pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 text-[15px] font-medium text-slate-400 md:text-sm">
            zzz
          </span>
        )}
        {awake && (
          <span className="pop pointer-events-none absolute -top-4 -right-1 text-[15px] font-bold text-pink-500 md:text-sm">
            !
          </span>
        )}
      </span>
    </button>
  );
}
