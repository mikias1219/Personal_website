"use client";

import Image from "next/image";
import { BadgeCheck, ExternalLink, FileText, Maximize2 } from "lucide-react";
import type { Credential } from "@/data/experience";
import { Lightbox, useLightbox, type LightboxImage } from "./Lightbox";

type Cert = Pick<
  Credential,
  "id" | "name" | "issuer" | "code" | "issued" | "validTo" | "verifyUrl" | "pdfUrl" | "previewUrl"
>;

const short = (name: string) => name.replace("Microsoft Certified: ", "");

/** Credential cards on the home page. A thumbnail opens a large preview on the page. */
export function CredentialCards({ certs }: { certs: Cert[] }) {
  const box = useLightbox();
  const withPreview = certs.filter((c) => c.previewUrl);
  const images: LightboxImage[] = withPreview.map((c) => ({
    src: c.previewUrl!,
    alt: `Certificate for ${c.name}, awarded to Mikias Abate`,
    width: 1000,
    height: 707,
    caption: (
      <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span className="font-semibold text-white">{short(c.name)}</span>
        <a
          href={c.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-2"
        >
          Verify with {c.issuer} <ExternalLink className="size-3.5" />
        </a>
        {c.pdfUrl ? (
          <a
            href={c.pdfUrl}
            download
            className="inline-flex items-center gap-1 text-white/85 underline underline-offset-2"
          >
            <FileText className="size-3.5" /> PDF
          </a>
        ) : null}
      </span>
    ),
  }));

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        {certs.map((c) => {
          const at = withPreview.findIndex((w) => w.id === c.id);
          return (
            <div
              key={c.id}
              className="card-glow flex gap-4 rounded-[1.25rem] border border-line bg-surface p-5 shadow-card sm:gap-5"
            >
              {c.previewUrl ? (
                <button
                  type="button"
                  onClick={() => box.open(at)}
                  aria-haspopup="dialog"
                  aria-label={`View the ${short(c.name)} certificate`}
                  className="cert-thumb group relative block w-28 shrink-0 cursor-zoom-in self-start overflow-hidden rounded-lg border border-line bg-white sm:w-36"
                >
                  <Image
                    src={c.previewUrl}
                    width={1000}
                    height={707}
                    sizes="144px"
                    alt=""
                    className="aspect-[1000/707] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition group-hover:bg-black/35 group-hover:opacity-100 group-focus-visible:bg-black/35 group-focus-visible:opacity-100"
                    aria-hidden
                  >
                    <Maximize2 className="size-5" />
                  </span>
                </button>
              ) : null}
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-ok/10 px-2 py-0.5 text-xs font-semibold text-ok">
                  <BadgeCheck className="size-3.5" aria-hidden />
                  Verified by {c.issuer}
                  {c.code ? ` · ${c.code}` : ""}
                </p>
                <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight md:text-lg">
                  {short(c.name)}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Issued {c.issued} · Valid until {c.validTo}
                </p>
                <div className="mt-auto flex flex-wrap gap-x-4 pt-2 text-sm font-semibold">
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-text no-underline hover:underline"
                  >
                    Verify <ExternalLink className="size-3.5" />
                  </a>
                  {c.pdfUrl ? (
                    <a
                      href={c.pdfUrl}
                      download
                      className="inline-flex min-h-11 items-center gap-1 text-muted no-underline hover:text-text"
                    >
                      <FileText className="size-3.5" /> PDF
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Lightbox
        images={images}
        index={box.index}
        onIndex={box.setIndex}
        onClose={box.close}
        label="Certificate preview"
      />
    </>
  );
}
