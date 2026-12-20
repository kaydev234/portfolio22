import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import { Project, PROJECTS } from '../data/portfolio';
import { SableSpecimen } from './SableSpecimen';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (project: Project) => void;
  onInquire: (category: string, projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => { setImageError(false); }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
    const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
    const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate(prevProject);
      if (event.key === 'ArrowRight') onNavigate(nextProject);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', handleKeyDown); };
  }, [project, onClose, onNavigate]);

  if (!project) return null;
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="case-study-title" className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-sm sm:p-6" onClick={onClose}>
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#0D0D0F]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400"><span className="font-mono">{project.index}</span><span>·</span><span>{project.category}</span><span>·</span><span className="font-mono">{project.year}</span></div>
          <button type="button" onClick={onClose} aria-label="Close project details" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"><X className="h-4 w-4" /></button>
        </div>
        <div className="overflow-y-auto px-6 py-8 md:px-10">
          <h2 id="case-study-title" className="font-display text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl dark:text-zinc-50">{project.title}</h2>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-zinc-600 dark:text-zinc-300">{project.summary}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-zinc-200 py-5 sm:grid-cols-3 dark:border-zinc-800">
            <div><dt className="text-xs text-zinc-500">Project type</dt><dd className="mt-1 text-sm font-medium text-zinc-950 dark:text-zinc-100">{project.client}</dd></div>
            <div><dt className="text-xs text-zinc-500">My role</dt><dd className="mt-1 text-sm font-medium text-zinc-950 dark:text-zinc-100">{project.role}</dd></div>
            <div><dt className="text-xs text-zinc-500">Status</dt><dd className="mt-1 text-sm font-medium text-zinc-950 dark:text-zinc-100">{project.duration}</dd></div>
          </dl>
          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
            {project.visualType === 'specimen' ? <SableSpecimen /> : project.image && !imageError ? <img src={project.image} alt={project.imageAlt || project.title} onError={() => setImageError(true)} className="h-full w-full object-cover" /> : <div className={`flex h-full items-center justify-center bg-gradient-to-br p-8 ${project.accentTone}`}><span className="font-display text-3xl font-semibold text-zinc-900 dark:text-zinc-50">{project.title}</span></div>}
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 border-b border-zinc-200 pb-8 sm:grid-cols-3 dark:border-zinc-800">
            {project.outcomes.map((outcome) => <div key={outcome.label}><div className="font-display text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-400">{outcome.value}</div><div className="mt-1 text-sm font-medium text-zinc-950 dark:text-zinc-100">{outcome.label}</div><div className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{outcome.context}</div></div>)}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div><h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">Project challenge</h3><p className="mt-3 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-300">{project.challenge}</p></div>
            <div><h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">Implementation</h3><p className="mt-3 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-300">{project.approach}</p></div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800">
            <div><h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Features</h4><p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">{project.deliverables.join(' · ')}</p></div>
            <div><h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Technology</h4><p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">{project.stack.join(' · ')}</p></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500">Live demo <ExternalLink className="h-4 w-4" /></a>}
            {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-300 px-5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"><Github className="h-4 w-4" /> Source code <ExternalLink className="h-4 w-4" /></a>}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-6 py-3.5 dark:border-zinc-800 dark:bg-zinc-950">
          <button type="button" onClick={() => onNavigate(prevProject)} className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"><ArrowLeft className="h-4 w-4" /><span className="max-w-[140px] truncate sm:max-w-[220px]">{prevProject.title}</span></button>
          <span className="hidden font-mono text-xs text-zinc-500 sm:inline">{currentIndex + 1} / {PROJECTS.length}</span>
          <button type="button" onClick={() => onNavigate(nextProject)} className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"><span className="max-w-[140px] truncate sm:max-w-[220px]">{nextProject.title}</span><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}