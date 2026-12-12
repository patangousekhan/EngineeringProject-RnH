import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";

export function IndustriesTeaser() {
  return (
    <section className="relative overflow-hidden bg-graphite-900 py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-50" />
      <div className="container-x relative">
        <SectionHeading
          index="04"
          eyebrow="Industries"
          title="Built for the sectors that keep India running."
          light
          aside={
            <Link
              href="/industries"
              className="group inline-flex items-center gap-3 text-sm font-bold text-amber-300 transition-colors hover:text-white"
            >
              <span className="flex size-10 items-center justify-center rounded-md border border-amber/40 transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
                <ArrowRight className="size-4" aria-hidden />
              </span>
              All industries we serve
            </Link>
          }
        />

        <Stagger gap={0.05} as="ul" className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {industries.map((industry) => (
            <StaggerItem as="li" key={industry.id}>
              <Link
                href="/industries"
                className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-navy-900 ring-1 ring-white/10 transition-shadow hover:ring-amber/60"
              >
                <Image
                  src={industry.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-amber-300">{industry.id}</span>
                  <h3 className="mt-1 font-display text-base leading-tight font-semibold sm:text-lg">
                    {industry.title}
                  </h3>
                  <p className="mt-1 hidden text-[12.5px] leading-snug text-white/65 sm:line-clamp-1 sm:block">
                    {industry.detail}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
