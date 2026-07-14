import Image from "next/image";

const SPOTIFY_ARTIST_URL = "https://open.spotify.com/artist/20qltu5Cnhznb1ICESm3hn";

const RELEASES = [
  { title: "rush", year: 2026, image: "/cover2.png", placeholder: false },
  { title: "want2erase", year: 2026, image: "/cover1.png", placeholder: false },
  { title: "parasite", year: 2026, image: "/cover5.png", placeholder: false },
  { title: "pinky swear", year: 2026, image: "/cover3.png", placeholder: false },
  { title: "Hide N' Seek", year: 2026, image: "/cover4.png", placeholder: false },
  { title: "Capable", year: 2025, image: "", placeholder: true },
  { title: "Nobody Knows", year: 2025, image: "", placeholder: true },
  { title: "typagirl", year: 2025, image: "", placeholder: true },
];

export default function Discography() {
  return (
    <section className="relative z-10 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center font-script text-4xl text-pink-500 sm:text-5xl">
          her music ♡
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RELEASES.map((release) => (
            <a
              key={release.title}
              href={SPOTIFY_ARTIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-xl border-4 border-white bg-white shadow-md transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(236,72,153,0.35)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg bg-pink-100 m-2 mb-0">
                {release.placeholder ? (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-pink-100 to-pink-200">
                    <span className="font-serif text-xl text-pink-600">
                      {release.title}
                    </span>
                  </div>
                ) : (
                  <Image
                    src={release.image}
                    alt={release.title}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                )}
              </div>
              <div className="p-4 text-center">
                <h3 className="font-serif text-lg text-slate-600">
                  {release.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-widest text-pink-400">
                  {release.year}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
