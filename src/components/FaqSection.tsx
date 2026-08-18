import React, { useState } from 'react';
import { FREQUENT_QUESTIONS, BUSINESS_INFO } from '../data/businessData';
import { HelpCircle, ChevronDown, ChevronUp, Phone, ShieldCheck } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-20 bg-[#070b14] border-t border-white/10 overflow-hidden">
      
      {/* Metallic pipe accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-[#F27D26]" />
            Homeowner Answers
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase italic">
            Frequently Asked Questions
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            Common questions regarding our 24/7 service, pricing transparency, and Rancho Cucamonga coverage.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FREQUENT_QUESTIONS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-xl glass-card border border-white/10 hover:border-white/20 overflow-hidden transition-all text-left"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-white">
                    {item.q}
                  </span>
                  <div className={`w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 transition-colors ${
                    isOpen ? 'bg-[#F27D26] text-[#070b14]' : 'bg-white/5 text-slate-400 border border-white/10'
                  }`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-slate-300 text-sm leading-relaxed border-t border-white/10 animate-in fade-in duration-200">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
