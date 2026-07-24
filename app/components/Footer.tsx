const VERGE_URL = "https://verge-studio-one.vercel.app";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#fdeef4] px-5 py-12">
      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <p className="body-text text-[#8a8288]">
          made with ♡ by{" "}
          <a
            href={VERGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors hover:text-[#e0568c]"
          >
            Verge Studio
          </a>
        </p>
      </div>
    </footer>
  );
}
