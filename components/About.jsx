export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div className="relative">
            {/* Decorative background block */}
            <div className="absolute -inset-4 bg-amber-100 rounded-3xl transform rotate-3" />
            
            {/* The Image */}
            <div 
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-slate-200"
              style={{ 
                backgroundImage: `url('/images/about-naveen.jpg')`, // You'll drop a photo of your dad or his workshop here
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Fallback text if image isn't loaded */}
              <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium">
                Photo of Naveen / Team
              </div>
            </div>
            
            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800 hidden sm:block">
              <p className="text-4xl font-extrabold text-amber-500 mb-1">100+</p>
              <p className="text-slate-300 text-sm font-medium uppercase tracking-wider">Projects<br/>Completed</p>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">About NK's Interiors</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-6">
              Designing spaces that tell your story.
            </h2>
            
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Founded by Naveen Kaushik, NK's Modular Kitchen & Interiors was built on a simple philosophy: your home should be a seamless blend of flawless functionality and stunning design. 
              </p>
              <p>
                Based in Goa, we understand the unique architectural charm and environmental demands of local homes. From selecting moisture-resistant plywoods that withstand coastal humidity to designing custom wardrobes that maximize every inch of space, we handle every detail with precision.
              </p>
              <p>
                We don't believe in one-size-fits-all. Every kitchen we install and every living room we renovate is a bespoke project, tailored to the exact lifestyle and tastes of the families who live there.
              </p>
            </div>

            {/* Core Values / Bullet Points */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium text-slate-900">Premium Materials</span>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium text-slate-900">Transparent Pricing</span>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium text-slate-900">On-Time Delivery</span>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium text-slate-900">Expert Craftsmanship</span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a href="#portfolio" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors flex items-center">
                See our craftsmanship in action
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}