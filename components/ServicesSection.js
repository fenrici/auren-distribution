import { SafeImage } from "./SafeImage";
import { Reveal } from "./Reveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { siteImages } from "../lib/site-images";

const services = [
  {
    title: "Private Label Products",
    description:
      "Launch proprietary lines with specifications, compliance targets and brand standards built in from day one.",
    image: siteImages.packagingLine,
    alt: "Automated packaging line for private label production",
  },
  {
    title: "Product Development",
    description:
      "Translate market insight into manufacturable products with clear milestones, samples and validation gates.",
    image: siteImages.businessTeam,
    alt: "Business professionals collaborating on product development strategy",
  },
  {
    title: "Packaging & Branding",
    description:
      "Coordinate structural design, finishes and artwork so shelf presence matches your positioning.",
    image: siteImages.packagingBranding,
    alt: "Cosmetic and product packaging design for premium branding",
  },
  {
    title: "International Sourcing",
    description:
      "Access vetted manufacturing partners with transparent costing and capacity planning.",
    image: siteImages.sourcingFactory,
    alt: "Industrial factory floor and global manufacturing sourcing",
  },
  {
    title: "Export Market Strategy",
    description:
      "Align product, documentation and logistics assumptions with the markets you intend to enter.",
    image: siteImages.logistics,
    alt: "Global shipping containers representing export logistics",
  },
  {
    title: "Business Support",
    description:
      "Commercial coordination, forecasting support and stakeholder communication for complex programs.",
    image: siteImages.corporateSkyline,
    alt: "Modern city skyline representing international business operations",
  },
];

export function ServicesSection() {
  const backdrop = siteImages.servicesBackdrop;
  return (
    <section id="services" className="relative">
      <SectionBackdrop
        src={backdrop.src}
        fallbacks={backdrop.fallbacks}
        alt="Production floor and manufacturing environment for corporate services"
        overlay="from-slate-950/94 via-navy/92 to-navy/88"
        className="border-b border-white/10 py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-soft">
                Services
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
                Capability built for serious programs
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
                Modular support that scales with your roadmap—whether you are
                validating a first SKU or expanding a portfolio internationally.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item, i) => (
              <Reveal key={item.title} delay={0.05 * (i % 3)}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-white/8 shadow-xl shadow-black/25 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-white/22 hover:bg-white/12 hover:shadow-2xl">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={item.image.src}
                      fallbacks={item.image.fallbacks}
                      alt={item.alt}
                      fill
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 z-[1] bg-gradient-to-t from-navy/80 via-navy/25 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 z-[2]">
                      <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                        Auren
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-serif text-xl font-semibold text-white transition group-hover:text-ice/95">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                    <span className="mt-6 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-accent-soft transition">
                      Learn more
                      <span className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionBackdrop>
    </section>
  );
}
