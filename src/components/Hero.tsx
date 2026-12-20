import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20">
      {/* 2-Column Balanced Split */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              <span>{PROFILE.shortRole}</span>
              <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.location}</span>
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-[1.68] text-zinc-600 md:text-[17px] dark:text-zinc-300">
              {PROFILE.heroLead}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-800 whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="group relative inline-flex min-h-[44px] items-center text-sm font-medium text-zinc-800 transition-colors hover:text-zinc-950 whitespace-nowrap shrink-0 dark:text-zinc-200 dark:hover:text-white"
            >
              <span>Get in touch</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-2 h-px bg-zinc-300 transition-colors group-hover:bg-zinc-950 dark:bg-zinc-700 dark:group-hover:bg-zinc-50"
              />
            </a>
          </div>
        </div>

        {/* Right Column Matching Visual Frame */}
        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 sm:min-h-[380px] lg:min-h-[440px] dark:border-zinc-800 dark:bg-zinc-900">
            {!imageError ? (
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-zinc-100 p-8 dark:bg-zinc-900">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {PROFILE.location}
                </span>
                <p className="font-display text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {PROFILE.name}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
      <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-zinc-200 pt-10 md:grid-cols-4 dark:border-zinc-800">
        {PROOF_METRICS.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1.5">
            <span className="font-display text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums md:text-[34px] dark:text-zinc-50">
              {metric.value}
            </span>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
              {metric.label}
            </span>
            <span className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {metric.detail}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
