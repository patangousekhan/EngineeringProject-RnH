"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          className="group fixed right-[1.25rem] bottom-[4.75rem] z-40 flex size-10 items-center justify-center rounded-md bg-amber text-navy-950 shadow-lg transition-colors hover:bg-white sm:right-[1.75rem] sm:bottom-[5.25rem]"
        >
          <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
