import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { company, services } from "@/lib/content";

// Wide cards form a 4-column bento: 2+1+1 / 1+2+1 / 2+2.
const WIDE = new Set([0, 4, 6, 7]);
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export function ServicesShowcase() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-50" />
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[36rem] rounded-full bg-brand-blue/25 blur-[140px]" />

      <div className="container-x relative">
        <SectionHeading
          index="02"
          eyebrow="What We Do"
          title="Eight services. One accountable team."
          description="Engage any service on its own, or combine them into a complete Turnkey, EPC or LSTK package — engineered, built, installed and supported by RnH."
          light
          aside={
            <Link
              href="/services"
              className="group mt-6 inline-flex items-center gap-3 text-sm font-bold text-amber-300 transition-colors hover:text-white"
            >
              <span className="flex size-10 items-center justify-center rounded-md border border-amber/40 transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
                <ArrowRight className="size-4" aria-hidden />
              </span>
              Explore all services
            </Link>
          }
        />

        <Stagger gap={0.07} as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <StaggerItem as="li" key={service.id} className={WIDE.has(i) ? "lg:col-span-2" : undefined}>
              <Link
                href={`/services#s-${service.id}`}
                className="group relative flex h-[19rem] flex-col justify-end overflow-hidden rounded-lg bg-navy-900 ring-1 ring-white/10 transition-shadow duration-500 hover:ring-amber/60 sm:h-[21rem]"
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes={WIDE.has(i) ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"}
                  className="object-cover opacity-70 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] group-hover:opacity-55"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/5" />

                <div className="absolute top-5 right-5 left-5 flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-md bg-white/10 text-amber-300 backdrop-blur-sm transition-colors duration-300 group-hover:bg-amber group-hover:text-navy-950">
                    <Icon name={service.icon} className="size-[18px]" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-white/60">
                    {service.id} / {String(services.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative p-5 sm:p-6">
                  <h3 className="font-display text-[1.35rem] leading-[1.05] font-semibold text-balance">
                    {service.title}
                  </h3>
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                    <p className="overflow-hidden text-[13.5px] leading-relaxed text-white/70">
                      <span className="block pt-2.5 line-clamp-3">{service.detail}</span>
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-amber-300">
                    View service
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </div>
                <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6">
          <span className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
            Contract models
          </span>
          {company.contractModels.map((m) => (
            <span key={m} className="font-display text-base font-semibold tracking-wide text-white/85">
              {m}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
