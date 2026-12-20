import { useEffect, useState } from 'react';
import { Project } from './data/portfolio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeDivider } from './components/MarqueeDivider';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function getInitialDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [prefillType, setPrefillType] = useState<string | undefined>(undefined);
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors in private contexts.
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleInquireFromProject = (category: string, projectTitle: string) => {
    setSelectedProject(null);
    setPrefillType(category);
    setPrefillNote(`Interested in discussing a project similar to ${projectTitle}. `);
    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
      const nameInput = document.getElementById('contact-name');
      if (nameInput) {
        nameInput.focus({ preventScroll: true });
      }
    }, 80);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-[#050505] dark:text-zinc-50">
      <Header isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main>
        <Hero />
        <MarqueeDivider />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <ContactSection prefillType={prefillType} prefillNote={prefillNote} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={setSelectedProject}
        onInquire={handleInquireFromProject}
      />
    </div>
  );
}
