import React, { useState } from 'react';
import { PipeBackgroundCanvas } from './PipeBackgroundCanvas';
import { BUSINESS_INFO } from '../data/businessData';
import { Phone, ShieldAlert, Clock, MapPin, Star, ArrowRight, CheckCircle2, Wrench, Sparkles, Droplets } from 'lucide-react';

interface HeroProps {
  onOpenEmergency: () => void;
  onOpenEstimate: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEmergency, onOpenEstimate }) => {
  const [quickServiceSelected, setQuickServiceSelected] = useState('Burst Pipe / Active Leak');

  return (
    <section
      id="hero"
      className="relative min-h-[94vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#070b14]"
    >
      {/* Background Layer 1: Radial Glows and Image Accent */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/rancho_hero_bg_1787026613659.jpg"
          alt="Rancho Cucamonga plumbing service territory at dusk"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-25 filter brightness-85 contrast-110 scale-105"
        />
        {/* Radial Gradients */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #3b82f6 0%, transparent 40%), radial-gradient(circle at 20% 80%, #F27D26 0%, transparent 40%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/80 to-[#070b14]/70" />
        <div className="absolute top-1/2 left-0 w-full h-[2px] metallic-pipe opacity-20 blur-sm pointer-events-none" />
      </div>

      {/* Background Layer 2: 3D Interactive Chrome Pipes & Flowing Water Canvas */}
      <PipeBackgroundCanvas className="z-1 opacity-70" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Main CTAs */}
          <div className="lg:col-span-7 space-y-7 text-left">
            
            {/* Live Status & 24/7 Indicator */}
            <div className="flex items-center gap-2 mb-2">
              <span className="pulse-dot w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-emerald-400">
                Available 24/7 In Rancho Cucamonga
              </span>
            </div>

            {/* Main Headline with Immersive UI Silver Gradient & Italic Styling */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black leading-[0.92] text-gradient-silver tracking-tighter uppercase italic">
                24/7 Plumbing <br />
                Service You Can <br />
                <span className="text-[#F27D26] not-italic">Count On</span>
              </h1>
              
              {/* Supporting Text */}
              <p className="text-lg sm:text-xl text-slate-400 max-w-2xl font-normal leading-relaxed">
                Professional plumbing service in Rancho Cucamonga and surrounding areas — available day or night when you need us most. Reliable, fast, and local.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              {/* White High-Contrast Call Now Button */}
              <a
                id="hero-call-now-btn"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="bg-white text-[#070b14] px-8 py-4 font-black uppercase tracking-widest rounded-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-3 shadow-xl active:scale-[0.98]"
              >
                <Phone className="w-5 h-5 text-[#070b14]" />
                <span>Call Now</span>
              </a>

              {/* Emergency Service Button */}
              <button
                id="hero-emergency-cta"
                onClick={onOpenEmergency}
                className="bg-[#F27D26] text-[#070b14] px-8 py-4 font-black uppercase tracking-widest rounded-sm orange-glow hover:bg-orange-400 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
              >
                <ShieldAlert className="w-5 h-5 text-[#070b14]" />
                <span>Emergency Service</span>
              </button>

              {/* Get Directions Secondary Button */}
              <a
                id="hero-directions-cta"
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 bg-white/5 text-white px-6 py-4 font-black uppercase tracking-widest rounded-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-xs"
              >
                <MapPin className="w-4 h-4 text-[#F27D26]" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Trust Badges Row */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-sm bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">3.9 ★ Rating</div>
                  <div className="text-xs text-slate-400">18 Google Reviews</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-sm bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#38bdf8]" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">24/7 Rapid</div>
                  <div className="text-xs text-slate-400">Day & Night Service</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="w-7 h-7 rounded-sm bg-[#F27D26]/15 border border-[#F27D26]/30 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-[#F27D26]" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">Rancho Local</div>
                  <div className="text-xs text-slate-400">12729 Jessie Ct</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Immersive Glass-Card Core Services & Review Widget */}
          <div className="lg:col-span-5">
            <div className="glass-card p-8 rounded-xl relative overflow-hidden space-y-6">
              
              {/* Radial Blur Accent */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F27D26]/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                <h3 className="text-[#F27D26] font-black uppercase tracking-widest text-sm mb-4">
                  Our Core Services
                </h3>
              </div>

              {/* Core Services Interactive List */}
              <div className="space-y-3">
                {[
                  {
                    title: 'Leak Repair',
                    desc: 'Detection & fixing of all leaks',
                    val: 'Burst Pipe / Active Leak',
                    icon: <Droplets className="w-5 h-5 text-[#F27D26]" />
                  },
                  {
                    title: 'Drain Cleaning',
                    desc: 'Professional clearing & jetting',
                    val: 'Main Drain Clogged',
                    icon: <Wrench className="w-5 h-5 text-[#F27D26]" />
                  },
                  {
                    title: 'Emergency Fix',
                    desc: 'Immediate response specialized',
                    val: 'Water Heater Failure',
                    icon: <ShieldAlert className="w-5 h-5 text-[#F27D26]" />
                  }
                ].map((item) => (
                  <div
                    key={item.title}
                    onClick={() => setQuickServiceSelected(item.val)}
                    className={`flex items-center gap-4 p-3 rounded-lg border transition-all cursor-pointer ${
                      quickServiceSelected === item.val
                        ? 'bg-white/10 border-[#F27D26]/60 shadow-[0_0_15px_rgba(242,125,38,0.2)]'
                        : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-lg bg-white/5 flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold uppercase text-sm text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                    <CheckCircle2 className={`w-4 h-4 ${
                      quickServiceSelected === item.val ? 'text-[#F27D26]' : 'text-slate-600'
                    }`} />
                  </div>
                ))}
              </div>

              {/* Quick Action in Card */}
              <div className="pt-2">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="w-full py-3 px-4 rounded-sm bg-[#F27D26] hover:bg-[#ff8e3d] text-[#070b14] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 orange-glow transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call +1 909-623-0033 For {quickServiceSelected.split('/')[0]}</span>
                </a>
              </div>

              {/* Card Footer: 3.9 Rating & Location */}
              <div className="mt-4 pt-6 border-t border-white/10 flex justify-between items-end">
                <div>
                  <span className="text-3xl font-black block text-white">3.9 ★</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                    18 Google Reviews
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold uppercase block text-slate-300">Property Location</span>
                  <span className="text-[10px] text-slate-400 block uppercase font-mono">Rancho Cucamonga, CA</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
