"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Timeline list whose rail fills with the accent colour as the reader scrolls past it. */
export function TimelineRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });

  return (
    <ol ref={ref} className="relative space-y-5 pl-8 md:pl-10">
      <span
        className="timeline-line absolute bottom-2 left-[0.55rem] top-2 w-px md:left-[0.8rem]"
        aria-hidden
      />
      <motion.span
        className="absolute bottom-2 left-[0.55rem] top-2 w-px origin-top bg-accent md:left-[0.8rem]"
        style={{ scaleY: reduce ? 1 : fill }}
        aria-hidden
      />
      {children}
    </ol>
  );
}
