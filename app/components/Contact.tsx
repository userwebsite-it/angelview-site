import BouncingImage from "./BouncingImage";

export default function Contact() {
  return (
    <section className="relative z-10 overflow-hidden bg-[#fffafc] px-4 py-14 lg:py-24">
      <BouncingImage
        src="/blahblah-Picsart-BackgroundRemover.png"
        width={70}
        speed={20}
        rotationSpeed={2}
        alt=""
        className="opacity-30"
      />
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <span className="section-label">get in touch</span>
        <h2 className="section-title mt-2">say hi ♡</h2>
        <p className="section-subtitle mx-auto mt-3 max-w-md">
          For collabs, features, or just to say hello
        </p>

        <div className="mt-10 flex flex-row flex-wrap justify-center gap-4">
          <a
            href="https://www.tiktok.com/@dontwakeangel"
            target="_blank"
            rel="noopener noreferrer"
            className="card-surface inline-flex min-h-[44px] items-center px-7 py-3 text-sm font-medium text-[#e0568c] hover:text-[#e0568c]"
          >
            tiktok
          </a>
          <a
            href="#"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#e0568c] px-7 py-3 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#c84a78]"
          >
            instagram
          </a>
        </div>
      </div>
    </section>
  );
}
