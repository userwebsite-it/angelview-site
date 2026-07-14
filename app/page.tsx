import Discography from "./components/Discography";
import FallingPetals from "./components/FallingPetals";
import Footer from "./components/Footer";
import GalleryWall from "./components/GalleryWall";
import HeroHeader from "./components/HeroHeader";
import SleepingAngel from "./components/SleepingAngel";
import StatsSection from "./components/StatsSection";

export default function Home() {
  return (
    <>
      <FallingPetals />
      <main className="relative z-10 min-h-screen w-full">
        <HeroHeader />
        <GalleryWall />
        <Discography />
        <StatsSection />
        <Footer />
      </main>
      <SleepingAngel />
    </>
  );
}
