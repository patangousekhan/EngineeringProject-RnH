import Image from "next/image";
import { equipmentCare, industries } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";

/* Bento rhythm on large screens: [2,1,1] [1,1,2] [2,2] */
const span = [
  "lg:col-span-2",
  "",
  "",
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function Industries({ index = "07" }: { index?: string } = {}) {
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
          title="Industries we serve."
          description="Plant erection, shutdown maintenance, structures, piping and electrical work for the sectors that keep India running."
          light
          aside={<span />}
        />

        <Stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
          {industries.map((industry, i) => (
            <StaggerItem
              key={industry.id}
              className={cn(
                "group relative h-72 overflow-hidden bg-navy-900 sm:h-80",
                span[i]
              )}
            >
              <Image
                src={industry.image}
                alt={`${industry.title} — industrial facility`}
                fill
                className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.07]"
                sizes={
                  span[i]
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                }
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/5 transition-opacity duration-500 group-hover:opacity-90"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <span className="self-start bg-navy-950/60 px-2.5 py-1 font-mono text-[11px] text-amber backdrop-blur-sm">
                  {industry.id}
                </span>
                <div>
                  <h3 className="font-display text-[1.45rem] leading-tight font-semibold">
                    {industry.title}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-3 block h-0.5 w-10 bg-amber transition-all duration-500 group-hover:w-20"
                  />
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75 transition-all duration-500 lg:translate-y-2 lg:opacity-80 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {industry.detail}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Equipment care across sectors */}
        <Reveal className="mt-14 border border-white/12 bg-graphite-900/60 backdrop-blur-sm">
          <div className="border-b border-white/12 px-7 py-6 sm:px-10">
            <p className="font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
              Across all sectors
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">
              {equipmentCare.title}
            </h3>
          </div>
          <div className="grid md:grid-cols-3">
            {equipmentCare.groups.map((group) => (
              <div
                key={group.title}
                className="border-b border-white/12 p-7 last:border-b-0 sm:p-10 md:border-r md:border-b-0 md:last:border-r-0"
              >
                <div className="flex items-center gap-3">
                  <Icon name={group.icon} className="size-6 text-amber" />
                  <p className="font-display text-xl font-semibold">{group.title}</p>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[14px] text-white/70">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="border-t border-white/12 px-7 py-5 text-sm text-white/60 italic sm:px-10">
            {equipmentCare.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
