"use client";

import Image from "next/image";
import { Images, Maximize2 } from "lucide-react";
import type { Project } from "@/data/projects";
import { Lightbox, useLightbox, type LightboxImage } from "./Lightbox";
import { ShotFrame } from "./ShotFrame";

function toImages(project: Project): LightboxImage[] {
  return (project.screenshots ?? []).map((s) => ({
    src: s.src,
    alt: s.alt,
    width: s.width,
    height: s.height,
    caption: s.caption,
  }));
}

/** "View screens (n)" on a project card: opens every screenshot full screen. */
export function ScreensButton({
  project,
  className = "inline-flex min-h-11 items-center gap-2 rounded-full border border-transparent px-4 text-[0.95rem] font-semibold text-muted transition hover:bg-surface-2 hover:text-text",
}: {
  project: Project;
  className?: string;
}) {
  const box = useLightbox();
  const images = toImages(project);
  if (!images.length) return null;
  return (
    <>
      <button
        type="button"
        onClick={() => box.open(0)}
        aria-haspopup="dialog"
        className={className}
      >
        <Images className="size-4" aria-hidden /> View screens ({images.length})
      </button>
      <Lightbox
        images={images}
        index={box.index}
        onIndex={box.setIndex}
        onClose={box.close}
        label={`${project.title} screenshots`}
      />
    </>
  );
}

/** A phone-shaped frame for portrait (mobile) screenshots. */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[17rem] rounded-[2.25rem] border border-line bg-text p-2 shadow-card">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-surface">
        {children}
      </div>
    </div>
  );
}

/** Case-study screens: every shot opens full screen; mobile shots sit in a phone frame. */
export function ScreenGallery({ project }: { project: Project }) {
  const box = useLightbox();
  const shots = project.screenshots ?? [];
  const images = toImages(project);

  return (
    <>
      <ul className="grid gap-8 sm:grid-cols-2">
        {shots.map((shot, i) => {
          const portrait = shot.height > shot.width;
          return (
            <li key={shot.src} className={portrait ? "" : "sm:col-span-2"}>
              <figure className="space-y-3">
                <button
                  type="button"
                  onClick={() => box.open(i)}
                  aria-haspopup="dialog"
                  aria-label={`Open full size: ${shot.alt}`}
                  className="group relative block w-full cursor-zoom-in rounded-2xl text-left"
                >
                  {portrait ? (
                    <PhoneFrame>
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="272px"
                        className="h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                      />
                    </PhoneFrame>
                  ) : project.frame === "browser" ? (
                    <ShotFrame
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      label={project.title}
                      sizes="(max-width: 1024px) 100vw, 768px"
                    />
                  ) : (
                    <div className="overflow-hidden rounded-2xl border border-line bg-surface-2">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <span
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
                    aria-hidden
                  >
                    <Maximize2 className="size-3.5" /> Full size
                  </span>
                </button>
                <figcaption className="text-sm text-muted">{shot.caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <Lightbox
        images={images}
        index={box.index}
        onIndex={box.setIndex}
        onClose={box.close}
        label={`${project.title} screenshots`}
      />
    </>
  );
}
