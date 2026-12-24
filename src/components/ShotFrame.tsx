import Image from "next/image";

/**
 * Presents a screenshot inside a lightweight browser frame, so product shots
 * read as real software and not as loose images.
 */
export function ShotFrame({
  src,
  alt,
  width,
  height,
  label,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 640px",
  className = "",
  crop,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Show only this region of the image, in source pixels, scaled to fill the frame. */
  crop?: { x: number; y: number; w: number; h: number };
}) {
  return (
    <div
      className={`shot overflow-hidden rounded-xl border border-line bg-surface shadow-card ${className}`}
    >
      <div
        className="flex items-center gap-2 border-b border-line bg-surface-2 px-3 py-2"
        aria-hidden
      >
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-2 truncate rounded-md bg-bg/60 px-3 py-0.5 text-xs text-muted">
          {label}
        </span>
      </div>
      {crop ? (
        <div
          className="relative overflow-hidden bg-surface-2"
          style={{ aspectRatio: `${crop.w} / ${crop.h}` }}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes={sizes}
            className="absolute max-w-none origin-top-left transition duration-500 ease-out group-hover:scale-[1.02]"
            style={{
              width: `${(width / crop.w) * 100}%`,
              left: `${(-crop.x / crop.w) * 100}%`,
              top: `${(-crop.y / crop.h) * 100}%`,
            }}
          />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="block h-auto w-full bg-surface-2 transition duration-500 ease-out group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}
