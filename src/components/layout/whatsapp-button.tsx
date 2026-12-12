"use client";

import { motion, useReducedMotion } from "framer-motion";
import { company } from "@/lib/content";
import { WhatsAppLogo } from "@/components/brand-icons";

const href = `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(company.whatsapp.message)}`;

export function WhatsAppButton() {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RnH on WhatsApp"
      initial={reduce ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-md bg-white px-3 py-1.5 text-[12.5px] font-semibold text-navy-900 opacity-0 shadow-lg ring-1 ring-steel-200 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        WhatsApp support
      </span>
      <span className="relative flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-8px_rgb(37_211_102/0.7)] transition-transform duration-300 group-hover:scale-105">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25 [animation-duration:2.4s]" />
        <WhatsAppLogo className="relative size-6" />
      </span>
    </motion.a>
  );
}
