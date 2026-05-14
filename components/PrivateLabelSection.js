import { SafeImage } from "./SafeImage";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { siteImages } from "../lib/site-images";

export function PrivateLabelSection() {
  const bg = siteImages.pills;
  const panel = siteImages.packagingHero;
  return (
    <section id="private-label" className="relative">
      <SectionBackdrop
        src={bg.src}
        fallbacks={bg.fallbacks}
        alt="Supplement tablets and capsules representing private label production"
        overlay="from-slate-950/95 via-navy/92 to-navy/88"
        className="py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div className="space-y-8">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-soft">
                Private label
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Private Label Solutions for Growing Brands
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-slate-300 lg:text-xl">
                We help companies create and launch products under their own
                brand, managing the full process from idea to final production
                and export readiness.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="space-y-4 text-sm text-slate-200">
                {[
                  "Briefing, specification and milestone planning",
                  "Supplier matching with quality and ethics criteria",
                  "Pilot runs, refinements and production release",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span
                      className="mt-2 h-1 w-5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.24}>
              <Link
                href="#contact"
                className="inline-flex rounded-full border border-white/25 bg-white px-8 py-3.5 text-sm font-semibold text-navy shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-xl"
              >
                Request a Quote
              </Link>
            </Reveal>
          </div>

          <Reveal className="lg:justify-self-end">
            <div className="group relative min-h-[280px] w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/40 sm:min-h-[320px] lg:aspect-[5/4] lg:min-h-0 lg:ml-auto">
              <SafeImage
                src={panel.src}
                fallbacks={panel.fallbacks}
                alt="Premium product packaging and private label manufacturing"
                fill
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 z-[1] bg-gradient-to-tl from-navy/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 z-[2] rounded-2xl border border-white/20 bg-navy/60 p-5 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8">
                <p className="text-sm font-medium leading-relaxed text-white/95">
                  Brand-ready execution—consistent batches, controlled change
                  management and clear accountability.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionBackdrop>
    </section>
  );
}
