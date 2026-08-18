import React from 'react';
import { Logo } from './Logo';
import { BUSINESS_INFO, SERVICES } from '../data/businessData';
import { Phone, MapPin, Clock, Star, ShieldAlert, ArrowUp, Compass, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#05080f] text-slate-400 border-t border-white/10 pt-16 pb-14 overflow-hidden text-left">
      
      {/* Top Chrome Accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Contact Info (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Logo size="md" />
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Professional 24/7 residential and emergency plumbing services in Rancho Cucamonga, CA. Dedicated to fast response, clear communication, and dependable craftsmanship.
            </p>

            <div className="space-y-3 text-xs">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center gap-3 text-white hover:text-[#F27D26] transition-colors font-bold text-sm"
              >
                <div className="w-8 h-8 rounded-sm bg-[#F27D26]/20 border border-[#F27D26]/40 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#F27D26]" />
                </div>
                <span>{BUSINESS_INFO.phoneDisplay} (24/7 Hotline)</span>
              </a>

              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-8 h-8 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-[#38bdf8]" />
                </div>
                <div className="leading-tight">
                  <p>{BUSINESS_INFO.address}</p>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">Plus Code: {BUSINESS_INFO.plusCode}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-8 h-8 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-emerald-400" />
                </div>
                <span>Open 24 Hours / 7 Days a Week</span>
              </div>
            </div>

            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-2 p-2.5 rounded-sm bg-white/5 border border-white/10 text-xs">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-bold">{BUSINESS_INFO.rating}</span>
              </div>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">{BUSINESS_INFO.reviewCount} Google Reviews</span>
            </div>
          </div>

          {/* Col 2: Plumbing Services (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              Plumbing Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#F27D26]" />
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Home', href: '#hero' },
                { name: 'Emergency 24/7', href: '#emergency' },
                { name: 'Services Catalog', href: '#services' },
                { name: 'How We Work', href: '#process' },
                { name: 'Why Choose Us', href: '#why-us' },
                { name: 'Customer Reviews', href: '#reviews' },
                { name: 'Project Gallery', href: '#gallery' },
                { name: 'Service Area Map', href: '#location' },
                { name: 'About Us', href: '#about' },
                { name: 'Contact & Estimate', href: '#contact' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Service Areas & Immediate Dispatch (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              Service Area
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {BUSINESS_INFO.primaryServiceAreas.map((area) => (
                <span
                  key={area}
                  className="px-2 py-1 rounded-sm bg-white/5 border border-white/10 text-slate-300"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="p-4 rounded-xl glass-card space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <ShieldAlert className="w-4 h-4 text-[#F27D26]" />
                Emergency Hotline
              </div>
              <p className="text-[11px] text-slate-400">
                Call anytime for rapid dispatch to your home.
              </p>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full py-2.5 px-3 rounded-sm bg-[#F27D26] hover:bg-[#ff8e3d] text-[#070b14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all orange-glow"
              >
                <Phone className="w-3.5 h-3.5 text-[#070b14]" />
                <span>+1 909-623-0033</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Immersive UI Certified Quality & Metallic Pipe Accent */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <p>© {new Date().getFullYear()} USA PLUMBING SERVICE. ALL RIGHTS RESERVED.</p>
            <span>•</span>
            <p>12729 Jessie Ct, Rancho Cucamonga, CA 91739</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Quality</span>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-[#F27D26] rounded-xs" />
                <div className="w-1.5 h-1.5 bg-[#F27D26] rounded-xs" />
                <div className="w-1.5 h-1.5 bg-[#F27D26] rounded-xs" />
                <div className="w-1.5 h-1.5 bg-slate-700 rounded-xs" />
                <div className="w-1.5 h-1.5 bg-slate-700 rounded-xs" />
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#F27D26]" />
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Metallic Pipe Accent */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] metallic-pipe" />
    </footer>
  );
};
