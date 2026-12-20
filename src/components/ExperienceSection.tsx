import { CAPABILITIES, EXPERIENCE, TESTIMONIAL } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <>
      {/* Experience & Adjacent Testimonial */}
      <section
        id="experience"
        className="border-t border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60"
      >
        <div className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Intro & Attributable Testimonial */}
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Background · <span className="font-mono tabular-nums">2016—Present</span>
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 md:text-4xl dark:text-zinc-50">
                Experience
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Nine years working across fintech, audio tools, clinical platforms, and editorial
                publishing teams in London, Amsterdam, and Edinburgh.
              </p>

              <figure className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#0D0D0F]">
                <blockquote className="text-sm leading-[1.7] text-zinc-700 dark:text-zinc-300">
                  “{TESTIMONIAL.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-zinc-200/80 pt-4 text-xs dark:border-zinc-800/80">
                  <span className="block font-medium text-zinc-950 dark:text-zinc-100">
                    {TESTIMONIAL.author}
                  </span>
                  <span className="mt-0.5 block text-zinc-600 dark:text-zinc-400">
                    {TESTIMONIAL.role} · {TESTIMONIAL.company}
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Right Hairline-Divided Timeline */}
            <div className="divide-y divide-zinc-200 border-y border-zinc-200 lg:col-span-8 dark:divide-zinc-800 dark:border-zinc-800">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-mono text-xs text-zinc-500 tabular-nums sm:col-span-4 sm:pt-1 dark:text-zinc-400">
                    {item.period}
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.company} · {item.location}
                    </p>
                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section — Editorial Numbering */}
      <section id="capabilities" className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                How I Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 md:text-4xl dark:text-zinc-50">
                Capabilities
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              I embed directly with founders, product leaders, and engineering teams from early
              scoping through production deployment.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {CAPABILITIES.map((capability) => (
              <div
                key={capability.number}
                className="flex flex-col justify-between border-t border-zinc-200 pt-6 md:border-t-0 md:pt-0 dark:border-zinc-800"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-blue-700 tabular-nums dark:text-blue-400">
                    {capability.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-zinc-600 dark:text-zinc-400">
                    {capability.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-zinc-200/80 pt-5 text-sm text-zinc-700 dark:border-zinc-800/80 dark:text-zinc-300">
                  {capability.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
