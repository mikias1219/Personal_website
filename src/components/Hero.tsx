import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import { site } from "@/data/profile";
import { certifications, cv, experience } from "@/data/experience";
import { Button, Container } from "./ui";
import { LocalTime } from "./LocalTime";
import { SocialLinks } from "./SocialLinks";
import { HeroPrompt } from "./HeroPrompt";
import { ShotFrame } from "./ShotFrame";
import { projects } from "@/data/projects";
import { HeroTitle } from "./HeroTitle";

export function Hero() {
  const current = experience[0];
  const split = site.headline.indexOf("the AI");
  const lead = split > 0 ? site.headline.slice(0, split) : site.headline;
  const tail = split > 0 ? site.headline.slice(split) : "";

  // Facts only, all read from the data files.
  const companyRoles = experience.filter((r) => r.org === current.org);
  const since = companyRoles[companyRoles.length - 1]?.period.split(" – ")[0];
  const microsoft = certifications.filter((c) => c.issuer === "Microsoft");
  const facts = [
    {
      label: `Microsoft Certified (${microsoft.length})`,
      value: microsoft
        .map((c) => c.name.replace("Microsoft Certified: Azure ", "").replace(" Associate", ""))
        .join(" · "),
    },
    { label: `At ${current.org}`, value: since ? `Since ${since}` : current.period },
    { label: "Product to production", value: "Roadmap · Code · Releases" },
  ];

  const operations = projects.find((p) => p.slug === "selamnew-operations");
  const shot = operations?.screenshots?.[0];

  return (
    <div id="top" className="relative isolate z-10 overflow-x-clip">
      <div className="grid-bg" aria-hidden />
      <Container className="relative z-10">
        <section
          className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 pb-10 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:pb-14 lg:pt-14"
          aria-labelledby="hero-title"
        >
          <div className="hero-in relative z-20">
            <div className="flex items-center gap-3">
              <Image
                src="/portraits/portrait-suit-480.webp"
                alt={`Portrait of ${site.name}`}
                width={160}
                height={160}
                priority
                className="size-14 rounded-full object-cover object-[50%_14%] ring-2 ring-surface"
              />
              <div>
                <p className="text-base font-semibold leading-tight">{site.name}</p>
                <p className="text-sm text-muted">
                  {current.title} · {current.org}
                </p>
              </div>
            </div>

            <Link
              href="/#contact"
              className="group relative mt-6 flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm font-medium text-text no-underline backdrop-blur transition hover:border-ok/60"
            >
              <span
                className="pulse-dot relative size-2 shrink-0 rounded-full bg-ok"
                aria-hidden
              />
              {site.availability}
              <ArrowRight
                className="size-3.5 text-muted transition group-hover:translate-x-0.5 group-hover:text-text"
                aria-hidden
              />
            </Link>

            <HeroTitle
              id="hero-title"
              lead={lead}
              tail={tail || undefined}
              className="mt-5 max-w-[21ch] text-3xl leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl"
            />
            <p className="mt-5 max-w-[56ch] text-base text-muted">
              {site.statement}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <Button href={cv.url} download={cv.filename}>
                <Download className="size-4" /> Download CV
              </Button>
              <Button href={`mailto:${site.email}`} variant="secondary">
                <Mail className="size-4" /> Contact me
              </Button>
            </div>

            <HeroPrompt />
          </div>

          {operations && shot ? (
            <figure className="hero-in [animation-delay:80ms] lg:mt-11">
              <Link
                href={`/work/${operations.slug}`}
                className="group block rounded-xl no-underline"
                aria-label={`${operations.title} case study`}
              >
                <ShotFrame
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  label={operations.title}
                  priority
                  crop={{ x: 232, y: 36, w: 1030, h: 640 }}
                  sizes="(max-width: 1024px) 120vw, 760px"
                />
              </Link>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-muted">
                <span>
                  <span className="font-medium text-text">{operations.title}</span> · portfolio dashboard, sample data
                </span>
                <Link href={`/work/${operations.slug}`} className="text-link -my-3 inline-block py-3 text-sm font-medium">
                  Read the case study
                </Link>
              </figcaption>
            </figure>
          ) : null}

          <div className="flex flex-col gap-4 border-t border-line pt-5 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
            <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-wrap gap-x-1.5">
                  <dt className="text-muted">{f.label}:</dt>
                  <dd className="font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <SocialLinks includeEmail={false} />
              <p className="text-sm text-muted">
                <LocalTime />
              </p>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
