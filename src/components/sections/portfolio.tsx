import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FolderOpen, MapPin } from "lucide-react";
import { clients, industries, projects } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export function Portfolio({ index = "10" }: { index?: string } = {}) {
  const hasProjects = projects.length > 0;

  return (
    <section id="projects" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Project References"
          title="Project references are being compiled."
          description={
            hasProjects
              ? "A selection of work delivered by RnH teams across engineering, fabrication, erection, testing and maintenance."
              : "RnH Engineering & Projects was incorporated on 27 November 2026. Completed projects will be listed here once clients approve them for publication."
          }
          aside={<span />}
        />

        {hasProjects ? (
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" gap={0.08}>
            {projects.map((project) => (
              <StaggerItem key={`${project.title}-${project.client}`} className="group flex flex-col border border-steel-200 bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : null}
                  <span className="absolute top-4 left-4 bg-amber px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-navy-950 uppercase">
                    {project.industry}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-steel-500 uppercase">
                    {project.client}
                    {project.year ? ` · ${project.year}` : ""}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-navy-900">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel-600">{project.scope}</p>
                  <p className="mt-auto flex items-center gap-2 pt-5 text-sm text-steel-500">
                    <MapPin className="size-4 text-amber" aria-hidden />
                    {project.location}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Reveal className="mt-12 grid border border-dashed border-navy-900/25 lg:grid-cols-12">
            <div className="blueprint-grid-light flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
              <FolderOpen className="size-10 text-amber" strokeWidth={1.25} aria-hidden />
              <h3 className="mt-6 font-display text-2xl font-semibold text-navy-900">
                References coming soon.
              </h3>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-steel-600">
                We are a new company and our reference list is being compiled. If
                you are evaluating us for a job, contact us and we will share our
                proposed method, team and schedule for your scope.
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex h-12 items-center gap-3 self-start bg-navy-900 px-6 text-sm font-bold text-white transition-colors hover:bg-amber hover:text-navy-950"
              >
                Discuss your scope
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </Link>
            </div>
            <div className="border-t border-dashed border-navy-900/25 bg-paper p-8 sm:p-12 lg:col-span-5 lg:border-t-0 lg:border-l">
              <p className="font-mono text-[11px] tracking-[0.22em] text-steel-500 uppercase">
                Sectors we take on
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {industries.map((i) => (
                  <li key={i.id} className="border border-navy-900/15 bg-white px-3 py-1.5 text-sm font-medium text-navy-900">
                    {i.title}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        {clients.length > 0 ? (
          <Reveal className="mt-12">
            <p className="font-mono text-[11px] tracking-[0.22em] text-steel-500 uppercase">
              Clients
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-px border border-steel-200 bg-steel-200 sm:grid-cols-3 lg:grid-cols-6">
              {clients.map((c) => (
                <li key={c.name} className="relative flex h-28 items-center justify-center bg-white p-6">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={140}
                    height={56}
                    className="max-h-14 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
