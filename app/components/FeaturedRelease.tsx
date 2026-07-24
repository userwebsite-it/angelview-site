import Image from "next/image";

const SPOTIFY_EMBED = "https://open.spotify.com/embed/album/3vp4Dm9i4YvTMTbvXIJIcc";

export default function FeaturedRelease() {
  return (
    <section className="relative z-10 bg-[#fbe7ef] px-3.5 py-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">latest release</span>
          <h2 className="section-title mt-2 max-md:text-[1.7rem]">new ♡</h2>
          <p className="section-subtitle mx-auto mt-3 max-w-lg">The newest single out now.</p>
        </div>

        <div className="mt-10 grid grid-cols-12 items-start gap-3 lg:gap-8">
          <div className="relative col-span-5 w-full lg:col-span-4">
            <div className="card-surface relative aspect-square overflow-hidden">
              <Image
                src="/cover2.png"
                alt="rush cover"
                fill
                className="object-cover"
                sizes="(max-width: 1023px) 42vw, 320px"
                priority
              />
            </div>
            <span className="absolute -right-2 -top-2 rounded-full bg-[#e0568c] px-3 py-1 text-sm font-bold uppercase tracking-wider text-white shadow max-md:px-1.5 max-md:py-0.5 max-md:text-[0.6rem]">
              out now
            </span>
          </div>

          <div className="col-span-7 w-full max-w-xl text-left lg:col-span-8">
            <h3 className="card-title mb-2 max-md:text-[1.3rem]">
              rush
            </h3>
            <p className="meta-label mb-4 text-[#8a8288] max-md:text-[0.65rem]">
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
