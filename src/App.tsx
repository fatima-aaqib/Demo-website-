import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import type { ProjectItem } from './data/siteData';

const SECTION_IDS: NavSectionId[] = ['home', 'services', 'projects', 'about', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [preferredService, setPreferredService] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const navigateTo = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleServiceInquiry = useCallback(
    (serviceTitle: string) => {
      setPreferredService(serviceTitle);
      navigateTo('contact');
    },
    [navigateTo]
  );

  const handleSimilarProject = useCallback(
    (scope: string) => {
      const normalized = scope.toLowerCase();
      if (normalized.includes('new construction')) {
        setPreferredService('New Construction');
      } else if (normalized.includes('tenant')) {
        setPreferredService('Tenant Improvements');
      } else if (normalized.includes('upgrade')) {
        setPreferredService('Facility Upgrades');
      } else {
        setPreferredService('Renovations & Buildouts');
      }
      navigateTo('contact');
    },
    [navigateTo]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#1B1D1F] text-[#E6E7E8]">
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />

      <main>
        <HeroSection onExploreServices={() => navigateTo('services')} />
        <ServicesSection onSelectServiceInquiry={handleServiceInquiry} />
        <ProjectsSection onOpenProjectModal={setSelectedProject} />
        <AboutSection />
        <ContactSection preferredService={preferredService} />
      </main>

      <Footer onNavigate={navigateTo} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleSimilarProject}
      />
    </div>
  );
}
