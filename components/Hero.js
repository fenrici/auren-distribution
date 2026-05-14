import { SafeImage } from "./SafeImage";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { siteImages } from "../lib/site-images";

export function Hero() {
  const bg = siteImages.hero;
  return (
    <section
      id="home"
      className="relative min-h-[92vh] overflow-hidden pt-28 sm:min-h-[90vh] sm:pt-32 lg:pt-36"
    >
      <SafeImage
        src={bg.src}
        fallbacks={bg.fallbacks}
        alt="Modern laboratory environment representing precision product development"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-navy/95 via-navy/78 to-slate-950/72" />
      <div className="pointer-events-none absolute -right-24 top-1/3 z-[1] h-96 w-96 rounded-full bg-ice/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 z-[1] h-72 w-full bg-gradient-to-t from-navy/92 to-transparent" />

      <div className="relative z-[2] mx-auto flex max-w-7xl flex-col justify-center px-4 pb-28 pt-10 sm:px-6 sm:pb-32 sm:pt-14 lg:px-8 lg:pt-16">
        <Reveal>
          <p className="mb-5 inline-flex max-w-max items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ice/95 shadow-sm backdrop-blur-md">
            International · Private Label · Export
          </p>
        </Reveal>

        <Reveal delay={0.08} className="max-w-4xl">
          <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Build Your Brand with Auren Distribution
          </h1>
        </Reveal>

        <Reveal delay={0.14} className="mt-7 max-w-2xl">
          <p className="text-lg leading-relaxed text-slate-200/95 sm:text-xl">
            Private label, product development and export solutions for
            companies ready to scale globally.
          </p>
        </Reveal>

        <Reveal
          delay={0.2}
          className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-9 py-4 text-sm font-semibold text-navy shadow-xl shadow-black/25 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-2xl"
          >
            Start Your Project
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-9 py-4 text-sm font-semibold text-white shadow-inner backdrop-blur-md transition duration-300 hover:border-white/45 hover:bg-white/14"
          >
            Explore Services
          </Link>
        </Reveal>

        <Reveal
          delay={0.26}
          className="mt-20 grid gap-8 border-t border-white/10 pt-12 sm:grid-cols-3"
        >
          {[
            { k: "Concept to shelf", v: "End-to-end development" },
            { k: "Tri-region presence", v: "Argentina · United States · China" },
            { k: "Export mindset", v: "Built for global markets" },
          ].map((item) => (
            <div key={item.k} className="text-left">
              <p className="text-sm font-semibold tracking-wide text-white">
                {item.k}
              </p>
              <p className="mt-1.5 text-sm text-slate-300">{item.v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
