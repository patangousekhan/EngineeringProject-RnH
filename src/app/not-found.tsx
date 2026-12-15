import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import { navLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for is not available.",
};

function Gear({ className }: { className?: string }) {
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden fill="none">
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="100" cy="100" r="62" />
        <circle cx="100" cy="100" r="44" />
        <circle cx="100" cy="100" r="8" />
        {teeth.map((deg) => (
          <rect key={deg} x="92" y="20" width="16" height="20" transform={`rotate(${deg} 100 100)`} />
        ))}
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10 opacity-60" />
      <Gear className="pointer-events-none absolute -top-16 -right-16 -z-10 size-[22rem] animate-[spin_30s_linear_infinite] text-white/[0.06] sm:size-[28rem]" />
      <Gear className="pointer-events-none absolute -bottom-12 left-[8%] -z-10 hidden size-40 animate-[spin_20s_linear_infinite_reverse] text-amber/20 md:block" />

      <div className="container-x grid gap-10 pt-[calc(var(--header-h)+3rem)] pb-14 lg:grid-cols-12 lg:items-center lg:pt-[calc(var(--header-h)+4.5rem)] lg:pb-20">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-amber-300 uppercase">
            <span aria-hidden className="h-px w-8 bg-amber" />
            Error 404
          </p>
          <h1 className="mt-4 font-display text-[2.2rem] leading-[1] font-semibold tracking-tight sm:text-[3rem]">
            Page not found.
          </h1>
          <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-white/70 sm:text-[15px]">
            This page isn&apos;t available right now. It may still be in
            preparation, or the link may have changed. Let&apos;s get you back on
            track.
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href="/"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-amber px-6 text-[13px] font-bold text-navy-950 transition-colors hover:bg-amber-300"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              Back to home
            </Link>
            <Link
              href="/contact"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/25 px-6 text-[13px] font-bold transition-colors hover:border-white hover:bg-white hover:text-navy-950"
            >
              Contact us
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <p
            aria-hidden
            className="font-display text-[7rem] leading-[0.8] font-semibold text-transparent [-webkit-text-stroke:1.5px_rgb(242_201_138/0.6)] sm:text-[9rem] lg:text-right"
          >
            404
          </p>
          <nav aria-label="Popular pages" className="mt-8 rounded-lg border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm">
            <p className="px-2 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
              Popular pages
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-0.5">
              {navLinks.slice(1).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between rounded-md px-2 py-2 text-[13px] text-white/75 transition-colors hover:bg-white/5 hover:text-amber-300"
                  >
                    {link.label}
                    <ChevronRight className="size-3.5 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
