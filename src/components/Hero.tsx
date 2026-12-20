import { ArrowDownRight, Github } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              {PROFILE.shortRole} <span className="mx-2">·</span> {PROFILE.location}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-zinc-950 dark:text-zinc-50">
              {PROFILE.heroHeadline}
            </h1>
            <p className="mt-6 max-w-[58ch] text-base leading-[1.75] text-zinc-600 md:text-[17px] dark:text-zinc-300">
              {PROFILE.heroLead}
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500">
              View projects <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-800 hover:text-blue-700 dark:text-zinc-200 dark:hover:text-blue-400">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub profile
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-slate-100 via-white to-blue-100 p-8 dark:border-zinc-800 dark:from-zinc-900 dark:via-[#101114] dark:to-blue-950 sm:min-h-[380px]">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-blue-300/50 dark:border-blue-500/20" />
            <div className="absolute -right-5 -top-5 h-44 w-44 rounded-full border border-blue-300/50 dark:border-blue-500/20" />
            <span className="relative font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">Developer portfolio · 2026</span>
            <div className="relative">
              <div className="font-display text-5xl font-semibold tracking-[-0.06em] text-zinc-950 dark:text-white">LF<span className="text-blue-700 dark:text-blue-400">.</span></div>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">Turning ideas into functional web experiences.</p>
              <div className="mt-8 h-px w-full bg-zinc-300 dark:bg-zinc-700" />
              <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400"><span>Frontend</span><span>Backend</span><span>Database</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-zinc-200 pt-10 md:grid-cols-4 dark:border-zinc-800">
        {PROOF_METRICS.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1.5">
            <span className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{metric.value}</span>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-200">{metric.label}</span>
            <span className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{metric.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}