import React from 'react';

interface PipeDividerProps {
  label?: string;
  withValve?: boolean;
  withDroplet?: boolean;
  className?: string;
}

export const PipeDivider: React.FC<PipeDividerProps> = ({
  label,
  withValve = true,
  withDroplet = true,
  className = ''
}) => {
  return (
    <div className={`relative w-full py-8 flex items-center justify-center overflow-hidden ${className}`}>
      {/* Chrome Pipe Line with Inner Metallic Gradient */}
      <div className="absolute left-0 right-0 h-[2px] metallic-pipe opacity-40 blur-[0.5px]" />

      {/* Center Pipe Fitting / Pressure Gauge / Valve Junction */}
      <div className="relative z-10 flex items-center gap-3 px-6 py-2 rounded-sm bg-[#070b14] border border-white/10 shadow-2xl backdrop-blur-md">
        {withValve && (
          <div className="relative w-5 h-5 flex items-center justify-center">
            {/* Orange Pressure Valve Wheel */}
            <div className="w-4 h-4 rounded-full border-2 border-[#F27D26] flex items-center justify-center shadow-[0_0_10px_rgba(242,125,38,0.5)]">
              <div className="w-1 h-1 rounded-full bg-white" />
              <div className="absolute w-3.5 h-0.5 bg-[#F27D26]" />
              <div className="absolute w-0.5 h-3.5 bg-[#F27D26]" />
            </div>
          </div>
        )}

        {label && (
          <span className="font-display font-bold text-[11px] uppercase tracking-[0.25em] text-slate-300">
            {label}
          </span>
        )}

        {/* Status indicator */}
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">24/7 Flow</span>
        </div>
      </div>
    </div>
  );
};
