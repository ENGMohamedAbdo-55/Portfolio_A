import React from 'react';
import { motion } from 'framer-motion';

export const HeroIllustration: React.FC = () => {
  return (
    <div
      dir="ltr"
      style={{ direction: 'ltr' }}
      className="relative mx-auto flex w-full max-w-[520px] items-center justify-center py-6"
    >
      {/* Ambient Radial Aura */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full opacity-55 blur-[75px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.42), rgba(99,102,241,0.3) 50%, rgba(6,182,212,0.18) 80%, transparent)',
        }}
      />

      {/* Main Interactive Workspace Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative w-full"
      >
        <svg
          viewBox="0 0 540 430"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full drop-shadow-[0_24px_50px_rgba(99,102,241,0.22)]"
          role="img"
          aria-label="Animated Flutter developer workspace illustration"
        >
          <defs>
            <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
            </linearGradient>
            <linearGradient id="purpleIndigo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <linearGradient id="cyanIndigo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>

          {/* Subtle Orbital Rings */}
          <circle
            cx="270"
            cy="215"
            r="175"
            stroke="rgba(168,85,247,0.15)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <circle cx="270" cy="215" r="130" stroke="rgba(99,102,241,0.18)" strokeWidth="1" />

          {/* Floating Code Editor Window (Main Center-Left) */}
          <motion.g
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="58"
              y="88"
              width="290"
              height="220"
              rx="18"
              fill="#0B0A1E"
              fillOpacity="0.92"
              stroke="rgba(168,85,247,0.35)"
              strokeWidth="1.5"
            />
            {/* Window Top Bar */}
            <rect x="58" y="88" width="290" height="32" rx="18" fill="rgba(255,255,255,0.04)" />
            <circle cx="78" cy="104" r="4.5" fill="#F43F5E" />
            <circle cx="94" cy="104" r="4.5" fill="#FBBF24" />
            <circle cx="110" cy="104" r="4.5" fill="#34D399" />
            <text x="132" y="108" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              main_bloc.dart
            </text>

            {/* Code Lines */}
            <rect x="76" y="136" width="84" height="8" rx="4" fill="#A855F7" fillOpacity="0.85" />
            <rect x="168" y="136" width="110" height="8" rx="4" fill="#38BDF8" fillOpacity="0.7" />
            <rect x="92" y="156" width="132" height="7" rx="3.5" fill="#818CF8" fillOpacity="0.65" />
            <rect x="92" y="174" width="175" height="7" rx="3.5" fill="#E2E8F0" fillOpacity="0.32" />
            <rect x="108" y="192" width="142" height="7" rx="3.5" fill="#22D3EE" fillOpacity="0.65" />
            <rect x="108" y="210" width="96" height="7" rx="3.5" fill="#C084FC" fillOpacity="0.6" />
            <rect x="92" y="228" width="150" height="7" rx="3.5" fill="#E2E8F0" fillOpacity="0.28" />
            <rect x="76" y="248" width="66" height="8" rx="4" fill="#6366F1" fillOpacity="0.8" />

            {/* Status Pill inside editor */}
            <rect
              x="76"
              y="270"
              width="136"
              height="22"
              rx="11"
              fill="rgba(34,211,238,0.12)"
              stroke="rgba(34,211,238,0.35)"
            />
            <circle cx="90" cy="281" r="3.5" fill="#34D399" />
            <text x="100" y="284" fill="#BAE6FD" fontSize="9.5" fontFamily="sans-serif">
              Clean Arch · BLoC
            </text>
          </motion.g>

          {/* Floating Mobile Device Mockup (Right Foreground) */}
          <motion.g
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <rect
              x="318"
              y="116"
              width="148"
              height="262"
              rx="24"
              fill="#0D0B24"
              stroke="url(#purpleIndigo)"
              strokeWidth="2"
            />
            {/* Notch */}
            <rect x="368" y="126" width="48" height="7" rx="3.5" fill="rgba(255,255,255,0.16)" />

            {/* Flutter App Screen Content */}
            <rect x="332" y="146" width="120" height="54" rx="12" fill="url(#purpleIndigo)" fillOpacity="0.9" />
            <text x="344" y="169" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
              Flutter UI
            </text>
            <text x="344" y="185" fill="#E0E7FF" fontSize="9" fontFamily="sans-serif">
              60fps Cross-Platform
            </text>

            {/* Metric Mini Cards inside phone */}
            <rect
              x="332"
              y="212"
              width="56"
              height="52"
              rx="10"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.12)"
            />
            <circle cx="360" cy="230" r="9" fill="rgba(34,211,238,0.22)" />
            <rect x="343" y="246" width="34" height="5" rx="2.5" fill="#38BDF8" />

            <rect
              x="396"
              y="212"
              width="56"
              height="52"
              rx="10"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.12)"
            />
            <circle cx="424" cy="230" r="9" fill="rgba(168,85,247,0.25)" />
            <rect x="407" y="246" width="34" height="5" rx="2.5" fill="#C084FC" />

            {/* List rows inside phone */}
            <rect x="332" y="276" width="120" height="24" rx="8" fill="rgba(255,255,255,0.04)" />
            <circle cx="345" cy="288" r="4" fill="#34D399" />
            <rect x="356" y="285" width="72" height="6" rx="3" fill="rgba(255,255,255,0.35)" />

            <rect x="332" y="308" width="120" height="24" rx="8" fill="rgba(255,255,255,0.04)" />
            <circle cx="345" cy="320" r="4" fill="#818CF8" />
            <rect x="356" y="317" width="60" height="6" rx="3" fill="rgba(255,255,255,0.28)" />

            {/* Bottom Nav Bar */}
            <rect x="356" y="352" width="72" height="5" rx="2.5" fill="rgba(255,255,255,0.25)" />
          </motion.g>

          {/* Floating Cloud Sync Badge (Top Right) */}
          <motion.g
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          >
            <rect
              x="348"
              y="34"
              width="98"
              height="54"
              rx="16"
              fill="#0E0B29"
              stroke="rgba(34,211,238,0.45)"
              strokeWidth="1.5"
            />
            <path
              d="M386 67h22a8 8 0 0 0 1.4-15.88A11 11 0 0 0 388.5 49a9 9 0 0 0-2.5 18Z"
              stroke="#22D3EE"
              strokeWidth="2"
              fill="rgba(34,211,238,0.14)"
            />
          </motion.g>

          {/* Floating Code Brackets Badge (Bottom Left) */}
          <motion.g
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          >
            <rect
              x="44"
              y="328"
              width="124"
              height="48"
              rx="14"
              fill="#110C2E"
              stroke="rgba(168,85,247,0.45)"
              strokeWidth="1.5"
            />
            <text
              x="64"
              y="357"
              fill="#C084FC"
              fontSize="16"
              fontWeight="bold"
              fontFamily="monospace"
            >
              {'</> Hive'}
            </text>
          </motion.g>

          {/* Rotating Gear Accent (Top Left) */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '108px', originY: '54px' }}
          >
            <circle
              cx="108"
              cy="54"
              r="18"
              stroke="rgba(129,140,248,0.5)"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <circle cx="108" cy="54" r="7" fill="url(#cyanIndigo)" fillOpacity="0.85" />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
};
