"use client";

import { useEffect, useState } from "react";

/** "On this page" links; the section under a line just below the header is highlighted. */
export function TocNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.min(innerHeight * 0.3, 140);
      let current = items[0]?.id ?? "";
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
        current = items[items.length - 1]?.id ?? current;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="hidden rounded-2xl border border-line bg-surface p-5 lg:block"
    >
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
        On this page
      </h2>
      <ul className="mt-3 space-y-1">
        {items.map((t) => {
          const on = active === t.id;
          return (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                aria-current={on ? "location" : undefined}
                className={`block rounded-lg border-l-2 px-2 py-1.5 text-sm no-underline transition-colors duration-200 motion-reduce:transition-none ${
                  on
                    ? "border-accent bg-accent-soft font-medium text-text"
                    : "border-transparent text-muted hover:bg-surface-2 hover:text-text"
                }`}
              >
                {t.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
