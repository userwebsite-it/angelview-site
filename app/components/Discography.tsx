import Image from "next/image";

const SPOTIFY_URL = "https://open.spotify.com/artist/20qltu5Cnhznb1ICESm3hn";

const RELEASES = [
  {
    title: "Rush",
    type: "Single",
    year: 2026,
    image: "/cover2.png",
    url: "https://open.spotify.com/album/3vp4Dm9i4YvTMTbvXIJIcc",
  },
  {
    title: "want2erase",
    type: "Single",
    year: 2026,
    image: "/cover1.png",
    url: "https://open.spotify.com/album/7gldbjrZSoU2VDkd8ouecm",
  },
  {
    title: "parasite",
    type: "Single",
    year: 2026,
    image: "/cover5.png",
    url: "https://open.spotify.com/album/0TcAvSe5Pp9UWA4zjRuLRW",
  },
  {
    title: "pinky swear",
    type: "Single",
    year: 2026,
    image: "/cover3.png",
    url: "https://open.spotify.com/album/1oqBfT9nVCZ7c4VSHkRNvh",
  },
  {
    title: "Capable",
    type: "Album",
    year: 2025,
    image: "/cover4.png",
    url: "https://open.spotify.com/album/5mYuuPv6BC8uXfyWCrgFqw",
  },
  {
    title: "Nobody Knows",
    type: "Single",
    year: 2025,
    image: "",
    url: SPOTIFY_URL,
  },
  {
    title: "typagirl",
    type: "Single",
    year: 2025,
    image: "",
    url: SPOTIFY_URL,
  },
  {
    title: "Hide N' Seek",
    type: "Single",
    year: 2025,
    image: "",
    url: SPOTIFY_URL,
  },
];

export default function Discography() {
  return (
    <section className="relative z-10 bg-[#fbe7ef] px-5 py-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">discography</span>
          <h2 className="section-title mt-2">her music ♡</h2>
          <p className="section-subtitle mx-auto mt-3 max-w-lg">A collection of singles, albums, and hidden gems.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RELEASES.map((release) => (
            <div
              key={release.title}
              className="card-surface group overflow-hidden p-4"
            >
              <a
                href={release.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f5c6d6]">
                  {release.image ? (
                    <Image
                      src={release.image}
                      alt={`${release.title} cover`}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#f5c6d6]">
                      <span className="card-title">
                        {release.title}
                      </span>
                    </div>
                  )}
                </div>
              </a>

              <div className="pt-4 text-center">
                <h3 className="card-title">
                  {release.title}
                </h3>
                <p className="meta-label mt-1 text-[#8a8288]">
                  {release.type} · {release.year}
                </p>
                <a
                  href={release.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-full text-[15px] font-medium text-[#e0568c] ring-1 ring-[#f5c6d6] transition-colors hover:bg-[#e0568c] hover:text-white sm:inline-flex sm:w-auto sm:min-h-[44px] md:text-sm"
                >
                  listen →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
