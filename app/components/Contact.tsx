import BouncingImage from "./BouncingImage";

export default function Contact() {
  return (
    <section className="relative z-10 overflow-hidden bg-[#fffafc] px-5 py-12 lg:py-24">
      <BouncingImage
        src="/blahblah-Picsart-BackgroundRemover.png"
        width={70}
        speed={20}
        rotationSpeed={2}
        alt=""
      />
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <span className="section-label">get in touch</span>
        <h2 className="section-title mt-2">say hi ♡</h2>
        <p className="section-subtitle mx-auto mt-3 max-w-md">
          For collabs, features, or just to say hello
        </p>

        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
          <a
            href="https://www.tiktok.com/@dontwakeangel"
            target="_blank"
            rel="noopener noreferrer"
            className="card-surface flex min-h-[48px] w-full items-center justify-center px-7 py-3 text-sm font-medium text-[#e0568c] hover:text-[#e0568c] sm:w-auto sm:min-h-[44px]"
          >
            tiktok
          </a>
          <a
            href="https://www.instagram.com/dontwakeangel"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#e0568c] px-7 py-3 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#c84a78] sm:w-auto sm:min-h-[44px]"
          >
            instagram
          </a>
        </div>
      </div>
    </section>
  );
}
