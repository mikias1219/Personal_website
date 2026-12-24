import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Mail,
  GraduationCap,
  MapPin,
  Building2,
  Sparkles,
} from "lucide-react";
import { about, site, skills } from "@/data/profile";
import {
  certifications,
  cv,
  education,
  experience,
} from "@/data/experience";
import { companyProjects, personalProjects } from "@/data/projects";
import { Button, Card, Container, Section, SectionHead } from "./ui";
import { ProjectFilter } from "./ProjectFilter";
import { TimelineRail } from "./TimelineRail";
import { PrintExpand } from "./PrintExpand";
import { SkillExplorer } from "./SkillExplorer";
import { CredentialCards } from "./CredentialCards";
import { PortraitSwap } from "./PortraitSwap";
import { ContactForm } from "./ContactForm";
import { AskAiButton } from "./AskAiButton";
import { CopyEmail } from "./CopyEmail";
import { WorkingHours } from "./WorkingHours";
import { SocialLinks } from "./SocialLinks";

export function WorkSection() {
  const all = [...companyProjects, ...personalProjects];
  return (
    <Section id="work" ariaLabelledby="work-title" divided>
      <Container>
        <SectionHead
          titleId="work-title"
          eyebrow="01 · Selected work"
          title="Seven projects I helped build"
          lede="Real work: five products at IE Network Solutions and two personal builds, each with a case study."
        />
        <ul
          className="mb-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted"
          aria-label="How to read this section"
        >
          <li className="inline-flex items-center gap-2">
            <Building2 className="size-4 text-accent" aria-hidden /> Company
            projects are private, so there are no source links. Ask me about
            them.
          </li>
          <li className="inline-flex items-center gap-2">
            <Sparkles className="size-4 text-accent" aria-hidden /> Personal
            projects are open source, with tests and automated delivery.
          </li>
        </ul>
        <ProjectFilter projects={all} />
      </Container>
    </Section>
  );
}

type Role = (typeof experience)[number];

const MAIN_ORG = "IE Network Solutions";
const roleKey = (r: Role) => `${r.title}-${r.org}-${r.period}`;

function Bullets({ points }: { points: string[] }) {
  return (
    <ul className="space-y-2 text-sm text-muted md:text-base">
      {points.map((point) => (
        <li key={point} className="flex gap-2.5">
          <span
            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden
          />
          {point}
        </li>
      ))}
    </ul>
  );
}

function RoleItem({ role, full }: { role: Role; full: boolean }) {
  const shown = full ? role.points : role.points.slice(0, 2);
  const rest = full ? [] : role.points.slice(2);
  return (
    <li className="relative md:grid md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-10">
      <span
        className={`absolute -left-8 top-6 z-10 size-3 rounded-full ring-4 ring-bg md:left-[calc(9rem+1.25rem-0.4375rem)] md:size-3.5 ${
          role.current ? "pulse-dot bg-accent" : "border-2 border-accent bg-bg"
        }`}
        aria-hidden
      />
      <p className="hidden pt-5 text-right text-sm font-medium leading-snug text-muted md:block">
        {role.period}
      </p>
      <div className="card-glow rounded-[1.25rem] border border-line bg-surface p-5 shadow-card md:p-6">
        <h3 className="text-xl font-semibold tracking-tight">
          {role.title}
          {role.current ? (
            <span className="ml-2 inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 align-middle text-xs font-semibold text-accent">
              Current
            </span>
          ) : null}
        </h3>
        <p className="mt-1 text-sm text-muted">
          <span className="md:hidden">{role.period} · </span>
          {role.org}
          {role.location ? ` · ${role.location}` : ""}
          {role.type ? ` · ${role.type}` : ""}
        </p>
        {shown.length > 0 ? (
          <div className="mt-3">
            <Bullets points={shown} />
          </div>
        ) : null}
        {rest.length > 0 ? (
          <details className="print-open group/more mt-2">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-text hover:text-accent md:min-h-9 [&::-webkit-details-marker]:hidden">
              <span className="group-open/more:hidden">Show {rest.length} more</span>
              <span className="hidden group-open/more:inline">Show less</span>
            </summary>
            <div className="mt-1">
              <Bullets points={rest} />
            </div>
          </details>
        ) : null}
      </div>
    </li>
  );
}

/** Full = every role and every point (the /experience page). Otherwise the current
 *  company's roles show two points each and earlier roles collapse. */
export function Timeline({ full = false }: { full?: boolean }) {
  const main = full ? experience : experience.filter((r) => r.org === MAIN_ORG);
  const earlier = full ? [] : experience.filter((r) => r.org !== MAIN_ORG);
  return (
    <>
      <TimelineRail>
        {main.map((role) => (
          <RoleItem key={roleKey(role)} role={role} full={full} />
        ))}
      </TimelineRail>
      {earlier.length > 0 ? (
        <details className="print-open group/earlier mt-6 md:ml-[calc(9rem+2.5rem)]">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-[1.25rem] border border-dashed border-line px-5 text-sm font-semibold hover:border-accent [&::-webkit-details-marker]:hidden">
            <span>
              Earlier roles{" "}
              <span className="font-normal text-muted">({earlier.length})</span>
            </span>
            <ChevronDown
              className="size-4 text-muted transition-transform duration-200 group-open/earlier:rotate-180 motion-reduce:transition-none"
              aria-hidden
            />
          </summary>
          <ol className="mt-5 space-y-5">
            {earlier.map((role) => (
              <li key={roleKey(role)} className="rounded-[1.25rem] border border-line bg-surface p-5 md:p-6">
                <h3 className="text-base font-semibold tracking-tight md:text-xl">
                  {role.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {role.period} · {role.org}
                  {role.location ? ` · ${role.location}` : ""}
                  {role.type ? ` · ${role.type}` : ""}
                </p>
                {role.points.length > 0 ? (
                  <div className="mt-3">
                    <Bullets points={role.points} />
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </details>
      ) : null}
    </>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience" ariaLabelledby="experience-title" divided>
      <Container>
        <SectionHead
          titleId="experience-title"
          eyebrow="02 · Experience"
          title="Where I’ve worked"
          lede="Roles and dates, newest first. What I worked on at each stop."
          action={
            <Button href="/experience" variant="secondary" className="min-h-10 text-sm">
              Printable view
            </Button>
          }
        />
        <Timeline />
        <PrintExpand />
      </Container>
    </Section>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" ariaLabelledby="skills-title" divided>
      <Container>
        <SectionHead
          titleId="skills-title"
          eyebrow="03 · Skills"
          title="What I work with"
          lede="The core of my stack first, then the rest by kind of work. Skills with a count or a dotted underline open the projects where I used them."
        />
        <SkillExplorer
          groups={skills}
          projects={[...companyProjects, ...personalProjects].map((p) => ({
            slug: p.slug,
            title: p.title,
            stack: p.stack,
            tagline: p.tagline,
          }))}
        />
      </Container>
    </Section>
  );
}

export function CredentialsSection() {
  const preview = certifications.slice(0, 4);
  return (
    <Section id="credentials" ariaLabelledby="credentials-title" divided>
      <Container>
        <SectionHead
          titleId="credentials-title"
          eyebrow="04 · Credentials"
          title="Certified, and verifiable"
          lede="Every credential links to its issuer, so you can check it yourself."
          action={
            <Link
              href="/certifications"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-text no-underline hover:underline"
            >
              Full gallery <ArrowUpRight className="size-4" />
            </Link>
          }
        />
        <CredentialCards
          certs={preview.map((c) => ({
            id: c.id,
            name: c.name,
            issuer: c.issuer,
            code: c.code,
            issued: c.issued,
            validTo: c.validTo,
            verifyUrl: c.verifyUrl,
            pdfUrl: c.pdfUrl,
            previewUrl: c.previewUrl,
          }))}
        />
        <Card className="mt-6 flex items-center gap-4">
          <span className="inline-grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
            <GraduationCap className="size-6" aria-hidden />
          </span>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">
              {education.degree}
            </h3>
            <p className="mt-0.5 text-sm text-muted">
              {education.school} · {education.period}
            </p>
          </div>
        </Card>
      </Container>
    </Section>
  );
}

export function AboutSection() {
  const facts = [
    { label: "Works at", value: experience[0].org, icon: Building2 },
    { label: "Studied at", value: education.school, icon: GraduationCap },
  ];

  return (
    <Section id="about" ariaLabelledby="about-title" divided>
      <Container>
        <SectionHead
          titleId="about-title"
          eyebrow="05 · About"
          title="A bit about me"
          lede="Who I am, what I work on, and what I’m looking for next."
        />
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="max-w-[70ch] space-y-4 text-base text-muted">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-line bg-surface p-4"
                >
                  <fact.icon className="size-4 text-accent" aria-hidden />
                  <dt className="mt-2 text-xs uppercase tracking-wide text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-text">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="order-first mx-auto w-full max-w-[18rem] md:order-none md:mx-0 md:max-w-none">
            <PortraitSwap />
            <figcaption className="mt-3 flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-accent" aria-hidden />
              {site.location} · {site.utcOffset}
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}

export function ContactSection() {
  return (
    <Section id="contact" ariaLabelledby="contact-title" divided>
      <Container>
        <SectionHead
          titleId="contact-title"
          eyebrow="06 · Contact"
          title="Let’s work together"
          lede="Hiring for a product or AI engineer, or have a project in mind? Email me, use the form, or ask the AI first for quick answers."
        />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Card className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-flex items-center gap-2 break-all text-xl font-semibold tracking-tight text-text no-underline hover:underline hover:underline"
              >
                <Mail className="size-5 shrink-0" aria-hidden />
                {site.email}
              </a>
              <div className="mt-3">
                <CopyEmail email={site.email} />
              </div>
            </div>
            <dl className="grid gap-4 border-y border-line py-5 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Availability
                </dt>
                <dd className="mt-1 flex items-center gap-2 font-medium">
                  <span className="pulse-dot relative size-2 shrink-0 rounded-full bg-ok" aria-hidden />
                  {site.availability}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Local time
                </dt>
                <dd className="mt-1 font-medium">
                  <WorkingHours />
                </dd>
              </div>
            </dl>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AskAiButton variant="primary" />
              <Button href={cv.url} variant="secondary" download={cv.filename}>
                <Download className="size-4" /> Download CV
              </Button>
            </div>
            <SocialLinks includeEmail={false} />
          </Card>
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
