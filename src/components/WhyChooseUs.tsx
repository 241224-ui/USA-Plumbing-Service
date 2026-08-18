import React from 'react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data/businessData';
import { Clock, MapPin, MessageSquare, ShieldCheck, Zap, HeartHandshake, CheckCircle2, Phone } from 'lucide-react';

interface WhyChooseUsProps {
  onOpenEmergency: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenEmergency }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="w-6 h-6 text-[#F27D26]" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-[#38bdf8]" />;
      case 'MessageSquare': return <MessageSquare className="w-6 h-6 text-amber-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#F27D26]" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-[#38bdf8]" />;
      default: return <CheckCircle2 className="w-6 h-6 text-[#F27D26]" />;
    }
  };

  return (
    <section id="why-us" className="relative py-24 bg-[#070b14] overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-[#F27D26]/10 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#F27D26]" />
            Local Trust & Standards
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight uppercase italic">
            Why Choose USA Plumbing Service
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            Built on responsive 24/7 service, direct technician communication, and honest local craftsmanship in Rancho Cucamonga.
          </p>
        </div>

        {/* 6 Trust Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-xl glass-card border border-white/10 hover:border-[#F27D26]/60 p-7 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] text-left"
            >
              {/* Top Accent & Icon */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center">
                  {getIcon(item.icon)}
                </div>
                
                <span className="text-[10px] font-mono font-bold text-[#F27D26] uppercase tracking-widest px-2.5 py-1 rounded-sm bg-[#F27D26]/10 border border-[#F27D26]/30">
                  {item.badge}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-display font-black text-xl text-white uppercase">
                  {item.title}
                </h3>
                <div className="text-xs text-[#38bdf8] font-bold uppercase mt-0.5 tracking-wider">
                  {item.subtitle}
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-300 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Live Hotline Trust Bar */}
        <div className="mt-14 p-8 rounded-xl glass-card border border-white/10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F27D26]">
              LOCAL RANCHO CUCAMONGA PLUMBERS ON CALL
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              Need immediate assistance or have a question?
            </h3>
            <p className="text-sm text-slate-400">
              We respond 24 hours a day at 12729 Jessie Ct, Rancho Cucamonga.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              id="why-us-call-btn"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="py-3.5 px-6 rounded-sm bg-[#F27D26] text-[#070b14] font-black text-sm uppercase tracking-widest orange-glow hover:bg-orange-400 flex items-center gap-2.5 shadow-xl transition-all whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#070b14]" />
              <span>Call +1 909-623-0033</span>
            </a>

            <button
              onClick={onOpenEmergency}
              className="py-3.5 px-6 rounded-sm bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors whitespace-nowrap"
            >
              24/7 Emergency Dispatch
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
