import React from 'react';
import {
  Recycle,
  MapPin,
  MessageSquare,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  AlertTriangle,
  Wand2,
  GitBranch,
  Copy,
} from 'lucide-react';

interface ProjectCustomPreviewProps {
  variant: 'emerald-recycle' | 'indigo-dashboard' | 'vscode-hive-guard';
  title: string;
  compact?: boolean;
}

export const ProjectCustomPreview: React.FC<ProjectCustomPreviewProps> = ({
  variant,
  title,
  compact = false,
}) => {
  if (variant === 'vscode-hive-guard') {
    return (
      <div
        dir="ltr"
        style={{ direction: 'ltr' }}
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061325] via-[#08091f] to-[#120829] ${
          compact ? 'p-4' : 'p-6 sm:p-8'
        }`}
      >
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #818cf8, transparent 70%)' }}
        />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="text-[11px] font-bold tracking-wide text-cyan-200">
              HIVE SCHEMA MAP
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
            <Copy className="h-2.5 w-2.5" />
            Next ID: 4
          </span>
        </div>

        {/* Mock VS Code Split: Schema Map + Diagnostics */}
        <div className="relative z-10 my-auto grid grid-cols-12 gap-2.5 py-3">
          {/* Sidebar Explorer */}
          <div className="col-span-5 rounded-xl border border-white/10 bg-[#0b1022]/90 p-2.5 backdrop-blur-md">
            <div className="mb-1.5 flex items-center justify-between text-[9px] font-semibold text-slate-400 uppercase">
              <span>Models (3)</span>
              <span className="text-rose-400">2 issues</span>
            </div>
            <div className="space-y-1.5 text-[10px] font-mono">
              <div className="flex items-center justify-between rounded bg-white/[0.04] px-1.5 py-1 text-slate-200">
                <span className="truncate">UserModel</span>
                <span className="text-cyan-300">#0</span>
              </div>
              <div className="flex items-center justify-between rounded border border-rose-400/30 bg-rose-500/10 px-1.5 py-1 text-rose-200">
                <span className="truncate">OrderModel</span>
                <span className="text-rose-300">#1!</span>
              </div>
              <div className="flex items-center justify-between rounded border border-amber-400/25 bg-amber-500/10 px-1.5 py-1 text-amber-200">
                <span className="truncate">CartItem</span>
                <span className="text-amber-300">HEAD</span>
              </div>
            </div>
          </div>

          {/* Editor Code + Quick Fix */}
          <div className="col-span-7 flex flex-col justify-between rounded-xl border border-white/10 bg-[#090d1b]/95 p-2.5 font-mono text-[10px] backdrop-blur-md">
            <div className="space-y-1">
              <p className="text-slate-400">
                <span className="text-cyan-400">@HiveType</span>(typeId:{' '}
                <span className="underline decoration-rose-500 decoration-wavy text-rose-300">1</span>)
              </p>
              <p className="text-indigo-200">class OrderModel {'{'}</p>
              <p className="ps-2 text-slate-300">
                <span className="text-purple-300">@HiveField</span>(0) final String id;
              </p>
            </div>

            <div className="mt-2 space-y-1">
              <div className="flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-500/15 px-2 py-1 text-[9px] font-sans font-semibold text-cyan-200">
                <Wand2 className="h-3 w-3 shrink-0 text-cyan-300" />
                <span className="truncate">Quick Fix: Use typeId 4</span>
              </div>
              {!compact && (
                <div className="flex items-center gap-1.5 rounded-md border border-amber-400/30 bg-amber-500/10 px-2 py-1 text-[9px] font-sans text-amber-200">
                  <AlertTriangle className="h-3 w-3 shrink-0 text-amber-300" />
                  <span className="truncate">Git HEAD: @HiveField(2) modified</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
          <span className="font-semibold text-slate-200">{title}</span>
          <span className="inline-flex items-center gap-1 text-cyan-300">
            <GitBranch className="h-3 w-3" />
            {compact ? 'VS Code · v0.1.0' : 'Preview Slot: resources/preview.png'}
          </span>
        </div>
      </div>
    );
  }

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
