import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { BUSINESS_INFO } from '../data/businessData';
import { Phone, ShieldAlert, Clock, Menu, X, MapPin, ChevronRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenEmergency: () => void;
  onOpenEstimate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEmergency, onOpenEstimate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Emergency 24/7', href: '#emergency' },
    { name: 'Services', href: '#services' },
    { name: 'How We Work', href: '#process' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      {/* Top Banner: 24/7 Dispatch Status & Local Guarantee */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="bg-[#05080e]/95 border-b border-slate-800/80 backdrop-blur-md hidden sm:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6200] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff6200]"></span>
                </span>
                <span className="font-medium text-slate-200">24/7 Emergency Dispatch Live in Rancho Cucamonga</span>
              </div>
              <div className="hidden md:flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#ff6200]" />
                <span>12729 Jessie Ct, Rancho Cucamonga, CA 91739</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-amber-400 font-medium">
                <span>★ 3.9 Google Rating</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">18 Google Reviews</span>
              </div>
              <span className="text-slate-600">|</span>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="font-bold text-white hover:text-[#ff6200] transition-colors flex items-center gap-1"
              >
                <Phone className="w-3 h-3 text-[#ff6200]" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Main Sticky Navbar */}
        <nav
          id="main-nav"
          className={`transition-all duration-300 ${
            isScrolled
              ? 'bg-[#070b14]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
              : 'bg-[#070b14]/80 backdrop-blur-md border-b border-white/10 py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Brand Logo */}
            <a href="#hero" className="focus:outline-none focus:ring-2 focus:ring-[#F27D26] rounded-lg p-1">
              <Logo size={isScrolled ? 'sm' : 'md'} />
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-semibold text-xs uppercase tracking-wider text-slate-400 hover:text-white transition-colors py-1 relative group focus:outline-none focus:text-[#F27D26]"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F27D26] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden sm:flex items-center gap-5">
              {/* Direct Phone Number */}
              <a
                id="navbar-call-text"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="text-base font-bold tracking-tight text-white hover:text-[#F27D26] transition-colors flex items-center gap-2"
              >
                <span className="pulse-dot w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              {/* Emergency CTA Button */}
              <button
                id="navbar-emergency-btn"
                onClick={onOpenEmergency}
                className="bg-[#F27D26] text-[#070b14] px-5 py-2.5 font-bold uppercase tracking-wider text-xs rounded-sm orange-glow hover:bg-orange-400 transition-all active:scale-95 flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4 text-[#070b14]" />
                <span>Emergency Service</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-3 py-2 rounded-sm bg-[#F27D26] text-[#070b14] font-bold text-xs flex items-center gap-1 sm:hidden orange-glow"
                aria-label="Call USA Plumbing Service"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>

              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-sm bg-white/5 border border-white/10 text-slate-200 hover:text-white hover:border-white/20 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-40 lg:hidden bg-[#070b12]/98 backdrop-blur-2xl pt-24 px-6 pb-12 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <Logo size="sm" />
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-[11px] font-semibold text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                24/7 Available
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1 py-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-900 text-base font-semibold text-slate-200 hover:text-white transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-6 border-t border-slate-800">
            <a
              id="mobile-drawer-call-btn"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#ff6200] to-[#e04f00] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(255,98,0,0.4)]"
            >
              <Phone className="w-4 h-4 animate-pulse" />
              <span>Call +1 909-623-0033 (24/7)</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmergency();
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 font-semibold text-sm flex items-center justify-center gap-2"
            >
              <ShieldAlert className="w-4 h-4 text-[#ff6200]" />
              <span>Request Immediate Emergency Dispatch</span>
            </button>

            <div className="pt-2 text-center text-xs text-slate-400">
              <p>12729 Jessie Ct, Rancho Cucamonga, CA 91739</p>
              <p className="text-slate-500 mt-0.5">3.9 ★ (18 Genuine Google Reviews)</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
