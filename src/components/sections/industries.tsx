import Image from "next/image";
import { industries } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";

export function Industries({ index = "01" }: { index?: string } = {}) {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24"
    >
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-50" />
      <div className="container-x relative">
        <SectionHeading
          index={index}
          eyebrow="Where We Work"
          title="Industries we serve, and what we do in each."
          description="Every plant is different. These are the jobs we typically take on in each sector."
          light
          aside={<span />}
        />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4" gap={0.06}>
          {industries.map((industry) => (
            <StaggerItem
              key={industry.id}
              className="group flex flex-col overflow-hidden rounded-lg bg-graphite-900 ring-1 ring-white/10 transition-shadow duration-500 hover:ring-amber/60"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={industry.image}
                  alt={`${industry.title} (illustrative image)`}
                  fill
                  className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.07]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-graphite-900 via-graphite-900/20 to-transparent" />
                <span className="absolute top-4 left-4 rounded bg-navy-950/70 px-2.5 py-1 font-mono text-[11px] text-amber backdrop-blur-sm">
                  {industry.id}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-6 pt-2 pb-6">
                <h3 className="font-display text-[1.4rem] leading-tight font-semibold">
                  {industry.title}
                </h3>
                <span
                  aria-hidden
                  className="mt-3 block h-0.5 w-10 bg-amber transition-all duration-500 group-hover:w-20"
                />
                <p className="mt-4 font-mono text-[10.5px] tracking-[0.2em] text-amber-300 uppercase">
                  Typical scope
                </p>
                <ul className="mt-3 space-y-2">
                  {industry.scope.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13.5px] leading-snug text-white/75">
                      <span aria-hidden className="mt-1.5 size-1.5 shrink-0 bg-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
