"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export type LightboxImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
};

/**
 * Full-screen image viewer on a native modal <dialog>: Esc closes it, focus is
 * trapped by the browser, and ←/→ (or the buttons, or a swipe) move between images.
 */
export function Lightbox({
  images,
  index,
  onIndex,
  onClose,
  label,
}: {
  images: LightboxImage[];
  /** Open image, or null when closed. */
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const open = index !== null;
  const count = images.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = useCallback(
    (step: number) => {
      if (index === null || count < 2) return;
      onIndex((index + step + count) % count);
    },
    [index, count, onIndex],
  );

  const shot = index === null ? null : images[index];
  const portrait = shot ? shot.height > shot.width : false;

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onClick={(e) => {
        // A click on the backdrop (the dialog itself) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        const end = e.changedTouches[0]?.clientX;
        touch.current = null;
        if (start == null || end == null || Math.abs(end - start) < 50) return;
        go(end < start ? 1 : -1);
      }}
      className="lightbox m-auto max-h-none max-w-none bg-transparent p-0 text-text backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {shot ? (
        <div className="flex h-dvh w-screen flex-col items-center justify-center gap-4 px-4 py-16 sm:px-16">
          <div className="absolute right-4 top-4 flex items-center gap-3">
            {count > 1 ? (
              <span className="rounded-full bg-black/60 px-3 py-1 text-sm font-medium text-white tabular-nums">
                {(index ?? 0) + 1} / {count}
              </span>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="inline-grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Close"
              autoFocus
            >
              <X className="size-5" />
            </button>
          </div>

          <figure
            key={shot.src}
            className="lightbox-in flex max-h-full min-h-0 flex-col items-center gap-3"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="100vw"
              className={`h-auto max-h-[calc(100dvh-10rem)] w-auto rounded-xl object-contain shadow-2xl ${
                portrait ? "max-w-[min(100%,26rem)]" : "max-w-full"
              }`}
            />
            {shot.caption ? (
              <figcaption className="max-w-2xl text-center text-sm text-white/85">
                {shot.caption}
              </figcaption>
            ) : null}
          </figure>

          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-2 top-1/2 inline-grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-4"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-2 top-1/2 inline-grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-4"
                aria-label="Next image"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}

/** Convenience state for one lightbox. */
export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  return {
    index,
    open: (i = 0) => setIndex(i),
    close: () => setIndex(null),
    setIndex,
  };
}
