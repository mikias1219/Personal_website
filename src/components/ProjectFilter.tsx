"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const filters = [
  { id: "all", label: "All", test: () => true },
  { id: "company", label: "Company", test: (p: Project) => p.origin === "company" },
  { id: "personal", label: "Personal", test: (p: Project) => p.origin === "personal" },
  { id: "ai", label: "AI", test: (p: Project) => p.categories.includes("AI & LLM") },
] as const;

type FilterId = (typeof filters)[number]["id"];

/** Filter chips over the curated project cards. Numbers stay tied to the full list. */
export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<FilterId>("all");
  const test = filters.find((f) => f.id === active)!.test;
  const shown = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => test(project));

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
      <div className="space-y-8 md:space-y-10">
        {shown.map(({ project, index }) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </>
  );
}
