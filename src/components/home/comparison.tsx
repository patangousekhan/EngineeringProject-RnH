import { Check, X } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";

const rows = [
  {
    vs: "Multiple vendors",
    without:
      "Engineering, fabrication and site work split across separate contractors — responsibility gets lost between them.",
    with: "Engineering, fabrication, erection, testing and maintenance under one accountable team.",
    outcome: "One point of contact",
  },
  {
    vs: "Fabrication-only shops",
    without:
      "Build to drawing and hand over — design and site erection become someone else's problem.",
    with: "In-house design and detailing, workshop fabrication, and erection by our own site teams.",
    outcome: "Design-to-site continuity",
  },
  {
    vs: "Breakdown-only service",
    without: "Called only when something fails, with no planned inspection or records.",
    with: "Planned maintenance, shutdown support and repair long after handover.",
    outcome: "Long-term plant support",
  },
  {
    vs: "Undocumented site work",
    without: "Results you have to take on trust, with no clear record of what was done.",
    with: "Inspection plans, material traceability and documented test reports.",
    outcome: "Complete traceability",
  },
] as const;

export function Comparison({ index = "03" }: { index?: string } = {}) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="The RnH Difference"
          title="Everything your plant needs. Nothing it doesn't."
          description="See how a single engineering partner compares with the usual way of splitting a project between several contractors."
          aside={<span />}
        />

        <Stagger gap={0.08} as="ol" className="mt-12 border-t border-steel-200">
          {rows.map((row, i) => (
            <StaggerItem
              as="li"
              key={row.vs}
              className="group grid gap-4 border-b border-steel-200 py-6 transition-colors duration-500 hover:bg-paper/70 md:grid-cols-12 md:gap-6 md:px-4 lg:py-7"
            >
              <p className="flex items-baseline gap-3 md:col-span-3">
                <span className="font-mono text-[11px] text-steel-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11.5px] font-medium tracking-[0.16em] text-navy-900 uppercase">
                  vs. {row.vs}
                </span>
              </p>

              <p className="flex gap-3 text-[13.5px] leading-relaxed text-steel-500 md:col-span-4">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <X className="size-3" strokeWidth={3} aria-hidden />
                </span>
                <span>
                  <span className="sr-only">Typical approach: </span>
                  {row.without}
                </span>
              </p>

              <p className="flex gap-3 text-[13.5px] leading-relaxed font-medium text-navy-900 md:col-span-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                <span>
                  <span className="sr-only">With RnH: </span>
                  {row.with}
                </span>
              </p>

              <div className="md:col-span-2 md:text-right">
                <p className="font-mono text-[10px] tracking-[0.18em] text-steel-500 uppercase">
                  Advantage
                </p>
                <p className="mt-1 font-display text-base leading-tight font-semibold text-amber-700">
                  {row.outcome}
                </p>
                <span aria-hidden className="mt-3 block h-1 overflow-hidden rounded-full bg-steel-100 md:ml-auto md:w-28">
                  <span className="block h-full w-full origin-left scale-x-[0.35] rounded-full bg-amber transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
