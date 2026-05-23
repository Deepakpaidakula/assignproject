import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Camera, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Layers, 
  Compass,
  PartyPopper
} from "lucide-react";

export const MediaGalleryView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Seeded image gallery list (8 detailed items)
  const galleryImages = [
    { id: "img-1", title: "New SF Headquarters Launch", desc: "Our beautiful state-of-the-art office spaces in downtown SF.", category: "HQ", url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=700" },
    { id: "img-2", title: "Global Q1 Peer Celebrations", desc: "Awarding Culture Champion and Innovator badges to our staff.", category: "Celebrations", url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=700" },
    { id: "img-3", title: "Engineering Offsite Hackathon", desc: "Collaborating on advanced AI design tokens models.", category: "Offsite", url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=700" },
    { id: "img-4", title: "Marketing Campaign Kickoff", desc: "Strategizing brand guidelines with Alexis Rivera.", category: "Offsite", url: "https://images.unsplash.com/photo-1542744173-8e0ee26af7b5?auto=format&fit=crop&q=80&w=700" },
    { id: "img-5", title: "Corporate Wellness Subventions", desc: "Outdoor learning workshops encouraging work life balance.", category: "Celebrations", url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=700" },
    { id: "img-6", title: "Collaborative Design Sessions", desc: "Rohan Gupta detailing style overrides context-wide.", category: "HQ", url: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=700" },
    { id: "img-7", title: "Staging Infrastructure Deploys", desc: "Marcus Vance audit servers configuration parameters.", category: "HQ", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=700" },
    { id: "img-8", title: "Summer Team Barbecue Party", desc: "Celebrating our highest engagement levels of Q2.", category: "Celebrations", url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=700" }
  ];

  const categories = ["All", "HQ", "Celebrations", "Offsite"];

  const filteredImages = galleryImages.filter(img => {
    if (selectedCategory === "All") return true;
    return img.category === selectedCategory;
  });

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return 0;
        return prev === 0 ? filteredImages.length - 1 : prev - 1;
      });
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return 0;
        return prev === filteredImages.length - 1 ? 0 : prev + 1;
      });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Category selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
                selectedCategory === cat
                  ? "bg-cyan-500/10 dark:bg-cyan-500/5 border-cyan-500 text-cyan-400 font-bold"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              {cat === "All" ? "All media" : `${cat} Section`}
            </button>
          ))}
        </div>

        <span className="text-[10px] font-mono tracking-widest text-slate-400 flex items-center gap-1.5">
          <Camera className="w-4 h-4 text-cyan-500" />
          <span>PORTFOLIO ASSETS GALLERY</span>
        </span>
      </div>

      {/* Masonry Image layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredImages.map((img, idx) => (
          <div
            key={img.id}
            onClick={() => setLightboxIndex(idx)}
            className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-170 dark:border-slate-800 shadow-sm hover:border-cyan-500/30 transition cursor-pointer flex flex-col justify-between"
          >
            {/* Visual thumbnail */}
            <div className="h-48 overflow-hidden bg-slate-100 dark:bg-slate-950 relative">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300 pointer-events-none"
              />
              <div className="absolute top-2.5 right-2.5 bg-slate-950/70 backdrop-blur text-[8px] font-mono px-2 py-0.5 rounded text-slate-200 uppercase tracking-widest">
                {img.category}
              </div>
            </div>

            {/* Captions */}
            <div className="p-4 space-y-1">
              <span className="text-xs font-bold text-slate-952 dark:text-white block group-hover:text-cyan-400 transition truncate">{img.title}</span>
              <span className="text-[10.5px] text-slate-400 block line-clamp-2 leading-relaxed">{img.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Carousel Overlay */}
      {lightboxIndex !== null && filteredImages[lightboxIndex] && (
        <div className="fixed inset-0 bg-slate-980/95 backdrop-blur-lg flex flex-col justify-between z-50 p-6 text-white animate-fade-in select-none">
          
          {/* Header controls */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <span className="font-mono text-xs text-white/40 uppercase tracking-wider">
              Asset Preview • {lightboxIndex + 1} of {filteredImages.length}
            </span>
            <button 
              onClick={() => setLightboxIndex(null)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Core image display with arrows */}
          <div className="flex-1 flex items-center justify-between gap-4 max-w-5xl mx-auto w-full">
            
            <button 
              onClick={handlePrev} 
              className="p-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-h-[70vh] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
              <img 
                src={filteredImages[lightboxIndex].url} 
                alt={filteredImages[lightboxIndex].title} 
                className="max-h-[70vh] object-contain pointer-events-none"
              />
            </div>

            <button 
              onClick={handleNext} 
              className="p-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

          </div>

          {/* Footer Captions */}
          <div className="text-center max-w-xl mx-auto space-y-1.5 border-t border-white/5 pt-4 pb-2">
            <h4 className="font-bold text-base text-cyan-400">{filteredImages[lightboxIndex].title}</h4>
            <p className="text-xs text-slate-300 leading-normal">{filteredImages[lightboxIndex].desc}</p>
          </div>

        </div>
      )}

    </div>
  );
};
