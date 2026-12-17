import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Code2,
  Layers,
  Star,
  ExternalLink,
  Github,
  Smartphone,
  Apple,
  ZoomIn,
  X,
  Sparkles,
  ShieldCheck,
  Blocks,
  Terminal,
} from 'lucide-react';
import { PROJECTS, TECH_STACK } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import {
  getExtensionIconUrl,
  getProjectGallery,
  type EmaginRole,
  type FlosyModule,
} from '../utils/assetLoader';
import { ProjectCustomPreview } from '../components/ProjectCustomPreview';
import { TechIcon } from '../components/TechIcon';

interface ProjectDetailPageProps {
  lang: Lang;
}

const EMAGIN_ROLES: ('All' | Exclude<EmaginRole, 'Cover'>)[] = [
  'All',
  'Shared',
  'Client',
  'Engineer',
  'Admin',
];

const FLOSY_MODULES: ('All' | Exclude<FlosyModule, 'Cover'>)[] = [
  'All',
  'Dashboard',
  'Expenses',
  "Gam'eya",
  'Debts',
  'Installments',
  'Analytics',
  'Settings',
];

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ lang }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const t = TRANSLATIONS[lang].projectDetail;

  const project = useMemo(() => PROJECTS.find((p) => p.slug === slug), [slug]);
  const allGallery = useMemo(
    () => (project ? getProjectGallery(project.imagesFolder) : []),
    [project]
  );

  const [roleFilter, setRoleFilter] = useState<'All' | Exclude<EmaginRole, 'Cover'>>('All');
  const [moduleFilter, setModuleFilter] = useState<'All' | Exclude<FlosyModule, 'Cover'>>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const filteredGallery = useMemo(() => {
    if (!project) return allGallery;
    if (project.slug === 'engineering-consulting' && roleFilter !== 'All') {
      return allGallery.filter((item) => item.role === roleFilter);
    }
    if (project.slug === 'flosy' && moduleFilter !== 'All') {
      return allGallery.filter((item) => item.module === moduleFilter);
    }
    return allGallery;
  }, [allGallery, project, roleFilter, moduleFilter]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setRoleFilter('All');
    setModuleFilter('All');
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    setActiveIndex(0);
  }, [roleFilter, moduleFilter]);

  useEffect(() => {
    if (!lightboxOpen || filteredGallery.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % filteredGallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, filteredGallery.length]);

  if (!project) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-white">{t.notFoundTitle}</h1>
        <Link
          to="/"
          className="btn-primary-glow mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.notFoundBack}</span>
        </Link>
      </div>
    );
  }

  const activeImage = filteredGallery[activeIndex] ?? filteredGallery[0];
  const features = lang === 'ar' ? project.keyFeaturesAr : project.keyFeatures;
  const extensionIconUrl = project.extensionMeta ? getExtensionIconUrl() : null;

  const findTechMeta = (techLabel: string) => {
    const normalized = techLabel.toLowerCase();
    if (normalized.includes('typescript')) return { iconKey: 'typescript', color: '#3178C6' };
    if (normalized.includes('vs code')) return { iconKey: 'vscode', color: '#3B82F6' };
    if (normalized.includes('parser')) return { iconKey: 'dart', color: '#38BDF8' };
    if (normalized.includes('git cli')) return { iconKey: 'git', color: '#F97316' };
    if (normalized.includes('hive')) return { iconKey: 'hive', color: '#FACC15' };
    if (normalized.includes('fl_chart')) return { iconKey: 'chart', color: '#14B8A6' };
    if (normalized.includes('biometric')) return { iconKey: 'biometric', color: '#2DD4BF' };
    if (normalized.includes('pdf')) return { iconKey: 'pdf', color: '#F472B6' };
    if (normalized.includes('gorouter')) return { iconKey: 'router', color: '#38BDF8' };
    if (normalized.includes('get_it')) return { iconKey: 'di', color: '#A78BFA' };
    if (normalized.includes('notification')) return { iconKey: 'fcm', color: '#F59E0B' };
    return TECH_STACK.find(
      (item) =>
        normalized.includes(item.name.toLowerCase()) ||
        item.name.toLowerCase().includes(normalized)
    );
  };

  const prevSlide = () => {
    if (filteredGallery.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length);
  };

  const nextSlide = () => {
    if (filteredGallery.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredGallery.length);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Top Bar: Back Button + Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          onClick={() => navigate('/', { state: { scrollTo: 'portfolio' } })}
          className="btn-glass-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-200 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.back}</span>
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
          <Link to="/" className="transition hover:text-purple-300">
            {t.breadcrumbProjects}
          </Link>
          <ChevronRight className="h-4 w-4 text-slate-600" />
          <span className="font-medium text-slate-200">
            {lang === 'ar' ? project.titleAr : project.title}
          </span>
        </nav>
      </div>

      {/* 2-Column Main Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Details */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-7 lg:col-span-6"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {project.publishedBadge && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.25)]">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  {lang === 'ar' ? project.publishedBadgeAr : project.publishedBadge}
                </span>
              )}
              {project.featured && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-200">
                  <Sparkles className="h-3.5 w-3.5 text-teal-300" />
                  {TRANSLATIONS[lang].portfolio.featuredBadge}
                </span>
              )}
              <span
                className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                  project.accentColor === 'cyan'
                    ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200'
                    : project.accentColor === 'teal'
                    ? 'border-teal-500/35 bg-teal-500/10 text-teal-200'
                    : 'border-purple-500/30 bg-purple-500/15 text-purple-200'
                }`}
              >
                {lang === 'ar' ? project.categoryAr : project.category}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-4">
              {project.extensionMeta && (
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/20 to-indigo-600/20 shadow-[0_0_24px_rgba(56,189,248,0.25)]"
                  title={project.extensionMeta.iconAssetPath}
                >
                  {extensionIconUrl ? (
                    <img
                      src={extensionIconUrl}
                      alt={`${project.title} icon`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ShieldCheck className="h-7 w-7 text-cyan-300" />
                  )}
                </div>
              )}
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {lang === 'ar' ? project.titleAr : project.title}
              </h1>
            </div>

            <div
              className={`mt-3 h-1 w-24 rounded-full ${
                project.accentColor === 'cyan'
                  ? 'bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 shadow-[0_0_16px_rgba(56,189,248,0.75)]'
                  : project.accentColor === 'teal'
                  ? 'bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-indigo-400 shadow-[0_0_16px_rgba(20,184,166,0.75)]'
                  : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-400 shadow-[0_0_16px_rgba(168,85,247,0.8)]'
              }`}
            />
            <p
              className={`mt-3 text-sm font-medium sm:text-base ${
                project.accentColor === 'cyan'
                  ? 'text-cyan-300'
                  : project.accentColor === 'teal'
                  ? 'text-teal-300'
                  : 'text-indigo-300'
              }`}
            >
              {lang === 'ar' ? project.subtitleAr : project.subtitle}
            </p>

            {project.engineeringHighlights && project.engineeringHighlights.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {(lang === 'ar' && project.engineeringHighlightsAr
                  ? project.engineeringHighlightsAr
                  : project.engineeringHighlights
                ).map((badge) => (
                  <span
                    key={badge}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold ${
                      project.accentColor === 'cyan'
                        ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-200'
                        : 'border-teal-400/25 bg-teal-500/10 text-teal-200'
                    }`}
                  >
                    <ShieldCheck
                      className={`h-3.5 w-3.5 ${
                        project.accentColor === 'cyan' ? 'text-cyan-300' : 'text-teal-300'
                      }`}
                    />
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Overview, Role, Problem & Solution */}
          <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            <p>{lang === 'ar' ? project.overviewAr : project.overview}</p>

            {project.role && (
              <div className="glass-card rounded-xl p-4">
                <p className="text-xs font-bold tracking-wider text-purple-300 uppercase">
                  {t.roleLabel}
                </p>
                <p className="mt-1 whitespace-pre-line text-sm text-slate-300">
                  {lang === 'ar' ? project.roleAr : project.role}
                </p>
              </div>
            )}

            {project.problem && (
              <div className="glass-card rounded-xl p-4">
                <p className="text-xs font-bold tracking-wider text-rose-300 uppercase">
                  {t.problemLabel}
                </p>
                <p className="mt-1 whitespace-pre-line text-sm text-slate-300">
                  {lang === 'ar' ? project.problemAr : project.problem}
                </p>
              </div>
            )}

            {project.solution && (
              <div className="glass-card rounded-xl p-4">
                <p className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
                  {t.solutionLabel}
                </p>
                <p className="mt-1 whitespace-pre-line text-sm text-slate-300">
                  {lang === 'ar' ? project.solutionAr : project.solution}
                </p>
              </div>
            )}

            {project.problemSolution && (
              <div className="glass-card rounded-xl p-4">
                <p className="text-xs font-bold tracking-wider text-indigo-300 uppercase">
                  {t.problemSolutionLabel}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {lang === 'ar' ? project.problemSolutionAr : project.problemSolution}
                </p>
              </div>
            )}

            {project.architectureNote && (
              <div className="glass-card rounded-xl p-4">
                <p className="text-xs font-bold tracking-wider text-cyan-300 uppercase">
                  {t.architectureLabel}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {lang === 'ar' ? project.architectureNoteAr : project.architectureNote}
                </p>
              </div>
            )}
          </div>

          {/* 2 Glassmorphic Metric Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card flex items-center gap-3.5 rounded-2xl p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-white">{project.technologies.length}</p>
                <p className="text-xs text-slate-400">{t.totalTech}</p>
              </div>
            </div>

            <div className="glass-card flex items-center gap-3.5 rounded-2xl p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-white">{features.length}</p>
                <p className="text-xs text-slate-400">{t.keyFeaturesCount}</p>
              </div>
            </div>
          </div>

            {project.extensionMeta && (
              <div className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-cyan-300 uppercase">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{t.extensionMetaLabel}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                  <code className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-cyan-200">
                    {project.extensionMeta.id}
                  </code>
                  <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 font-semibold text-slate-200">
                    {project.extensionMeta.version}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 font-semibold text-slate-300">
                    {project.extensionMeta.license}
                  </span>
                </div>
              </div>
            )}

          {/* Action Buttons */}
          {(project.links.vsCodeMarketplace ||
            project.links.googlePlay ||
            project.links.appStore ||
            project.links.website ||
            project.links.github) && (
            <div className="flex flex-wrap gap-3">
              {project.links.vsCodeMarketplace && (
                <a
                  href={project.links.vsCodeMarketplace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <Blocks className="h-4 w-4" />
                  <span>{TRANSLATIONS[lang].portfolio.installVsCode}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.googlePlay && (
                <a
                  href={project.links.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Google Play</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.appStore && (
                <a
                  href={project.links.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <Apple className="h-4 w-4" />
                  <span>App Store</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.website && (
                <a
                  href={project.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${
                    !project.links.vsCodeMarketplace &&
                    !project.links.googlePlay &&
                    !project.links.website
                      ? 'btn-primary-glow'
                      : 'btn-glass-secondary'
                  } inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white`}
                >
                  <Github className="h-4 w-4" />
                  <span>{TRANSLATIONS[lang].portfolio.github}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wider text-slate-200 uppercase">
              <Code2 className="h-4 w-4 text-purple-400" />
              <span>{t.technologiesUsed}</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => {
                const meta = findTechMeta(tech);
                return (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-md"
                  >
                    {meta ? (
                      <TechIcon iconKey={meta.iconKey} color={meta.color} className="h-4 w-4" />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-purple-400" />
                    )}
                    <span>{tech}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Gallery + Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6 lg:col-span-6"
        >
          {/* Gallery / Carousel */}
          <div className="glass-card rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-200">{t.galleryTitle}</h2>
              {filteredGallery.length > 0 && (
                <span className="text-xs text-slate-400">
                  {activeIndex + 1} / {filteredGallery.length} · {t.clickToZoom}
                </span>
              )}
            </div>

            {/* Role Filter Pills (Engineering Consulting) */}
            {project.slug === 'engineering-consulting' && (
              <div className="mb-4 flex flex-wrap gap-2">
                {EMAGIN_ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setRoleFilter(role)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      roleFilter === role
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_0_16px_rgba(168,85,247,0.45)]'
                        : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-purple-400/40'
                    }`}
                  >
                    {role === 'All' ? t.allRoles : role}
                  </button>
                ))}
              </div>
            )}

            {/* Module Filter Pills (Flosy) */}
            {project.slug === 'flosy' && (
              <div className="mb-4 flex flex-wrap gap-2">
                {FLOSY_MODULES.map((mod) => (
                  <button
                    key={mod}
                    type="button"
                    onClick={() => setModuleFilter(mod)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      moduleFilter === mod
                        ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white shadow-[0_0_16px_rgba(20,184,166,0.45)]'
                        : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-teal-400/40'
                    }`}
                  >
                    {mod === 'All' ? t.allRoles : mod}
                  </button>
                ))}
              </div>
            )}

            {filteredGallery.length > 0 && activeImage ? (
              <>
                {/* Main Preview Stage */}
                <div className="group relative flex h-[380px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#0a0720] to-[#040212] p-3 sm:h-[440px]">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="relative flex h-full w-full cursor-zoom-in items-center justify-center focus:outline-none"
                    aria-label={`Zoom ${activeImage.label}`}
                  >
                    <img
                      src={activeImage.url}
                      alt={activeImage.label}
                      className={`max-h-full max-w-full rounded-lg transition-transform duration-300 group-hover:scale-[1.02] ${
                        activeImage.isCover
                          ? 'object-contain'
                          : 'border border-white/10 object-contain shadow-[0_14px_40px_rgba(0,0,0,0.65)]'
                      }`}
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-85 backdrop-blur-md transition group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5 text-purple-300" />
                      Zoom
                    </span>
                  </button>

                  {/* Carousel Prev / Next */}
                  {filteredGallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous screenshot"
                        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition hover:border-purple-400 hover:bg-purple-600/40"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next screenshot"
                        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition hover:border-purple-400 hover:bg-purple-600/40"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption & Role/Module Badge */}
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{activeImage.label}</span>
                  {(activeImage.role || activeImage.module) && (
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        activeImage.module
                          ? 'border-teal-400/35 bg-teal-500/15 text-teal-200'
                          : 'border-purple-400/30 bg-purple-500/15 text-purple-200'
                      }`}
                    >
                      {activeImage.role ?? activeImage.module}
                    </span>
                  )}
                </div>

                {/* Thumbnail Strip */}
                {filteredGallery.length > 1 && (
                  <div className="mt-3 flex gap-2.5 overflow-x-auto pb-2">
                    {filteredGallery.map((item, idx) => (
                      <button
                        key={item.url}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-[#060319] p-1 transition ${
                          idx === activeIndex
                            ? 'border-purple-400 ring-2 ring-purple-500/40'
                            : 'border-white/10 opacity-65 hover:opacity-100'
                        }`}
                        title={item.label}
                      >
                        <img
                          src={item.url}
                          alt={item.label}
                          className="h-full w-full rounded object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="h-72 overflow-hidden rounded-xl border border-white/10 sm:h-80">
                <ProjectCustomPreview
                  variant={project.customPreview ?? 'indigo-dashboard'}
                  title={project.title}
                />
              </div>
            )}
          </div>

          {/* Key Features Card */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Star className="h-5 w-5 text-amber-400" />
              <span>{t.keyFeaturesTitle}</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-5xl flex-col items-center"
            >
              <img
                src={activeImage.url}
                alt={activeImage.label}
                className="max-h-[80vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
              />
              <div className="mt-3 flex items-center gap-3 text-sm text-slate-200">
                <span className="font-semibold">{activeImage.label}</span>
                {(activeImage.role || activeImage.module) && (
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs ${
                      activeImage.module
                        ? 'border-teal-400/35 bg-teal-500/20 text-teal-200'
                        : 'border-purple-400/35 bg-purple-500/20 text-purple-200'
                    }`}
                  >
                    {activeImage.role ?? activeImage.module}
                  </span>
                )}
                <span className="text-xs text-slate-400">
                  ({activeIndex + 1} / {filteredGallery.length})
                </span>
              </div>
            </div>

            {filteredGallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-purple-400"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextSlide();
                  }}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-purple-400"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
