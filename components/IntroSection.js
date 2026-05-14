import { Reveal } from "./Reveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { siteImages } from "../lib/site-images";

export function IntroSection() {
  const bg = siteImages.introFullBleed;
  return (
    <section className="relative border-b border-white/10">
      <SectionBackdrop
        src={bg.src}
        fallbacks={bg.fallbacks}
        alt="Product development team collaborating on strategy and market-ready formulations"
        overlay="from-slate-950/95 via-navy/92 to-slate-900/88"
        className="py-28 sm:py-32 lg:py-36"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-2xl lg:text-left">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-soft">
                Introduction
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
                Your Partner in Product Development
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-relaxed text-slate-300 lg:text-xl">
                Auren Distribution supports brands and businesses in creating,
                developing and launching high-quality products through private
                label solutions, international sourcing and export-oriented
                strategies.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.18} className="mt-14">
            <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {[
                "Structured governance across suppliers",
                "Quality checkpoints from pilot to scale",
                "Documentation aligned with export requirements",
              ].map((t) => (
                <li
                  key={t}
                  className="flex gap-3 rounded-2xl border border-white/12 bg-white/8 px-5 py-4 text-left text-sm leading-relaxed text-slate-200 shadow-lg shadow-black/20 backdrop-blur-md transition duration-300 hover:border-white/20 hover:bg-white/12"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-sm"
                    aria-hidden
                  />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </SectionBackdrop>
    </section>
  );
}
