import { Reveal } from "./Reveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { siteImages } from "../lib/site-images";

export function ExportSection() {
  const bg = siteImages.logistics;
  return (
    <section id="export-market" className="relative">
      <SectionBackdrop
        src={bg.src}
        fallbacks={bg.fallbacks}
        alt="Global port logistics and container shipping for export programs"
        overlay="from-slate-950/92 via-navy/90 to-navy/82"
        className="py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="order-2 lg:order-1">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { k: "Market fit", v: "Assumptions tested early" },
                { k: "Compliance", v: "Documentation discipline" },
                { k: "Supply rhythm", v: "Forecast-linked planning" },
                { k: "Partnership", v: "Senior-led communication" },
              ].map((x) => (
                <div
                  key={x.k}
                  className="rounded-2xl border border-white/12 bg-white/10 p-5 shadow-lg backdrop-blur-md transition duration-300 hover:border-white/20 hover:bg-white/14"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-soft">
                    {x.k}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {x.v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="order-1 space-y-8 lg:order-2">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-soft">
                Export market
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Built for International Markets
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-slate-300 lg:text-xl">
                Our export-focused approach ensures that products are developed
                and positioned for global opportunities, connecting production,
                logistics and market strategy.
              </p>
            </Reveal>
          </div>
        </div>
      </SectionBackdrop>
    </section>
  );
}
