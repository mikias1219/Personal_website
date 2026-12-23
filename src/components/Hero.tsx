import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import { site } from "@/data/profile";
import { certifications, cv, experience } from "@/data/experience";
import { Button, Container } from "./ui";
import { LocalTime } from "./LocalTime";
import { SocialLinks } from "./SocialLinks";
import { PortfolioChat } from "./PortfolioChat";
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

  return (
    <div id="top" className="relative isolate overflow-hidden">
      <div className="grid-bg" aria-hidden />
      <Container className="relative z-10">
        <section
          className="grid items-center gap-12 pb-14 pt-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:pb-20 lg:pt-16"
          aria-labelledby="hero-title"
        >
          <div className="hero-in">
            <div className="flex items-center gap-3">
              <Image
                src="/portraits/portrait-suit-480.webp"
                alt={`Portrait of ${site.name}`}
                width={160}
                height={160}
                priority
                className="size-[4.5rem] rounded-full object-cover object-[50%_14%] ring-2 ring-surface shadow-card"
              />
              <div>
                <p className="text-lg font-semibold leading-tight">{site.name}</p>
                <p className="text-sm text-muted">
                  {current.title} · {current.org}
                </p>
              </div>
            </div>

            <Link
              href="/#contact"
              className="group relative mt-7 flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm font-medium text-text no-underline backdrop-blur transition hover:border-ok/60"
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
              className="mt-5 max-w-[21ch] text-[2.5rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.25rem] xl:text-[3.75rem]"
            />
            <p className="mt-5 max-w-[56ch] text-base text-muted md:text-lg">
              {site.statement}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={cv.url} download={cv.filename}>
                <Download className="size-4" /> Download CV
              </Button>
              <Button href={`mailto:${site.email}`} variant="secondary">
                <Mail className="size-4" /> Contact me
              </Button>
            </div>

            <dl className="mt-10 grid max-w-xl gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <SocialLinks includeEmail={false} />
              <p className="text-sm text-muted">
                <LocalTime />
              </p>
            </div>
          </div>

          <div className="hero-in [animation-delay:80ms]">
            <div className="relative">
              <div
                id="ask"
                className="chat-surface flex h-[30rem] scroll-mt-28 flex-col overflow-hidden rounded-[1.5rem] shadow-card sm:h-[32rem] lg:h-[38rem]"
              >
                <PortfolioChat variant="hero" headingId="hero-chat-title" />
              </div>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
