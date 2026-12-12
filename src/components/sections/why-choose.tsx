import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, whyChoose } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Eyebrow } from "@/components/section-heading";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion";

export function WhyChoose({ index = "04" }: { index?: string } = {}) {
  return (
    <section
      id="difference"
      className="relative overflow-hidden bg-graphite-900 py-16 text-white sm:py-20 lg:py-24"
    >
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 size-[30rem] -translate-x-1/3 translate-y-1/3 rounded-full bg-amber/10 blur-[120px]"
      />

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow index={index} light>
                Our Difference
              </Eyebrow>
            </Reveal>
            <h2 className="mt-4 font-display text-[1.8rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-[2.15rem]">
              <SplitWords text="Why partner with RnH." />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[14px] leading-relaxed text-white/65 sm:text-[15px]">
                Plants often juggle several vendors, and responsibility gets lost
                between them. We bring engineering, workshop fabrication, site
                erection, testing and long-term maintenance under one
                accountable team.
              </p>
              <p className="mt-8 font-display text-xl font-semibold text-amber-300">
                One partner. From concept to commissioning.
              </p>
              <p className="mt-3 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                {company.disciplines.join(" | ")}
              </p>
              <Link
                href="/contact"
                className="group mt-10 inline-flex h-12 items-center gap-3 border border-white/25 px-6 text-sm font-bold tracking-wide transition-colors hover:border-amber hover:bg-amber hover:text-navy-950"
              >
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>

        <Stagger
          as="ul"
          className="grid border-t border-l border-white/10 sm:grid-cols-2 lg:col-span-8"
          gap={0.07}
        >
          {whyChoose.map((item, i) => (
            <StaggerItem
              as="li"
              key={item.title}
              className="group relative border-r border-b border-white/10 p-7 transition-colors duration-500 hover:bg-white/[0.04] sm:p-9"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 h-0.5 w-0 bg-amber transition-all duration-500 group-hover:w-full"
              />
              <div className="flex items-start justify-between">
                <span className="flex size-14 items-center justify-center border border-white/15 bg-white/[0.03] text-amber transition-colors duration-500 group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
                  <Icon name={item.icon} className="size-6" />
                </span>
                <span className="font-mono text-xs text-white/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/60">
                {item.detail}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
