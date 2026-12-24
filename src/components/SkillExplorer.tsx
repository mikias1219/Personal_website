"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";

/** "Next.js", "next.js" and "Next" all match; so do "React.js" and "React". */
const norm = (s: string) =>
  s.toLowerCase().replace(/\.js$/, "").replace(/[^a-z0-9+#]/g, "");

type Group = { title: string; items: readonly string[] };
type Lite = Pick<Project, "slug" | "title" | "stack" | "tagline">;

export const coreSkills = [
  "Product Ownership",
  "Next.js",
  "NestJS",
  "TypeScript",
  "PostgreSQL",
  "Python",
  "AI Agents",
  "Docker",
] as const;

const isCore = (s: string) => coreSkills.some((c) => norm(c) === norm(s));

export function SkillExplorer({
  groups,
  projects,
}: {
  groups: readonly Group[];
  projects: Lite[];
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const usedIn = (skill: string) =>
    projects.filter((p) => p.stack?.some((t) => norm(t) === norm(skill)));

  const toggle = (s: string) => setSelected(selected === s ? null : s);
  const coreOpen = selected && isCore(selected) ? selected : null;

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Core</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {coreSkills.map((skill) => {
            const count = usedIn(skill).length;
            const on = selected === skill;
            const base =
              "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold md:min-h-10";
            return (
              <li key={skill}>
                {count ? (
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={`${skill}, used in ${count} project${count > 1 ? "s" : ""}`}
                    onClick={() => toggle(skill)}
                    className={`${base} transition-colors duration-200 motion-reduce:transition-none ${
                      on
                        ? "border-accent bg-accent text-on-accent"
                        : "border-line bg-surface text-text hover:border-accent"
                    }`}
                  >
                    {skill}
                    <span
                      className={`inline-grid min-w-5 place-items-center rounded-full px-1 text-xs tabular-nums ${
                        on ? "bg-black/15" : "bg-accent-soft text-accent"
                      }`}
                      aria-hidden
                    >
                      {count}
                    </span>
                  </button>
                ) : (
                  <span className={`${base} border-transparent bg-surface-2 font-medium text-muted`}>{skill}</span>
                )}
              </li>
            );
          })}
        </ul>
        <Matches skill={coreOpen} matches={coreOpen ? usedIn(coreOpen) : []} />
      </div>

      <dl className="divide-y divide-line border-y border-line">
        {groups.map((group) => {
          const items = group.items.filter((i) => !isCore(i));
          const open = selected && items.includes(selected) ? selected : null;
          const linked = items.filter((i) => usedIn(i).length > 0);
          const plain = items.filter((i) => usedIn(i).length === 0);
          return (
            <div
              key={group.title}
              className="grid gap-1 py-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6"
            >
              <dt className="text-sm font-semibold text-text">{group.title}</dt>
              <dd className="text-sm leading-relaxed text-muted">
                {linked.length ? (
                  <ul className="-ml-1 mb-1 flex flex-wrap gap-x-3 md:mb-0.5" aria-label={`${group.title} used in my projects`}>
                    {linked.map((item) => {
                      const count = usedIn(item).length;
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            aria-pressed={selected === item}
                            aria-label={`${item}, used in ${count} project${count > 1 ? "s" : ""}`}
                            onClick={() => toggle(item)}
                            className={`inline-flex min-h-11 items-center px-1 font-medium underline decoration-dotted decoration-1 underline-offset-4 transition-colors duration-200 hover:text-accent motion-reduce:transition-none md:min-h-8 ${
                              selected === item ? "text-accent" : "text-text"
                            }`}
                          >
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
                <p>{plain.join(", ")}</p>
                <Matches skill={open} matches={open ? usedIn(open) : []} />
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function Matches({ skill, matches }: { skill: string | null; matches: Lite[] }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {skill ? (
        <motion.div
          key={skill}
          initial={reduce ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={reduce ? undefined : { opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden"
        >
          <div className="mt-4 max-w-2xl rounded-xl border border-line bg-surface p-4" role="status">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {skill} in my projects
            </p>
            <ul className="mt-2 space-y-1">
              {matches.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group flex min-h-11 items-start justify-between gap-3 rounded-lg px-2 py-1.5 no-underline transition-colors duration-200 hover:bg-surface-2"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-text">{p.title}</span>
                      {p.tagline ? (
                        <span className="block text-xs text-muted">{p.tagline}</span>
                      ) : null}
                    </span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
