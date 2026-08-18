import React, { useState } from 'react';
import { SERVICES, BUSINESS_INFO } from '../data/businessData';
import { ServiceItem } from '../types';
import {
  Flame,
  RotateCw,
  Droplets,
  Wrench,
  Zap,
  CheckCircle,
  Sliders,
  ShieldAlert,
  Search,
  Home,
  ArrowRight,
  Phone,
  X,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenEmergency: () => void;
  onOpenEstimate: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenEmergency,
  onOpenEstimate
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const categories = ['All', 'Emergency', 'Drains & Pipes', 'Fixtures & Heaters', 'Maintenance'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-6 h-6 text-[#F27D26]" />;
      case 'RotateCw': return <RotateCw className="w-6 h-6 text-[#38bdf8]" />;
      case 'Droplets': return <Droplets className="w-6 h-6 text-[#38bdf8]" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-[#F27D26]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-400" />;
      case 'CheckCircle': return <CheckCircle className="w-6 h-6 text-emerald-400" />;
      case 'Sliders': return <Sliders className="w-6 h-6 text-[#F27D26]" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-[#F27D26]" />;
      case 'Search': return <Search className="w-6 h-6 text-[#38bdf8]" />;
      case 'Home': return <Home className="w-6 h-6 text-slate-300" />;
      default: return <Wrench className="w-6 h-6 text-[#F27D26]" />;
    }
  };

  return (
    <section id="services" className="relative py-24 bg-[#070b14] overflow-hidden">
      
      {/* Decorative Chrome Pipe Network in background */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-[#F27D26]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 rounded-full bg-[#38bdf8]/10 blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#F27D26]" />
            Full-Service Residential Solutions
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight uppercase italic">
            Complete Plumbing Services For <br className="hidden sm:inline" />
            <span className="text-[#F27D26] not-italic">
              Rancho Cucamonga Homes
            </span>
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg">
            From active leak isolation to full water heater retrofits, our certified technicians bring heavy-duty equipment and transparent communication to every job.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#F27D26] text-[#070b14] orange-glow'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Flowing Pipe Grid with Immersive UI Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-xl glass-card border border-white/10 hover:border-[#F27D26]/60 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-5px_rgba(0,0,0,0.8),0_0_20px_rgba(242,125,38,0.15)] overflow-hidden text-left"
            >
              {/* Top subtle metallic accent */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] metallic-pipe opacity-20 group-hover:opacity-80 transition-opacity" />

              <div className="space-y-4">
                {/* Service Header: Icon + Category Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 group-hover:border-[#F27D26]/50 flex items-center justify-center transition-colors">
                    {getServiceIcon(service.iconName)}
                  </div>
                  
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm border ${
                    service.urgencyLevel === 'Immediate'
                      ? 'bg-[#F27D26]/10 border-[#F27D26]/40 text-[#F27D26]'
                      : service.urgencyLevel === 'High'
                      ? 'bg-amber-950/60 border-amber-800/60 text-amber-300'
                      : 'bg-white/5 border-white/10 text-slate-400'
                  }`}>
                    {service.responseTime}
                  </span>
                </div>

                {/* Title & Short Description */}
                <div>
                  <h3 className="font-display font-black text-xl text-white group-hover:text-[#F27D26] transition-colors uppercase">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Key features preview */}
                <ul className="space-y-1.5 pt-2 border-t border-white/10 text-xs text-slate-300">
                  {service.features.slice(0, 2).map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F27D26] flex-shrink-0" />
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-black uppercase tracking-wider text-slate-200 hover:text-white flex items-center gap-1.5 group/btn"
                >
                  <span>Service Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F27D26] group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="p-2.5 rounded-sm bg-white/5 hover:bg-[#F27D26] text-slate-300 hover:text-[#070b14] transition-all border border-white/10 hover:border-transparent"
                  aria-label={`Call for ${service.title}`}
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}

        </div>

        {/* Bottom Fast Booking Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-xl glass-card flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-display font-black text-lg text-white uppercase">
              Not sure which plumbing service you need?
            </h4>
            <p className="text-sm text-slate-400">
              Speak directly with a technician. We'll diagnose the issue over the phone and dispatch assistance immediately.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              id="services-call-direct"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="py-3 px-5 rounded-sm bg-[#F27D26] text-[#070b14] font-black text-xs uppercase tracking-widest orange-glow hover:bg-orange-400 transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>+1 909-623-0033</span>
            </a>
            <button
              onClick={onOpenEstimate}
              className="py-3 px-4 rounded-sm bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider border border-white/10"
            >
              Get Free Estimate
            </button>
          </div>
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-2xl glass-card p-6 sm:p-8 shadow-2xl space-y-6 text-left max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-2 rounded-sm bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors border border-white/10"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                {getServiceIcon(selectedService.iconName)}
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-[#F27D26] uppercase tracking-wider">
                  {selectedService.category} • {selectedService.responseTime}
                </span>
                <h3 className="font-display font-black text-2xl text-white uppercase">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Full Description */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {selectedService.fullDesc}
            </p>

            {/* Common Issues Solved */}
            <div className="space-y-2">
              <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                Common Issues We Fix
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedService.commonIssues.map((issue, idx) => (
                  <div key={idx} className="p-2.5 rounded-sm bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                    {issue}
                  </div>
                ))}
              </div>
            </div>

            {/* Included Service Features */}
            <div className="space-y-2">
              <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
                What's Included
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} className="p-2.5 rounded-sm bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    {feat}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full sm:w-auto py-3 px-6 rounded-sm bg-[#F27D26] text-[#070b14] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 orange-glow hover:bg-orange-400"
              >
                <Phone className="w-4 h-4 text-[#070b14]" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <button
                onClick={() => {
                  setSelectedService(null);
                  onOpenEstimate();
                }}
                className="w-full sm:w-auto py-3 px-5 rounded-sm bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-xs uppercase tracking-wider border border-white/10"
              >
                Schedule Service Online
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
