import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, navLinks } from "@/lib/content";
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
        <div className="grid gap-12 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block bg-white px-4 py-3" aria-label="RnH Engineering & Projects — home">
              <Image
                src="/images/logo-horizontal-hd.jpeg"
                alt="RnH Engineering & Projects Private Limited"
                width={220}
                height={66}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-white/65">
              Engineering, fabrication, erection, testing and maintenance — one
              accountable partner from concept to commissioning, for industrial
              plants, manufacturing units, infrastructure and commercial
              establishments.
            </p>
            <p className="mt-5 font-display text-lg font-semibold text-amber-300">
              {company.tagline}
            </p>
          </div>

          <div className="lg:col-span-2">
            <ColumnTitle>Connect</ColumnTitle>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
              {company.social.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`RnH on ${s.label}`}
                    className="flex h-10 items-center gap-2.5 rounded-md border border-white/15 px-3.5 text-[13px] font-semibold text-white/80 transition-colors hover:border-amber hover:bg-amber hover:text-navy-950"
                  >
                    <SocialIcon name={s.key} className="size-4" />
                    Follow on {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <nav aria-label="Legal" className="mt-7">
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">Legal</p>
              <ul className="mt-3 space-y-2 text-[13px]">
                {company.legal.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/70 transition-colors hover:text-amber-300">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-3">
            <ColumnTitle>Company</ColumnTitle>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] lg:grid-cols-1">
              {[...navLinks.slice(1), { href: "/projects", label: "Project References" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/70 transition-colors hover:text-amber-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ColumnTitle>Get in touch</ColumnTitle>
            <ul className="mt-6 space-y-4 text-[13px]">
              <li>
                <a href={company.phoneHref} className="group flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                  <span className="text-white/80 transition-colors group-hover:text-amber-300">{company.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="group flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                  <span className="break-all text-white/80 transition-colors group-hover:text-amber-300">{company.email}</span>
                </a>
              </li>
              {[company.headOffice, company.centralOffice].map((o) => (
                <li key={o.label} className="flex gap-3">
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

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 font-mono text-[11px] tracking-[0.06em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {company.name}. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>CIN: {company.cin}</span>
            <span>GSTIN: {company.gstin}</span>
          </p>
        </div>
        <p className="border-t border-white/10 py-4 text-[11.5px] leading-relaxed text-white/40">
          Photographs on this website are illustrative and do not depict RnH
          projects or staff, except the photographs of our directors.
        </p>
      </div>

      <BackToTop />
    </footer>
  );
}
