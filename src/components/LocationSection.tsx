import React from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { MapPin, Navigation, Phone, Clock, ShieldCheck, Compass, ExternalLink, CheckCircle } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="relative py-24 bg-[#070b14] border-t border-white/10 overflow-hidden">
      
      {/* Background metallic pipe accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
            Local Headquarters
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight uppercase italic">
            Local Plumbing Service In <br className="hidden sm:inline" />
            <span className="text-[#F27D26] not-italic">
              Rancho Cucamonga
            </span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            Centrally based on Jessie Court, providing 24/7 rapid dispatch across Rancho Cucamonga and neighboring Inland Empire communities.
          </p>
        </div>

        {/* Location Content: Interactive Map & Business Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Business Location Card & Credentials */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-xl glass-card border border-white/10 shadow-2xl space-y-8 text-left">
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#F27D26]" />
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl text-white uppercase">
                    USA Plumbing Service
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Rancho Cucamonga Dispatch Center</p>
                </div>
              </div>

              {/* Exact Address Details */}
              <div className="p-5 rounded-lg bg-white/5 border border-white/10 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  PHYSICAL ADDRESS
                </div>
                <div className="text-base font-semibold text-white leading-snug">
                  {BUSINESS_INFO.address}
                </div>
                <div className="flex items-center gap-2 text-xs text-[#38bdf8] font-mono pt-1 border-t border-white/10">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Plus Code: {BUSINESS_INFO.plusCode}</span>
                </div>
              </div>

              {/* Operating Hours & Availability */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                  <div className="text-slate-400 font-mono flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    HOURS
                  </div>
                  <div className="font-bold text-white">Open 24 Hours</div>
                  <div className="text-[11px] text-emerald-400 font-medium">7 Days a Week</div>
                </div>

                <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                  <div className="text-slate-400 font-mono flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
                    DISPATCH
                  </div>
                  <div className="font-bold text-white">Rapid Response</div>
                  <div className="text-[11px] text-slate-400">Inland Empire</div>
                </div>
              </div>

              {/* Service Areas Tags */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  PRIMARY SERVICE TERRITORY
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BUSINESS_INFO.primaryServiceAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-xs font-medium text-slate-300 flex items-center gap-1"
                    >
                      <CheckCircle className="w-3 h-3 text-[#F27D26]" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons: Get Directions & Call Now */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-white/10">
              <a
                id="location-directions-btn"
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 py-3.5 px-4 rounded-sm bg-[#F27D26] text-[#070b14] font-black text-xs uppercase tracking-widest orange-glow hover:bg-orange-400 flex items-center justify-center gap-2 transition-all"
              >
                <Navigation className="w-4 h-4 text-[#070b14]" />
                <span>GET DIRECTIONS</span>
              </a>

              <a
                id="location-call-btn"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full sm:flex-1 py-3.5 px-4 rounded-sm bg-white/5 hover:bg-white/10 text-slate-100 font-bold text-xs uppercase tracking-wider border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#F27D26]" />
                <span>CALL NOW</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Embedded Map Simulator with Pinpoint */}
          <div className="lg:col-span-7 relative rounded-xl glass-card border border-white/10 overflow-hidden shadow-2xl min-h-[420px] flex flex-col">
            
            {/* Google Map iframe */}
            <div className="relative flex-1 w-full min-h-[350px] bg-slate-950">
              <iframe
                title="USA Plumbing Service Location Map"
                src="https://maps.google.com/maps?q=12729+Jessie+Ct,+Rancho+Cucamonga,+CA+91739&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 contrast-125 opacity-85"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Custom Pin Card Overlay */}
              <div className="absolute top-4 left-4 p-4 rounded-xl glass-card border border-white/20 shadow-2xl backdrop-blur-md max-w-xs pointer-events-auto text-left">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F27D26] animate-ping" />
                  USA Plumbing Service
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  12729 Jessie Ct, Rancho Cucamonga, CA 91739
                </p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-white/10">
                  <span className="text-emerald-400 font-semibold">● Open 24 Hours</span>
                  <span>3.9 ★ (18 reviews)</span>
                </div>
              </div>
            </div>

            {/* Map Action Bar Footer */}
            <div className="p-4 bg-[#070b14] border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#38bdf8]" />
                <span>GPS: 34.1332° N, 117.5256° W</span>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F27D26] hover:text-white font-bold flex items-center gap-1 transition-colors uppercase text-[11px] tracking-wider"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
