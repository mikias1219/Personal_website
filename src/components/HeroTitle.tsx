"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Headline whose words rise in one after another, once. Server and first client
 * render are identical; with reduced motion the words appear at once.
 */
export function HeroTitle({
  id,
  lead,
  tail,
  className = "",
}: {
  id: string;
  lead: string;
  tail?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const leadWords = lead.trim().split(/\s+/);
  const tailWords = tail ? tail.trim().split(/\s+/) : [];

  const word = (w: string, i: number) => (
    <motion.span
      key={`${w}-${i}`}
      className="inline-block"
      initial={{ opacity: 0, y: "0.4em", filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: 0.5, delay: 0.1 + i * 0.06, ease: [0.22, 0.8, 0.28, 1] }
      }
    >
      {w}
    </motion.span>
  );

  // Real text stays in the accessible name; the animated words are presentational.
  return (
    <h1 id={id} className={className} aria-label={`${lead} ${tail ?? ""}`.trim()}>
      <span aria-hidden>
        {leadWords.map((w, i) => (
          <span key={i}>
            {word(w, i)}{" "}
          </span>
        ))}
        {tailWords.length ? (
          <span className="block text-accent">
            {tailWords.map((w, i) => (
              <span key={i}>
                {word(w, leadWords.length + i)}
                {i < tailWords.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        ) : null}
      </span>
    </h1>
  );
}
