import React from 'react';

export const BackgroundBlobs: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Top Left Deep Purple / Violet Blob */}
      <div className="absolute -top-32 -left-32 w-[700px] h-[700px] bg-gradient-to-tr from-purple-700/25 to-violet-600/20 rounded-full blur-[140px] animate-float-slow" />
      
      {/* Center Right Electric Cyan & Blue Blob */}
      <div className="absolute top-1/4 -right-32 w-[600px] h-[600px] bg-gradient-to-bl from-cyan-500/20 to-blue-600/15 rounded-full blur-[160px] animate-float-delayed" />

      {/* Bottom Left Hot Magenta & Fuchsia Blob */}
      <div className="absolute -bottom-40 left-1/5 w-[650px] h-[650px] bg-gradient-to-tr from-fuchsia-600/20 to-pink-600/15 rounded-full blur-[150px] animate-float-slow" style={{ animationDelay: '4s' }} />

      {/* Center Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Subtle Grid & Noise Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_70%,transparent_100%)]" />
    </div>
  );
};

