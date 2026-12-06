import React from 'react';

export const AmbientBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030014]">
      {/* Faint neon grid */}
      <div className="bg-neon-grid absolute inset-0 opacity-80" />

      {/* Radial gradient vignette to fade edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, transparent 0%, rgba(3, 0, 20, 0.55) 65%, #030014 100%)',
        }}
      />

      {/* Ambient animated blobs */}
      <div
        className="animate-blob-slow absolute -top-36 -left-32 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
      />
      <div
        className="animate-blob-reverse absolute top-[22%] -right-40 h-[560px] w-[560px] rounded-full opacity-25 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }}
      />
      <div
        className="animate-blob-slow absolute bottom-[-140px] left-[28%] h-[480px] w-[480px] rounded-full opacity-15 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
      />
    </div>
  );
};
