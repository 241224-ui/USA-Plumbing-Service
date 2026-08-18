import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'white' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  iconOnly = false,
  size = 'md',
  variant = 'full'
}) => {
  const sizeMap = {
    sm: { icon: 32, fontUSA: 'text-lg', fontSub: 'text-[9px]' },
    md: { icon: 42, fontUSA: 'text-2xl', fontSub: 'text-[11px]' },
    lg: { icon: 54, fontUSA: 'text-3xl', fontSub: 'text-xs' },
    xl: { icon: 68, fontUSA: 'text-4xl', fontSub: 'text-sm' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Precision Brand Icon: Chrome Pipe + Orange Heavy-Duty Wrench Silhouette + Water Droplet & Shield */}
      <div 
        className="relative flex-shrink-0 flex items-center justify-center rounded-xl p-1.5 transition-transform duration-300 hover:scale-105"
        style={{ width: currentSize.icon + 10, height: currentSize.icon + 10 }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Metallic Chrome Gradient */}
            <linearGradient id="chromeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="35%" stopColor="#cbd5e1" />
              <stop offset="70%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            {/* Modern Plumbing Orange Tool Gradient */}
            <linearGradient id="toolOrange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff8e3d" />
              <stop offset="60%" stopColor="#F27D26" />
              <stop offset="100%" stopColor="#d86510" />
            </linearGradient>

            {/* Deep Water Blue Accent */}
            <linearGradient id="waterBlue" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>

            {/* Shield Background Gradient */}
            <linearGradient id="shieldBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0d1527" />
              <stop offset="100%" stopColor="#070b14" />
            </linearGradient>
          </defs>

          {/* Hexagonal / Shield Geometric Frame with Chrome Edge */}
          <polygon
            points="50,4 92,26 92,74 50,96 8,74 8,26"
            fill="url(#shieldBg)"
            stroke="url(#chromeMetal)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Inner Geometric Shield Accent */}
          <polygon
            points="50,11 85,30 85,70 50,89 15,70 15,30"
            fill="none"
            stroke="rgba(242, 125, 38, 0.3)"
            strokeWidth="1.5"
          />

          {/* Chrome Pipe Intersection / Manifold Cross */}
          <path
            d="M 28 50 L 72 50"
            stroke="url(#chromeMetal)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 50 28 L 50 72"
            stroke="url(#chromeMetal)"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Heavy-Duty Orange Tool Wrench Jaw & Handle Angle */}
          <path
            d="M 32 30 L 68 66"
            stroke="url(#toolOrange)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          
          {/* Upper Adjustable Wrench Jaw Head */}
          <path
            d="M 24 22 C 24 16, 42 16, 46 22 L 40 32 L 26 28 Z"
            fill="url(#toolOrange)"
          />
          {/* Lower Hook Jaw Tooth with Chrome Detail */}
          <rect
            x="40"
            y="20"
            width="6"
            height="10"
            rx="1.5"
            fill="url(#chromeMetal)"
          />

          {/* Central Water Droplet with High-Gloss Glint */}
          <path
            d="M 50 36 C 50 36, 62 52, 62 60 C 62 67 56.6 72 50 72 C 43.4 72 38 67 38 60 C 38 52 50 36 50 36 Z"
            fill="url(#waterBlue)"
            opacity="0.95"
          />
          <path
            d="M 46 54 C 46 49, 50 44, 50 44 C 50 44, 48 51, 48 56 C 48 58, 47 60, 45 61 C 45.7 58.5 46 56 46 54 Z"
            fill="#ffffff"
            opacity="0.8"
          />

          {/* USA Accent Dot */}
          <circle cx="50" cy="81" r="3" fill="#F27D26" />
        </svg>
      </div>

      {/* Modern Wordmark */}
      {!iconOnly && (
        <div className="flex flex-col tracking-tight leading-tight">
          <div className="flex items-center gap-1.5">
            <span className={`font-display font-black ${currentSize.fontUSA} tracking-tighter ${
              variant === 'white' ? 'text-white' : 'text-white'
            }`}>
              USA
            </span>
          </div>
          <span className={`font-display font-bold ${currentSize.fontSub} uppercase tracking-[0.2em] text-[#F27D26]`}>
            PLUMBING SERVICE
          </span>
        </div>
      )}
    </div>
  );
};
