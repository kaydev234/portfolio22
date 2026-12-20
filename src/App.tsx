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

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch { /* Ignore restricted storage. */ }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-[#050505] dark:text-zinc-50">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />
      <main>
        <Hero />
        <MarqueeDivider />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} onNavigate={setSelectedProject} />
    </div>
  );
}