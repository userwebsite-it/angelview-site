import Image from "next/image";

const TOP_SONGS = [
  {
    title: "want2erase",
    image: "/cover1.png",
    url: "https://open.spotify.com/album/7gldbjrZSoU2VDkd8ouecm",
  },
  {
    title: "rush",
    image: "/cover2.png",
    url: "https://open.spotify.com/album/3vp4Dm9i4YvTMTbvXIJIcc",
  },
  {
    title: "pinky swear",
    image: "/cover3.png",
    url: "https://open.spotify.com/album/1oqBfT9nVCZ7c4VSHkRNvh",
  },
];

export default function TopSongs() {
  return (
    <section className="relative z-10 bg-[#fffafc] px-3 py-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">fan favorites</span>
          <h2 className="section-title mt-2">most played ♡</h2>
          <p className="section-subtitle mx-auto mt-3 max-w-lg">The songs listeners keep coming back to.</p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2.5 lg:gap-6">
          {TOP_SONGS.map((song) => (
            <div
              key={song.title}
              className="card-surface p-3 text-center lg:p-6"
            >
              <div className="relative mx-auto mb-3 aspect-square w-full max-w-[120px] overflow-hidden rounded-2xl border border-[#f0e4e8] lg:max-w-[180px] lg:mb-4">
                <Image
                  src={song.image}
                  alt={`${song.title} cover`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 33vw, 180px"
                />
              </div>
              <h3 className="card-title mb-2 max-md:text-[0.95rem] lg:mb-3">
                {song.title}
              </h3>
              <a
                href={song.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] w-full items-center justify-center rounded-full px-3 py-1.5 text-sm font-medium text-[#e0568c] ring-1 ring-[#f5c6d6] transition-colors hover:bg-[#e0568c] hover:text-white hover:ring-[#e0568c] max-md:text-[0.75rem] md:min-h-[44px] md:w-auto md:px-4"
              >
                listen →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
