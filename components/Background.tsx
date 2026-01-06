import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-50 bg-black">
      {/* 
        Replicating the attached image style:
        A deep black background with two dominant light sources merging behind the header text.
        Left: Purple/Violet
        Right: Royal Blue
        Positioning: Centered behind the top hero section.
      */}
      
      {/* Primary Purple Glow (Left) */}
      <div 
        className="absolute top-[-15%] left-[5%] w-[55vw] h-[55vw] min-w-[600px] min-h-[600px] rounded-full blur-[130px] opacity-60 mix-blend-screen"
        style={{ background: 'radial-gradient(circle, rgba(126, 34, 206, 0.6) 0%, rgba(0, 0, 0, 0) 70%)' }}
      />
      
      {/* Primary Blue Glow (Right) */}
      <div 
        className="absolute top-[-15%] right-[5%] w-[55vw] h-[55vw] min-w-[600px] min-h-[600px] rounded-full blur-[130px] opacity-60 mix-blend-screen" 
        style={{ background: 'radial-gradient(circle, rgba(29, 78, 216, 0.6) 0%, rgba(0, 0, 0, 0) 70%)' }}
      />

      {/* Center connecting glow to ensure smooth transition behind the main title */}
      <div 
        className="absolute top-[0%] left-1/2 -translate-x-1/2 w-[70vw] h-[40vw] bg-indigo-950/20 rounded-full blur-[100px] mix-blend-screen"
      />

      {/* Subtle Noise Overlay for Texture */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay" style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
      }} />
    </div>
  );
};

export default Background;