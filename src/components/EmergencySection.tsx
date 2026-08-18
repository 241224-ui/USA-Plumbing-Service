import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { Phone, ShieldAlert, AlertTriangle, Clock, Zap, CheckCircle2, Droplet, ArrowRight } from 'lucide-react';

interface EmergencySectionProps {
  onOpenEmergency: () => void;
}

export const EmergencySection: React.FC<EmergencySectionProps> = ({ onOpenEmergency }) => {
  const [selectedEmergency, setSelectedEmergency] = useState<string | null>(null);

  const emergencyScenarios = [
    { title: "Burst Pipe or Flooding", icon: "Droplets", note: "Turn off main water shutoff valve immediately near front exterior or meter." },
    { title: "Complete Sewer Line Backup", icon: "AlertTriangle", note: "Do not run any toilets or sinks to avoid structural overflow." },
    { title: "Leaking Water Heater Tank", icon: "Flame", note: "Shut off cold water inlet valve on top of heater and switch off circuit/gas." },
    { title: "Clogged Primary Toilet", icon: "ShieldAlert", note: "Turn chrome oval shut-off valve behind toilet clockwise until snug." }
  ];

  return (
    <section id="emergency" className="relative py-20 bg-[#070b14] border-y border-white/10 overflow-hidden">
      {/* Background orange glow pulses */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#F27D26]/10 blur-[150px] rounded-full pointer-events-none" />
      
      {/* Water ripple subtle background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Urgent Emergency Hero Card with Immersive UI Glass-Card Styling */}
        <div className="relative rounded-2xl glass-card p-8 sm:p-12 shadow-[0_0_50px_rgba(242,125,38,0.15)] overflow-hidden">
          
          {/* Top chrome pipe indicator */}
          <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-80" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: Pulsing Orange Emergency Beacon & Urgency Details */}
            <div className="lg:col-span-8 space-y-6 text-left">
              
              {/* Emergency Badge with Pulsing Ring */}
              <div className="inline-flex items-center gap-3">
                <div className="relative flex items-center justify-center">
                  <span className="pulse-dot absolute w-8 h-8 rounded-full bg-[#F27D26]/40" />
                  <div className="relative w-7 h-7 rounded-sm bg-[#F27D26] flex items-center justify-center orange-glow">
                    <ShieldAlert className="w-4 h-4 text-[#070b14]" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-extrabold text-xs uppercase tracking-widest text-[#F27D26]">
                    24/7 Emergency Plumbing
                  </span>
                  <span className="text-xs text-slate-400">Rancho Cucamonga & Surrounding Inland Empire</span>
                </div>
              </div>

              {/* Major Emergency Headline */}
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight uppercase italic">
                Plumbing Emergency? <br />
                <span className="text-[#F27D26] not-italic">
                  We're Ready 24/7.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-400 max-w-2xl font-normal leading-relaxed">
                Water damage multiplies every minute. Our local Rancho Cucamonga emergency plumbing technicians are on standby with equipped vehicles to isolate leaks, clear severe backups, and restore your home's water safety.
              </p>

              {/* 4 Critical Emergency Checkpoints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {emergencyScenarios.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedEmergency(selectedEmergency === item.title ? null : item.title)}
                    className="p-3.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#F27D26]/50 transition-all cursor-pointer group text-left"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-200 group-hover:text-[#F27D26]">
                      <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                        {item.title}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">Tip</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 pl-3.5 leading-snug">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Large Click-to-Call Emergency Action Module */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 sm:p-8 rounded-xl bg-black/40 border border-white/10 shadow-2xl text-center space-y-5">
              
              {/* Glowing Phone Icon with Animated Ring */}
              <div className="relative my-2">
                <span className="pulse-dot absolute inset-0 rounded-full bg-[#F27D26]/30" />
                <div className="relative w-16 h-16 rounded-sm bg-[#F27D26] flex items-center justify-center orange-glow">
                  <Phone className="w-8 h-8 text-[#070b14]" />
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#F27D26]">
                  DIRECT 24-HOUR HOTLINE
                </span>
                <div className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  CALL NOW
                </div>
              </div>

              {/* Direct Click-to-Call Link */}
              <a
                id="emergency-section-phone-btn"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full py-4 px-6 rounded-sm bg-[#F27D26] text-[#070b14] font-display font-black text-base uppercase tracking-widest orange-glow hover:bg-orange-400 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
              >
                <Phone className="w-5 h-5 text-[#070b14]" />
                <span>+1 909-623-0033</span>
              </a>

              <button
                id="emergency-section-dispatch-btn"
                onClick={onOpenEmergency}
                className="w-full py-3 px-4 rounded-sm bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <span>Instant Dispatch Intake</span>
                <ArrowRight className="w-4 h-4 text-[#F27D26]" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Immediate answer • No automated phone maze</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
