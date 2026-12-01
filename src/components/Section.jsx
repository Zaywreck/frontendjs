// Two-column section: sticky label on the left (desktop), content on the right.
export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="container-page py-14 sm:py-20">
      <div className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-900 dark:text-white md:sticky md:top-24">
            {title}
          </h2>
          {subtitle && <p className="mt-2 text-sm text-zinc-500 md:sticky md:top-32">{subtitle}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Tags({ items, className = "" }) {
  if (!items?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((tag) => (
        <li key={tag} className="chip">
          {tag}
        </li>
      ))}
    </ul>
  );
}
