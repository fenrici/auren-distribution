import { SafeImage } from "./SafeImage";
import { Reveal } from "./Reveal";
import { siteImages } from "../lib/site-images";

export function LaboratoryStrip() {
  const img = siteImages.labBand;
  return (
    <section className="relative isolate min-h-[280px] overflow-hidden sm:min-h-[320px]">
      <SafeImage
        src={img.src}
        fallbacks={img.fallbacks}
        alt="Laboratory glassware and analytical development"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-navy/94 via-navy/78 to-slate-900/55" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_20%_50%,rgba(125,211,252,0.14),transparent_50%)]" />
      <div className="relative z-[2] mx-auto flex max-w-7xl flex-col items-start justify-center gap-4 px-4 py-20 sm:px-6 sm:py-24 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ice/90">
            Laboratory & formulation
          </p>
          <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Analytical rigor from first sample to validated production
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:text-right">
          <p className="max-w-md text-sm leading-relaxed text-slate-200 lg:text-base">
            Specifications, stability thinking and documentation structured for
            teams that answer to regulators, retailers and global partners.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
