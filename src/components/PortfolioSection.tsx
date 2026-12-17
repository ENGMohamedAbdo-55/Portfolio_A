import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Code2,
  Award,
  Zap,
  ExternalLink,
  ArrowRight,
  Github,
  Smartphone,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Blocks,
} from 'lucide-react';
import { PROJECTS, CERTIFICATES, TECH_STACK } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import { getProjectCoverUrl } from '../utils/assetLoader';
import { TechIcon } from './TechIcon';
import { ProjectCustomPreview } from './ProjectCustomPreview';
import type { PortfolioTab } from './AboutSection';

interface PortfolioSectionProps {
  lang: Lang;
  activeTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  lang,
  activeTab,
  onTabChange,
}) => {
  const t = TRANSLATIONS[lang].portfolio;

  const tabs: { id: PortfolioTab; label: string; Icon: React.ElementType }[] = [
    { id: 'projects', label: t.tabs.projects, Icon: Code2 },
    { id: 'certificates', label: t.tabs.certificates, Icon: Award },
    { id: 'techStack', label: t.tabs.techStack, Icon: Zap },
  ];

  const certAccentClasses: Record<string, string> = {
    purple: 'border-purple-500/35 bg-purple-500/15 text-purple-300',
    indigo: 'border-indigo-500/35 bg-indigo-500/15 text-indigo-300',
    cyan: 'border-cyan-500/35 bg-cyan-500/15 text-cyan-300',
    emerald: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
  };

  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="text-gradient-primary text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Full-Width Glassmorphic 3-Tab Switcher Bar */}
        <div
          role="tablist"
          aria-label="Portfolio sections"
          className="glass-card mb-10 grid grid-cols-3 gap-2 rounded-2xl p-2"
        >
          {tabs.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onTabChange(id)}
                className={`relative flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-3.5 text-xs font-semibold transition-colors sm:flex-row sm:gap-2.5 sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePortfolioTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600/90 via-purple-600/90 to-fuchsia-600/80 shadow-[0_0_24px_rgba(168,85,247,0.45)]"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 sm:h-5 sm:w-5" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'projects' && (
            <motion.div
              key="tab-projects"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {PROJECTS.filter((project) => !project.extensionMeta).map((project, idx) => {
                const coverUrl = getProjectCoverUrl(project.imagesFolder);
                const primaryLink = project.links.vsCodeMarketplace
                  ? {
                      label: t.vsCodeMarketplace,
                      href: project.links.vsCodeMarketplace,
                      Icon: Blocks,
                    }
                  : project.links.googlePlay
                  ? { label: t.googlePlay, href: project.links.googlePlay, Icon: Smartphone }
                  : project.links.website
                  ? { label: t.liveSite, href: project.links.website, Icon: ExternalLink }
                  : project.links.github
                  ? { label: t.github, href: project.links.github, Icon: Github }
                  : null;

                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className={`glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl ${
                      project.accentColor === 'cyan'
                        ? 'border-cyan-400/30 shadow-[0_10px_36px_-14px_rgba(56,189,248,0.28)]'
                        : ''
                    }`}
                  >
                    {/* Cover Image or Custom Preview */}
                    <Link
                      to={`/projects/${project.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#060319]"
                    >
                      {coverUrl ? (
                        <img
                          src={coverUrl}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                          <ProjectCustomPreview
                            variant={project.customPreview ?? 'indigo-dashboard'}
                            title={project.title}
                            compact
                          />
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030014]/70 via-transparent to-transparent" />
                      {(project.publishedBadge || project.featured) && (
                        <span
                          className={`absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                            project.publishedBadge
                              ? 'border-cyan-400/45 bg-[#061c33]/90 text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                              : 'border-teal-400/45 bg-[#042f2e]/85 text-teal-200 shadow-[0_0_20px_rgba(20,184,166,0.35)]'
                          }`}
                        >
                          <Sparkles
                            className={`h-3 w-3 ${
                              project.publishedBadge ? 'text-cyan-300' : 'text-teal-300'
                            }`}
                          />
                          {project.publishedBadge
                            ? lang === 'ar'
                              ? project.publishedBadgeAr
                              : project.publishedBadge
                            : t.featuredBadge}
                        </span>
                      )}
                    </Link>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold text-white transition-colors group-hover:text-purple-300">
                          {lang === 'ar' ? project.titleAr : project.title}
                        </h3>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                            project.accentColor === 'cyan'
                              ? 'border-cyan-400/30 bg-cyan-500/15 text-cyan-200'
                              : project.accentColor === 'teal'
                              ? 'border-teal-400/30 bg-teal-500/15 text-teal-200'
                              : 'border-purple-400/25 bg-purple-500/10 text-purple-200'
                          }`}
                        >
                          {lang === 'ar' ? project.categoryAr : project.category}
                        </span>
                      </div>

                      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
                        {lang === 'ar' ? project.shortDescriptionAr : project.shortDescription}
                      </p>

                      {/* Footer Row */}
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                        {primaryLink ? (
                          <a
                            href={primaryLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 transition hover:text-indigo-200"
                          >
                            <primaryLink.Icon className="h-3.5 w-3.5" />
                            <span>{primaryLink.label}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-xs font-medium text-slate-500">
                            {project.technologies.slice(0, 2).join(' · ')}
                          </span>
                        )}

                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-purple-500/50 hover:bg-purple-500/20"
                        >
                          <span>{t.detailsBtn}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'certificates' && (
            <motion.div
              key="tab-certificates"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {CERTIFICATES.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-card glass-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
                >
                  {/* Decorative Header Emblem */}
                  <div className="mb-5 flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                        certAccentClasses[cert.accent]
                      } shadow-[0_0_20px_rgba(168,85,247,0.2)]`}
                    >
                      {cert.id === 'bsc-cs' ? (
                        <GraduationCap className="h-6 w-6" />
                      ) : (
                        <Award className="h-6 w-6" />
                      )}
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-bold tracking-wider text-slate-300">
                      {cert.badgeText}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <div>
                    <span className="inline-block rounded-md border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-medium text-purple-200">
                      {lang === 'ar' ? cert.categoryAr : cert.category}
                    </span>
                    <h3 className="mt-3 text-base font-bold leading-snug text-white group-hover:text-purple-200 sm:text-lg">
                      {lang === 'ar' ? cert.titleAr : cert.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                    <span className="font-medium text-slate-300">
                      {lang === 'ar' ? cert.issuerAr : cert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'techStack' && (
            <motion.div
              key="tab-techStack"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
            >
              {TECH_STACK.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.02, 0.35) }}
                  whileHover={{ y: -4 }}
                  className="glass-card glass-card-hover group flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl p-4 text-center"
                >
                  <div
                    className="flex h-13 w-13 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-110"
                    style={{ boxShadow: `0 0 24px -8px ${tech.color}55` }}
                  >
                    <TechIcon iconKey={tech.iconKey} color={tech.color} className="h-7 w-7" />
                  </div>
                  <span className="text-xs font-semibold leading-tight text-slate-200 group-hover:text-white sm:text-[13px]">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
