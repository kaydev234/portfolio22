import { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { Project, ProjectCategory, PROJECTS } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

type FilterValue = 'All' | ProjectCategory;
type ViewMode = 'grid' | 'index';

const FILTERS: FilterValue[] = ['All', 'Product Design', 'Engineering', 'Design Systems'];

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
        <div>
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Selected Work · <span className="font-mono tabular-nums">2023—2026</span>
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 md:text-4xl dark:text-zinc-50">
            Projects
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Case studies spanning financial workspaces, real-time audio tools, multi-brand design
          systems, and calm clinical software. Select any project for the full breakdown.
        </p>
      </div>

      {/* Filter & View Toolbar */}
      <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[36px] rounded-lg px-3.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-sm ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-50 dark:ring-zinc-700'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-5 sm:justify-end">
          <span className="font-mono text-xs text-zinc-600 tabular-nums dark:text-zinc-400">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          </span>

          <div
            role="group"
            aria-label="Projects layout view"
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label="Grid view"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-zinc-950 shadow-sm ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-50 dark:ring-zinc-700'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              aria-pressed={viewMode === 'index'}
              aria-label="Index list view"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                viewMode === 'index'
                  ? 'bg-white text-zinc-950 shadow-sm ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-50 dark:ring-zinc-700'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bento Grid View */}
      {viewMode === 'grid' ? (
        <div
          className={`mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 ${
            activeFilter === 'All' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          {filteredProjects.map((project, idx) => {
            const variant =
              activeFilter === 'All'
                ? idx === 0
                  ? 'wide'
                  : idx === filteredProjects.length - 1
                    ? 'horizontal'
                    : 'standard'
                : 'standard';

            return (
              <ProjectCard
                key={project.id}
                project={project}
                variant={variant}
                onSelect={onSelectProject}
              />
            );
          })}
        </div>
      ) : (
        /* Editorial Index List View */
        <div className="mt-8 overflow-x-auto border-t border-zinc-200 dark:border-zinc-800">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-zinc-200 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-3.5 pr-4 font-normal">No.</th>
                <th className="py-3.5 pr-6 font-normal">Project</th>
                <th className="py-3.5 pr-6 font-normal">Client</th>
                <th className="py-3.5 pr-6 font-normal">Discipline</th>
                <th className="py-3.5 pr-6 font-normal">Outcome</th>
                <th className="py-3.5 pr-4 text-right font-normal">Year</th>
                <th className="py-3.5 text-right font-normal">
                  <span className="sr-only">Open</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className="group cursor-pointer transition-colors hover:bg-zinc-50 focus-visible:bg-zinc-50 dark:hover:bg-zinc-900/60 dark:focus-visible:bg-zinc-900/60"
                >
                  <td className="py-5 pr-4 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                    {project.index}
                  </td>
                  <td className="py-5 pr-6">
                    <div className="font-display text-base font-semibold text-zinc-950 transition-colors group-hover:text-blue-700 dark:text-zinc-50 dark:group-hover:text-blue-400">
                      {project.title}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                      {project.subtitle}
                    </div>
                  </td>
                  <td className="py-5 pr-6 text-sm text-zinc-700 dark:text-zinc-300">
                    {project.client}
                  </td>
                  <td className="py-5 pr-6 text-sm text-zinc-600 dark:text-zinc-400">
                    {project.category}
                  </td>
                  <td className="py-5 pr-6 font-mono text-xs font-medium text-zinc-900 tabular-nums dark:text-zinc-200">
                    {project.outcomes[0].value}{' '}
                    <span className="font-sans font-normal text-zinc-500 dark:text-zinc-400">
                      {project.outcomes[0].label.toLowerCase()}
                    </span>
                  </td>
                  <td className="py-5 pr-4 text-right font-mono text-xs text-zinc-600 tabular-nums dark:text-zinc-400">
                    {project.year}
                  </td>
                  <td className="py-5 text-right">
                    <ArrowUpRight
                      className="ml-auto h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700 dark:text-zinc-500 dark:group-hover:text-blue-400"
                      aria-hidden="true"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
