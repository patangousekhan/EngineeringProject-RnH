import Link from "next/link";
import { company } from "@/lib/content";

export type LegalSection = { heading: string; body: (string | string[])[] };

/** Plain document layout for the Privacy Policy and Terms & Conditions. */
export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  const contactNumber = sections.length + 1;

  return (
    <section className="bg-white pt-[calc(var(--header-h)+2.5rem)] pb-16 sm:pt-[calc(var(--header-h)+3.5rem)] sm:pb-20">
      <div className="container-x">
        <article className="mx-auto max-w-3xl">
          <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-brand-blue uppercase">Legal</p>
          <h1 className="mt-3 font-display text-[2.1rem] leading-[1.05] font-bold tracking-tight text-navy-950 sm:text-[2.75rem]">
            {title}
          </h1>
          <p className="mt-4 text-[13.5px] text-steel-400">Last updated: {updated}</p>
          <hr className="mt-8 border-steel-200" />

          {sections.map((section, n) => (
            <div key={section.heading} className="mt-9">
              <h2 className="text-[16.5px] leading-snug font-bold text-navy-950 sm:text-[17px]">
                {n + 1}. {section.heading}
              </h2>
              {section.body.map((block, i) =>
                Array.isArray(block) ? (
                  <ul key={i} className="mt-3 space-y-2 pl-1">
                    {block.map((item) => (
                      <li key={item} className="flex gap-3 text-[14.5px] leading-[1.75] text-steel-600">
                        <span aria-hidden className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-amber" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={i} className="mt-3 text-[14.5px] leading-[1.75] text-steel-600">
                    {block}
                  </p>
                )
              )}
            </div>
          ))}

          <div className="mt-9">
            <h2 className="text-[16.5px] leading-snug font-bold text-navy-950 sm:text-[17px]">
              {contactNumber}. Contact Us
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75] text-steel-600">
              For any question about this document, please contact:
            </p>
            <div className="mt-4 rounded-lg border border-steel-200 bg-paper/60 p-5 text-[14px] leading-[1.8] text-steel-600">
              <p className="font-semibold text-navy-950">{company.name}</p>
              <p>{company.headOffice.lines.join(" ")}</p>
              <p>
                Email:{" "}
                <a href={`mailto:${company.email}`} className="font-semibold text-navy-900 underline decoration-amber underline-offset-4">
                  {company.email}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a href={company.phoneHref} className="font-semibold text-navy-900">
                  {company.phone}
                </a>
              </p>
              <p>CIN: {company.cin}</p>
            </div>
            <p className="mt-6 text-[13px] text-steel-500">
              See also:{" "}
              {company.legal.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? " · " : null}
                  <Link href={l.href} className="font-semibold text-navy-900 hover:text-amber-700">
                    {l.label}
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
