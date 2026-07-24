import LaceDivider from "./LaceDivider";

export default function About() {
  return (
    <section className="relative z-10 bg-[#fbe7ef] px-5 py-12 lg:py-24">
      <div className="relative z-10 mx-auto w-full max-w-full text-center md:max-w-2xl">
        <span className="section-label">meet the artist</span>
        <h2 className="section-title mt-2">about angel ♡</h2>

        <LaceDivider className="mx-auto my-8" />

        <p className="body-text">
          Hihi, I&apos;m Angel! I make music and artwork inspired by the things
          I love. I create to express myself and turn my thoughts and
          inspirations into something others can connect with. Every song is a
          little piece of my world — dreamy, honest, and a bit fragile — and I
          hope it makes you feel less alone.
        </p>
      </div>
    </section>
  );
}
