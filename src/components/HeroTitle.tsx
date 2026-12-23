/**
 * Headline whose words rise in one after another, once. Pure CSS, so the
 * words show before JavaScript loads; with reduced motion they appear at once.
 */
export function HeroTitle({
  id,
  lead,
  tail,
  className = "",
}: {
  id: string;
  lead: string;
  tail?: string;
  className?: string;
}) {
  const leadWords = lead.trim().split(/\s+/);
  const tailWords = tail ? tail.trim().split(/\s+/) : [];

  const word = (w: string, i: number) => (
    <span
      key={`${w}-${i}`}
      className="hero-word inline-block"
      style={{ animationDelay: `${100 + i * 60}ms` }}
    >
      {w}
    </span>
  );

  // Real text stays in the accessible name; the animated words are presentational.
  return (
    <h1 id={id} className={className} aria-label={`${lead} ${tail ?? ""}`.trim()}>
      <span aria-hidden>
        {leadWords.map((w, i) => (
          <span key={i}>
            {word(w, i)}{" "}
          </span>
        ))}
        {tailWords.length ? (
          <span className="block text-accent">
            {tailWords.map((w, i) => (
              <span key={i}>
                {word(w, leadWords.length + i)}
                {i < tailWords.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        ) : null}
      </span>
    </h1>
  );
}
