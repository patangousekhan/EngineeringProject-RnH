"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { company } from "@/lib/content";
import { EASE, SplitWords } from "@/components/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Content waits for the intro curtain (~1.1s) before rising in.
  const base = reduce ? 0 : 1.05;

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950"
    >
      {/* Original hero background — preserved as supplied */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: imageY }}
      >
        <Image
          src="/hero-workshop.jpeg"
          alt="RnH teams lifting rotating equipment, working on a process structure and commissioning instrumentation"
          fill
          preload
          fetchPriority="high"
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* Refined overlay: strong on the text side, open on the image side */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(15_76_92/0.94)_0%,rgb(15_76_92/0.82)_32%,rgb(15_76_92/0.38)_62%,rgb(15_76_92/0.12)_100%)] max-md:bg-[linear-gradient(180deg,rgb(15_76_92/0.35)_0%,rgb(15_76_92/0.62)_40%,rgb(15_76_92/0.9)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent"
      />
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(90deg,black,transparent_60%)]" />

      <motion.div
        className="container-x relative flex flex-1 flex-col justify-center pt-[calc(var(--header-h)+3.5rem)] pb-12 lg:pt-[calc(var(--header-h)+5rem)]"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-[46rem]">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: base }}
            className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.24em] text-amber-300 uppercase"
          >
            <span aria-hidden className="h-px w-10 bg-amber" />
            RnH Engineering & Projects Pvt. Ltd.
          </motion.p>

          <h1 className="mt-6 font-display text-[2.5rem] leading-[0.95] font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            <SplitWords text="Where Engineering" animateOnMount delay={base + 0.1} />
            <br />
            <SplitWords
              text="Meets Execution."
              animateOnMount
              delay={base + 0.25}
              wordClassName="text-amber"
            />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: base + 0.55 }}
            className="mt-7 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base"
          >
            {company.heroSupport}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: base + 0.7 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/capabilities"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-amber px-6 text-[13px] font-bold tracking-wide text-navy-950 transition-colors hover:bg-amber-300"
            >
              Explore Our Capabilities
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 text-[13px] font-bold tracking-wide text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-navy-950"
            >
              Discuss Your Project
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Discipline strip */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: base + 0.9 }}
        className="relative border-t border-white/12 bg-navy-950/55 backdrop-blur-md"
      >
        <div className="container-x">
          <ol className="flex flex-wrap gap-x-6 gap-y-1 py-4 md:grid md:grid-cols-5 md:gap-0 md:py-0">
            {company.disciplines.map((item, i) => (
              <li
                key={item}
                className="group relative md:border-r md:border-white/10 md:px-6 md:py-6 md:first:pl-0 md:last:border-r-0"
              >
                <span className="flex items-baseline gap-2.5 md:gap-3">
                  <span className="font-mono text-[10px] text-amber md:text-[11px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[15px] font-semibold tracking-[0.06em] text-white uppercase md:text-lg">
                    {item}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 hidden h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100 md:block"
                />
              </li>
            ))}
          </ol>
        </div>

        <a
          href="#why-rnh"
          className="absolute right-5 bottom-full mb-8 hidden flex-col items-center gap-3 text-white/60 transition hover:text-amber lg:right-10 lg:flex"
          aria-label="Scroll to next section"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-white/20">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-amber [animation:scroll-cue_1.8s_ease-in-out_infinite]" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
