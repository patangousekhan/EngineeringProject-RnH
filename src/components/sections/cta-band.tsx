import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { company } from "@/lib/content";
import { Parallax, Reveal, SplitWords } from "@/components/motion";

function Gear({ className }: { className?: string }) {
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden fill="none">
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="100" cy="100" r="62" />
        <circle cx="100" cy="100" r="44" />
        <circle cx="100" cy="100" r="8" />
        {teeth.map((deg) => (
          <rect
            key={deg}
            x="92"
            y="20"
            width="16"
            height="20"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </g>
    </svg>
  );
}

export function CtaBand() {
  return (
    <section aria-label="Start a project" className="relative overflow-hidden border-t border-steel-200 bg-white text-navy-900">
      <div aria-hidden className="blueprint-grid-light absolute inset-0 opacity-70" />
      <Parallax className="pointer-events-none absolute -top-20 -right-20 size-[22rem] text-navy-900/[0.08] sm:size-[28rem]" distance={40}>
        <Gear className="h-full w-full animate-[spin_24s_linear_infinite]" />
      </Parallax>
      <div aria-hidden className="pointer-events-none absolute -bottom-16 left-[38%] hidden size-40 text-amber/30 lg:block">
        <Gear className="h-full w-full animate-[spin_16s_linear_infinite_reverse]" />
      </div>
      <div aria-hidden className="absolute top-0 left-0 h-full w-1 bg-amber" />

      <div className="container-x relative grid gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-amber-700 uppercase">
              <span aria-hidden className="h-px w-8 bg-amber" />
              Let&apos;s build together
            </p>
          </Reveal>
          <h2 className="mt-4 max-w-2xl font-display text-[1.85rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-[2.1rem]">
            <SplitWords text="From concept to commissioning, we ensure precision at every step." />
          </h2>
        </div>
        <Reveal delay={0.15} className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
          <Link
            href="/contact"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-navy-900 px-6 text-[13px] font-bold text-white transition-colors hover:bg-amber hover:text-navy-950 lg:w-64"
          >
            Discuss Your Project
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
          <a
            href={company.phoneHref}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-navy-900/20 bg-white px-6 text-[13px] font-bold transition-colors hover:border-navy-900 lg:w-64"
          >
            <Phone className="size-4 text-amber-700" aria-hidden />
            {company.phone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
