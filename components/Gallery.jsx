'use client';
import { useState, useEffect } from 'react';

// Live production data mapped to the real project images
const portfolioItems = [
  { id: 1, category: 'living', title: 'Modern TV Unit with Marble-Style Back Panel & Warm LED Lighting', src: '/images/tv-unit-marble-led.jpg' },
  { id: 2, category: 'kitchen', title: 'Premium Green Kitchen with Fluted Wood-Finish Breakfast Counter', src: '/images/green-kitchen-fluted-island.jpg' },
  { id: 3, category: 'kitchen', title: 'L-Shaped Blue High-Gloss Kitchen with Profile Under-Lighting', src: '/images/blue-gloss-kitchen-wide.jpg' },
  { id: 4, category: 'kitchen', title: 'Sleek Blue High-Gloss Kitchen Architecture', src: '/images/blue-gloss-kitchen-fridge.jpg' },
  { id: 5, category: 'wardrobe', title: 'Bespoke Open Wardrobe with Warm Profile Lighting', src: '/images/wardrobe-open-profile-lighting.jpg' },
  { id: 6, category: 'wardrobe', title: 'Closed White Gloss Wardrobe with Premium Rose-Gold Handles', src: '/images/wardrobe-white-gloss-closed.jpg' },
  { id: 7, category: 'kitchen', title: 'Modern Blue Kitchen Corner with Rolling Shutter Appliance Garage', src: '/images/blue-kitchen-appliance-garage.jpg' },
  { id: 8, category: 'kitchen', title: 'High-Gloss Kitchen Counter with Dedicated Coffee Bar Station', src: '/images/blue-kitchen-coffee-bar.jpg' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filter the items dynamically based on selection
  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  // Prevent background scrolling when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup function to ensure scrolling returns if component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [lightboxIndex]);

  // Lightbox Navigation Controls
  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Our Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">Our Recent Transformations</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Browse through our latest signature projects. Every space is built using precision machine execution for an uncompromised factory finish.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['all', 'kitchen', 'wardrobe', 'living'].map((category) => (
            <button
              key={category}
              onClick={() => {
                setFilter(category);
                closeLightbox(); 
              }}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                filter === category
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category === 'all' ? 'All Work' : category.charAt(0).toUpperCase() + category.slice(1) + 's'}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              onClick={() => openLightbox(index)}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-slate-100 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.src})` }}
              />
              
              {/* Overlay Hover Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1 block">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                <span className="text-slate-300 text-xs mt-2 inline-flex items-center group-hover:text-white transition-colors">
                  Click to view full screen 
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Elegant Closure Message */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 italic text-base px-4">
            ✨ This is just a selection of our finest work. We have transformed dozens of homes across Goa and have many more physical catalogs and samples to share with you during your free consultation.
          </p>
        </div>

      </div>

      {/* Lightbox Modal Structure */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center select-none animate-fadeIn overscroll-none touch-none"
          onClick={closeLightbox}
        >
          {/* Top Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 focus:outline-none transition-colors z-50"
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Left Navigation Arrow - Adjusted for mobile safe zones */}
          <button 
            onClick={handlePrev}
            className="absolute left-2 sm:left-8 bg-slate-900/50 hover:bg-slate-800 text-white p-2 sm:p-3 rounded-full border border-slate-700/50 backdrop-blur-sm transition-all transform active:scale-95 z-50"
            aria-label="Previous image"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Active Image Container Block - Added px-12 to force a gap on mobile */}
          <div 
            className="relative w-full max-w-5xl h-[75vh] px-12 sm:px-24 flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={filteredItems[lightboxIndex].src} 
              alt={filteredItems[lightboxIndex].title}
              className="max-w-full max-h-full rounded-lg shadow-2xl object-contain transition-all duration-300"
            />
            
            {/* Lightbox Footer text display */}
            <div className="absolute -bottom-24 sm:-bottom-16 text-center px-2 w-full flex flex-col items-center">
              <p className="text-white text-sm sm:text-lg font-semibold leading-snug text-balance max-w-sm sm:max-w-none">
                {filteredItems[lightboxIndex].title}
              </p>
              <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mt-2">
                {filteredItems[lightboxIndex].category} ({lightboxIndex + 1} / {filteredItems.length})
              </p>
            </div>
          </div>

          {/* Right Navigation Arrow - Adjusted for mobile safe zones */}
          <button 
            onClick={handleNext}
            className="absolute right-2 sm:right-8 bg-slate-900/50 hover:bg-slate-800 text-white p-2 sm:p-3 rounded-full border border-slate-700/50 backdrop-blur-sm transition-all transform active:scale-95 z-50"
            aria-label="Next image"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}