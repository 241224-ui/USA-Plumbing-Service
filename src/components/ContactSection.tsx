import React, { useState } from 'react';
import { BUSINESS_INFO, SERVICES } from '../data/businessData';
import { EstimateRequest } from '../types';
import { Phone, ShieldAlert, Send, CheckCircle2, AlertCircle, Clock, MapPin, Mail, MessageSquare } from 'lucide-react';

interface ContactSectionProps {
  onOpenEmergency: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEmergency }) => {
  const [formData, setFormData] = useState<EstimateRequest>({
    fullName: '',
    phoneNumber: '',
    email: '',
    serviceType: 'Emergency Plumbing / Active Leak',
    urgency: 'Today / Within 24h',
    propertyType: 'Single Family Home',
    streetAddress: '',
    description: '',
    preferredContact: 'Phone Call'
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Please provide your full name.';
    if (!formData.phoneNumber.trim()) {
      errs.phoneNumber = 'Phone number is required for dispatch verification.';
    } else if (formData.phoneNumber.replace(/\D/g, '').length < 10) {
      errs.phoneNumber = 'Please enter a valid 10-digit phone number.';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format.';
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    // Set success state
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#070b14] border-t border-white/10 overflow-hidden">
      
      {/* Metallic pipe accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30" />

      {/* Background Lighting Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 rounded-full bg-[#F27D26]/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 rounded-full bg-[#38bdf8]/10 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#F27D26]" />
            Fast Communication & Booking
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight uppercase italic">
            Need A Plumber? <br />
            <span className="text-[#F27D26] not-italic">
              Let's Get It Fixed.
            </span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold pt-2">
            <span className="px-3.5 py-1 rounded-sm bg-[#F27D26]/15 border border-[#F27D26]/30 text-[#F27D26] font-mono text-xs uppercase tracking-wider">
              24/7 SERVICE
            </span>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="text-white hover:text-[#F27D26] transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4 text-[#F27D26]" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Form & Direct Call Box Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Action & Immediate Dispatch */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-xl glass-card border border-[#F27D26]/40 shadow-2xl space-y-6 text-left">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-sm bg-[#F27D26] flex items-center justify-center text-[#070b14] orange-glow">
                  <Phone className="w-6 h-6 animate-pulse text-[#070b14]" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
                    PRIMARY 24-HOUR LINE
                  </span>
                  <h3 className="font-display font-black text-2xl text-white uppercase">
                    Call Now
                  </h3>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                For active plumbing emergencies, immediate water shutoff advice, or instant technician dispatch, calling directly is the fastest method.
              </p>

              {/* Direct Buttons */}
              <div className="space-y-3">
                <a
                  id="contact-section-call-btn"
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="w-full py-4 px-6 rounded-sm bg-[#F27D26] text-[#070b14] font-display font-black text-lg tracking-wider uppercase orange-glow hover:bg-orange-400 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  <Phone className="w-5 h-5 text-[#070b14]" />
                  <span>+1 909-623-0033</span>
                </a>

                <button
                  id="contact-section-emergency-btn"
                  onClick={onOpenEmergency}
                  className="w-full py-3.5 px-6 rounded-sm bg-white/5 hover:bg-white/10 text-slate-100 font-bold text-xs uppercase tracking-wider border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center gap-2"
                >
                  <ShieldAlert className="w-4 h-4 text-[#F27D26]" />
                  <span>EMERGENCY SERVICE DISPATCH</span>
                </button>
              </div>

              {/* Business Specs */}
              <div className="pt-4 border-t border-white/10 space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#38bdf8] flex-shrink-0" />
                  <span>12729 Jessie Ct, Rancho Cucamonga, CA 91739</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>24 Hours a Day • 7 Days a Week • Holidays</span>
                </div>
              </div>
            </div>

            {/* Response Promise Card */}
            <div className="p-6 rounded-xl glass-card border border-white/10 text-left space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Our Local Customer Guarantee
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                We respect your time and property. Our plumbers provide transparent evaluations before work starts and follow up after completion to ensure lasting peace of mind.
              </p>
            </div>

          </div>

          {/* Right Column: Contact & Estimate Request Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-xl glass-card border border-white/10 shadow-2xl text-left">
              
              {submitted ? (
                <div className="py-12 text-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-2xl text-white uppercase">
                      Plumbing Request Received!
                    </h3>
                    <p className="text-slate-300 text-sm max-w-md mx-auto">
                      Thank you, <strong className="text-white">{formData.fullName}</strong>. Our Rancho Cucamonga dispatch team will review your inquiry and reach out via {formData.preferredContact} shortly.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-white/5 border border-white/10 max-w-md mx-auto text-xs text-slate-400 space-y-1">
                    <p className="font-semibold text-slate-200">Need immediate help right now?</p>
                    <p>Call our 24/7 hotline directly: <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-[#F27D26] font-bold underline">+1 909-623-0033</a></p>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        phoneNumber: '',
                        email: '',
                        serviceType: 'Emergency Plumbing / Active Leak',
                        urgency: 'Today / Within 24h',
                        propertyType: 'Single Family Home',
                        streetAddress: '',
                        description: '',
                        preferredContact: 'Phone Call'
                      });
                    }}
                    className="py-2.5 px-6 rounded-sm bg-white/10 hover:bg-white/20 text-slate-200 font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
                      ONLINE ESTIMATE & INTAKE
                    </span>
                    <h3 className="font-display font-black text-2xl text-white mt-1 uppercase">
                      Request Plumbing Assistance
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Fill in the details below and we will contact you with clear options.
                    </p>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Full Name <span className="text-[#F27D26]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Michael Miller"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`w-full px-4 py-3 rounded-lg bg-white/5 border ${
                          errors.fullName ? 'border-rose-500' : 'border-white/10 focus:border-[#F27D26]'
                        } text-slate-100 placeholder-slate-500 text-sm focus:outline-none transition-colors`}
                      />
                      {errors.fullName && <p className="text-[11px] text-rose-400">{errors.fullName}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Phone Number <span className="text-[#F27D26]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. (909) 623-0033"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        className={`w-full px-4 py-3 rounded-lg bg-white/5 border ${
                          errors.phoneNumber ? 'border-rose-500' : 'border-white/10 focus:border-[#F27D26]'
                        } text-slate-100 placeholder-slate-500 text-sm focus:outline-none transition-colors`}
                      />
                      {errors.phoneNumber && <p className="text-[11px] text-rose-400">{errors.phoneNumber}</p>}
                    </div>
                  </div>

                  {/* Email & Property Address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#F27D26] text-slate-100 placeholder-slate-500 text-sm focus:outline-none transition-colors"
                      />
                      {errors.email && <p className="text-[11px] text-rose-400">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Service Address in Rancho Cucamonga / Area
                      </label>
                      <input
                        type="text"
                        placeholder="Street Address or Neighborhood"
                        value={formData.streetAddress}
                        onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#F27D26] text-slate-100 placeholder-slate-500 text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service Needed & Urgency */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Service Needed
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-[#0d1424] border border-white/10 focus:border-[#F27D26] text-slate-100 text-sm focus:outline-none transition-colors"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title} className="bg-[#070b14] text-white">
                            {s.title}
                          </option>
                        ))}
                        <option value="Other Plumbing Issue" className="bg-[#070b14] text-white">
                          Other Plumbing Issue
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Urgency Level
                      </label>
                      <select
                        value={formData.urgency}
                        onChange={(e) => setFormData({ ...formData, urgency: e.target.value as any })}
                        className="w-full px-4 py-3 rounded-lg bg-[#0d1424] border border-white/10 focus:border-[#F27D26] text-slate-100 text-sm focus:outline-none transition-colors"
                      >
                        <option value="Emergency (Immediate)" className="bg-[#070b14] text-[#F27D26] font-bold">
                          🚨 Emergency (Immediate 24/7)
                        </option>
                        <option value="Today / Within 24h" className="bg-[#070b14] text-white">
                          Today / Within 24 Hours
                        </option>
                        <option value="This Week" className="bg-[#070b14] text-white">
                          This Week (Scheduled)
                        </option>
                        <option value="Flexible" className="bg-[#070b14] text-white">
                          Flexible / General Estimate
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Problem Description */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Describe the Plumbing Issue
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Please describe the leak location, noises, or fixture symptoms..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#F27D26] text-slate-100 placeholder-slate-500 text-sm focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Preferred Contact Method */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">
                      Preferred Contact Method
                    </label>
                    <div className="flex flex-wrap gap-3 text-xs">
                      {(['Phone Call', 'Text Message', 'Email'] as const).map((method) => (
                        <label
                          key={method}
                          className={`flex items-center gap-2 px-3.5 py-2 rounded-sm border cursor-pointer transition-all ${
                            formData.preferredContact === method
                              ? 'bg-[#F27D26]/20 border-[#F27D26] text-white'
                              : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredContact"
                            checked={formData.preferredContact === method}
                            onChange={() => setFormData({ ...formData, preferredContact: method })}
                            className="hidden"
                          />
                          <span className={`w-2 h-2 rounded-full ${
                            formData.preferredContact === method ? 'bg-[#F27D26]' : 'bg-slate-700'
                          }`} />
                          <span>{method}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-estimate-form-btn"
                    type="submit"
                    className="w-full py-4 px-6 rounded-sm bg-[#F27D26] hover:bg-orange-400 text-[#070b14] font-display font-black text-sm uppercase tracking-widest orange-glow transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
                  >
                    <Send className="w-4 h-4 text-[#070b14]" />
                    <span>Send Plumbing Request</span>
                  </button>

                  <p className="text-[11px] text-slate-500 text-center">
                    Your information is protected and used solely to coordinate your plumbing service in Rancho Cucamonga.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
