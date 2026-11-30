"use client";

import Image from "next/image";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

const photos = [
  { src: "/portraits/portrait-casual-800.webp", alt: "Mikias Abate in a casual shirt", position: "50% 22%" },
  { src: "/portraits/portrait-suit-800.webp", alt: "Mikias Abate in a suit", position: "50% 14%" },
];

/** Two portraits that crossfade on hover (pointer) or tap/keyboard (the button). */
export function PortraitSwap() {
  const [pinned, setPinned] = useState(false);
  const [hover, setHover] = useState(false);
  // Pinned (tap/click) wins; otherwise hovering with a mouse previews the other photo.
  const second = pinned || hover;

  return (
    <div
      className="group relative overflow-hidden rounded-[1.5rem] border border-line bg-surface-2 shadow-card"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
    >
      {photos.map((p, i) => (
        <Image
          key={p.src}
          src={p.src}
          alt={p.alt}
          width={800}
          height={1000}
          sizes="(max-width: 768px) 288px, 320px"
          aria-hidden={(i === 1) !== second}
          style={{ objectPosition: p.position }}
          className={`aspect-square w-full object-cover transition duration-700 ease-out ${
            i === 0 ? "relative" : "absolute inset-0 h-full"
          } ${(i === 1) === second ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
        />
      ))}
      <button
        type="button"
        onClick={() => setPinned((v) => !v)}
        aria-pressed={pinned}
        aria-label={pinned ? "Show the first photo" : "Show the other photo"}
        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-black/70"
      >
        <RefreshCw
          className={`size-3.5 transition duration-500 ${second ? "rotate-180" : ""}`}
          aria-hidden
        />
        Other photo
      </button>
    </div>
  );
}
