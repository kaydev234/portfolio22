import { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { Project, ProjectCategory, PROJECTS } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

type FilterValue = 'All' | ProjectCategory;
type ViewMode = 'grid' | 'index';
const FILTERS: FilterValue[] = ['All', 'Frontend Development', 'Full-stack Development', 'Web Applications'];

interface ProjectsSectionProps { onSelectProject: (project: Project) => void; }

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const filteredProjects = useMemo(
    () => activeFilter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
        <div><p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Selected work · 2026</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 md:text-4xl dark:text-zinc-50">Projects</h2></div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">A selection of personal web development projects, covering streaming experiences, e-commerce, and restaurant ordering workflows. Open a project to view its details and available links.</p>
      </div>
      <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div role="tablist" aria-label="Filter projects" className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
          {FILTERS.map((filter) => <button key={filter} type="button" role="tab" aria-selected={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`min-h-[36px] rounded-lg px-3.5 text-sm font-medium transition-colors ${activeFilter === filter ? 'bg-white text-zinc-950 shadow-sm ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-50 dark:ring-zinc-700' : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'}`}>{filter}</button>)}
        </div>
        <div className="flex items-center justify-between gap-5 sm:justify-end">
          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}</span>
          <div role="group" aria-label="Projects layout" className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
            <button type="button" onClick={() => setViewMode('grid')} aria-pressed={viewMode === 'grid'} aria-label="Grid view" className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${viewMode === 'grid' ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50' : 'text-zinc-500'}`}><LayoutGrid className="h-4 w-4" /></button>
            <button type="button" onClick={() => setViewMode('index')} aria-pressed={viewMode === 'index'} aria-label="List view" className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${viewMode === 'index' ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50' : 'text-zinc-500'}`}><List className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
      {viewMode === 'grid' ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} variant={activeFilter === 'All' && index === 0 ? 'wide' : 'standard'} onSelect={onSelectProject} />)}
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto border-t border-zinc-200 dark:border-zinc-800">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead><tr className="border-b border-zinc-200 text-xs text-zinc-500 dark:border-zinc-800"><th className="py-3 pr-4 font-normal">No.</th><th className="py-3 pr-6 font-normal">Project</th><th className="py-3 pr-6 font-normal">Type</th><th className="py-3 pr-6 font-normal">Technology</th><th className="py-3 text-right font-normal">Year</th><th /></tr></thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {filteredProjects.map((project) => <tr key={project.id} onClick={() => onSelectProject(project)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelectProject(project); } }} tabIndex={0} role="button" className="group cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900/60">
                <td className="py-5 pr-4 font-mono text-xs text-zinc-500">{project.index}</td><td className="py-5 pr-6"><div className="font-display font-semibold text-zinc-950 dark:text-zinc-50">{project.title}</div><div className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">{project.subtitle}</div></td><td className="py-5 pr-6 text-sm text-zinc-600 dark:text-zinc-400">{project.category}</td><td className="py-5 pr-6 text-sm text-zinc-600 dark:text-zinc-400">{project.stack.slice(0, 3).join(', ')}</td><td className="py-5 text-right font-mono text-xs text-zinc-600">{project.year}</td><td className="py-5 text-right"><ArrowUpRight className="ml-auto h-4 w-4 text-zinc-400" /></td>
              </tr>)}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}