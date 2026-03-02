import HeroSection from "@/components/HeroSection";

export default function Page() {
  return (
    <main>
      <HeroSection />
      <section className="mx-auto max-w-5xl px-6 py-24 text-slate-300">
        <h2 className="text-3xl font-semibold tracking-wide text-white">Built With Vanilla Feel + Modern Stack</h2>
        <p className="mt-5 text-lg leading-8 text-slate-300/90">
          This section exists to provide natural scroll continuation after the hero. The animation above is linked
          to real scroll progress and smoothed using interpolation to keep movement fluid and premium.
        </p>
      </section>
    </main>
  );
}
