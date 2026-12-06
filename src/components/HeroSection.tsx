import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowUpRight,
  Mail,
  FileText,
  Github,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import { HeroIllustration } from './HeroIllustration';

interface HeroSectionProps {
  lang: Lang;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].hero;
  const roles = lang === 'ar' ? PROFILE_INFO.typewriterRolesAr : PROFILE_INFO.typewriterRoles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setRoleIndex(0);
    setDisplayedText('');
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const currentFull = roles[roleIndex % roles.length];
    let timeoutId: number;

    if (!isDeleting && displayedText.length < currentFull.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentFull.slice(0, displayedText.length + 1));
      }, 48);
    } else if (!isDeleting && displayedText.length === currentFull.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1750);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentFull.slice(0, displayedText.length - 1));
      }, 26);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: PROFILE_INFO.githubUrl,
      Icon: Github,
    },
    {
      label: 'LinkedIn',
      href: PROFILE_INFO.linkedinUrl,
      Icon: Linkedin,
    },
    {
      label: 'WhatsApp',
      href: PROFILE_INFO.whatsappUrl,
      Icon: MessageCircle,
    },
    {
      label: 'Email',
      href: `mailto:${PROFILE_INFO.email}`,
      Icon: Mail,
    },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex flex-col items-start lg:col-span-7"
        >
          {/* Glowing Glass Pill Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-purple-200 shadow-[0_0_24px_rgba(168,85,247,0.22)] backdrop-blur-md sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>{lang === 'ar' ? PROFILE_INFO.badgeAr : PROFILE_INFO.badge}</span>
          </div>

          {/* 2-Line Hero Title */}
          <h1 className="text-5xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-white">
              {lang === 'ar' ? PROFILE_INFO.headlineTopAr : PROFILE_INFO.headlineTop}
            </span>
            <span className="text-gradient-primary block pb-1">
              {lang === 'ar' ? PROFILE_INFO.headlineBottomAr : PROFILE_INFO.headlineBottom}
            </span>
          </h1>

          {/* Typewriter Subtitle */}
          <div className="mt-5 flex min-h-[2.25rem] items-center text-lg font-medium text-slate-200 sm:text-2xl">
            <span>{displayedText}</span>
            <span
              className="ms-1 inline-block h-6 w-[3px] animate-pulse rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]"
              aria-hidden="true"
            />
          </div>

          {/* Short Intro Copy */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {lang === 'ar' ? PROFILE_INFO.heroSummaryAr : PROFILE_INFO.heroSummary}
          </p>

          {/* 4 Glassmorphic Tech Pill Badges */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {PROFILE_INFO.heroTechPills.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-purple-500/45 hover:bg-purple-500/10 sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('portfolio')}
              className="btn-glass-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <span>{t.projectsCta}</span>
              <ArrowUpRight className="h-4 w-4 text-purple-300" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <span>{t.contactCta}</span>
              <Mail className="h-4 w-4" />
            </button>

            <a
              href={PROFILE_INFO.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <span>{t.viewCvCta}</span>
              <FileText className="h-4 w-4 text-purple-300" />
            </a>
          </div>

          {/* Social Icon Buttons Row */}
          <div className="mt-8 flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                title={label}
                className="glass-card glass-card-hover flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Interactive Animated Workspace Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
};
