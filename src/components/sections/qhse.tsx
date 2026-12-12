import Image from "next/image";
import { qhse } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";

function Procedure({
  title,
  icon,
  steps,
  accent,
}: {
  title: string;
  icon: string;
  steps: readonly { title: string; detail: string }[];
  accent: "navy" | "amber";
}) {
  return (
    <Reveal className="border border-steel-200 bg-white">
      <div
        className={
          accent === "navy"
            ? "flex items-center gap-4 bg-navy-900 px-7 py-5 text-white"
            : "flex items-center gap-4 bg-amber px-7 py-5 text-navy-950"
        }
      >
        <Icon name={icon} className="size-5" />
        <h3 className="font-display text-xl font-semibold">{title}</h3>
      </div>
      <ol>
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="group flex gap-5 border-b border-steel-100 px-7 py-5 transition-colors last:border-0 hover:bg-paper"
          >
            <span className="flex size-8 shrink-0 items-center justify-center border border-navy-900/20 font-mono text-[11px] text-navy-900 transition-colors group-hover:border-amber group-hover:bg-amber">
              {i + 1}
            </span>
            <span>
              <span className="block font-semibold text-navy-900">{step.title}</span>
              <span className="mt-1 block text-sm text-steel-600">{step.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export function Qhse({ index = "09" }: { index?: string } = {}) {
  return (
    <section id="qhse" className="relative bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Our Commitment"
          title="Quality, health, safety & environment."
          description="Every job is planned, inspected and documented. Every person goes home safe, every day."
          aside={<span />}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="corner-marks lg:col-span-5">
            <ImageReveal className="relative h-full min-h-80 overflow-hidden bg-navy-900" from="left">
              <Image
                src="/images/crane-vessel-lift.jpeg"
                alt="Crane lift of process equipment under controlled site supervision"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
              <p className="absolute right-6 bottom-6 left-6 font-display text-xl leading-tight font-semibold text-white">
                Permit-to-work, toolbox talks and PPE discipline on every job.
              </p>
            </ImageReveal>
          </div>

          <Stagger className="grid gap-px border border-steel-200 bg-steel-200 lg:col-span-7" gap={0.1}>
            {qhse.pillars.map((pillar) => (
              <StaggerItem key={pillar.title} className="group bg-white p-7 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
                  <span className="flex size-14 shrink-0 items-center justify-center bg-navy-900 text-amber transition-colors duration-500 group-hover:bg-amber group-hover:text-navy-950">
                    <Icon name={pillar.icon} className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-steel-600">
                      {pillar.summary}
                    </p>
                    <ul className="mt-4 grid gap-2">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm font-semibold text-navy-800">
                          <span aria-hidden className="mt-1.5 size-1.5 shrink-0 bg-amber" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Management systems */}
        <div className="mt-14">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-amber-700 uppercase">
              Systems and controls
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
              Quality & safety management system.
            </h3>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Procedure title="Quality Management" icon="clipboard" steps={qhse.quality} accent="navy" />
            <Procedure title="Safety Management" icon="shield" steps={qhse.safety} accent="amber" />
          </div>
        </div>

        {/* Principles */}
        <Stagger className="mt-6 grid gap-px bg-navy-800 md:grid-cols-3" gap={0.1}>
          {qhse.principles.map((p) => (
            <StaggerItem key={p.title} className="group bg-navy-900 p-8 text-white transition-colors duration-500 hover:bg-navy-800">
              <Icon name={p.icon} className="size-8 text-amber" strokeWidth={1.25} />
              <p className="mt-6 font-display text-xl font-semibold">{p.title}</p>
              <p className="mt-2 text-sm text-white/65">{p.detail}</p>
            </StaggerItem>
          ))}
        </Stagger>

        {qhse.showCertifications ? (
          <Reveal className="mt-6 grid gap-px border border-steel-200 bg-steel-200 md:grid-cols-3">
            {qhse.certifications.map((c) => (
              <div key={c.code} className="flex items-center gap-5 bg-white p-6">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-amber font-mono text-xs font-medium text-navy-900">
                  ISO
                </span>
                <div>
                  <p className="font-display text-xl font-semibold text-navy-900">{c.code}</p>
                  <p className="text-sm text-steel-600">{c.title}</p>
                </div>
              </div>
            ))}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
