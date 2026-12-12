import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { about, company } from "@/lib/content";
import { Eyebrow } from "@/components/section-heading";
import {
  DrawLine,
  ImageReveal,
  Reveal,
  SplitWords,
  Stagger,
  StaggerItem,
} from "@/components/motion";

const glance: [string, string][] = [
  ["Company", company.name],
  ["Established", company.established],
  ["Head Office", company.headOffice.lines.join(" ")],
  ["Central Office", company.centralOffice.lines.join(" ")],
  ["Core Business", "Engineering, fabrication, erection, testing and maintenance"],
  ["Contract Models", company.contractModels.join(" · ")],
  ["Disciplines", company.disciplinesList.join(" · ")],
];

export function About({ index = "01" }: { index?: string } = {}) {
  return (
    <section id="about" className="relative overflow-hidden bg-paper py-16 sm:py-20 lg:py-24">
      <div aria-hidden className="blueprint-grid-light absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(270deg,black,transparent)]" />

      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Copy */}
          <div className="lg:col-span-6 lg:pr-6">
            <Reveal>
              <Eyebrow index={index}>Who We Are</Eyebrow>
            </Reveal>
            <h2 className="mt-4 font-display text-[1.8rem] leading-[1.02] font-semibold tracking-tight text-balance text-navy-900 sm:text-[2.15rem] lg:text-[2.5rem]">
              <SplitWords text={about.title} />
            </h2>

            <Reveal delay={0.1} className="mt-6 space-y-4 text-[14px] leading-relaxed text-steel-600 sm:text-[15px]">
              <p className="text-[15px] leading-relaxed text-navy-800 sm:text-base">
                {about.body[0]}
              </p>
              <p>{about.body[1]}</p>
              <p>{about.body[2]}</p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <p className="font-mono text-[11px] tracking-[0.2em] text-steel-500 uppercase">
                Contract models
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {company.contractModels.map((m) => (
                  <li
                    key={m}
                    className="border border-navy-900/15 bg-white px-3.5 py-2 text-sm font-semibold text-navy-900"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="mt-10">
              <Link
                href="/leadership"
                className="group inline-flex items-center gap-4 text-sm font-bold tracking-wide text-navy-900"
              >
                <span className="flex size-12 items-center justify-center bg-navy-900 text-white transition-colors duration-300 group-hover:bg-amber group-hover:text-navy-950">
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="border-b border-navy-900/20 pb-1 transition-colors group-hover:border-amber">
                  Our vision & leadership
                </span>
              </Link>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="relative lg:col-span-6">
            <div className="corner-marks relative ml-4 sm:ml-10">
              <ImageReveal className="relative aspect-[4/4.2] overflow-hidden bg-navy-900">
                <Image
                  src="/img-piping.jpeg"
                  alt="RnH engineers supervising crane-assisted structural steel erection"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
              </ImageReveal>
            </div>

            <Reveal
              delay={0.3}
              className="relative -mt-24 mr-6 max-w-sm bg-navy-900 p-7 text-white shadow-2xl sm:-mt-28 sm:mr-0 lg:absolute lg:bottom-10 lg:-left-10 lg:mt-0"
            >
              <p className="font-mono text-[11px] tracking-[0.2em] text-amber-300 uppercase">
                Single-point accountability
              </p>
              <p className="mt-3 font-display text-xl leading-tight font-semibold">
                One partner from concept to handover.
              </p>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/65">
                We deal across all areas with {about.dealsWith.toLowerCase()}.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Five disciplines chain */}
        <div className="mt-24 sm:mt-28">
          <div className="flex items-end justify-between gap-6">
            <Reveal>
              <p className="font-display text-xl font-semibold text-navy-900 sm:text-2xl">
                Five disciplines. One accountable team.
              </p>
            </Reveal>
          </div>
          <DrawLine className="mt-6 h-px bg-navy-900/15" />
          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-navy-900/10" gap={0.1}>
            {about.pillars.map((pillar, i) => (
              <StaggerItem
                key={pillar.title}
                className="group relative border-b border-navy-900/10 py-7 sm:pr-6 lg:border-b-0 lg:px-6 lg:first:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute -top-px left-0 h-0.5 w-0 bg-amber transition-all duration-500 group-hover:w-full"
                />
                <p className="font-mono text-xs text-amber-700">0{i + 1}</p>
                <p className="mt-3 font-display text-xl font-semibold text-navy-900">
                  {pillar.title}
                </p>
                <p className="mt-2 text-sm text-steel-600">{pillar.detail}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Company at a glance — drawing title block */}
        <Reveal className="mt-14 grid border border-navy-900/15 bg-white lg:grid-cols-[1.35fr_0.65fr]">
          <div className="border-b border-navy-900/15 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between border-b border-navy-900/15 px-6 py-4 sm:px-8">
              <p className="font-mono text-[11px] tracking-[0.22em] text-navy-900 uppercase">
                Company at a glance
              </p>
              <p className="font-mono text-[11px] tracking-[0.2em] text-steel-400 uppercase">
                RnH / Profile
              </p>
            </div>
            <dl>
              {glance.map(([label, value]) => (
                <div
                  key={label}
                  className="grid border-b border-navy-900/8 last:border-0 sm:grid-cols-[180px_1fr]"
                >
                  <dt className="px-6 pt-4 font-mono text-[11px] tracking-[0.16em] text-steel-500 uppercase sm:border-r sm:border-navy-900/8 sm:px-8 sm:py-4">
                    {label}
                  </dt>
                  <dd className="px-6 pt-1 pb-4 text-sm font-semibold text-navy-900 sm:px-8 sm:py-4">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="blueprint-grid bg-navy-900 p-6 text-white sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
              Our areas of work
            </p>
            <ol className="mt-6">
              {about.areas.map((area, i) => (
                <li
                  key={area}
                  className="flex items-baseline gap-4 border-b border-white/10 py-3.5 text-[14px] last:border-0"
                >
                  <span className="font-mono text-[11px] text-amber">0{i + 1}</span>
                  {area}
                </li>
              ))}
            </ol>
            <Link
              href="/capabilities"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition-colors hover:text-white"
            >
              View capabilities
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
