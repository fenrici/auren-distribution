"use client";

import { useState } from "react";
import { SafeImage } from "./SafeImage";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { siteImages } from "../lib/site-images";

export function ContactSection() {
  const bg = siteImages.formulation;
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();
    const name = String(data.get("name") || "").trim();

    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!name) {
      setError("Please enter your name.");
      return;
    }

    setStatus("sending");
    try {
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("idle");
      setError("Something went wrong. Please try again or email us directly.");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <SafeImage
        src={bg.src}
        fallbacks={bg.fallbacks}
        alt=""
        fill
        className="object-cover opacity-[0.32]"
        sizes="100vw"
        aria-hidden
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white via-white/97 to-slate-50" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_30%_0%,rgba(11,31,58,0.06),transparent_50%)]" />

      <div className="relative z-[2] mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 rounded-3xl border border-slate-200/80 bg-white/88 p-8 shadow-2xl shadow-slate-900/10 backdrop-blur-xl sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-14">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent">
                Contact
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                Tell us about your next launch
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Share your category, timeline and target markets. Our team will
                respond with a structured next step.
              </p>
            </Reveal>
            <Reveal
              delay={0.18}
              className="mt-10 space-y-6 text-sm text-slate-600"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </p>
                <Link
                  href="mailto:admin@aurenusa.com"
                  className="mt-2 inline-block text-base font-semibold text-navy underline-offset-4 transition hover:text-navy-light hover:underline"
                >
                  admin@aurenusa.com
                </Link>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Offices
                </p>
                <p className="mt-2 leading-relaxed">
                  United States · Argentina · China — coordinated program delivery worldwide.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            {status === "success" ? (
              <div
                className="flex flex-col justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50/90 px-6 py-10 text-center shadow-inner sm:px-8"
                role="status"
              >
                <p className="font-serif text-xl font-semibold text-navy sm:text-2xl">
                  Thank you — your inquiry has been sent.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Our team will review your message and reply shortly at the
                  email address you provided.
                </p>
                <button
                  type="button"
                  className="mt-8 inline-flex items-center justify-center self-center rounded-full border border-navy/15 bg-white px-6 py-2.5 text-sm font-semibold text-navy shadow-sm transition hover:bg-slate-50"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {error ? (
                  <p
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    role="alert"
                  >
                    {error}
                  </p>
                ) : null}
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Name
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      disabled={status === "sending"}
                      className="mt-2 w-full rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3 text-sm text-navy shadow-sm outline-none transition focus:border-navy/35 focus:ring-2 focus:ring-navy/10 disabled:cursor-not-allowed disabled:opacity-60"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Company
                    <input
                      name="company"
                      type="text"
                      autoComplete="organization"
                      disabled={status === "sending"}
                      className="mt-2 w-full rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3 text-sm text-navy shadow-sm outline-none transition focus:border-navy/35 focus:ring-2 focus:ring-navy/10 disabled:cursor-not-allowed disabled:opacity-60"
                      placeholder="Company name"
                    />
                  </label>
                </div>
                <label className="block text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    disabled={status === "sending"}
                    className="mt-2 w-full rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3 text-sm text-navy shadow-sm outline-none transition focus:border-navy/35 focus:ring-2 focus:ring-navy/10 disabled:cursor-not-allowed disabled:opacity-60"
                    placeholder="you@company.com"
                  />
                </label>
                <label className="block text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Project summary
                  <textarea
                    name="message"
                    rows={4}
                    disabled={status === "sending"}
                    className="mt-2 w-full resize-none rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3 text-sm text-navy shadow-sm outline-none transition focus:border-navy/35 focus:ring-2 focus:ring-navy/10 disabled:cursor-not-allowed disabled:opacity-60"
                    placeholder="Category, volumes, markets and timeline"
                  />
                </label>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-3 inline-flex min-h-[46px] items-center justify-center rounded-full bg-navy px-9 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy/20 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-xl disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-navy"
                >
                  {status === "sending" ? (
                    <span className="flex items-center gap-2">
                      <span
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                        aria-hidden
                      />
                      Sending…
                    </span>
                  ) : (
                    "Submit inquiry"
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
