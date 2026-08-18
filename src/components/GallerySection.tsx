import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/businessData';
import { GalleryItem } from '../types';
import { Maximize2, X, MapPin, Eye, Camera, CheckCircle2 } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Craftsmanship & Tools', 'Water Heaters', 'Emergency Operations', 'Local Community'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="relative py-24 bg-[#070b14] border-t border-white/10 overflow-hidden">
      
      {/* Background metallic pipe */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-[#F27D26]/5 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#F27D26] uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5 text-[#F27D26]" />
            Real Equipment & Installations
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight uppercase italic">
            Project Gallery & Field Craftsmanship
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            Explore our professional plumbing installations, heavy-duty service tools, and local service territory throughout Rancho Cucamonga.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-black uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? 'bg-[#F27D26] text-[#070b14] orange-glow'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-xl glass-card border border-white/10 hover:border-[#F27D26]/50 overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer text-left"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 filter brightness-95 group-hover:brightness-105"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm bg-[#070b14]/90 border border-white/10 text-[#F27D26] backdrop-blur-md">
                    {item.category}
                  </span>
                </div>

                {/* Hover Maximize Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-sm bg-[#070b14]/80 border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <Maximize2 className="w-4 h-4 text-[#F27D26]" />
                </div>

                {/* Bottom Card Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#38bdf8]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-display font-black text-xl text-white group-hover:text-[#F27D26] transition-colors uppercase">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl rounded-2xl glass-card border border-white/20 overflow-hidden shadow-2xl">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 z-20 p-2.5 rounded-sm bg-[#070b14]/90 text-slate-300 hover:text-[#070b14] hover:bg-[#F27D26] transition-colors border border-white/10"
              aria-label="Close image lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Image */}
            <div className="relative aspect-[16/10] max-h-[60vh] bg-slate-950">
              <img
                src={selectedImage.imageSrc}
                alt={selectedImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Lightbox Information Bar */}
            <div className="p-6 sm:p-8 space-y-3 bg-[#070b14] text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#F27D26] uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
                  <span>{selectedImage.location}</span>
                </div>
              </div>

              <h3 className="font-display font-black text-2xl text-white uppercase">
                {selectedImage.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
