"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Thin accent bar along the bottom edge of the header that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 40, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-x-6 bottom-0 h-0.5 origin-left rounded-full bg-accent"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}
