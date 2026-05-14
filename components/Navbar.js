"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#private-label", label: "Private Label" },
  { href: "#services", label: "Services" },
  { href: "#export-market", label: "Export Market" },
  { href: "#offices", label: "Offices" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const heroThreshold = Math.min(window.innerHeight * 0.72, 820);

        setScrolled(y > 56);
        setOverHero(y < heroThreshold);

        if (!open && y > 96) {
          const delta = y - lastY.current;
          if (delta > 6) setHidden(true);
          else if (delta < -4) setHidden(false);
        } else {
          setHidden(false);
        }

        lastY.current = y;
        ticking.current = false;
      });
    };

    lastY.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  useEffect(() => {
    if (open) setHidden(false);
  }, [open]);

  const lightNav = overHero && !scrolled && !open;

  const glass = lightNav
    ? "border-b border-transparent bg-transparent"
    : "border-b border-white/25 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.08)] backdrop-blur-2xl backdrop-saturate-150";

  const navText = lightNav
    ? "text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
    : "text-slate-700";

  const subText = lightNav
    ? "text-white/75 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
    : "text-slate-500";

  const linkHover = lightNav
    ? "hover:bg-white/10 hover:text-white"
    : "hover:bg-slate-100/90 hover:text-navy";

  const ctaPrimary = lightNav
    ? "border border-white/35 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md hover:border-white/55 hover:bg-white/20"
    : "border border-navy/10 bg-navy text-white shadow-md shadow-navy/15 hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-lg";

  const menuBtn = lightNav
    ? "border-white/35 bg-white/10 text-white backdrop-blur-md hover:border-white/50 hover:bg-white/15"
    : "border-slate-200 bg-white/80 text-navy backdrop-blur-sm hover:border-slate-300";

  const headerMotion = reduceMotion
    ? { y: 0 }
    : { y: hidden ? -110 : 0 };

  return (
    <motion.header
      initial={false}
      animate={headerMotion}
      transition={{ type: "spring", stiffness: 380, damping: 38, mass: 0.7 }}
      className={`fixed inset-x-0 top-0 z-50 ${glass}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 transition-[padding] duration-300 sm:px-6 lg:px-8">
        <Link
          href="#home"
          className="group flex shrink-0 flex-col leading-tight"
          onClick={() => setOpen(false)}
        >
          <span
            className={`font-serif text-xl font-semibold tracking-tight sm:text-2xl ${navText}`}
          >
            Auren Distribution
          </span>
          <span
            className={`text-[10px] font-medium uppercase tracking-[0.28em] sm:text-[11px] ${subText}`}
          >
            Product Development · Global Export
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${navText} ${linkHover}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 lg:inline-flex ${ctaPrimary}`}
          >
            Request a Quote
          </Link>

          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition duration-300 lg:hidden ${menuBtn}`}
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-slate-200/80 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-0.5 px-4 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-100"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="#contact"
                className="mt-3 rounded-full bg-navy px-4 py-3 text-center text-sm font-semibold text-white shadow-md transition hover:bg-navy-light"
                onClick={() => setOpen(false)}
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
