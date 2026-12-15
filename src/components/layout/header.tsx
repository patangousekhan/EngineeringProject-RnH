"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, ChevronRight, Mail, Menu, Phone, X } from "lucide-react";
import { company, homeNavLinks, navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// Pages with a plain white top (no dark banner) get the solid header from the start.
const SOLID_PATHS = new Set(["/privacy", "/terms"]);

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolledDown, setScrolledDown] = useState(false);
  const scrolled = scrolledDown || SOLID_PATHS.has(pathname);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const reduce = useReducedMotion();
  const links = pathname === "/" ? homeNavLinks : navLinks;
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Close the drawer whenever the route changes.
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolledDown(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const close = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((v) => !v);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "relative transition-[background-color,box-shadow,border-color] duration-500",
          scrolled
            ? "border-b border-steel-200 bg-white/95 shadow-[0_6px_24px_-12px_rgb(9_52_64/0.2)] backdrop-blur-md"
            : "border-b border-white/10 bg-gradient-to-b from-navy-950/70 to-navy-950/0"
        )}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="relative flex h-10 shrink-0 items-center" aria-label="RnH Engineering & Projects — home">
            <span className={cn("flex items-center gap-2.5 transition-opacity duration-500", scrolled ? "opacity-0" : "opacity-100")}>
              <Image src="/images/logo-mark.png" alt="" width={36} height={36} className="size-9 rounded-sm bg-white p-0.5" preload />
              <span className="leading-none">
                <span className="block font-display text-[1.35rem] font-bold tracking-wide text-white">RnH</span>
                <span className="mt-0.5 block font-mono text-[8.5px] tracking-[0.2em] text-white/70 uppercase">
                  Engineering & Projects
                </span>
              </span>
            </span>
            <Image
              src="/images/logo-horizontal-hd.jpeg"
              alt=""
              width={147}
              height={44}
              className={cn(
                "absolute top-1/2 left-0 h-[42px] w-auto -translate-y-1/2 transition-opacity duration-500",
                scrolled ? "opacity-100" : "pointer-events-none opacity-0"
              )}
              preload
            />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center">
              {links.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative block px-2 py-2.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors 2xl:px-3 2xl:text-[13px]",
                        scrolled
                          ? active ? "text-navy-900" : "text-steel-600 hover:text-navy-900"
                          : active ? "text-white" : "text-white/75 hover:text-white"
                      )}
                    >
                      {link.label}
                      {active ? (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-amber 2xl:inset-x-3"
                          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden h-9 items-center gap-1.5 rounded-md bg-amber px-3.5 text-[12.5px] font-bold whitespace-nowrap text-navy-950 transition-colors hover:bg-amber-300 sm:inline-flex"
            >
              Discuss Your Project
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
            <button
              ref={menuButton}
              type="button"
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-md border transition-colors xl:hidden",
                scrolled ? "border-steel-200 text-navy-900 hover:bg-steel-100" : "border-white/25 text-white hover:bg-white/10"
              )}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={toggle}
            >
              <Menu className="size-[18px]" />
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-amber"
          style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
        />
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="backdrop"
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-navy-950/25 xl:hidden"
            />
            <motion.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={reduce ? { opacity: 0 } : { x: "-100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "-100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="fixed inset-y-0 left-0 z-[61] flex w-[min(86vw,320px)] flex-col bg-white shadow-[12px_0_40px_-12px_rgb(9_52_64/0.35)] xl:hidden"
            >
              <div className="relative flex h-[var(--header-h)] shrink-0 items-center justify-between overflow-hidden bg-gradient-to-r from-navy-900 to-brand-blue px-5">
                <div aria-hidden className="blueprint-grid absolute inset-0 opacity-40" />
                <span className="relative flex items-center gap-2.5">
                  <Image src="/images/logo-mark.png" alt="" width={32} height={32} className="size-8 rounded-sm bg-white p-0.5" />
                  <span className="leading-none">
                    <span className="block font-display text-lg font-bold text-white">RnH</span>
                    <span className="block font-mono text-[8px] tracking-[0.18em] text-white/70 uppercase">Engineering & Projects</span>
                  </span>
                </span>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    menuButton.current?.focus();
                  }}
                  aria-label="Close menu"
                  className="relative inline-flex size-9 items-center justify-center rounded-md border border-white/25 text-white transition-colors hover:bg-white/10"
                >
                  <X className="size-[18px]" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
                <p className="px-3 pb-2 font-mono text-[10px] tracking-[0.2em] text-steel-400 uppercase">Menu</p>
                <motion.ul
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.12 } } }}
                  className="space-y-0.5"
                >
                  {links.map((link, i) => {
                    const active = isActive(pathname, link.href);
                    return (
                      <motion.li
                        key={link.href}
                        variants={{
                          hidden: { opacity: 0, x: -18 },
                          show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } },
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "group flex items-center gap-3 rounded-md px-3 py-2.5 text-[14px] font-semibold transition-colors",
                            active ? "bg-amber/12 text-navy-900" : "text-steel-600 hover:bg-paper hover:text-navy-900"
                          )}
                        >
                          <span className={cn("font-mono text-[10px]", active ? "text-amber-700" : "text-steel-400")}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1">{link.label}</span>
                          {active ? (
                            <span aria-hidden className="size-1.5 rounded-full bg-amber" />
                          ) : (
                            <ChevronRight className="size-4 text-steel-300 transition-transform group-hover:translate-x-0.5" aria-hidden />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </nav>

              <div className="shrink-0 space-y-2.5 border-t border-steel-200 bg-paper p-4 text-[13px] text-steel-600">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-md bg-amber text-[13px] font-bold text-navy-950"
                >
                  Discuss Your Project
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
                <a href={company.phoneHref} className="flex items-center gap-2.5 pt-1 hover:text-navy-900">
                  <Phone className="size-3.5 text-amber-700" aria-hidden />
                  {company.phone}
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 break-all hover:text-navy-900">
                  <Mail className="size-3.5 shrink-0 text-amber-700" aria-hidden />
                  {company.email}
                </a>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
