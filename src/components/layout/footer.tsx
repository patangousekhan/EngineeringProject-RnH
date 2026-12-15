import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, siteLinks } from "@/lib/content";
import { SocialIcon } from "@/components/brand-icons";
import { BackToTop } from "@/components/layout/back-to-top";

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-amber-300 uppercase">
      <span aria-hidden className="h-px w-5 bg-amber" />
      {children}
    </p>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-50" />

      <div className="container-x relative">
        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-block bg-white px-3 py-2" aria-label="RnH Engineering & Projects, home">
              <Image
                src="/images/logo-horizontal-hd.jpeg"
                alt="RnH Engineering & Projects Private Limited"
                width={200}
                height={60}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/65">
              Engineering, fabrication, erection, testing and maintenance. One
              accountable partner from concept to commissioning.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Social media">
              {company.social.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`RnH on ${s.label}`}
                    className="flex h-9 items-center gap-2 rounded-md border border-white/15 px-3 text-[12.5px] font-semibold text-white/80 transition-colors hover:border-amber hover:bg-amber hover:text-navy-950"
                  >
                    <SocialIcon name={s.key} className="size-4" />
                    Follow on {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <ColumnTitle>Company</ColumnTitle>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
              {siteLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/70 transition-colors hover:text-amber-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <ColumnTitle>Get in touch</ColumnTitle>
            <ul className="mt-4 grid gap-x-6 gap-y-3 text-[13px] sm:grid-cols-2">
              <li>
                <a href={company.phoneHref} className="group flex gap-2.5">
                  <Phone className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                  <span className="text-white/80 transition-colors group-hover:text-amber-300">{company.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="group flex gap-2.5">
                  <Mail className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                  <span className="break-all text-white/80 transition-colors group-hover:text-amber-300">{company.email}</span>
                </a>
              </li>
              {[company.headOffice, company.centralOffice].map((o) => (
                <li key={o.label} className="flex gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                  <address className="leading-relaxed text-white/70 not-italic">
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                      {o.label}
                    </span>
                    {o.lines.join(" ")}
                  </address>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-4 pr-16 text-[12px] text-white/50 sm:flex-row sm:pr-0 sm:items-center sm:justify-between">
          <p>© 2026 {company.name}. All rights reserved.</p>
          <ul className="flex gap-5" aria-label="Legal">
            {company.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-amber-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
