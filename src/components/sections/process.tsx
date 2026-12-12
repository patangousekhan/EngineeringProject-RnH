"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { processSteps } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { EASE, Reveal } from "@/components/motion";

export function Process({ index = "08" }: { index?: string } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <section id="process" className="relative bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="How We Deliver"
          title="Our project execution process."
          description="Eight controlled stages, from requirement study to commissioning — every stage planned, inspected and documented, so you always know where your project stands."
          aside={<span />}
        />

        <div ref={ref} className="relative mt-12 sm:mt-14">
          {/* Desktop: horizontal timeline */}
          <div className="hidden lg:block">
            <div className="relative mx-[6.25%] h-px bg-steel-200">
              <motion.div
                className="absolute inset-0 origin-left bg-amber"
                style={{ scaleX: reduce ? 1 : fill }}
              />
            </div>
            <ol className="-mt-5 grid grid-cols-8">
              {processSteps.map((step, i) => (
                <motion.li
                  key={step.step}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                  className="group flex flex-col items-center px-2 text-center"
                >
                  <span className="relative z-10 flex size-10 items-center justify-center border border-navy-900 bg-white font-mono text-xs font-medium text-navy-900 ring-8 ring-white transition-colors duration-300 group-hover:border-amber group-hover:bg-amber">
                    {step.step}
                  </span>
                  <span className="mt-6 font-display text-xl font-semibold text-navy-900 xl:text-[1.25rem]">
                    {step.title}
                  </span>
                  <span className="mt-2 text-[13px] leading-snug text-steel-600 xl:text-sm">
                    {step.detail}
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Mobile & tablet: vertical journey */}
          <div className="relative lg:hidden">
            <div className="absolute top-2 bottom-2 left-5 w-px bg-steel-200">
              <motion.div
                className="absolute inset-0 origin-top bg-amber"
                style={{ scaleY: reduce ? 1 : fill }}
              />
            </div>
            <ol className="space-y-3">
              {processSteps.map((step) => (
                <motion.li
                  key={step.step}
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="relative flex gap-6"
                >
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center border border-navy-900 bg-white font-mono text-xs text-navy-900 ring-4 ring-white">
                    {step.step}
                  </span>
                  <span className="flex-1 border border-steel-200 bg-paper px-5 py-4">
                    <span className="block font-display text-xl font-semibold text-navy-900">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-sm text-steel-600">{step.detail}</span>
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 bg-navy-900 px-7 py-7 text-white sm:flex-row sm:items-center sm:px-10">
          <p className="font-display text-xl font-semibold sm:text-[1.7rem]">
            Single-point accountability from first enquiry to final handover.
          </p>
          <Link
            href="/contact"
            className="inline-flex h-12 shrink-0 items-center bg-amber px-6 text-sm font-bold text-navy-950 transition-colors hover:bg-amber-300"
          >
            Start with an enquiry
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
