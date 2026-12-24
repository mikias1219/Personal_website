"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { CompactRow, FeatureCard, MediumCard } from "./ProjectCard";

/** Presentation tier of each project; anything not listed is a compact row. */
const tiers: Record<string, "feature" | "medium"> = {
  "selamnew-operations": "feature",
  "selamnew-collaboration": "medium",
  "project-initiation-agent": "medium",
  "checkpoint-ai-agent": "medium",
};

const filters = [
  { id: "all", label: "All", test: () => true },
  { id: "company", label: "Company", test: (p: Project) => p.origin === "company" },
  { id: "personal", label: "Personal", test: (p: Project) => p.origin === "personal" },
  { id: "ai", label: "AI", test: (p: Project) => p.categories.includes("AI & LLM") },
] as const;

type FilterId = (typeof filters)[number]["id"];

/** Filter chips over the project list: one feature, a two-column grid of medium cards, then compact rows. */
export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<FilterId>("all");
  const test = filters.find((f) => f.id === active)!.test;
  const shown = projects.filter(test);
  const feature = shown.filter((p) => tiers[p.slug] === "feature");
  const medium = shown.filter((p) => tiers[p.slug] === "medium");
  const compact = shown.filter((p) => !tiers[p.slug]);

  return (
    <>
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map((f) => {
          const count = projects.filter(f.test).length;
          const on = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f.id)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition ${
                on
                  ? "border-accent bg-accent text-on-accent"
                  : "border-line bg-surface text-muted hover:border-accent/60 hover:text-text"
              }`}
            >
              {f.label}
              <span
                className={`rounded-full px-1.5 text-xs tabular-nums ${
                  on ? "bg-black/15" : "bg-surface-2"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
        <p className="sr-only" role="status" aria-live="polite">
          {`Showing ${shown.length} of ${projects.length} projects`}
        </p>
      </div>
      <div className="space-y-6 md:space-y-8">
        {feature.map((p) => (
          <FeatureCard key={p.slug} project={p} />
        ))}
        {medium.length ? (
          <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
            {medium.map((p, i) => (
              <MediumCard
                key={p.slug}
                project={p}
                // An odd last card spans both columns, so no cell is left empty.
                wide={medium.length % 2 === 1 && i === medium.length - 1}
              />
            ))}
          </div>
        ) : null}
        {compact.length ? (
          <div>
            <h3 className="text-sm font-semibold text-muted">More projects</h3>
            <div className="mt-2 divide-y divide-line border-y border-line">
              {compact.map((p) => (
                <CompactRow key={p.slug} project={p} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
