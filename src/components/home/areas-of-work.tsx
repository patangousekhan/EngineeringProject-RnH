"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { areasOfWork } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const COUNT = areasOfWork.length;
const pad = (n: number) => String(n).padStart(2, "0");

// Small, fixed tilts give the tags a hand-hung look; the active tag straightens.
const TILT = ["-rotate-[1.5deg]", "rotate-[1deg]", "-rotate-[0.5deg]", "rotate-[1.5deg]", "-rotate-[1deg]", "rotate-[0.5deg]", "-rotate-[1.5deg]"];

/** Tag outline: chamfered top corners, like a hanging equipment tag. */
const TAG_SHAPE = "[clip-path:polygon(16px_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%,0_16px)]";

export function AreasOfWork() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const area = areasOfWork[active];

  // Keep the selected tag visible when the row scrolls sideways (phones, tablets).
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active, reduce]);

  const select = useCallback((i: number, focus = false) => {
    const next = (i + COUNT) % COUNT;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: COUNT - 1 };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  };

  return (
    <section id="areas-of-work" className="relative scroll-mt-16 overflow-hidden bg-graphite-950 py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-40" />
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[36rem] rounded-full bg-brand-blue/25 blur-[140px]" />

      <div className="container-x relative">
        <SectionHeading
          index="02"
          eyebrow="What We Do"
          title="Areas of work"
          description="Seven areas, each covering erection, repair, maintenance and supply. Pick a tag to see the scope."
          light
          aside={
            <Link
              href="/services"
              className="group mt-5 inline-flex items-center gap-3 text-sm font-bold text-amber-300 transition-colors hover:text-white"
            >
              <span className="flex size-10 items-center justify-center rounded-md border border-amber/40 transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
                <ArrowRight className="size-4" aria-hidden />
              </span>
              Explore all services
            </Link>
          }
        />

        <Reveal delay={0.1}>
          {/* Tags */}
          <div
            ref={listRef}
            role="tablist"
            aria-label="Areas of work"
            onKeyDown={onKeyDown}
            className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pt-3 pb-4 [scrollbar-width:none] sm:-mx-0 sm:px-0 lg:grid lg:grid-cols-7 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {areasOfWork.map((a, i) => {
              const selected = i === active;
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`area-tab-${a.id}`}
                  aria-selected={selected}
                  aria-controls="area-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={cn(
                    "group relative w-[8.75rem] shrink-0 snap-center text-left transition-transform duration-300 focus-visible:outline-none sm:w-[9.5rem] lg:w-auto",
                    selected ? "-translate-y-1 rotate-0" : cn(TILT[i % TILT.length], "hover:-translate-y-1 hover:rotate-0")
                  )}
                >
                  <span
                    className={cn(
                      "relative flex h-[7.5rem] flex-col justify-between px-3.5 pt-8 pb-3.5 transition-colors duration-300 sm:h-[8.25rem]",
                      TAG_SHAPE,
                      selected ? "bg-amber text-navy-950" : "bg-paper text-navy-900 group-hover:bg-white"
                    )}
                  >
                    <span aria-hidden className="absolute top-3 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-graphite-950 ring-2 ring-black/10" />
                    <span className="flex items-center justify-between">
                      <Icon name={a.icon} className="size-[22px]" />
                      <span className={cn("font-mono text-[10px] tracking-[0.15em]", selected ? "text-navy-950/70" : "text-steel-400")}>
                        {pad(i + 1)}
                      </span>
                    </span>
                    <span className="text-[12.5px] leading-[1.2] font-bold text-balance sm:text-[13px]">{a.title}</span>
                  </span>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-sm ring-2 ring-amber-300 ring-offset-2 ring-offset-graphite-950 opacity-0 transition-opacity group-focus-visible:opacity-100"
                  />
                </button>
              );
            })}
          </div>

          {/* Tracker: arrows step through the tags, the bar shows how far along you are */}
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => select(active - 1)}
              aria-label="Previous area"
              className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-amber-300 transition-colors hover:border-amber hover:bg-amber hover:text-navy-950"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-amber"
                initial={false}
                animate={{ width: `${((active + 1) / COUNT) * 100}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE }}
              />
            </div>
            <span className="shrink-0 font-mono text-[11px] tracking-[0.15em] text-white/60" aria-live="polite">
              <span className="text-amber-300">{pad(active + 1)}</span> / {pad(COUNT)}
            </span>
            <button
              type="button"
              onClick={() => select(active + 1)}
              aria-label="Next area"
              className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-amber-300 transition-colors hover:border-amber hover:bg-amber hover:text-navy-950"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>

          {/* Panel */}
          <div
            id="area-panel"
            role="tabpanel"
            aria-labelledby={`area-tab-${area.id}`}
            className="mt-5 grid overflow-hidden rounded-xl bg-paper text-navy-900 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] lg:grid-cols-[1.2fr_1fr]"
          >
            {/* Photo: all seven are stacked so switching never flashes a blank frame */}
            <div className="relative order-first h-52 sm:h-64 lg:order-last lg:h-auto lg:min-h-[25rem] lg:[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]">
              {areasOfWork.map((a, i) => (
                <Image
                  key={a.id}
                  src={a.image}
                  alt={i === active ? a.imageAlt : ""}
                  aria-hidden={i !== active}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className={cn(
                    "object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                  )}
                />
              ))}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-graphite-950/45 via-transparent to-transparent lg:bg-gradient-to-r lg:from-graphite-950/20" />
              <span className="absolute top-4 right-4 rounded bg-graphite-950/80 px-2.5 py-1 font-mono text-[11px] tracking-[0.15em] text-amber-300 backdrop-blur-sm">
                {pad(active + 1)}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={area.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="p-6 sm:p-8 lg:min-h-[33rem] lg:p-10"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber text-navy-950">
                    <Icon name={area.icon} className="size-5" />
                  </span>
                  <p className="font-mono text-[10.5px] tracking-[0.18em] text-amber-700 uppercase">
                    Erection · Repair · Maintenance · Supply
                  </p>
                </div>
                <h3 className="mt-4 font-display text-[1.7rem] leading-[1.05] font-bold tracking-tight text-navy-900 sm:text-[2.1rem]">
                  {area.title}
                </h3>
                <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-steel-600 sm:text-[15px]">{area.summary}</p>

                <div className="mt-6 grid gap-6 border-t border-navy-900/15 pt-6 sm:grid-cols-2">
                  {[
                    { label: "Scope of work", items: area.scope },
                    { label: "What we do", items: area.whatWeDo },
                  ].map((col) => (
                    <div key={col.label}>
                      <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-navy-800 uppercase">{col.label}</p>
                      <ul className="mt-3 space-y-2">
                        {col.items.map((item) => (
                          <li key={item} className="flex gap-2.5 text-[13.5px] leading-snug text-steel-600">
                            <span aria-hidden className="mt-[0.4rem] size-1.5 shrink-0 bg-navy-800" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="group mt-7 inline-flex h-10 items-center gap-2 rounded-md bg-navy-900 px-4 text-[13px] font-bold text-white transition-colors hover:bg-amber hover:text-navy-950"
                >
                  Discuss this work
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
