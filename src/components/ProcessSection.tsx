import React, { useState } from 'react';
import { HOW_WE_WORK, BUSINESS_INFO } from '../data/businessData';
import { PhoneCall, ClipboardCheck, Wrench, Smile, ArrowRight, CheckCircle2, Phone } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const getStepIcon = (icon: string) => {
    switch (icon) {
      case 'PhoneCall': return <PhoneCall className="w-6 h-6 text-[#F27D26]" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-6 h-6 text-[#38bdf8]" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-[#F27D26]" />;
      case 'Smile': return <Smile className="w-6 h-6 text-emerald-400" />;
      default: return <Wrench className="w-6 h-6 text-[#F27D26]" />;
    }
  };

  return (
    <section id="process" className="relative py-24 bg-[#070b14] border-t border-white/10 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-[#F27D26]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-[#38bdf8]/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#F27D26]" />
            Straightforward Process
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight uppercase italic">
            How We Work
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            A clear, dependable four-step experience designed to eliminate plumbing stress from your first call to the final follow-up.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          
          {/* Desktop Chrome Connecting Pipe Axis */}
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 -translate-y-8 h-[2px] metallic-pipe opacity-30 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {HOW_WE_WORK.map((item, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <div
                  key={item.step}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`group relative rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer border text-left ${
                    isActive
                      ? 'glass-card border-[#F27D26] shadow-[0_0_30px_rgba(242,125,38,0.25)] scale-[1.02]'
                      : 'glass-card border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Step Marker Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-sm flex items-center justify-center border transition-all ${
                        isActive
                          ? 'bg-[#F27D26]/20 border-[#F27D26] shadow-[0_0_15px_rgba(242,125,38,0.5)]'
                          : 'bg-white/5 border-white/10'
                      }`}>
                        {getStepIcon(item.icon)}
                      </div>
                      
                      <span className={`font-display font-black text-2xl tracking-tighter ${
                        isActive ? 'text-[#F27D26]' : 'text-slate-500'
                      }`}>
                        {item.step}
                      </span>
                    </div>

                    {/* Step indicator dot */}
                    <div className={`w-2.5 h-2.5 rounded-full border transition-all ${
                      isActive
                        ? 'bg-[#F27D26] border-white shadow-[0_0_8px_#F27D26]'
                        : 'bg-white/10 border-white/20'
                    }`} />
                  </div>

                  {/* Title & Core Description */}
                  <div className="space-y-3">
                    <h3 className="font-display font-black text-xl text-white group-hover:text-[#F27D26] transition-colors uppercase">
                      {item.title}
                    </h3>
                    <p className="text-slate-300 text-sm font-medium leading-relaxed">
                      {item.description}
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed pt-2 border-t border-white/10">
                      {item.detail}
                    </p>
                  </div>

                  {/* Step status footer */}
                  <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-mono">Stage {item.step}/04</span>
                    <span className={`font-semibold flex items-center gap-1 ${
                      isActive ? 'text-[#F27D26]' : 'text-slate-400'
                    }`}>
                      {isActive ? 'Current View' : 'Click to View'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dispatch Callout Box */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 sm:p-5 rounded-xl glass-card">
            <span className="text-sm text-slate-300 font-medium">
              Ready to begin at Step 01? Our Rancho Cucamonga line is open now.
            </span>
            <a
              id="process-call-now-btn"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="py-2.5 px-5 rounded-sm bg-[#F27D26] text-[#070b14] font-black text-xs uppercase tracking-widest orange-glow hover:bg-orange-400 transition-all whitespace-nowrap flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#070b14]" />
              <span>Call +1 909-623-0033</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
