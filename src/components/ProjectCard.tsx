import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight, ArrowUpRight, Code2, Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge, Button } from "./ui";
import { ProjectVisual } from "./ProjectVisual";
import { CroppedImage, ShotFrame, type Crop } from "./ShotFrame";
import { Reveal } from "./Reveal";
import { ScreensButton } from "./ScreenGallery";
import { FlowDiagram, hasFlow } from "./FlowDiagram";

/** Quiet text link under the card buttons; keeps a 44px tap target. */
const metaLink =
  "inline-flex min-h-11 items-center gap-1.5 font-semibold text-muted no-underline transition hover:text-accent";

/** Cover media: a framed screenshot, a plain composite, or the diagram fallback. */
export function ProjectMedia({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const first = project.screenshots?.[0];
  if (project.image && project.frame === "browser" && first) {
    return (
      <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
      <ShotFrame
        src={project.image}
        alt={`${project.title} screenshot`}
        width={first.width}
        height={Math.round((first.width * 10) / 16)}
        label={project.title}
        priority={priority}
        className="transition duration-200 group-hover:shadow-[var(--glow)]"
      />
      </ViewTransition>
    );
  }
  return (
    <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
      <div className="overflow-hidden rounded-xl border border-line shadow-card transition duration-200 group-hover:shadow-[var(--glow)]">
        <ProjectVisual project={project} />
      </div>
    </ViewTransition>
  );
}

type Cover = { src: string; width: number; height: number; crop: Crop };

/** Card media: which screenshot each project shows, cropped to its most telling area. */
const covers: Record<string, Cover> = {
  "selamnew-operations": {
    src: "/work/selamnew-operations/approvals.webp",
    width: 1272,
    height: 765,
    crop: { x: 240, y: 40, w: 780, h: 480 },
  },
  "selamnew-collaboration": {
    src: "/work/selamnew-collaboration/calendar.webp",
    width: 1288,
    height: 805,
    crop: { x: 0, y: 0, w: 640, h: 400 },
  },
  "checkpoint-ai-agent": {
    src: "/work/checkpoint-ai-agent/compass-demo.webp",
    width: 1000,
    height: 625,
    crop: { x: 190, y: 50, w: 620, h: 388 },
  },
};

/** "Compass — Approval-first AI Chief of Staff" shows as a title and a subtitle. */
export function splitTitle(title: string) {
  const [name, ...rest] = title.split(" — ");
  return { name, subtitle: rest.join(" — ") || undefined };
}

function coverAlt(project: Project, src: string) {
  return (
    project.screenshots?.find((s) => s.src === src)?.alt ??
    `${project.title} screenshot`
  );
}

/** Edge-to-edge media for a card: a cropped screenshot, the flow diagram, or the generic visual. */
function CardMedia({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  const cover = covers[project.slug];
  if (cover) {
    return (
      <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
        <CroppedImage
          {...cover}
          alt={coverAlt(project, cover.src)}
          sizes={sizes}
          priority={priority}
          className="shot h-full w-full"
        />
      </ViewTransition>
    );
  }
  if (hasFlow(project)) {
    return (
      <div className="grid h-full place-items-center bg-surface-2 p-5 sm:p-6">
        <FlowDiagram project={project} />
      </div>
    );
  }
  return <ProjectVisual project={project} />;
}

/** Origin and year, one quiet line above the title. */
function Eyebrow({ project }: { project: Project }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
      {project.origin === "company" ? project.org : "Personal project"}
      {project.year ? ` · ${project.year}` : ""}
    </p>
  );
}

function Title({
  project,
  className,
}: {
  project: Project;
  className: string;
}) {
  const { name, subtitle } = splitTitle(project.title);
  return (
    <h3 className={`text-balance font-semibold tracking-tight ${className}`}>
      <ViewTransition name={`project-title-${project.slug}`} share="morph" default="none">
        <Link
          href={`/work/${project.slug}`}
          className="-my-3 inline-block py-3 no-underline hover:text-accent"
          aria-label={subtitle ? project.title : undefined}
        >
          {name}
        </Link>
      </ViewTransition>
      {subtitle ? (
        <span className="mt-1 block text-base font-medium text-muted" aria-hidden>
          {subtitle}
        </span>
      ) : null}
    </h3>
  );
}

function Metrics({ project }: { project: Project }) {
  const items = project.highlights?.slice(0, 3);
  if (!items?.length) return null;
  return (
    <dl className="grid gap-2 border-y border-line py-4 sm:grid-cols-3 sm:gap-3">
      {items.map((h) => (
        <div
          key={h.label}
          className="flex min-w-0 items-baseline gap-3 sm:block"
        >
          <dt className="shrink-0 text-lg font-semibold tracking-tight text-text sm:text-xl">
            {h.value}
          </dt>
          <dd className="text-xs leading-snug text-muted sm:mt-0.5">{h.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tags({ project }: { project: Project }) {
  const tags = project.stack?.slice(0, 4);
  if (!tags?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Main technologies">
      {tags.map((s) => (
        <li key={s}>
          <Badge>{s}</Badge>
        </li>
      ))}
    </ul>
  );
}

/** One main button, then a row of small secondary links. */
function Actions({ project }: { project: Project }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
      <Button href={`/work/${project.slug}`}>
        Read case study <ArrowUpRight className="size-4" />
      </Button>
      <div className="flex flex-wrap items-center gap-x-5 text-sm">
        <ScreensButton project={project} className={metaLink} />
        {project.demoLink ? (
          <a
            href={project.demoLink}
            className={metaLink}
            target="_blank"
            rel="noopener noreferrer"
            title={project.demoNote}
          >
            <ArrowUpRight className="size-4" aria-hidden /> Live demo
          </a>
        ) : null}
        {project.githubLink ? (
          <a href={project.githubLink} className={metaLink} target="_blank" rel="noopener noreferrer">
            <Code2 className="size-4" aria-hidden /> Source
          </a>
        ) : null}
        {project.private ? (
          <span className="inline-flex min-h-11 items-center gap-1.5 text-muted">
            <Lock className="size-4" aria-hidden /> Private code
          </span>
        ) : null}
      </div>
    </div>
  );
}

/** Media link: a mouse shortcut to the case study, hidden from keyboard and screen readers (the title link covers them). */
function MediaLink({
  project,
  className,
  children,
}: {
  project: Project;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      tabIndex={-1}
      aria-hidden
      className={`block overflow-hidden no-underline ${className}`}
    >
      {children}
    </Link>
  );
}

const cardShell =
  "card-glow group overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card";

/** The lead project: full width, with a large screenshot. */
export function FeatureCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <article
        className={`${cardShell} grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]`}
      >
        <MediaLink
          project={project}
          className="border-b border-line bg-surface-2 lg:flex lg:items-center lg:border-b-0 lg:border-r"
        >
          <CardMedia
            project={project}
            sizes="(max-width: 1024px) 100vw, 760px"
          />
        </MediaLink>
        <div className="flex flex-col gap-5 p-5 md:p-8">
          <Eyebrow project={project} />
          <div className="-mt-2">
            <Title project={project} className="text-xl md:text-3xl" />
            {project.tagline ? (
              <p className="mt-2 text-base text-muted">{project.tagline}</p>
            ) : null}
          </div>
          <Metrics project={project} />
          <Tags project={project} />
          <Actions project={project} />
        </div>
      </article>
    </Reveal>
  );
}

/** Medium card in the two-column grid; `wide` spans both columns and lays out side by side. */
export function MediumCard({
  project,
  wide = false,
}: {
  project: Project;
  wide?: boolean;
}) {
  return (
    <Reveal className={wide ? "lg:col-span-2" : ""}>
      <article
        className={`${cardShell} flex h-full flex-col ${
          wide ? "lg:grid lg:grid-cols-2" : ""
        }`}
      >
        <MediaLink
          project={project}
          className={`border-b border-line bg-surface-2 ${
            wide ? "lg:border-b-0 lg:border-r" : ""
          } ${hasFlow(project) ? "lg:aspect-[16/10]" : ""}`}
        >
          <CardMedia
            project={project}
            sizes="(max-width: 1024px) 100vw, 600px"
          />
        </MediaLink>
        <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
          <Eyebrow project={project} />
          <div className="-mt-2">
            <Title project={project} className="text-xl" />
            {project.tagline ? (
              <p className="mt-2 text-sm text-muted md:text-base">{project.tagline}</p>
            ) : null}
          </div>
          <Metrics project={project} />
          <Tags project={project} />
          <Actions project={project} />
        </div>
      </article>
    </Reveal>
  );
}

/** Compact row: name, one line, tags and a link. */
export function CompactRow({ project }: { project: Project }) {
  const href = `/work/${project.slug}`;
  return (
    <article className="group grid gap-x-8 gap-y-3 py-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] md:items-center">
      <div>
        <Eyebrow project={project} />
        <Title project={project} className="mt-1 text-base" />
      </div>
      <div className="space-y-3">
        {project.tagline ? (
          <p className="text-sm text-muted">{project.tagline}</p>
        ) : null}
        <Tags project={project} />
      </div>
      <Link
        href={href}
        className="inline-flex min-h-11 items-center gap-1.5 justify-self-start text-sm font-semibold no-underline transition-colors duration-200 hover:text-accent md:justify-self-end"
        aria-label={`${project.title}: read the case study`}
      >
        Case study <ArrowRight className="size-4" aria-hidden />
      </Link>
    </article>
  );
}
