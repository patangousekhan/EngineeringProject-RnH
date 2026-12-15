"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { services } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { EASE, Reveal } from "@/components/motion";

export function Services({ index = "01" }: { index?: string }) {
  const [open, setOpen] = useState<number | null>(null);

  // Deep links such as /services#s-03 open the matching service.
  useEffect(() => {
    const match = /^#s-(\d{2})$/.exec(window.location.hash);
    if (!match) return;
    const i = services.findIndex((s) => s.id === match[1]);
    if (i < 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off sync from the URL hash on mount
    setOpen(i);
  }, []);

  return (
    <section id="services" className="relative bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="What We Do"
          title="Eight services. One accountable delivery team."
          description="Each service can be engaged on its own or as part of a complete Turnkey, EPC or LSTK package."
          aside={<span />}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => {
            const isOpen = open === i;
            return (
              <Reveal
                key={service.id}
                delay={(i % 4) * 0.06}
                id={`s-${service.id}`}
                className="group flex scroll-mt-28 flex-col overflow-hidden rounded-lg bg-white ring-1 ring-steel-200 transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgb(9_52_64/0.45)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                  <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-md bg-amber text-navy-950">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                  <span className="absolute right-4 bottom-4 font-mono text-[11px] tracking-[0.2em] text-white">
                    {service.id} / 08
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl leading-tight font-semibold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-steel-600">{service.detail}</p>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`service-scope-${i}`}
                    className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-sm font-bold text-navy-900"
                  >
                    {isOpen ? <Minus className="size-4 text-amber" aria-hidden /> : <Plus className="size-4 text-amber" aria-hidden />}
                    {isOpen ? "Hide scope" : "View scope"}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`service-scope-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 border-t border-steel-200 pt-4">
                          {service.highlights.map((h) => (
                            <li key={h} className="flex gap-2.5 text-sm leading-snug text-steel-600">
                              <Check className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="group/link mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition-colors hover:text-navy-900"
                        >
                          Discuss this service
                          <ArrowUpRight className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden />
                        </Link>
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
