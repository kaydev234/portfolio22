interface SableSpecimenProps {
  compact?: boolean;
}

export function SableSpecimen({ compact = false }: SableSpecimenProps) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 ${
        compact ? 'p-6' : 'p-8 md:p-10'
      }`}
    >
      {/* Subtle architectural baseline grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(113,113,122,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(113,113,122,0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 flex items-baseline justify-between border-b border-zinc-300/80 pb-3 dark:border-zinc-700/80">
        <span className="font-mono text-[11px] tracking-wide text-zinc-600 tabular-nums dark:text-zinc-400">
          Monograph Grid · 12 Col
        </span>
        <span className="font-mono text-[11px] text-blue-700 tabular-nums dark:text-blue-400">
          1.250 Scale
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p
          className={`font-display leading-[0.95] font-semibold tracking-[-0.04em] text-zinc-950 dark:text-zinc-50 ${
            compact ? 'text-5xl' : 'text-6xl md:text-7xl'
          }`}
        >
          Aa Bb
        </p>
        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-zinc-300/80 pt-3 font-mono text-[11px] text-zinc-600 tabular-nums dark:border-zinc-700/80 dark:text-zinc-400">
          <div>
            <span className="block text-zinc-950 dark:text-zinc-100">48 / 50</span>
            <span>Display</span>
          </div>
          <div>
            <span className="block text-zinc-950 dark:text-zinc-100">16 / 26</span>
            <span>Body</span>
          </div>
          <div>
            <span className="block text-zinc-950 dark:text-zinc-100">68 ch</span>
            <span>Measure</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
        <span>Sable Independent Books</span>
        <span className="font-mono tabular-nums">CSS Subgrid</span>
      </div>
    </div>
  );
}
