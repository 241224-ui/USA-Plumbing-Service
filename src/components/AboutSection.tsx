import React from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { Phone, ShieldCheck, HeartHandshake, CheckCircle2, Clock, Users, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenEmergency: () => void;
  onOpenEstimate: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenEmergency,
  onOpenEstimate
}) => {
  return (
    <section id="about" className="relative py-24 bg-[#070b14] border-t border-white/10 overflow-hidden">
      
      {/* Metallic pipe accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Showcase with Craftsmanship Detail */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl">
              <img
                src="/src/assets/images/plumber_work_detail_1787026626213.jpg"
                alt="USA Plumbing Service craftsman fitting plumbing pipes"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter brightness-95"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-80" />

              {/* Floating Trust Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl glass-card border border-white/20 backdrop-blur-xl shadow-2xl space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#F27D26]" />
                    <span className="font-display font-bold text-sm text-white">
                      Dedicated Local Plumbers
                    </span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-bold">24/7 Active</span>
                </div>
                <p className="text-xs text-slate-300">
                  Serving Rancho Cucamonga homeowners with straightforward pricing, clean workspace protection, and honest communication.
                </p>
              </div>
            </div>

            {/* Subtle background glow */}
            <div className="absolute -bottom-6 -left-6 w-72 h-72 rounded-full bg-[#F27D26]/10 blur-[100px] pointer-events-none -z-1" />
          </div>

          {/* Right Column: About Philosophy & Commitments */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
              <Users className="w-3.5 h-3.5 text-[#F27D26]" />
              Our Community Focus
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight uppercase italic">
              About USA Plumbing Service
            </h2>

            {/* Core Brand Quote */}
            <blockquote className="p-4 rounded-xl glass-card border-l-4 border-[#F27D26] text-slate-100 text-base sm:text-lg font-semibold italic">
              "Professional enough to trust with your home, local enough to care about the people inside it."
            </blockquote>

            <p className="text-slate-300 text-base leading-relaxed">
              At USA Plumbing Service, our focus is centered on responsiveness, quality craftsmanship, and dependable customer service. We know that a plumbing crisis can be disruptive and stressful—which is why we operate 24 hours a day, 7 days a week, ready to assist whenever an emergency occurs.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              Whether you need urgent midnight leak containment, main drain snaking, or a scheduled water heater installation, our team provides clear evaluations, transparent explanations, and dedicated follow-up to ensure long-term peace of mind.
            </p>

            {/* Key Service Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { title: 'Always 24/7 Available', desc: 'No answering machine runarounds when emergencies strike.' },
                { title: 'Clear Explanations', desc: 'We inspect the issue thoroughly and walk you through solutions.' },
                { title: 'Clean Home Care', desc: 'We treat your floors and fixtures with respect and clean up fully.' },
                { title: 'Customer Follow-Up', desc: 'Checking back to verify your plumbing runs without issue.' }
              ].map((val, idx) => (
                <div key={idx} className="p-3.5 rounded-xl glass-card border border-white/10 space-y-1">
                  <div className="flex items-center gap-2 font-display font-bold text-sm text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 pl-6 leading-normal">{val.desc}</p>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-white/10">
              <a
                id="about-call-direct"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full sm:w-auto py-3.5 px-6 rounded-sm bg-[#F27D26] text-[#070b14] font-black text-xs uppercase tracking-widest orange-glow hover:bg-orange-400 flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-[#070b14]" />
                <span>Call +1 909-623-0033</span>
              </a>

              <button
                onClick={onOpenEstimate}
                className="w-full sm:w-auto py-3.5 px-6 rounded-sm bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-xs uppercase tracking-wider border border-white/10 flex items-center justify-center gap-2 transition-colors"
              >
                <span>Request Free Estimate</span>
                <ArrowRight className="w-4 h-4 text-[#F27D26]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
