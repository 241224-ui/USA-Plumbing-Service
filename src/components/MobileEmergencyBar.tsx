import React from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { Phone, ShieldAlert, Zap } from 'lucide-react';

interface MobileEmergencyBarProps {
  onOpenEmergency: () => void;
}

export const MobileEmergencyBar: React.FC<MobileEmergencyBarProps> = ({ onOpenEmergency }) => {
  return (
    <div
      id="mobile-emergency-bar"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden p-3 bg-[#070b14]/95 border-t border-[#F27D26]/40 backdrop-blur-xl shadow-[0_-5px_25px_rgba(0,0,0,0.8)]"
    >
      <div className="max-w-md mx-auto flex items-center gap-2">
        {/* Direct Call Button (Dominant) */}
        <a
          id="mobile-persistent-call-btn"
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="flex-1 py-3.5 px-4 rounded-sm bg-[#F27D26] text-[#070b14] font-display font-black text-xs uppercase tracking-widest orange-glow active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4 text-[#070b14] animate-bounce" />
          <span>CALL NOW: (909) 623-0033</span>
        </a>

        {/* Emergency Dispatch Button */}
        <button
          id="mobile-persistent-emergency-btn"
          onClick={onOpenEmergency}
          className="py-3.5 px-3 rounded-sm bg-white/5 border border-white/10 text-slate-100 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-transform whitespace-nowrap"
          aria-label="24/7 Emergency Dispatch"
        >
          <ShieldAlert className="w-4 h-4 text-[#F27D26]" />
          <span>24/7 Dispatch</span>
        </button>
      </div>
    </div>
  );
};
