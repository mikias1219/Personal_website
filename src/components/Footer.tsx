import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { site, socials } from "@/data/profile";
import { navigation } from "@/lib/navigation";
import { Container } from "./ui";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const icons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Email: Mail } as const;

/** The page is static, so this is the month of the last build (deploy). */
const updated = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: site.timeZone,
}).format(new Date());

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-surface/50">
      <Container>
        <div className="grid gap-10 py-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">
              {site.name}
            </p>
            <p className="mt-3 max-w-[48ch] text-muted">
              {site.role} in {site.location}. {site.availability}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => {
                const Icon = icons[s.label as keyof typeof icons];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      title={s.label}
                      className="inline-grid size-11 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:bg-accent-soft hover:text-accent"
                      {...(s.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {Icon ? <Icon className="size-5" aria-hidden /> : s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <Link
            href="/#top"
            className="group inline-flex min-h-12 items-center gap-2 self-start rounded-full border border-line bg-surface px-5 text-sm font-semibold text-text no-underline transition hover:border-accent md:self-end"
          >
            Back to top
            <ArrowUp className="size-4 transition group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pb-28 pt-6 sm:pb-24">
          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted"
            aria-label="Footer"
          >
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className="inline-flex min-h-11 items-center no-underline hover:text-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-muted">
            © {updated.split(" ").pop()} {site.name} · Last updated {updated}
          </p>
        </div>
      </Container>
    </footer>
  );
}
