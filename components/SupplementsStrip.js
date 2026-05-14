import { SafeImage } from "./SafeImage";
import { Reveal } from "./Reveal";
import { siteImages } from "../lib/site-images";

export function SupplementsStrip() {
  const img = siteImages.capsules;
  return (
    <section className="relative isolate min-h-[260px] overflow-hidden sm:min-h-[300px]">
      <SafeImage
        src={img.src}
        fallbacks={img.fallbacks}
        alt="Supplement capsules representing dosage form development and nutraceutical programs"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/90 via-navy/85 to-slate-900/70" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_80%_30%,rgba(198,162,74,0.12),transparent_45%)]" />
      <div className="relative z-[2] mx-auto flex max-w-7xl flex-col justify-center gap-5 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-soft">
            Dosage forms
          </p>
          <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Capsules, tablets and supplement programs with disciplined execution
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            From concept to shelf-ready batches—aligned with your brand story,
            stability targets and export documentation expectations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
