'use client';
import { useState } from 'react';
import Image from 'next/image';

// We create a mock data array here. Later, you can swap this with real paths to your dad's photos.
const portfolioItems = [
  { id: 1, category: 'kitchen', title: 'Modern Gray Modular', src: '/images/kitchen1.jpg' },
  { id: 2, category: 'wardrobe', title: 'Sliding Glass Wardrobe', src: '/images/wardrobe1.jpg' },
  { id: 3, category: 'living', title: 'TV Unit & Paneling', src: '/images/living1.jpg' },
  { id: 4, category: 'kitchen', title: 'Island Kitchen Setup', src: '/images/kitchen2.jpg' },
  { id: 5, category: 'wardrobe', title: 'Walk-in Closet', src: '/images/wardrobe2.jpg' },
  { id: 6, category: 'living', title: 'False Ceiling & Lights', src: '/images/living2.jpg' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('all');

  // Filter the items based on the active button
  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Our Recent Transformations</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Browse through our latest projects. Every space is crafted with precision, premium materials, and a deep understanding of our clients' needs.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['all', 'kitchen', 'wardrobe', 'living'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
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
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Note: We use standard img here temporarily. Once you have actual images in the public folder, we will switch to next/image for optimization */}
              <div 
                className="absolute inset-0 bg-slate-200 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.src})` }} // Fallback styling for now
              >
                {/* Fallback text if image doesn't exist yet */}
                <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                  Image: {item.src}
                </div>
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}