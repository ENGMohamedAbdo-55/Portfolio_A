import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Download,
  Code2,
  Award,
  Globe,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import { getProfileImageUrl } from '../utils/assetLoader';

export type PortfolioTab = 'projects' | 'certificates' | 'techStack';

interface AboutSectionProps {
  lang: Lang;
  onSelectPortfolioTab: (tab: PortfolioTab) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang, onSelectPortfolioTab }) => {
  const t = TRANSLATIONS[lang].about;
  const profileImg = getProfileImageUrl();

  const handleScrollToPortfolio = (tab?: PortfolioTab) => {
    if (tab) onSelectPortfolioTab(tab);
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollToExperience = () => {
    const el = document.getElementById('experience');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const statCards = [
    {
      Icon: Code2,
      number: t.stats.projectsNumber,
      title: t.stats.projectsTitle,
      subtitle: t.stats.projectsSub,
      onClick: () => handleScrollToPortfolio('projects'),
    },
    {
      Icon: Award,
      number: t.stats.certsNumber,
      title: t.stats.certsTitle,
      subtitle: t.stats.certsSub,
      onClick: () => handleScrollToPortfolio('certificates'),
    },
    {
      Icon: Globe,
      number: t.stats.expNumber,
      title: t.stats.expTitle,
      subtitle: t.stats.expSub,
      onClick: handleScrollToExperience,
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <h2 className="text-gradient-primary text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-3 inline-flex items-center justify-center gap-2 text-sm text-slate-400 sm:text-base">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span>{t.subtitle}</span>
            <Sparkles className="h-4 w-4 text-purple-400" />
          </p>
        </motion.div>

        {/* 2-Column Content Row */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="text-gradient-primary text-2xl font-bold sm:text-3xl">{t.hello}</p>
            <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {lang === 'ar' ? PROFILE_INFO.fullNameAr : PROFILE_INFO.fullName}
            </h3>

            <p className="mt-5 text-sm leading-relaxed text-slate-300/90 sm:text-base sm:leading-7">
              {lang === 'ar' ? PROFILE_INFO.aboutBioAr : PROFILE_INFO.aboutBio}
            </p>

            {/* 2 CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE_INFO.cvPath}
                download="Mohamed_AbdelFattah_CV.pdf"
                className="btn-primary-glow inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadCv}</span>
              </a>

              <button
                type="button"
                onClick={() => handleScrollToPortfolio('projects')}
                className="btn-glass-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <Code2 className="h-4 w-4 text-purple-400" />
                <span>{t.viewProjects}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Circular Profile Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="group relative flex w-68 items-center justify-center sm:w-80">
              {/* Outer Glowing Halo */}
              <div
                className="absolute -inset-3 rounded-full opacity-60 blur-2xl transition duration-500 group-hover:opacity-90"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(99,102,241,0.55), rgba(168,85,247,0.65), rgba(34,211,238,0.35))',
                }}
              />
              {/* Ring Border */}
              <div className="relative w-full overflow-hidden rounded-full border-2 border-purple-400/40 bg-gradient-to-b from-[#171236] via-[#0e0a24] to-[#060318] p-2 shadow-[0_0_50px_rgba(139,92,246,0.35)]">
                <div className="relative w-full overflow-hidden rounded-full bg-gradient-to-tr from-indigo-950/80 via-purple-950/40 to-slate-900">
                  <img
                    src={profileImg}
                    alt={PROFILE_INFO.fullName}
                    className="h-auto w-full scale-[1.08] object-cover object-top transition-transform duration-500 group-hover:scale-[1.15]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 3-Column Glassmorphic Stat Cards Row */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {statCards.map(({ Icon, number, title, subtitle, onClick }, idx) => (
            <motion.button
              key={title}
              type="button"
              onClick={onClick}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card glass-card-hover group relative flex flex-col justify-between rounded-2xl p-6 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <div className="flex w-full items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-purple-300 transition group-hover:border-purple-400/40 group-hover:bg-purple-500/20">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-3xl font-extrabold text-white sm:text-4xl">{number}</span>
              </div>

              <div className="mt-5 flex w-full items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-bold tracking-wider text-slate-200 uppercase">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
