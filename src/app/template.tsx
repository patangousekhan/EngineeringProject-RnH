"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

// The CSS intro curtain covers the very first page load, so the route
// transition only plays on client-side navigations after that.
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [animate] = useState(() => hasNavigated);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  if (!animate || reduce) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Two-layer wipe: navy panel with an amber leading edge lifts away */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40 origin-top bg-navy-950"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.75, ease: EASE, delay: 0.05 }}
      >
        <div className="blueprint-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-amber" />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[39] origin-top bg-amber"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.75, ease: EASE, delay: 0.14 }}
      />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        {children}
      </motion.div>
    </>
  );
}
