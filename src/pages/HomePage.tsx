import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { AboutSection, type PortfolioTab } from '../components/AboutSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { ExtensionSpotlightSection } from '../components/ExtensionSpotlightSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { ContactSection } from '../components/ContactSection';
import type { Lang } from '../i18n/translations';

interface HomePageProps {
  lang: Lang;
}

export const HomePage: React.FC<HomePageProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<PortfolioTab>('projects');
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const targetId = state.scrollTo;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, [location.state]);

  return (
    <main>
      <HeroSection lang={lang} />
      <AboutSection lang={lang} onSelectPortfolioTab={setActiveTab} />
      <ExperienceSection lang={lang} />
      <ExtensionSpotlightSection lang={lang} />
      <PortfolioSection lang={lang} activeTab={activeTab} onTabChange={setActiveTab} />
      <ContactSection lang={lang} />
    </main>
  );
};
