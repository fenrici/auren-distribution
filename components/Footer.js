import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-serif text-xl font-semibold text-white">
              Auren Distribution
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Private label, product development and export solutions for brands
              expanding internationally.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-300">
            <Link
              href="#private-label"
              className="transition hover:text-white"
            >
              Private Label
            </Link>
            <span className="hidden text-slate-600 sm:inline" aria-hidden>
              |
            </span>
            <Link href="#services" className="transition hover:text-white">
              Product Development
            </Link>
            <span className="hidden text-slate-600 sm:inline" aria-hidden>
              |
            </span>
            <Link href="#export-market" className="transition hover:text-white">
              Export Market
            </Link>
          </nav>

          <div className="text-sm">
            <p className="font-semibold text-white">Offices</p>
            <p className="mt-2 text-slate-400">
              Argentina · United States · China
            </p>
            <p className="mt-6 font-semibold text-white">Email</p>
            <Link
              href="mailto:admin@aurenusa.com"
              className="mt-2 inline-block text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
            >
              admin@aurenusa.com
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-10 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-400">
            © {new Date().getFullYear()} Auren Distribution. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            Information on this site describes typical capabilities and is not
            an offer to sell goods or services in any jurisdiction.
          </p>
        </div>
      </div>
    </footer>
  );
}
