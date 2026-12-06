import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, User, Github, Globe } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
  lang: Lang;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ visible, onComplete, lang }) => {
  const t = TRANSLATIONS[lang].splash;

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  const icons = [
    { Icon: Code2, label: 'Code', delay: 0.12 },
    { Icon: User, label: 'Profile', delay: 0.28 },
    { Icon: Github, label: 'GitHub', delay: 0.44 },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash-overlay"
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(8px)',
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={onComplete}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#030014] px-6"
          aria-label="Welcome splash screen"
        >
          {/* Ambient center purple-indigo glow */}
          <div
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full opacity-35 blur-[140px]"
            style={{
              background:
                'radial-gradient(circle, rgba(168,85,247,0.55) 0%, rgba(99,102,241,0.35) 50%, transparent 75%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Top Row: 3 Circular Glowing Icon Badges */}
            <div className="mb-8 flex items-center gap-5">
              {icons.map(({ Icon, label, delay }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: -20, scale: 0.7 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay, duration: 0.45, ease: 'easeOut' }}
                  className="flex h-13 w-13 items-center justify-center rounded-full border border-purple-400/30 bg-white/[0.04] text-purple-200 shadow-[0_0_24px_rgba(168,85,247,0.35)] backdrop-blur-md"
                >
                  <Icon className="h-5 w-5" />
                </motion.div>
              ))}
            </div>

            {/* Staggered Center Headline */}
            <div className="space-y-1.5">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5, ease: 'easeOut' }}
                className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                {t.line1}
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.78, duration: 0.55, ease: 'easeOut' }}
                className="text-gradient-primary text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
              >
                {t.line2}
              </motion.h2>
            </div>

            {/* Bottom Glowing Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.5, ease: 'easeOut' }}
              className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-purple-500/35 bg-white/[0.04] px-5 py-2 text-sm font-medium text-purple-200 shadow-[0_0_28px_rgba(139,92,246,0.3)] backdrop-blur-md"
            >
              <Globe className="h-4 w-4 text-indigo-400" />
              <span>{PROFILE_INFO.domainBadge}</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
