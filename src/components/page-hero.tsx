import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { company, pages, type PageKey } from "@/lib/content";
import { Reveal, SplitWords } from "@/components/motion";
import { PAGE_PATHS, breadcrumbJsonLd, jsonLdString } from "@/lib/seo";

/** Compact banner used at the top of every inner page. */
export function PageHero({
  page,
  children,
}: {
  page: PageKey;
  children?: React.ReactNode;
}) {
  const { index, eyebrow, title, description, image } = pages[page];

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(breadcrumbJsonLd(eyebrow, PAGE_PATHS[page])),
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover [animation:ken-burns_14s_cubic-bezier(0.22,1,0.36,1)_forwards]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(15_76_92/0.95)_0%,rgb(15_76_92/0.86)_45%,rgb(15_76_92/0.55)_100%)]"
      />
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(90deg,black,transparent_75%)]" />

      <div className="container-x relative grid gap-8 pt-[calc(var(--header-h)+2.25rem)] pb-10 lg:grid-cols-12 lg:items-end lg:pt-[calc(var(--header-h)+3.25rem)] lg:pb-12">
        <div className="lg:col-span-8">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-white/55 uppercase">
                <li>
                  <Link href="/" className="transition-colors hover:text-amber-300">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="text-amber-300">
                  {eyebrow}
                </li>
              </ol>
            </nav>
          </Reveal>

          <h1 className="mt-5 max-w-3xl font-display text-[2.1rem] leading-[0.98] font-semibold tracking-tight text-balance sm:text-[2.75rem] lg:text-[3.4rem]">
            <SplitWords text={title} animateOnMount delay={0.15} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-white/72 sm:text-[15px]">
              {description}
            </p>
          </Reveal>
          {children ? <Reveal delay={0.4}>{children}</Reveal> : null}
        </div>

        {index ? (
        <Reveal delay={0.35} direction="left" className="hidden lg:col-span-4 lg:block">
          <div className="ml-auto max-w-xs border-l border-white/15 pl-6">
            <p
              aria-hidden
              className="font-display text-[5.5rem] leading-[0.8] font-semibold text-transparent [-webkit-text-stroke:1px_rgb(242_201_138/0.55)]"
            >
              {index}
            </p>
            <p className="mt-4 font-mono text-[10.5px] leading-relaxed tracking-[0.18em] text-white/55 uppercase">
              {company.shortName} Engineering &amp; Projects
            </p>
          </div>
        </Reveal>
        ) : null}
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-amber via-amber/40 to-transparent" />
    </section>
  );
}
