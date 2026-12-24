import {
  ArrowDown,
  ArrowRight,
  Bot,
  Cloud,
  FileText,
  ListChecks,
  MessagesSquare,
  Server,
  Sparkles,
  UserCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "@/data/projects";

type Step = { label: string; icon: LucideIcon; human?: boolean };

/**
 * How the two company AI projects work, step by step. Labels restate the
 * project's diagram and decisions in projects.ts; the human step is highlighted.
 */
const flows: Record<string, Step[]> = {
  "project-initiation-agent": [
    { label: "Basecamp conversation", icon: MessagesSquare },
    { label: "AI agent + skills", icon: Bot },
    { label: "MCP tools for Selamnew Operations", icon: Wrench },
    { label: "Drafts the documents", icon: FileText },
    { label: "Person approves", icon: UserCheck, human: true },
  ],
  "ai-job-matching": [
    { label: "Recruitment backend (NestJS)", icon: Server },
    { label: "Azure Function API (Python)", icon: Cloud },
    { label: "Azure OpenAI GPT-4o", icon: Sparkles },
    { label: "Scored, explained shortlist", icon: ListChecks },
    { label: "Recruiter decides", icon: UserCheck, human: true },
  ],
};

export const hasFlow = (project: Project) => project.slug in flows;

/**
 * Steps with icons and arrows. Stacks vertically in narrow boxes and runs
 * left to right once its container is wide enough (container query).
 */
export function FlowDiagram({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const steps = flows[project.slug];
  if (!steps) return null;
  return (
    <div className={`@container w-full ${className}`}>
      <ol
        aria-label={`How ${project.title} works`}
        className="flex flex-col items-stretch gap-0.5 @3xl:flex-row @3xl:items-center @3xl:gap-2"
      >
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <li
              key={step.label}
              className="flex flex-col items-stretch gap-0.5 @3xl:flex-1 @3xl:flex-row @3xl:items-center @3xl:gap-2"
            >
              {i > 0 ? (
                <span className="flex justify-center text-muted @3xl:justify-start" aria-hidden>
                  <ArrowDown className="size-3.5 @3xl:hidden" />
                  <ArrowRight className="hidden size-4 @3xl:block" />
                </span>
              ) : null}
              <span
                className={`flex min-h-9 flex-1 items-center gap-2.5 rounded-xl border px-3 py-1.5 text-sm @3xl:flex-col @3xl:items-start @3xl:py-3 ${
                  step.human
                    ? "border-accent bg-accent-soft font-semibold text-text"
                    : "border-line bg-surface text-text"
                }`}
              >
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-lg ${
                    step.human ? "bg-accent text-on-accent" : "bg-surface-2 text-muted"
                  }`}
                  aria-hidden
                >
                  <Icon className="size-4" />
                </span>
                <span className="leading-snug">
                  {step.label}
                  {step.human ? <span className="sr-only"> (a person decides)</span> : null}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
