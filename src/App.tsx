import React, { useEffect, useState } from 'react';
import { PortfolioProject } from './data/projects';
import { InquiryServiceOption } from './utils/portfolioLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { FlagshipShowcase } from './components/FlagshipShowcase';
import { CrmSystemsSection } from './components/CrmSystemsSection';
import { ServicesSection } from './components/ServicesSection';
import { DeliveryProcessBand } from './components/DeliveryProcessBand';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('tim-theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Fallback to executive light default
    }
    return 'light';
  });

  const [activeModalProject, setActiveModalProject] = useState<PortfolioProject | null>(
    null
  );
  const [selectedService, setSelectedService] =
    useState<InquiryServiceOption>('Custom CRM');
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
      // Ignore storage errors in sandboxed iframes
    }
  }, [theme]);

  const scrollToId = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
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
    let mappedService: InquiryServiceOption = 'Mobile/Web App';
    if (project.id === 'nelaza-ltd') {
      mappedService = 'Real Estate Website';
    } else if (project.categories.includes('CRMs')) {
      mappedService = 'Custom CRM';
    } else if (project.id === 'aim-mechanics') {
      mappedService = 'AI Automation';
    }

    setActiveModalProject(null);
    setSelectedService(mappedService);
    setPrefilledNote(
      `Looking to build a system similar in capability to ${project.title} (${project.subtitle}). Key requirements:`
    );
    scrollToId('contact');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#0B0C0F] dark:text-[#F5F5F7]">
      <ScrollProgressBar />
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onStartProject={() => scrollToId('contact')}
      />

      <main>
        <HeroSection
          onExploreWork={() => scrollToId('case-studies')}
          onBookCall={() => scrollToId('contact')}
        />

        <PortfolioShowcase onSelectProject={setActiveModalProject} />

        <FlagshipShowcase onSelectProject={setActiveModalProject} />

        <CrmSystemsSection onInspectProject={setActiveModalProject} />

        <ServicesSection onSelectService={handleSelectService} />

        <DeliveryProcessBand onStartProject={() => scrollToId('contact')} />

        <AboutSection />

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
