import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AmbientBackground } from './components/AmbientBackground';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import type { Lang } from './i18n/translations';

export const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem('portfolio_splash_seen');
    } catch {
      return true;
    }
  });

  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleSplashComplete = () => {
    setShowSplash(false);
    try {
      sessionStorage.setItem('portfolio_splash_seen', '1');
    } catch {
      // Ignore sessionStorage errors
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <BrowserRouter>
      <div className="relative flex min-h-screen flex-col text-slate-100">
        <AmbientBackground />
        <SplashScreen visible={showSplash} onComplete={handleSplashComplete} lang={lang} />
        <Navbar lang={lang} onToggleLang={handleToggleLang} />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage lang={lang} />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage lang={lang} />} />
            <Route path="*" element={<HomePage lang={lang} />} />
          </Routes>
        </div>

        <Footer lang={lang} />
      </div>
    </BrowserRouter>
  );
};

export default App;
