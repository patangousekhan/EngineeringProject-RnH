"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { capabilityBlocks, workAreas } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { EASE, ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";

const ACTIVITIES = ["Erection", "Repair", "Maintenance", "Supply"];
const DEALS_WITH = ["Fabrication", "Erection", "Repair", "Testing", "Maintenance", "Supply"];

export function Capabilities({ index = "06" }: { index?: string } = {}) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const area = workAreas[active];

  return (
    <section id="capabilities" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Technical Scope"
          title="Engineering & fabrication capabilities."
          description="Design, fabrication, site erection and commissioning by one coordinated team of engineers, fabricators and field crews, built to drawing and code."
          aside={<span />}
        />

        {/* Capability matrix */}
        <Stagger
          className="mt-12 grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4"
          gap={0.08}
        >
            {capabilityBlocks.map((block, i) => (
              <StaggerItem key={block.title} className="group relative bg-white p-7 sm:p-8">
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center bg-navy-900 text-amber transition-colors duration-500 group-hover:bg-amber group-hover:text-navy-950">
                    <Icon name={block.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-steel-400">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-navy-900">
                  {block.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-snug text-steel-600">
                      <span aria-hidden className="mt-[0.45rem] h-px w-3 shrink-0 bg-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
        </Stagger>

        {/* Workshop & site strip */}
        <div className="mt-6 grid gap-6 md:grid-cols-[1.6fr_1fr]">
          <ImageReveal className="relative aspect-[16/7] overflow-hidden bg-navy-900 md:aspect-auto md:min-h-64" from="left">
            <Image
              src="/photos/capabilities-welding.jpg"
              alt="Welder at work on steel fabrication (illustrative image)"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/40 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-center p-7 text-white sm:p-10">
              <p className="font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
                Workshop & site
              </p>
              <p className="mt-3 font-display text-2xl leading-tight font-semibold sm:text-3xl">
                Built to drawing and code.
              </p>
            </div>
          </ImageReveal>
          <Reveal delay={0.1} className="flex flex-col justify-between bg-navy-900 p-7 text-white sm:p-10">
            <p className="font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
              Across all areas we deal with
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {DEALS_WITH.map((t) => (
                <li key={t} className="border border-white/20 px-3 py-1.5 text-sm text-white/85">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Areas of work explorer */}
        <div className="mt-24 sm:mt-28">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-amber-700 uppercase">
                Our areas of work
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
                Seven disciplines, end to end.
              </h3>
            </div>
            <p className="max-w-sm text-sm text-steel-600">
              Select an area to view its scope of work and what we deliver.
            </p>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-12">
            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Areas of work"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-steel-200 lg:px-0 lg:pb-0"
            >
              {workAreas.map((a, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={a.id}
                    id={`area-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="area-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
                      if (!keys.includes(e.key)) return;
                      e.preventDefault();
                      const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
                      const next = (i + dir + workAreas.length) % workAreas.length;
                      setActive(next);
                      document.getElementById(`area-tab-${next}`)?.focus();
                    }}
                    className={cn(
                      "group relative flex shrink-0 items-center gap-4 border px-4 py-3 text-left transition-colors duration-300 lg:border-0 lg:border-b lg:border-steel-200 lg:px-5 lg:py-5",
                      isActive
                        ? "border-navy-900 bg-navy-900 text-white lg:bg-navy-900"
                        : "border-steel-200 bg-white text-navy-900 hover:bg-paper"
                    )}
                  >
                    <span className={cn("font-mono text-[11px]", isActive ? "text-amber" : "text-steel-400")}>
                      {a.id}
                    </span>
                    <Icon
                      name={a.icon}
                      className={cn("hidden size-5 lg:block", isActive ? "text-amber" : "text-steel-500")}
                    />
                    <span className="font-display text-base font-semibold whitespace-nowrap lg:text-xl lg:whitespace-normal">
                      {a.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Datasheet */}
            <div
              id="area-panel"
              role="tabpanel"
              aria-labelledby={`area-tab-${active}`}
              className="blueprint-grid relative overflow-hidden bg-navy-950 text-white lg:col-span-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={area.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative flex h-full flex-col"
                >
                  <Icon
                    name={area.icon}
                    className="pointer-events-none absolute -right-10 -bottom-10 size-72 text-white/[0.04]"
                    strokeWidth={1}
                  />
                  <div className="flex items-center justify-between border-b border-white/10 px-7 py-4 sm:px-10">
                    <p className="font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
                      Area {area.id} / 07
                    </p>
                    <p className="hidden font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase sm:block">
                      {ACTIVITIES.join(" · ")}
                    </p>
                  </div>

                  <div className="relative flex-1 p-7 sm:p-10">
                    <div className="flex items-start gap-5">
                      <span className="hidden size-14 shrink-0 items-center justify-center bg-amber text-navy-950 sm:flex">
                        <Icon name={area.icon} className="size-6" />
                      </span>
                      <div>
                        <h4 className="font-display text-2xl font-semibold sm:text-3xl">{area.title}</h4>
                        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/70">
                          {area.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-10 grid gap-10 sm:grid-cols-[1.3fr_1fr]">
                      <div>
                        <p className="border-b border-white/10 pb-3 font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
                          Scope of work
                        </p>
                        <ul className="mt-2">
                          {area.scope.map((s, i) => (
                            <li key={s} className="flex items-baseline gap-4 border-b border-white/[0.07] py-3 text-[14px]">
                              <span className="font-mono text-[10px] text-amber">{String(i + 1).padStart(2, "0")}</span>
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="border-b border-white/10 pb-3 font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
                          What we do
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2 sm:flex-col sm:gap-0">
                          {area.whatWeDo.map((w) => (
                            <li
                              key={w}
                              className="flex items-center gap-3 border border-white/15 px-3 py-2 text-sm sm:border-0 sm:border-b sm:border-white/[0.07] sm:px-0 sm:py-3 sm:text-[15px]"
                            >
                              <span aria-hidden className="size-1.5 bg-amber" />
                              {w}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/contact"
                          className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition-colors hover:text-white"
                        >
                          Discuss this scope
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
