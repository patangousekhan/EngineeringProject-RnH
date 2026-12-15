import { Check } from "lucide-react";
import { company } from "@/lib/content";
import { Icon, type IconName } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";

function Cell({
  icon,
  title,
  children,
  className,
}: {
  icon: IconName;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <StaggerItem
      className={cn(
        "group relative flex flex-col bg-white p-6 transition-colors duration-500 hover:bg-paper sm:p-7",
        className
      )}
    >
      <span
        aria-hidden
        className="absolute top-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100"
      />
      <span className="flex size-10 items-center justify-center rounded-md border border-steel-200 bg-paper text-navy-800 transition-colors duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-navy-950">
        <Icon name={icon} className="size-[18px]" />
      </span>
      <h3 className="mt-5 font-display text-[1.25rem] leading-tight font-semibold text-navy-900">
        {title}
      </h3>
      <div className="mt-2 flex flex-1 flex-col text-[13.5px] leading-relaxed text-steel-600">
        {children}
      </div>
    </StaggerItem>
  );
}

function Pill({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "amber" | "navy" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-[10.5px] tracking-[0.08em] uppercase",
        tone === "light" && "border border-steel-200 bg-white text-navy-800",
        tone === "amber" && "bg-amber/15 text-amber-700",
        tone === "navy" && "bg-navy-900 text-white"
      )}
    >
      {children}
    </span>
  );
}

export function WhyBento() {
  return (
    <section id="why-rnh" className="relative scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Why RnH"
          title="Why plants choose RnH."
          description="Plants often juggle several vendors and responsibility gets lost between them. We bring engineering, fabrication, erection, testing and maintenance under one accountable team."
          aside={<span />}
        />

        <Stagger
          gap={0.06}
          className="mt-12 grid gap-px overflow-hidden rounded-lg border border-steel-200 bg-steel-200 md:grid-cols-2 lg:grid-cols-3"
        >
          <Cell icon="share" title="Single-point responsibility">
            <p>One partner accountable for the whole job, from concept to commissioning.</p>
            <p className="mt-auto flex flex-wrap gap-1.5 pt-5">
              <Pill tone="navy">One contract</Pill>
              <Pill>One team</Pill>
              <Pill>One point of contact</Pill>
            </p>
          </Cell>

          <Cell icon="blocks" title="Flexible contract models">
            <p>Engage us for a single scope or a complete package.</p>
            <ul className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2 pt-5">
              {company.contractModels.map((m) => (
                <li key={m} className="flex items-center gap-2 text-[13.5px] font-semibold text-navy-900">
                  <span className="flex size-4 items-center justify-center rounded-full bg-amber/20">
                    <Check className="size-2.5 text-amber-700" strokeWidth={3} aria-hidden />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </Cell>

          <Cell icon="compass" title="Multi-discipline engineering">
            <p>Mechanical, electrical, civil, structural, piping and instrumentation in one scope.</p>
            <p className="mt-auto flex flex-wrap gap-1.5 pt-5">
              {company.disciplinesList.map((d) => (
                <Pill key={d}>{d}</Pill>
              ))}
            </p>
          </Cell>

          <Cell icon="clipboard" title="Verified quality">
            <p>Every job planned, inspected and documented.</p>
            <ul className="mt-auto space-y-2 pt-5">
              {["Inspection & test plans", "Material traceability", "Documented test reports"].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[13.5px] font-semibold text-navy-900">
                  <Check className="size-4 text-amber" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Cell>

          <Cell icon="shield" title="Safety first">
            <p>Planned, permitted and briefed before work starts.</p>
            <p className="mt-auto flex flex-wrap gap-1.5 pt-5">
              <Pill tone="navy">Permit to work</Pill>
              <Pill>Toolbox talks</Pill>
              <Pill>PPE discipline</Pill>
              <Pill>Risk assessment</Pill>
            </p>
          </Cell>

          <Cell icon="wrench" title="Support after handover">
            <p>Maintenance, shutdown and repair support once the plant is running.</p>
            <p className="mt-auto flex flex-wrap gap-1.5 pt-5">
              <Pill tone="amber">Preventive</Pill>
              <Pill>Shutdown</Pill>
              <Pill>Breakdown</Pill>
              <Pill>Overhaul</Pill>
            </p>
          </Cell>
        </Stagger>
      </div>
    </section>
  );
}
