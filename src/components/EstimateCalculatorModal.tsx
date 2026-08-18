import React, { useState } from 'react';
import { SERVICES, BUSINESS_INFO } from '../data/businessData';
import { Calculator, X, Check, Phone, ArrowRight, CheckCircle2, DollarSign } from 'lucide-react';

interface EstimateCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EstimateCalculatorModal: React.FC<EstimateCalculatorModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([SERVICES[0].id]);
  const [propertyType, setPropertyType] = useState('Single Family Home');
  const [urgency, setUrgency] = useState('Standard');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [step, setStep] = useState<'calculate' | 'submitted'>('calculate');

  if (!isOpen) return null;

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== id));
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('submitted');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 text-left">
      <div className="relative w-full max-w-2xl rounded-xl glass-card border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Top Warning line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#F27D26]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-sm bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-colors"
          aria-label="Close estimate modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-[#F27D26]">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
              LOCAL PRICE TRANSPARENCY
            </span>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              Plumbing Estimate & Planner
            </h3>
          </div>
        </div>

        {step === 'calculate' ? (
          <form onSubmit={handleFinish} className="space-y-6">
            
            {/* Step 1: Select Services Needed */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                1. Select Service Categories
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {SERVICES.map((srv) => {
                  const isChecked = selectedServices.includes(srv.id);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => toggleService(srv.id)}
                      className={`p-3 rounded-lg border text-left flex items-start justify-between gap-2 transition-all text-xs ${
                        isChecked
                          ? 'bg-[#F27D26]/20 border-[#F27D26] text-white shadow-sm'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{srv.title}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{srv.category}</div>
                      </div>
                      <div className={`w-4 h-4 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        isChecked ? 'bg-[#F27D26] text-[#070b14]' : 'border border-white/20'
                      }`}>
                        {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Property Type & Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Property Type</label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[#070b14] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F27D26]"
                >
                  <option value="Single Family Home">Single Family Home</option>
                  <option value="Condo / Townhouse">Condo / Townhouse</option>
                  <option value="Apartment / Multi-Unit">Apartment / Multi-Unit</option>
                  <option value="Commercial Business">Commercial Business</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Desired Timeline</label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[#070b14] border border-white/10 text-white text-xs focus:outline-none focus:border-[#F27D26]"
                >
                  <option value="Immediate 24/7">Immediate 24/7 Emergency</option>
                  <option value="Today">Today / Within 24 Hours</option>
                  <option value="This Week">This Week</option>
                  <option value="Flexible">Flexible / Planning Stage</option>
                </select>
              </div>
            </div>

            {/* Step 3: Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Phone for Estimate Verification</label>
                <input
                  type="tel"
                  required
                  placeholder="(909) 000-0000"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#F27D26]"
                />
              </div>
            </div>

            {/* Submit Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto py-3.5 px-6 rounded-sm bg-[#F27D26] hover:bg-orange-400 text-[#070b14] font-black text-xs uppercase tracking-widest orange-glow flex items-center justify-center gap-2 transition-all"
              >
                <span>Request Custom Estimate</span>
                <ArrowRight className="w-4 h-4 text-[#070b14]" />
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full sm:w-auto py-3.5 px-4 rounded-sm bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider border border-white/10 flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="font-display font-black text-2xl text-white uppercase">
              Estimate Request Received
            </h4>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Thank you, {customerName}. We have logged your {selectedServices.length} requested service(s) and our team in Rancho Cucamonga will reach out to {customerPhone} with a transparent quote breakdown.
            </p>
            <button
              onClick={onClose}
              className="py-2.5 px-6 rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
