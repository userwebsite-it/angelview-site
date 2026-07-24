import Image from "next/image";

const TOP_SONGS = [
  {
    title: "want2erase",
    image: "/cover1.png",
    url: "https://open.spotify.com/album/7gldbjrZSoU2VDkd8ouecm",
  },
  {
    title: "Rush",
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
    <section className="relative z-10 bg-[#fffafc] px-5 py-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">fan favorites</span>
          <h2 className="section-title mt-2">most played ♡</h2>
          <p className="section-subtitle mx-auto mt-3 max-w-lg">The songs listeners keep coming back to.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOP_SONGS.map((song) => (
            <div
              key={song.title}
              className="card-surface p-6 text-center"
            >
              <div className="relative mx-auto mb-4 aspect-square w-full max-w-[180px] overflow-hidden rounded-2xl border border-[#f0e4e8]">
                <Image
                  src={song.image}
                  alt={`${song.title} cover`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 80vw, 180px"
                />
              </div>
              <h3 className="card-title mb-3">
                {song.title}
              </h3>
              <a
                href={song.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center rounded-full px-4 py-1.5 text-[15px] font-medium text-[#e0568c] ring-1 ring-[#f5c6d6] transition-colors hover:bg-[#e0568c] hover:text-white hover:ring-[#e0568c] sm:inline-flex sm:w-auto sm:min-h-[44px] md:text-sm"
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
