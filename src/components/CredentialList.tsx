import { ExternalLink, FileText } from "lucide-react";
import type { Credential } from "@/data/experience";

type Cert = Pick<
  Credential,
  "id" | "name" | "issuer" | "code" | "validTo" | "verifyUrl" | "pdfUrl"
>;

const short = (name: string) => name.replace("Microsoft Certified: ", "");

/** Text marks only: the issuer's initials, never its logo. */
const marks: Record<Credential["issuer"], string> = {
  Microsoft: "MS",
  DataCamp: "DC",
};

/** A compact credential list: issuer mark, name, validity, Verify and PDF on one row. */
export function CredentialList({ certs }: { certs: Cert[] }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-[1.25rem] border border-line bg-surface">
      {certs.map((c) => (
        <li
          key={c.id}
          className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span
              className="inline-grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-xs font-bold tracking-wide text-muted"
              title={c.issuer}
              aria-hidden
            >
              {marks[c.issuer]}
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-snug tracking-tight">
                {short(c.name)}
              </h3>
              <p className="text-xs text-muted">
                {c.issuer}
                {c.code ? ` · ${c.code}` : ""} · Valid until {c.validTo}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 gap-x-4 pl-[3.25rem] text-sm font-semibold sm:pl-0">
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${short(c.name)} with ${c.issuer} (opens in a new tab)`}
              className="inline-flex min-h-11 items-center gap-1 text-text no-underline transition-colors duration-200 hover:text-accent"
            >
              Verify <ExternalLink className="size-3.5" aria-hidden />
            </a>
            {c.pdfUrl ? (
              <a
                href={c.pdfUrl}
                download
                aria-label={`Download the ${short(c.name)} certificate (PDF)`}
                className="inline-flex min-h-11 items-center gap-1 text-muted no-underline transition-colors duration-200 hover:text-text"
              >
                <FileText className="size-3.5" aria-hidden /> PDF
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
