import React from 'react';
import { Recycle, MapPin, MessageSquare, BookOpen, GraduationCap, LayoutDashboard } from 'lucide-react';

interface ProjectCustomPreviewProps {
  variant: 'emerald-recycle' | 'indigo-dashboard';
  title: string;
  compact?: boolean;
}

export const ProjectCustomPreview: React.FC<ProjectCustomPreviewProps> = ({
  variant,
  title,
  compact = false,
}) => {
  if (variant === 'emerald-recycle') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061816] via-[#0c0a26] to-[#1a0b2e] ${
          compact ? 'p-5' : 'p-8 sm:p-10'
        }`}
      >
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
            <Recycle className="h-3.5 w-3.5" />
            Eco Marketplace
          </span>
          <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-purple-200">
            Grade: Excellent
          </span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center py-4">
          <div className="relative flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.3)]">
              <Recycle className="h-7 w-7" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-200 backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                <span>Nearby Exchange Pins</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-200 backdrop-blur-md">
                <MessageSquare className="h-3.5 w-3.5 text-purple-400" />
                <span>Firebase Real-Time Chat</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
          <span className="font-semibold text-slate-200">{title}</span>
          <span>Google Maps · Firebase</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0b0e2e] via-[#0c0624] to-[#1a0933] ${
        compact ? 'p-5' : 'p-8 sm:p-10'
      }`}
    >
      <div
        className="pointer-events-none absolute -top-12 -left-12 h-48 w-48 rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold text-indigo-200">
          <GraduationCap className="h-3.5 w-3.5" />
          Kuwait Universities
        </span>
        <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-purple-200">
          Flutter Web
        </span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-2 gap-3 py-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-md">
          <BookOpen className="mb-2 h-5 w-5 text-indigo-400" />
          <p className="text-xs font-semibold text-white">Book Store</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Catalog & Checkout</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-md">
          <LayoutDashboard className="mb-2 h-5 w-5 text-purple-400" />
          <p className="text-xs font-semibold text-white">Admin Portal</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Orders & Students</p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
        <span className="font-semibold text-slate-200">{title}</span>
        <span>Responsive Web · Admin UI</span>
      </div>
    </div>
  );
};
