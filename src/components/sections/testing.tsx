import Image from "next/image";
import { testing } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Eyebrow } from "@/components/section-heading";
import {
  DrawLine,
  ImageReveal,
  Reveal,
  SplitWords,
  Stagger,
  StaggerItem,
} from "@/components/motion";

export function Testing() {
  return (
    <section id="testing" className="relative bg-paper py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Verified Performance</Eyebrow>
            </Reveal>
            <h2 className="mt-4 font-display text-[1.8rem] leading-[1.02] font-semibold tracking-tight text-balance text-navy-900 sm:text-[2.15rem]">
              <SplitWords text="Testing & inspection capabilities." />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-steel-600 sm:text-[15px]">
                Accurate results. Documented reports. Safe execution. {testing.note}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <div className="corner-marks">
              <ImageReveal className="relative aspect-[4/3] overflow-hidden bg-navy-900" from="right">
                <Image
                  src="/photos/testing.jpg"
                  alt="Pressure gauge and test instrumentation (illustrative image)"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
              </ImageReveal>
            </div>
          </div>
        </div>

        <Stagger className="mt-12 grid gap-px border border-steel-200 bg-steel-200 md:grid-cols-3" gap={0.1}>
          {testing.groups.map((group) => (
            <StaggerItem key={group.title} className="group relative bg-white p-7 sm:p-9">
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-amber" />
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center bg-navy-900 text-amber">
                  <Icon name={group.icon} className="size-5" />
                </span>
                <h3 className="font-display text-xl font-semibold text-navy-900">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-7">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-steel-100 py-3 text-[14px] text-steel-600 last:border-0"
                  >
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-amber" />
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Testing process */}
        <div className="mt-12">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-steel-500 uppercase">
              Our testing process
            </p>
          </Reveal>
          <div className="relative mt-8">
            <DrawLine className="absolute top-5 right-[10%] left-[10%] hidden h-px bg-navy-900/20 md:block" />
            <Stagger as="ol" className="relative grid gap-6 md:grid-cols-5" gap={0.12}>
              {testing.process.map((p) => (
                <StaggerItem
                  as="li"
                  key={p.step}
                  className="flex items-start gap-4 md:flex-col md:items-center md:text-center"
                >
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center bg-navy-900 font-mono text-xs text-amber ring-8 ring-paper">
                    {p.step}
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold text-navy-900 md:mt-4">
                      {p.title}
                    </span>
                    <span className="mt-1 block text-sm text-steel-600">{p.detail}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
