import { SafeImage } from "./SafeImage";
import { Reveal } from "./Reveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { siteImages } from "../lib/site-images";

const offices = [
  {
    name: "United States Office",
    city: "Miami",
    focus:
      "North American market development, regulatory alignment and strategic partnerships across the United States.",
    image: siteImages.unitedStatesFlag,
    alt: "Flag of the United States representing the U.S. office",
  },
  {
    name: "Argentina Office",
    city: "Buenos Aires",
    focus:
      "Regional commercial leadership, program governance and Latin American market coordination.",
    image: siteImages.argentinaFlag,
    alt: "Flag of Argentina representing the Argentina office",
  },
  {
    name: "China Office",
    city: "Shanghai",
    focus:
      "Sourcing execution, supplier engagement, quality oversight and production alignment.",
    image: siteImages.chinaFlag,
    alt: "Flag of China representing the China office",
  },
];

export function OfficesSection() {
  const backdrop = siteImages.officesBackdrop;
  return (
    <section id="offices" className="relative">
      <SectionBackdrop
        src={backdrop.src}
        fallbacks={backdrop.fallbacks}
        alt="Professional office environment supporting global operations"
        overlay="from-navy/93 via-slate-950/90 to-navy/86"
        className="py-24 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent-soft">
                Locations
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.6rem]">
                Global Presence
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                Auren Distribution operates internationally with offices in the
                United States, Argentina and China, connecting product development,
                sourcing and global distribution.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {offices.map((o, i) => (
              <Reveal key={o.name} delay={0.06 * i}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-2xl shadow-black/30 backdrop-blur-xl transition duration-500 hover:border-white/25 hover:bg-white/14 hover:shadow-black/40">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-slate-950 via-navy to-slate-900">
                    <SafeImage
                      src={o.image.src}
                      fallbacks={o.image.fallbacks}
                      alt={o.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain object-center p-8 transition duration-500 ease-out sm:p-10 lg:p-12"
                    />
                    <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 z-[2] p-6 sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ice/90">
                        {o.city}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                        {o.name}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col border-t border-white/10 p-6 sm:p-8">
                    <p className="text-sm leading-relaxed text-slate-300">
                      {o.focus}
                    </p>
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
