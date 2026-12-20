import { CAPABILITIES, EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <>
      <section id="experience" className="border-t border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60">
        <div className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Professional background</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 md:text-4xl dark:text-zinc-50">Experience & Education</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                I combine practical web development work with my studies in Computer Science Education at Lagos State University.
              </p>
              <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">Education</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-100">Lagos State University (LASU)</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Computer Science Education</p>
              </div>
            </div>
            <div className="divide-y divide-zinc-200 border-y border-zinc-200 lg:col-span-8 dark:divide-zinc-800 dark:border-zinc-800">
              {EXPERIENCE.map((item) => (
                <div key={item.id} className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                  <div className="font-mono text-xs text-zinc-500 sm:col-span-4 sm:pt-1 dark:text-zinc-400">{item.period}</div>
                  <div className="sm:col-span-8">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{item.role}</h3>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{item.company} · {item.location}</p>
                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="capabilities" className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
            <div><p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Technical toolkit</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 md:text-4xl dark:text-zinc-50">Skills & Capabilities</h2></div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">The tools and development areas I use to build and maintain web applications.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {CAPABILITIES.map((capability) => (
              <div key={capability.number} className="flex flex-col justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <div><span className="font-mono text-sm font-medium text-blue-700 dark:text-blue-400">{capability.number}</span><h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{capability.title}</h3><p className="mt-3 text-sm leading-[1.68] text-zinc-600 dark:text-zinc-400">{capability.description}</p></div>
                <ul className="mt-6 space-y-2 border-t border-zinc-200/80 pt-5 text-sm text-zinc-700 dark:border-zinc-800/80 dark:text-zinc-300">{capability.focus.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}