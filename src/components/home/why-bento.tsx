import Link from "next/link";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import {
  about,
  company,
  industries,
  processSteps,
} from "@/lib/content";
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

function BigFigure({ value, label }: { value: string; label: string }) {
  return (
    <p className="mt-auto flex items-end gap-3 pt-5">
      <span className="font-display text-[3.5rem] leading-[0.8] font-semibold text-navy-900">
        {value}
      </span>
      <span className="pb-1 font-mono text-[10.5px] leading-snug whitespace-pre-line tracking-[0.16em] text-steel-500 uppercase">
        {label}
      </span>
    </p>
  );
}

export function WhyBento() {
  return (
    <section id="why-rnh" className="relative scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Why RnH"
          title="Why trust RnH with your plant?"
          description="Plants often juggle several vendors and responsibility gets lost between them. We bring engineering, workshop fabrication, site erection, testing and long-term maintenance under one accountable team."
          aside={<span />}
        />

        <Stagger
          gap={0.06}
          className="mt-12 grid gap-px overflow-hidden rounded-lg border border-steel-200 bg-steel-200 md:grid-cols-2 lg:grid-cols-3"
        >
          <Cell icon="share" title="Single-point responsibility">
            <p>One partner accountable for the whole job, from concept to commissioning.</p>
            <ol className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
              {company.disciplines.map((d, i) => (
                <li key={d} className="flex items-center gap-1.5">
                  <Pill tone={i === 0 ? "navy" : "light"}>{d}</Pill>
                  {i < company.disciplines.length - 1 ? (
                    <span aria-hidden className="h-px w-2 bg-steel-300" />
                  ) : null}
                </li>
              ))}
            </ol>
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

          <Cell icon="waypoints" title="Broad areas of work">
            <p>
              Rotating and static equipment, piping, structures, electrical,
              testing, HVAC and cranes.
            </p>
            <BigFigure value={String(about.areas.length)} label={"Core areas\nof work"} />
          </Cell>

          <Cell icon="compass" title="In-house engineering">
            <p>Design, detailing and technical review by our own engineers.</p>
            <div className="mt-auto pt-5">
              <Pill tone="amber">{company.disciplinesList.length} disciplines</Pill>
              <p className="mt-3 flex flex-wrap gap-1.5">
                {company.disciplinesList.map((d) => (
                  <Pill key={d}>{d}</Pill>
                ))}
              </p>
            </div>
          </Cell>

          <Cell icon="factory" title="Workshop to site">
            <p>Fabricated in our workshop, erected by our own site teams.</p>
            <div className="mt-auto pt-5" aria-label={`${processSteps.length}-stage delivery: ${processSteps.map((s) => s.title).join(", ")}`}>
              <div aria-hidden className="flex h-16 items-end gap-1.5">
                {processSteps.map((s, i) => (
                  <span
                    key={s.step}
                    title={s.title}
                    className={cn(
                      "flex-1 rounded-t-sm transition-colors duration-500",
                      i === processSteps.length - 1 ? "bg-amber" : "bg-navy-800/80 group-hover:bg-navy-800"
                    )}
                    style={{ height: `${28 + i * 10}%` }}
                  />
                ))}
              </div>
              <p aria-hidden className="mt-2 flex justify-between font-mono text-[10px] tracking-[0.12em] text-steel-500 uppercase">
                <span>{processSteps[0].title}</span>
                <span>{processSteps.length} stages</span>
                <span>{processSteps[processSteps.length - 1].title}</span>
              </p>
            </div>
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
            <p>Every person goes home safe, every day.</p>
            <p className="mt-auto flex flex-wrap gap-1.5 pt-5">
              <Pill tone="navy">Permit to work</Pill>
              <Pill>Toolbox talks</Pill>
              <Pill>PPE discipline</Pill>
              <Pill>Risk assessment</Pill>
            </p>
          </Cell>

          <Cell icon="construction" title="Industries served">
            <p>
              {industries
                .slice(0, 4)
                .map((i) => i.title)
                .join(", ")}{" "}
              and more.
            </p>
            <BigFigure value={String(industries.length)} label={"Industry\nsectors"} />
          </Cell>

          <StaggerItem className="relative flex flex-col overflow-hidden bg-navy-950 p-6 text-white sm:p-7">
            <div aria-hidden className="blueprint-grid absolute inset-0 opacity-60" />
            <div aria-hidden className="absolute -right-16 -bottom-16 size-56 rounded-full bg-amber/20 blur-3xl" />
            <div className="relative flex flex-1 flex-col">
              <p className="font-mono text-[10.5px] tracking-[0.2em] text-amber-300 uppercase">
                Ready to start?
              </p>
              <h3 className="mt-3 font-display text-[1.6rem] leading-[1.02] font-semibold">
                Tell us about your scope.
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">
                Share your site, timeline and requirement — we reply with clear next steps.
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <Link
                  href="/contact"
                  className="group inline-flex h-11 items-center gap-2 rounded-md bg-amber px-5 text-sm font-bold text-navy-950 transition-colors hover:bg-amber-300"
                >
                  Discuss your project
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
                <a
                  href={company.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-white/20 px-4 text-sm font-semibold transition-colors hover:border-white hover:bg-white hover:text-navy-950"
                >
                  <Phone className="size-4" aria-hidden />
                  Call
                </a>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
