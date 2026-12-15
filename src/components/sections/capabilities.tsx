import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { areasOfWork, capabilityBlocks } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";

const DEALS_WITH = ["Fabrication", "Erection", "Repair", "Testing", "Maintenance", "Supply"];

export function Capabilities({ index = "06" }: { index?: string } = {}) {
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

        {/* Areas of work: names only; the full tabs live on the home page */}
        <Reveal className="mt-6 flex flex-col gap-5 border border-steel-200 bg-paper p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-amber-700 uppercase">Our areas of work</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {areasOfWork.map((a) => (
                <li key={a.id} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-navy-900 ring-1 ring-steel-200">
                  <Icon name={a.icon} className="size-3.5 text-amber-700" />
                  {a.title}
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/#areas-of-work"
            className="group inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-md bg-navy-900 px-4 text-[13px] font-bold text-white transition-colors hover:bg-amber hover:text-navy-950 lg:self-auto"
          >
            View scope by area
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
