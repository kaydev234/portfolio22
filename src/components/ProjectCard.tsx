import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../data/portfolio';
import { SableSpecimen } from './SableSpecimen';

interface ProjectCardProps {
  project: Project;
  variant?: 'standard' | 'wide' | 'horizontal';
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, variant = 'standard', onSelect }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const isWide = variant === 'wide';
  const isHorizontal = variant === 'horizontal';

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#0D0D0F] dark:hover:border-zinc-600 ${
        isWide ? 'md:col-span-2 lg:col-span-2' : isHorizontal ? 'md:col-span-2 lg:col-span-3' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={`flex h-full w-full text-left cursor-pointer ${
          isHorizontal ? 'flex-col lg:flex-row' : 'flex-col'
        }`}
        aria-label={`View case study: ${project.title}`}
      >
        {/* Visual Container */}
        <div
          className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 ${
            isHorizontal
              ? 'aspect-[16/9] w-full border-b border-zinc-200 lg:aspect-auto lg:min-h-[300px] lg:w-[54%] lg:border-r lg:border-b-0 dark:border-zinc-800'
              : isWide
                ? 'aspect-[16/9] w-full border-b border-zinc-200 lg:aspect-[16/8.2] dark:border-zinc-800'
                : 'aspect-[4/3] w-full border-b border-zinc-200 dark:border-zinc-800'
          }`}
        >
          {project.visualType === 'specimen' ? (
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <SableSpecimen compact={!isWide && !isHorizontal} />
            </div>
          ) : project.image && !imageError ? (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className={`flex h-full w-full flex-col justify-between bg-gradient-to-br p-6 ${project.accentTone}`}>
              <span className="font-mono text-xs text-zinc-600 tabular-nums dark:text-zinc-300">
                {project.index} · {project.year}
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Clean Editorial Card Footer — Zero Pill Enclosures */}
        <div
          className={`flex flex-1 flex-col justify-between ${
            isHorizontal ? 'p-6 lg:p-10' : 'p-6'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-4 text-xs text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="font-mono tabular-nums">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700 dark:text-zinc-500 dark:group-hover:text-blue-400"
                aria-hidden="true"
              />
            </div>

            <h3
              className={`mt-3 font-display font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-700 dark:text-zinc-50 dark:group-hover:text-blue-400 ${
                isWide || isHorizontal ? 'text-2xl md:text-[26px]' : 'text-xl'
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {isHorizontal ? project.summary : project.subtitle}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 pt-4 text-xs text-zinc-600 dark:border-zinc-800/80 dark:text-zinc-400">
            <span>{project.client}</span>
            <span className="font-mono font-medium text-zinc-900 tabular-nums dark:text-zinc-200">
              {project.outcomes[0].value} {project.outcomes[0].label.toLowerCase()}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
