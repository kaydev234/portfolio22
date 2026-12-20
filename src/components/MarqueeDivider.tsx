const ITEMS = [
  'Selected Work',
  'Frontend Development',
  'Full-stack Development',
  'React & JavaScript',
  'PHP & MySQL',
  'Web Applications',
];

export function MarqueeDivider() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-zinc-200 bg-zinc-50 py-4 dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="marquee-track flex items-center gap-10">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10 whitespace-nowrap shrink-0">
            <span className="font-display text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-400">
              {label}
            </span>
            <span className="text-zinc-400 dark:text-zinc-600">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
