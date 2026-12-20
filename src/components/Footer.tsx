import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#050505]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-zinc-600 sm:flex-row sm:items-center md:px-10 dark:text-zinc-400">
        <p className="tabular-nums">
          © 2026 {PROFILE.name} · {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#projects" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
            Projects
          </a>
          <a href="#experience" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
            Experience
          </a>
          <a href="#capabilities" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
            Capabilities
          </a>
          <a href="#top" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
