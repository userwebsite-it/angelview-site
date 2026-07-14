const VERGE_URL = "https://verge-studio-one.vercel.app";

export default function Footer() {
  return (
    <footer className="relative z-10 px-4 pb-16 pt-8">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border-4 border-pink-200 bg-white p-1 shadow-lg">
          <div
            className="rounded-xl p-6 text-center sm:p-8"
            style={{ border: "2px dashed #f9a8d4" }}
          >
            <p
              className="mx-auto max-w-lg text-sm leading-7 text-slate-600 sm:text-base"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              hihi, i&apos;m angel! i make music and artwork inspired by the
              things i love. i create to express myself and turn my thoughts
              and inspirations into something others can connect with.
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          made with ♡ by{" "}
          <a
            href={VERGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors hover:text-pink-400"
          >
            Verge Studio
          </a>
        </p>
      </div>
    </footer>
  );
}
