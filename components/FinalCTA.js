import { SafeImage } from "./SafeImage";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { siteImages } from "../lib/site-images";

export function FinalCTA() {
  const bg = siteImages.warehouse;
  return (
    <section className="relative min-h-[440px] overflow-hidden py-28 sm:min-h-[480px] sm:py-32 lg:min-h-[520px] lg:py-36">
      <SafeImage
        src={bg.src}
        fallbacks={bg.fallbacks}
        alt="Warehouse and logistics operations supporting global distribution"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-navy/96 via-navy/90 to-slate-950/78" />
      <div className="pointer-events-none absolute right-0 top-0 z-[1] h-96 w-96 rounded-full bg-ice/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 z-[1] h-64 w-96 rounded-full bg-accent/8 blur-3xl" />

      <div className="relative z-[2] mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Build Your Product Line?
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">
            Partner with Auren Distribution and take your brand to international
            markets.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-12">
            <Link
              href="#contact"
              className="inline-flex rounded-full bg-accent px-11 py-4 text-sm font-semibold text-navy shadow-xl shadow-black/25 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-2xl"
            >
              Request a Quote
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
