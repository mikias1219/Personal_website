"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Brain,
  Users,
  Cloud,
  Layout,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { useChatPanel, usePortfolioConversation } from "./ChatProvider";

const icons: Record<string, LucideIcon> = {
  "Product & Leadership": Users,
  "AI & Machine Learning": Brain,
  "Backend & APIs": Server,
  "Frontend & Mobile": Layout,
  "Cloud & DevOps": Cloud,
};

/** "Next.js", "next.js" and "Next" all match; so do "React.js" and "React". */
const norm = (s: string) =>
  s.toLowerCase().replace(/\.js$/, "").replace(/[^a-z0-9+#]/g, "");

type Group = { title: string; items: readonly string[] };
type Lite = Pick<Project, "slug" | "title" | "stack" | "tagline">;

export function SkillExplorer({
  groups,
  projects,
}: {
  groups: readonly Group[];
  projects: Lite[];
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { openPanel } = useChatPanel();
  const { send, busy } = usePortfolioConversation();

  const usedIn = (skill: string) =>
    projects.filter((p) => p.stack?.some((t) => norm(t) === norm(skill)));

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((group) => {
        const Icon = icons[group.title] ?? Sparkles;
        const open = selected && group.items.includes(selected) ? selected : null;
        const matches = open ? usedIn(open) : [];
        return (
          <div
            key={group.title}
            className="card-glow h-full rounded-[1.25rem] border border-line bg-surface p-6 shadow-card md:last:odd:col-span-2"
          >
            <div className="flex items-center gap-3">
              <span className="inline-grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const count = usedIn(item).length;
                const on = selected === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelected(on ? null : item)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.8rem] font-medium transition ${
                        on
                          ? "border-accent bg-accent text-on-accent"
                          : "border-line bg-surface-2/70 text-muted hover:border-accent/60 hover:text-text"
                      }`}
                    >
                      {item}
                      {count ? (
                        <span
                          className={`inline-grid min-w-4 place-items-center rounded-full px-1 text-[0.65rem] tabular-nums ${
                            on ? "bg-black/15" : "bg-accent-soft text-accent"
                          }`}
                          aria-label={`used in ${count} project${count > 1 ? "s" : ""}`}
                        >
                          {count}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>

            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  key={open}
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reduce ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 rounded-xl border border-line bg-bg/60 p-4" role="status">
                    {matches.length ? (
                      <>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          {open} in my projects
                        </p>
                        <ul className="mt-2 space-y-1">
                          {matches.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`/work/${p.slug}`}
                                className="group flex items-start justify-between gap-3 rounded-lg px-2 py-1.5 no-underline transition hover:bg-surface-2"
                              >
                                <span>
                                  <span className="block text-sm font-semibold">{p.title}</span>
                                  {p.tagline ? (
                                    <span className="block text-xs text-muted">{p.tagline}</span>
                                  ) : null}
                                </span>
                                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-accent transition group-hover:translate-x-0.5" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="text-sm text-muted">
                        {open} isn’t in the four featured projects.{" "}
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => {
                            send(`Where has Mikias used ${open}?`);
                            openPanel();
                          }}
                          className="font-semibold text-accent underline underline-offset-2 disabled:opacity-50"
                        >
                          Ask the AI where I’ve used it
                        </button>
                      </p>
                    )}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
