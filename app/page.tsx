"use client";

import { useState } from "react";

import About from "./components/About";
import Contact from "./components/Contact";
import Discography from "./components/Discography";
import DollhouseIntro from "./components/DollhouseIntro";
import FallingPetals from "./components/FallingPetals";
import FeaturedRelease from "./components/FeaturedRelease";
import FloatingSpotify from "./components/FloatingSpotify";
import Footer from "./components/Footer";
import GalleryWall from "./components/GalleryWall";
import HeroHeader from "./components/HeroHeader";
import ScaledSection from "./components/ScaledSection";
import SleepingAngel from "./components/SleepingAngel";
import StatsSection from "./components/StatsSection";
import TopSongs from "./components/TopSongs";

// Session-only memory: replay the intro only once per app session.
let hasEnteredSession = false;

export default function Home() {
  const [entered, setEntered] = useState(hasEnteredSession);

  const handleEnter = () => {
    hasEnteredSession = true;
    setEntered(true);
  };

  return (
    <>
      <FallingPetals
        intro={!entered}
        className={
          entered
            ? "pointer-events-none fixed inset-0 z-[1] h-full w-full"
            : "pointer-events-none fixed inset-0 z-50 h-full w-full"
        }
      />
      {!entered && <DollhouseIntro onEnter={handleEnter} />}
      <main className="relative z-10 min-h-screen w-full">
        <HeroHeader />
        <GalleryWall />
        <div id="room-end" aria-hidden="true" />
        <ScaledSection desktopWidth={1024} bgClass="bg-[#fbe7ef]">
          <FeaturedRelease />
        </ScaledSection>
        <ScaledSection desktopWidth={1024} bgClass="bg-[#fffafc]">
          <TopSongs />
        </ScaledSection>
        <ScaledSection desktopWidth={1152} bgClass="bg-[#fbe7ef]">
          <Discography />
        </ScaledSection>
        <ScaledSection desktopWidth={896} bgClass="bg-[#fffafc]">
          <StatsSection />
        </ScaledSection>
        <ScaledSection desktopWidth={672} bgClass="bg-[#fbe7ef]">
          <About />
        </ScaledSection>
        <ScaledSection desktopWidth={576} bgClass="bg-[#fffafc]">
          <Contact />
        </ScaledSection>
        <ScaledSection desktopWidth={672} bgClass="bg-[#fdeef4]">
          <Footer />
        </ScaledSection>
      </main>
      <SleepingAngel />
      <FloatingSpotify />
    </>
  );
}
