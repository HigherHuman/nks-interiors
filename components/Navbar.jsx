'use client';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  const whatsappUrl = "https://wa.me/918468895657?text=Hi%20Naveen,%20I%20visited%20your%20website%20and%20would%20like%20to%20get%20a%20quote%20for%20an%20interior%20project.";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              NK's<span className="text-amber-600">.</span>
            </span>
            <span className="block text-xs uppercase tracking-widest text-slate-400 font-semibold">Kitchen & Interiors</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#portfolio" className="text-sm font-medium text-slate-600 hover:text-amber-600 transition">Portfolio</a>
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-amber-600 transition">Services</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-amber-600 transition">About</a>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
  onClick={() => setIsOpen(!isOpen)}
  className="relative z-50 p-2 -mr-2 text-slate-600 hover:text-slate-900 focus:outline-none"
  >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-fadeIn">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 text-center">
            <a href="#portfolio" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Portfolio</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Services</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">About</a>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block w-full py-3 text-center font-medium rounded-md text-white bg-emerald-600"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}