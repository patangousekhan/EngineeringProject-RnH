import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { equipmentCare, processSteps } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const equipment = equipmentCare.groups.flatMap((g) => g.items);

const phases = [
  {
    step: "01",
    title: "Define the scope",
    detail: "Requirement study, design, drawings and bill of quantities.",
    stages: processSteps.slice(0, 2),
  },
  {
    step: "02",
    title: "Build & inspect",
    detail: "Procurement, workshop fabrication, QA/QC, NDT and testing.",
    stages: processSteps.slice(2, 5),
  },
  {
    step: "03",
    title: "Install on site",
    detail: "Logistics to site, installation, alignment and erection.",
    stages: processSteps.slice(5, 7),
  },
  {
    step: "04",
    title: "Hand over & support",
    detail: "Commissioning, documentation, then maintenance and repair.",
    stages: processSteps.slice(7),
  },
];

function Marquee() {
  const row = [...equipment, ...equipment];
  return (
    <div className="relative overflow-hidden border-y border-steel-200 bg-white [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul
        aria-hidden
        className="flex w-max animate-[marquee_45s_linear_infinite] items-center py-5 hover:[animation-play-state:paused]"
      >
        {row.map((item, i) => (
          <li key={`${item}-${i}`} className="flex items-center">
            <span className="px-7 font-display text-[1.35rem] font-semibold tracking-wide whitespace-nowrap text-navy-900/80 sm:text-xl">
              {item}
            </span>
            <span className="size-1.5 rotate-45 bg-amber" />
          </li>
        ))}
      </ul>
      <p className="sr-only">Equipment we work on: {equipment.join(", ")}.</p>
    </div>
  );
}

export function DeliveryStrip() {
  return (
    <section className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="How We Deliver"
          title="Works with the equipment your plant already runs."
          description="Rotating, static and electrical equipment — erected, overhauled, repaired, retrofitted and maintained through shutdowns, with inspection and testing at every step."
          aside={<span />}
        />
      </div>

      <Reveal className="mt-12">
        <Marquee />
      </Reveal>

      <div className="container-x">
        <Stagger gap={0.1} as="ol" className="grid border-b border-steel-200 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p) => (
            <StaggerItem
              as="li"
              key={p.step}
              className="group relative border-steel-200 py-8 not-last:border-b sm:pr-6 sm:even:border-l sm:even:pl-6 sm:nth-[3]:border-b-0 lg:border-b-0 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="font-display text-4xl font-semibold text-steel-300 transition-colors duration-500 group-hover:text-amber">
                {p.step}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-navy-900">{p.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-steel-600">{p.detail}</p>
              <p className="mt-4 font-mono text-[10.5px] tracking-[0.14em] text-steel-500 uppercase">
                {p.stages.map((s) => s.title).join(" → ")}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 text-sm font-bold text-navy-900"
          >
            <span className="flex size-10 items-center justify-center rounded-md bg-navy-900 text-white transition-colors group-hover:bg-amber group-hover:text-navy-950">
              <ArrowRight className="size-4" aria-hidden />
            </span>
            See our full delivery process
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
