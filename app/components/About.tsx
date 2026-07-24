import LaceDivider from "./LaceDivider";

export default function About() {
  return (
    <section className="relative z-10 bg-[#fdfaf8] px-4 py-14 lg:py-24">
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <span className="section-label">meet the artist</span>
        <h2 className="section-title mt-2">about angel ♡</h2>

        <LaceDivider className="mx-auto my-8" />

        <p className="body-text">
          hihi, i&apos;m angel! i make music and artwork inspired by the things
          i love. i create to express myself and turn my thoughts and
          inspirations into something others can connect with. every song is a
          little piece of my world — dreamy, honest, and a bit fragile — and i
          hope it makes you feel less alone.
        </p>
      </div>
    </section>
  );
}
