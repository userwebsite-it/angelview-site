import Image from "next/image";

const SPOTIFY_EMBED = "https://open.spotify.com/embed/album/3vp4Dm9i4YvTMTbvXIJIcc";

export default function FeaturedRelease() {
  return (
    <section className="relative z-10 bg-[#fbe7ef] px-5 py-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">latest release</span>
          <h2 className="section-title mt-2">new ♡</h2>
          <p className="section-subtitle mx-auto mt-3 max-w-lg">The newest single out now.</p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-center">
          <div className="relative w-full max-w-sm flex-shrink-0">
            <div className="card-surface relative aspect-square overflow-hidden">
              <Image
                src="/cover2.png"
                alt="Rush cover"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 384px"
                priority
              />
            </div>
            <span className="absolute -right-2 -top-2 rounded-full bg-[#e0568c] px-3 py-1 text-[15px] font-bold uppercase tracking-wider text-white shadow md:text-sm">
              out now
            </span>
          </div>

          <div className="w-full max-w-xl text-center md:text-left">
            <h3 className="card-title mb-2">
              Rush
            </h3>
            <p className="meta-label mb-6 text-[#8a8288]">
              Single · 2026
            </p>
            <iframe
              src={SPOTIFY_EMBED}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-2xl shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
