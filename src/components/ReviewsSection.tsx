import React, { useState } from 'react';
import { GOOGLE_REVIEWS, BUSINESS_INFO } from '../data/businessData';
import { Star, CheckCircle, ExternalLink, MessageSquare, ChevronLeft, ChevronRight, ThumbsUp, Quote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const tags = ['All', 'Helpful Staff', 'Honest Service', 'Affordable Pricing', 'Good Communication', 'Professional Follow-up', 'Fast Response'];

  const filteredReviews = selectedTag === 'All'
    ? GOOGLE_REVIEWS
    : GOOGLE_REVIEWS.filter(r => r.highlightTag === selectedTag);

  const nextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const prevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const currentReview = filteredReviews[activeReviewIndex] || GOOGLE_REVIEWS[0];

  return (
    <section id="reviews" className="relative py-24 bg-[#070b14] border-t border-white/10 overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-0 left-0 right-0 h-[2px] metallic-pipe opacity-30" />
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-amber-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#F27D26]/5 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Honest Rating Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="space-y-4 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/5 border border-white/10 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              Verified Google Business Profile
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight uppercase italic">
              Customer Reviews
            </h2>

            <p className="text-slate-400 text-base sm:text-lg">
              Authentic feedback from local homeowners across Rancho Cucamonga highlighting honest service, helpful staff, and responsive communication.
            </p>
          </div>

          {/* Genuine 3.9 Rating Box */}
          <div className="flex items-center gap-6 p-6 rounded-xl glass-card border border-white/10 shadow-2xl">
            <div className="text-center space-y-1">
              <div className="font-display font-black text-5xl text-white tracking-tight">
                {BUSINESS_INFO.rating}
              </div>
              <div className="flex items-center justify-center gap-1">
                {[1, 2, 3].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                {/* 4th star filled (3.9 is nearly 4.0) */}
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 text-slate-700" />
              </div>
            </div>

            <div className="h-12 w-px bg-white/10" />

            <div className="space-y-1.5 text-left">
              <div className="font-display font-bold text-sm text-white">
                {BUSINESS_INFO.reviewCount} Google Reviews
              </div>
              <div className="text-xs text-slate-400">
                12729 Jessie Ct, Rancho Cucamonga
              </div>
              <a
                id="see-all-google-reviews-btn"
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F27D26] hover:text-white transition-colors"
              >
                <span>See All Google Reviews</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Filter Themes */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <span className="text-xs font-mono uppercase text-slate-400 mr-2 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#F27D26]" />
            Themes:
          </span>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setSelectedTag(tag);
                setActiveReviewIndex(0);
              }}
              className={`px-3.5 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
                selectedTag === tag
                  ? 'bg-[#F27D26] text-[#070b14] orange-glow'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white hover:bg-white/10'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Featured Testimonial Carousel Card */}
        <div className="relative rounded-2xl glass-card border border-white/10 p-8 sm:p-12 shadow-2xl space-y-8 text-left">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center font-display font-black text-xl text-white shadow-md">
                {currentReview.author.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-lg text-white">
                    {currentReview.author}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-emerald-950/80 border border-emerald-800/80 text-[10px] font-semibold text-emerald-300">
                    <CheckCircle className="w-3 h-3" />
                    Verified Local Customer
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {currentReview.location} • Service: <span className="text-slate-300 font-medium">{currentReview.service}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-[#F27D26] px-3 py-1 rounded-sm bg-[#F27D26]/10 border border-[#F27D26]/30">
                {currentReview.highlightTag}
              </span>
              <div className="flex items-center gap-1">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Comment text */}
          <div className="relative">
            <Quote className="absolute -top-4 -left-3 w-10 h-10 text-white/5 -z-1" />
            <p className="text-slate-200 text-lg sm:text-xl leading-relaxed italic font-normal">
              "{currentReview.comment}"
            </p>
          </div>

          {/* Carousel Navigation Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <span className="text-xs font-mono text-slate-400">
              Showing testimonial {activeReviewIndex + 1} of {filteredReviews.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={prevReview}
                className="p-2.5 rounded-sm bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextReview}
                className="p-2.5 rounded-sm bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 text-left">
          {GOOGLE_REVIEWS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-xl glass-card border border-white/10 space-y-4 hover:border-white/20 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{item.date}</span>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-4">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="font-bold text-white">{item.author}</span>
                <span className="text-[#F27D26] font-mono text-[10px]">{item.highlightTag}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
