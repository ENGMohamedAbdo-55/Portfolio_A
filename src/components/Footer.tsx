import React from 'react';
import { TRANSLATIONS, type Lang } from '../i18n/translations';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].contact;

  return (
    <footer className="border-t border-white/10 bg-[#030014]/70 py-6 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 text-center text-xs text-slate-400 sm:px-6 sm:text-sm lg:px-8">
        {t.footer}
      </div>
    </footer>
  );
};
