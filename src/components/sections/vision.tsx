import Image from "next/image";
import { visionMission } from "@/lib/content";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";

export function Vision({ index = "02" }: { index?: string } = {}) {
  return (
    <section
      id="vision"
      className="blueprint-grid relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-brand-blue/20 blur-[120px]"
      />

      <div className="container-x relative">
        <SectionHeading
          index={index}
          eyebrow="What Drives Us"
          title="Vision, mission and the values we work by."
          description="Technical depth, dependable delivery and uncompromising safety and quality — the principles behind every job we plan, build and hand over."
          light
          aside={<span />}
        />

        <div className="mt-12 grid gap-px overflow-hidden bg-white/10 lg:grid-cols-12">
          <ImageReveal className="relative min-h-80 bg-navy-900 lg:col-span-5 lg:min-h-full" from="left">
            <Image
              src="/images/vision-india.jpeg"
              alt="Engineers overlooking an industrial plant with a map of India in the sky"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 font-mono text-[11px] tracking-[0.22em] text-white/80 uppercase">
              Built for Indian industry
            </p>
          </ImageReveal>

          <div className="grid gap-px bg-white/10 lg:col-span-7">
            {[
              { icon: "eye", label: "Our Vision", text: visionMission.vision },
              { icon: "target", label: "Our Mission", text: visionMission.mission },
            ].map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 0.12}
                className="group relative bg-graphite-900 p-8 transition-colors duration-500 hover:bg-navy-800 sm:p-12"
              >
                <span aria-hidden className="absolute top-0 left-0 h-full w-0.5 origin-top scale-y-0 bg-amber transition-transform duration-500 group-hover:scale-y-100" />
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center border border-amber/50 text-amber">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
                    {item.label}
                  </p>
                </div>
                <p className="mt-7 font-display text-[1.65rem] leading-snug font-medium text-balance text-white sm:text-[2rem]">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
              Core values
            </p>
          </Reveal>
          <Stagger className="mt-6 grid border-t border-white/12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/12" gap={0.1}>
            {visionMission.values.map((value) => (
              <StaggerItem
                key={value.id}
                className="group relative border-b border-white/12 py-9 sm:pr-8 lg:border-b-0 lg:px-8 lg:first:pl-0"
              >
                <span aria-hidden className="absolute -top-px left-0 h-0.5 w-12 bg-amber transition-all duration-500 group-hover:w-full" />
                <div className="flex items-start justify-between">
                  <Icon name={value.icon} className="size-9 text-amber transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.25} />
                  <span className="font-mono text-xs text-white/35">{value.id}</span>
                </div>
                <p className="mt-8 font-display text-xl font-semibold">{value.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{value.detail}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
