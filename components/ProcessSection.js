import { Reveal } from "./Reveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { siteImages } from "../lib/site-images";

const steps = [
  {
    step: "01",
    title: "Product Concept",
    body: "We help define the product idea, positioning and market opportunity.",
  },
  {
    step: "02",
    title: "Development & Private Label",
    body: "We manage sourcing, formulation, packaging and brand customization.",
  },
  {
    step: "03",
    title: "Export & Distribution",
    body: "We prepare products for international markets with a global business approach.",
  },
];

export function ProcessSection() {
  const bg = siteImages.processBg;
  return (
    <section className="relative">
      <SectionBackdrop
        src={bg.src}
        fallbacks={bg.fallbacks}
        alt="Laboratory development environment for product formulation"
        overlay="from-slate-950/92 via-navy/88 to-navy/80"
        className="py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-soft">
                How we work
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
                Simple. Scalable. Global.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                A disciplined pathway that keeps teams aligned—from first brief
                to repeatable supply.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={0.06 * i}>
                <article className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/10 p-8 shadow-xl shadow-black/20 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-white/25 hover:bg-white/14 hover:shadow-2xl">
                  <span className="font-serif text-4xl font-semibold text-accent transition duration-300 group-hover:text-accent-soft">
                    {s.step}
                  </span>
                  <h3 className="mt-6 font-serif text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                    {s.body}
                  </p>
                  <div className="mt-8 h-px w-14 bg-gradient-to-r from-accent to-transparent opacity-90" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionBackdrop>
    </section>
  );
}
