import Image from "next/image";
import { Mail, Quote } from "lucide-react";
import { directors } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { ImageReveal, Reveal } from "@/components/motion";

export function Leadership({ index = "03" }: { index?: string } = {}) {
  return (
    <section id="leadership" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Leadership"
          title="Led by people who stand behind the work."
          description="Our directors set the standard for safety, quality and honest communication on every job."
        />

        {/* Managing Director first, Director below — same layout for both */}
        <div className="mt-10 space-y-6 sm:mt-12">
          {directors.map((person, i) => (
            <article
              key={person.name}
              aria-labelledby={`director-${i}`}
              className="group grid gap-6 rounded-lg border border-steel-200 bg-paper/60 p-5 transition-colors duration-500 hover:border-amber/50 sm:grid-cols-[200px_1fr] sm:gap-8 sm:p-6 lg:grid-cols-[240px_1fr] lg:gap-10 lg:p-8"
            >
              <div className="relative mx-auto w-full max-w-[240px] sm:mx-0 sm:self-start">
                <div
                  aria-hidden
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-md border border-amber transition-transform duration-700 group-hover:translate-x-1.5 group-hover:translate-y-1.5"
                />
                <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-md bg-navy-900">
                  <Image
                    src={person.image}
                    alt={`${person.name}, ${person.role}, RnH Engineering & Projects`}
                    fill
                    className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                    sizes="240px"
                  />
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/85 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-3.5 font-mono text-[10px] tracking-[0.2em] text-amber-300 uppercase">
                    {person.role}
                  </p>
                </ImageReveal>
              </div>

              <div className="flex flex-col">
                <Reveal>
                  <p className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.2em] text-amber-700 uppercase">
                    <Quote className="size-4 text-amber" strokeWidth={1.5} aria-hidden />
                    {person.eyebrow}
                  </p>
                  <h3
                    id={`director-${i}`}
                    className="mt-3 font-display text-[1.6rem] leading-[1.1] font-semibold text-balance text-navy-900 sm:text-[1.85rem]"
                  >
                    {person.heading}
                  </h3>
                </Reveal>
                <Reveal delay={0.08} className="mt-4 space-y-3 text-[14px] leading-relaxed text-steel-600">
                  {person.message.map((para) => (
                    <p key={para.slice(0, 40)}>{para}</p>
                  ))}
                </Reveal>
                <Reveal delay={0.12} className="mt-6 flex flex-col gap-3 border-t border-steel-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-xl font-semibold text-navy-900">{person.name}</p>
                    <p className="text-[13px] text-steel-500">{person.role}, RnH Engineering & Projects</p>
                  </div>
                  <a
                    href={`mailto:${person.email}`}
                    className="group/mail inline-flex items-center gap-2.5 text-[13px] font-semibold text-navy-900"
                  >
                    <span className="flex size-9 items-center justify-center rounded-md border border-navy-900/15 bg-white transition-colors group-hover/mail:border-amber group-hover/mail:bg-amber">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    <span className="break-all transition-colors group-hover/mail:text-amber-700">{person.email}</span>
                  </a>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
