"use client";

export type FilterOption<T extends string> = { id: T; label: string; count: number };

/** Shared filter pills. Accent tone on the home page, ink (black in light mode) on index pages. */
export function FilterPills<T extends string>({
  options,
  active,
  onChange,
  label,
  status,
  tone = "accent",
  className = "",
}: {
  options: FilterOption<T>[];
  active: T;
  onChange: (id: T) => void;
  label: string;
  status: string;
  tone?: "accent" | "ink";
  className?: string;
}) {
  const on =
    tone === "accent"
      ? "border-accent bg-accent text-on-accent"
      : "border-text bg-text text-bg";
  const off =
    tone === "accent"
      ? "border-line bg-surface text-muted hover:border-accent/60 hover:text-text"
      : "border-line bg-surface text-muted hover:border-text hover:text-text";
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} role="group" aria-label={label}>
      {options.map((o) => {
        const pressed = active === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(o.id)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none md:min-h-10 ${
              pressed ? on : off
            }`}
          >
            {o.label}
            <span
              className={`rounded-full px-1.5 text-xs tabular-nums ${
                pressed ? (tone === "accent" ? "bg-black/15" : "bg-bg/20") : "bg-surface-2"
              }`}
            >
              {o.count}
            </span>
          </button>
        );
      })}
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
