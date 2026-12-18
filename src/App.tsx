import React, { useEffect, useState } from 'react';
import { PortfolioProject } from './data/projects';
import { InquiryServiceOption } from './utils/portfolioLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RealEstateGrowthLab } from './components/RealEstateGrowthLab';
import { OffersAndRoiSection } from './components/OffersAndRoiSection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { ServicesSection } from './components/ServicesSection';
import { DeliveryProcessBand } from './components/DeliveryProcessBand';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('tim-theme') === 'dark' ? 'dark' : 'light';
      } catch {
        return 'light';
      }
    }
    return 'light';
  });

  const [activeModalProject, setActiveModalProject] =
    useState<PortfolioProject | null>(null);
  const [showcaseProjectId, setShowcaseProjectId] = useState<string | null>(
    null
  );
  const [selectedService, setSelectedService] =
    useState<InquiryServiceOption>('Custom Web Platform');
  const [prefilledNote, setPrefilledNote] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('tim-theme', theme);
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollToId = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToProof = (projectId?: string) => {
    if (projectId) {
      setShowcaseProjectId(projectId);
    }
    scrollToId('case-studies');
  };

  const handleSelectService = (
    service: InquiryServiceOption,
    serviceTitle: string
  ) => {
    setSelectedService(service);
    setPrefilledNote(
      `Interested in scoping: ${serviceTitle}. Our primary workflow goals and target launch timeline:`
    );
    scrollToId('contact');
  };

  const handleInquireSimilarProject = (project: PortfolioProject) => {
    let mappedService: InquiryServiceOption = 'Custom Web Platform';
    if (project.id === 'nelaza-ltd') {
      mappedService = 'Real Estate Vertical';
    } else if (project.categories.includes('CRMs')) {
      mappedService = 'Custom CRM';
    } else if (project.id === 'aim-mechanics') {
      mappedService = 'AI Automation';
    } else if (project.categories.includes('SaaS Products')) {
      mappedService = 'Mobile/Web App';
    }

    setActiveModalProject(null);
    setSelectedService(mappedService);
    setPrefilledNote(
      `Looking to build a system similar in capability to ${project.title} (${project.subtitle}). Key requirements:`
    );
    scrollToId('contact');
  };

  return (
    <div className="min-h-screen bg-[#EDF1F6] text-slate-900 dark:bg-[#040507] dark:text-slate-100">
      <ScrollProgressBar />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onStartProject={() => scrollToId('contact')}
      />

      <main>
        <HeroSection
          onExploreWork={() => scrollToId('case-studies')}
          onBookCall={() => scrollToId('contact')}
          onInspectStack={() => scrollToId('services')}
        />

        <RealEstateGrowthLab onBookDemo={() => scrollToId('contact')} />

        <OffersAndRoiSection
          onSelectOffer={handleSelectService}
          onJumpToProof={handleJumpToProof}
        />

        <PortfolioShowcase
          selectedProjectId={showcaseProjectId}
          onSelectProjectModal={setActiveModalProject}
        />

        <ServicesSection onSelectService={handleSelectService} />

        <DeliveryProcessBand onStartProject={() => scrollToId('contact')} />

        <ContactSection
          selectedService={selectedService}
          prefilledNote={prefilledNote}
        />
      </main>

      <Footer />

      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onInquireSimilar={handleInquireSimilarProject}
      />
    </div>
  );
}

export default App;
