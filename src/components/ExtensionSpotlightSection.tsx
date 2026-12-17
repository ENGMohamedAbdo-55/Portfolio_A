import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Blocks,
  ExternalLink,
  Github,
  ArrowRight,
  ShieldCheck,
  Terminal,
  Copy,
  Check,
  Sparkles,
  Wand2,
  GitBranch,
  Map,
  AlertOctagon,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import { getExtensionIconUrl, getExtensionPreviewUrl } from '../utils/assetLoader';
import { ProjectCustomPreview } from './ProjectCustomPreview';

interface ExtensionSpotlightSectionProps {
  lang: Lang;
}

export const ExtensionSpotlightSection: React.FC<ExtensionSpotlightSectionProps> = ({ lang }) => {
  const [copied, setCopied] = useState(false);
  const project = PROJECTS.find((p) => p.slug === 'hive-schema-guard');
  if (!project || !project.extensionMeta) return null;

  const t = TRANSLATIONS[lang];
  const extT = t.extensionSpotlight;
  const previewUrl = getExtensionPreviewUrl();
  const iconUrl = getExtensionIconUrl();
  const installCmd = `ext install ${project.extensionMeta.id}`;

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const quickHighlights =
    lang === 'ar'
      ? [
          { Icon: AlertOctagon, label: 'كشف تعارضات typeId و HiveField' },
          { Icon: GitBranch, label: 'حماية تغييرات Git HEAD' },
          { Icon: Wand2, label: 'إصلاحات سريعة بنقرة واحدة' },
          { Icon: Map, label: 'خريطة Hive Schema Map تفاعلية' },
        ]
      : [
          { Icon: AlertOctagon, label: 'Real-Time Conflict Detection' },
          { Icon: GitBranch, label: 'Git HEAD Breaking-Change Guard' },
          { Icon: Wand2, label: '1-Click Quick Fixes' },
          { Icon: Map, label: 'Interactive Hive Schema Map' },
        ];

  return (
    <section id="extension" className="relative py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow & Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 shadow-[0_0_24px_rgba(56,189,248,0.2)]">
            <Blocks className="h-3.5 w-3.5 text-cyan-300" />
            <span>{extT.eyebrow}</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              {extT.heading}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            {extT.subheading}
          </p>
        </motion.div>

        {/* Spotlight Glass Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#061428]/85 via-[#07051a]/90 to-[#110828]/85 p-6 shadow-[0_24px_80px_-24px_rgba(56,189,248,0.28)] backdrop-blur-xl sm:p-8 lg:p-10"
        >
          {/* Ambient Glows */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full opacity-25 blur-[90px]"
            style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full opacity-25 blur-[90px]"
            style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Info Column */}
            <div className="space-y-6 lg:col-span-6">
              {/* Identity Header */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-indigo-600/25 shadow-[0_0_28px_rgba(56,189,248,0.3)]">
                  {iconUrl ? (
                    <img
                      src={iconUrl}
                      alt="Hive Schema Guard icon"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ShieldCheck className="h-8 w-8 text-cyan-300" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-semibold text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      {lang === 'ar' ? project.publishedBadgeAr : project.publishedBadge}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                      {project.extensionMeta.version} · {project.extensionMeta.license}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Creator Callout & Description */}
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {extT.creatorPitch}
              </p>

              {/* 4 Capability Pills */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {quickHighlights.map(({ Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-semibold text-slate-200"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-cyan-300" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {/* Copyable VS Code Quick Install Command */}
              <div
                dir="ltr"
                className="flex items-center justify-between gap-3 rounded-xl border border-cyan-400/25 bg-[#040a18]/90 px-4 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5 font-mono text-xs text-cyan-200">
                  <Terminal className="h-4 w-4 shrink-0 text-cyan-400" />
                  <code className="truncate">{installCmd}</code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCommand}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">{extT.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-cyan-300" />
                      <span>{extT.copy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.links.vsCodeMarketplace && (
                  <a
                    href={project.links.vsCodeMarketplace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(56,189,248,0.55)] transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <Blocks className="h-4 w-4" />
                    <span>{t.portfolio.installVsCode}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>{t.portfolio.github}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400/45 hover:bg-cyan-500/10"
                >
                  <span>{extT.fullCaseStudy}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right VS Code Preview Frame */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#060919] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                {/* VS Code Window Chrome */}
                <div
                  dir="ltr"
                  className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Sparkles className="h-3 w-3 text-cyan-400" />
                    VS Code · Flutter / Dart Workspace
                  </span>
                  <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                    Zero Deps
                  </span>
                </div>

                {/* Preview Image or Custom Preview Stage */}
                <div className="aspect-[16/10] w-full overflow-hidden">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Hive Schema Guard VS Code Extension Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ProjectCustomPreview
                      variant="vscode-hive-guard"
                      title={project.title}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
