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
  className = "inline-flex min-h-11 items-center gap-2 rounded-full border border-transparent px-4 text-sm font-semibold text-muted transition hover:bg-surface-2 hover:text-text",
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
      <div className="shot shot-skel relative overflow-hidden rounded-[1.75rem]">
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
  // The first two wide shots run full width; later ones share a two-column row.
  let wide = 0;

  return (
    <>
      <ul className="grid gap-8 sm:grid-cols-2">
        {shots.map((shot, i) => {
          const portrait = shot.height > shot.width;
          const large = !portrait && wide++ < 2;
          return (
            <li key={shot.src} className={large ? "sm:col-span-2" : ""}>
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
                        className="relative h-auto w-full transition duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                      />
                    </PhoneFrame>
                  ) : project.frame === "browser" ? (
                    <ShotFrame
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      label={project.title}
                      sizes={large ? "(max-width: 1024px) 100vw, 768px" : "(max-width: 640px) 100vw, 384px"}
                    />
                  ) : (
                    <div className="shot shot-skel overflow-hidden rounded-2xl border border-line">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes={large ? "(max-width: 768px) 100vw, 768px" : "(max-width: 640px) 100vw, 384px"}
                        className="relative h-auto w-full transition duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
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
