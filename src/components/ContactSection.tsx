import { Github, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Contact & opportunities</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-zinc-950 md:text-5xl dark:text-zinc-50">Have a project or developer opportunity?</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              I am open to remote and part-time software development opportunities. Explore my repositories and get in touch through GitHub.
            </p>
          </div>
          <div className="lg:col-span-4">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500">
              <Github className="h-4 w-4" aria-hidden="true" /> Visit GitHub profile <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-3 text-center text-xs text-zinc-500 dark:text-zinc-400">{PROFILE.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}