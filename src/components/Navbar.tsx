import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Languages } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PROFILE_INFO } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

const SECTION_IDS = ['home', 'about', 'experience', 'portfolio', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const t = TRANSLATIONS[lang].nav;
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) {
      setActiveSection('portfolio');
      return;
    }

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 180;
      let current: SectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isHomePage]);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.about },
    { id: 'experience', label: t.experience },
    { id: 'portfolio', label: t.portfolio },
    { id: 'contact', label: t.contact },
  ];

  const handleNavClick = (id: SectionId) => {
    setMobileOpen(false);
    if (!isHomePage) {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#030014]/80 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl'
          : 'border-b border-transparent bg-[#030014]/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg px-1"
        >
          <span className="text-gradient-primary text-xl font-extrabold tracking-tight transition-all group-hover:drop-shadow-[0_0_12px_rgba(168,85,247,0.65)] sm:text-2xl">
            {PROFILE_INFO.brand}
          </span>
        </button>

        {/* Desktop Nav + Lang Switcher */}
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Main navigation" className="flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-md ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute right-2 bottom-0.5 left-2 h-[2px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-400 shadow-[0_0_10px_rgba(168,85,247,0.9)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* EN / AR Language Toggle */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-purple-500/50 hover:bg-purple-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <Languages className="h-3.5 w-3.5 text-purple-400" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-slate-200"
          >
            <Languages className="h-3.5 w-3.5 text-purple-400" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-purple-500/40"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#030014]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'border border-purple-500/35 bg-purple-500/15 text-white'
                        : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
