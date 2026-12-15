import { company } from "@/lib/content";

export type LegalSection = { heading: string; body: (string | string[])[] };

/** Plain, readable layout for the Privacy Policy and Terms of Service. */
export function LegalPage({
  updated,
  sections,
}: {
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <section className="bg-paper py-14 sm:py-16 lg:py-20">
      <div className="container-x">
        <article className="mx-auto max-w-3xl rounded-lg bg-white p-7 ring-1 ring-steel-200 sm:p-10 lg:p-12">
          <p className="font-mono text-[11px] tracking-[0.2em] text-steel-500 uppercase">
            Last updated: {updated}
          </p>
          {sections.map((section) => (
            <div key={section.heading} className="mt-9 first-of-type:mt-6">
              <h2 className="font-display text-[1.45rem] leading-tight font-semibold text-navy-900">
                {section.heading}
              </h2>
              {section.body.map((block, i) =>
                Array.isArray(block) ? (
                  <ul key={i} className="mt-3 space-y-2">
                    {block.map((item) => (
                      <li key={item} className="flex gap-3 text-[14.5px] leading-relaxed text-steel-600">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-amber" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={i} className="mt-3 text-[14.5px] leading-relaxed text-steel-600">
                    {block}
                  </p>
                )
              )}
            </div>
          ))}
          <div className="mt-10 border-t border-steel-200 pt-6 text-[14px] leading-relaxed text-steel-600">
            <p className="font-semibold text-navy-900">{company.name}</p>
            <p>{company.headOffice.lines.join(" ")}</p>
            <p>
              Email:{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-navy-900 underline decoration-amber underline-offset-4">
                {company.email}
              </a>{" "}
              · Phone:{" "}
              <a href={company.phoneHref} className="font-semibold text-navy-900">
                {company.phone}
              </a>
            </p>
            <p>
              CIN: {company.cin} · GSTIN: {company.gstin}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
