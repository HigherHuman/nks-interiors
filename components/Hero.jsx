export default function Hero() {
  const whatsappUrl = "https://wa.me/918468895657?text=Hi%20Naveen,%20I've%20seen%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project.";

  return (
    <section className="relative h-[calc(100vh-5rem)] min-h-[600px] flex items-center justify-center bg-slate-900 overflow-hidden">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{ 
          backgroundImage: `url('/images/hero-kitchen.jpg')`, // You'll drop a high-res shot here
        }}
      />
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-slate-900/40" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <span className="inline-block text-xs uppercase tracking-widest text-amber-400 font-bold mb-4 bg-amber-400/10 px-3 py-1 rounded-full">
          NK's Modular Kitchen & Interiors
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Elevating Homes.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-300">
            Crafting Lifestyles.
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
          Premium modular kitchens, custom wardrobes, and tailored full-home interior solutions designed around your life.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-white bg-amber-600 hover:bg-amber-500 shadow-lg shadow-amber-900/20 transition-all transform hover:-translate-y-0.5"
          >
            Get a Free Quote
          </a>
          <a 
            href="#portfolio" 
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-white border-2 border-white/40 hover:border-white hover:bg-white/5 transition-all"
          >
            Explore Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}