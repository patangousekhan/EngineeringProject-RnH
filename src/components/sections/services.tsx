"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { services } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { EASE, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

type Service = (typeof services)[number];

function Highlights({ service, dark = false }: { service: Service; dark?: boolean }) {
  return (
    <div>
      <ul className="grid gap-x-6 gap-y-2.5 lg:grid-cols-2">
        {service.highlights.map((h) => (
          <li
            key={h}
            className={cn(
              "flex gap-2.5 text-sm leading-snug",
              dark ? "text-white/75" : "text-steel-600"
            )}
          >
            <Check className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
            {h}
          </li>
        ))}
      </ul>
      <Link
        href={`/contact?service=${encodeURIComponent(service.title)}`}
        className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition-colors hover:text-navy-900"
      >
        Discuss this service
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </Link>
    </div>
  );
}

export function Services({ index = "01" }: { index?: string }) {
  const [active, setActive] = useState(0);
  const [explore, setExplore] = useState(true);
  const [mobileOpen, setMobileOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const current = services[active];

  // Deep links such as /services#s-03 open the matching service.
  useEffect(() => {
    const match = /^#s-(\d{2})$/.exec(window.location.hash);
    if (!match) return;
    const i = services.findIndex((s) => s.id === match[1]);
    if (i < 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off sync from the URL hash on mount
    setActive(i);
    setMobileOpen(i);
  }, []);

  return (
    <section id="services" className="relative bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="What We Do"
          title="Eight services. One accountable delivery team."
          description="From the first feasibility study to long-term plant support — each service can be engaged on its own or as part of a complete Turnkey, EPC or LSTK package."
          aside={<span />}
        />

        {/* Desktop: editorial list + sticky visual */}
        <div className="mt-12 hidden gap-14 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5" role="tablist" aria-label="Services" aria-orientation="vertical">
            {services.map((service, i) => {
              const isActive = i === active;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  id={`service-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="service-panel"
                  tabIndex={isActive ? 0 : -1}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                    e.preventDefault();
                    const next =
                      (i + (e.key === "ArrowDown" ? 1 : -1) + services.length) %
                      services.length;
                    document.getElementById(`service-tab-${next}`)?.focus();
                  }}
                  className={cn(
                    "group relative flex w-full items-center gap-6 border-b border-navy-900/10 py-6 pr-4 pl-6 text-left transition-colors duration-300 first:border-t",
                    isActive ? "bg-white" : "hover:bg-white/60"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-0 h-full w-[3px] origin-top bg-amber transition-transform duration-500",
                      isActive ? "scale-y-100" : "scale-y-0"
                    )}
                  />
                  <span
                    className={cn(
                      "font-mono text-xs transition-colors",
                      isActive ? "text-amber-700" : "text-steel-400"
                    )}
                  >
                    {service.id}
                  </span>
                  <span
                    className={cn(
                      "flex-1 font-display text-[1.25rem] leading-tight font-semibold transition-colors duration-300",
                      isActive ? "text-navy-900" : "text-steel-500 group-hover:text-navy-800"
                    )}
                  >
                    {service.title}
                  </span>
                  <ArrowRight
                    className={cn(
                      "size-5 shrink-0 transition-all duration-300",
                      isActive ? "translate-x-0 text-amber opacity-100" : "-translate-x-2 opacity-0"
                    )}
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div
              id="service-panel"
              role="tabpanel"
              aria-labelledby={`service-tab-${active}`}
              className="sticky top-28 bg-white shadow-[0_30px_80px_-40px_rgb(6_17_31/0.35)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.id}
                    className="absolute inset-0"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  >
                    <Image
                      src={current.image}
                      alt={current.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1280px) 58vw, 720px"
                    />
                  </motion.div>
                </AnimatePresence>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 flex items-center gap-4 p-6">
                  <span className="flex size-12 items-center justify-center bg-amber text-navy-950">
                    <Icon name={current.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.22em] text-white uppercase">
                    Service {current.id} / 08
                  </span>
                </div>
              </div>

              <div className="p-8 xl:p-10">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <h3 className="font-display text-2xl font-semibold text-navy-900">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-steel-600">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setExplore((v) => !v)}
                  aria-expanded={explore}
                  aria-controls="service-explore"
                  className="group mt-7 inline-flex items-center gap-3 text-sm font-bold text-navy-900"
                >
                  <span className="flex size-9 items-center justify-center border border-navy-900/20 transition-colors group-hover:border-amber group-hover:bg-amber">
                    {explore ? <Minus className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                  </span>
                  {explore ? "Show less" : "Explore more"}
                </button>

                <AnimatePresence initial={false}>
                  {explore ? (
                    <motion.div
                      id="service-explore"
                      key="explore"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 border-t border-steel-200 pt-6">
                        <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-steel-500 uppercase">
                          Scope includes
                        </p>
                        <Highlights service={current} />
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & tablet: image cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:hidden">
          {services.map((service, i) => {
            const open = mobileOpen === i;
            return (
              <Reveal key={service.id} delay={(i % 2) * 0.08} className="flex scroll-mt-28 flex-col bg-white" id={`s-${service.id}`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center bg-amber text-navy-950">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                  <span className="absolute right-4 bottom-4 font-mono text-[11px] tracking-[0.2em] text-white">
                    {service.id}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl leading-tight font-semibold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-steel-600">
                    {service.detail}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`service-m-${i}`}
                    className="mt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-navy-900"
                  >
                    {open ? <Minus className="size-4 text-amber" aria-hidden /> : <Plus className="size-4 text-amber" aria-hidden />}
                    {open ? "Show less" : "Explore more"}
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        id={`service-m-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 border-t border-steel-200 pt-5">
                          <Highlights service={service} />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
