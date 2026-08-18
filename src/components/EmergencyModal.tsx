import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { ShieldAlert, Phone, X, AlertTriangle, CheckCircle2, Clock, MapPin, Send } from 'lucide-react';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [emergencyType, setEmergencyType] = useState('Burst Pipe / Active Leak');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-xl glass-card border border-[#F27D26]/50 p-6 sm:p-8 shadow-[0_0_60px_rgba(242,125,38,0.25)] text-left space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Top Orange Warning Strip */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#F27D26]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-sm bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-colors"
          aria-label="Close emergency modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-sm bg-[#F27D26] text-[#070b14] flex items-center justify-center orange-glow flex-shrink-0">
            <ShieldAlert className="w-6 h-6 animate-pulse text-[#070b14]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F27D26] animate-ping" />
              <span className="text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
                24/7 PRIORITY DISPATCH
              </span>
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              Emergency Plumbing Hotline
            </h3>
          </div>
        </div>

        {/* Direct Call Recommendation Box */}
        <div className="p-5 rounded-lg bg-[#070b14] border border-[#F27D26]/40 space-y-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-400">For fastest emergency response, call immediately:</p>
              <div className="font-display font-black text-2xl text-white tracking-tight">
                {BUSINESS_INFO.phoneDisplay}
              </div>
            </div>

            <a
              id="emergency-modal-direct-call"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="py-3 px-5 rounded-sm bg-[#F27D26] text-[#070b14] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 orange-glow hover:bg-orange-400 active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4 text-[#070b14] animate-bounce" />
              <span>CALL NOW</span>
            </a>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-lg bg-emerald-950/60 border border-emerald-800 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="font-display font-black text-xl text-white uppercase">
              Emergency Dispatch Alert Received
            </h4>
            <p className="text-xs text-slate-300">
              Our on-call technician is reviewing your address at <strong className="text-white">{address || 'Rancho Cucamonga'}</strong> and will ring <strong className="text-white">{phone}</strong> within minutes.
            </p>
            <button
              onClick={onClose}
              className="mt-2 py-2 px-6 rounded-sm bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          /* Quick Intake Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Or send an instant priority dispatch notification:
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">Your Phone Number</label>
              <input
                type="tel"
                required
                placeholder="(909) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#F27D26]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">Street Address / Area</label>
              <input
                type="text"
                required
                placeholder="e.g. 12729 Jessie Ct, Rancho Cucamonga"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#F27D26]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">Emergency Type</label>
              <select
                value={emergencyType}
                onChange={(e) => setEmergencyType(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-[#070b14] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F27D26]"
              >
                <option value="Burst Pipe / Active Leak">Burst Pipe / Active Indoor Flooding</option>
                <option value="Main Sewer Line Backup">Main Sewer Line Overflow</option>
                <option value="Water Heater Rupture">Water Heater Rupture / Gas Shutoff</option>
                <option value="Total House Clog">Total House Drain Stoppage</option>
              </select>
            </div>

            <button
              id="emergency-modal-submit-btn"
              type="submit"
              className="w-full py-3.5 px-4 rounded-sm bg-[#F27D26] hover:bg-orange-400 text-[#070b14] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 orange-glow transition-all"
            >
              <Send className="w-4 h-4 text-[#070b14]" />
              <span>Send Priority Dispatch Alert</span>
            </button>
          </form>
        )}

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/10">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
            12729 Jessie Ct, Rancho Cucamonga
          </span>
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            24/7 Live
          </span>
        </div>

      </div>
    </div>
  );
};
