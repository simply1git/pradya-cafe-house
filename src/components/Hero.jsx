import React from 'react';
import { Coffee, ArrowRight, MapPin, Clock, Sparkles, MessageCircle, Heart } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function Hero() {
  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Hi Prajwal! I saw the Pradya Cafe House website and would love to visit or order.`);
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${text}`, '_blank');
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-cafe-950">
      {/* Background Image with warm overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80"
          alt="Warm Cafe Atmosphere"
          className="w-full h-full object-cover object-center opacity-30 filter brightness-75 scale-105 transform animate-subtleZoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-950 via-cafe-950/80 to-cafe-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600/15 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-medium backdrop-blur-sm shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-4" />
              <span>Open Daily: 7:30 AM – 10:30 PM</span>
              <span className="text-amber-500">•</span>
              <span className="italic font-serif">{CAFE_INFO.tagline}</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
              Where Every Sip <br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                Feels Like Home.
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-cafe-200/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Step into <strong className="text-white font-semibold">Pradya Cafe House</strong>, crafted with warmth by <strong className="text-amber-300 font-semibold">{CAFE_INFO.founder}</strong>. From aromatic filter coffees and soothing herbal teas to fresh-baked cakes and sizzling comfort foods — your cozy neighborhood haven awaits.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#menu"
                className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-cafe-950 font-bold text-sm shadow-lg shadow-amber-600/30 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm hover:-translate-y-0.5 transition-all"
              >
                <MapPin className="w-4 h-4 text-amber-300" />
                <span>Contact & Location</span>
              </a>

              <button
                onClick={handleWhatsApp}
                className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold text-sm border border-emerald-500/40 shadow-md shadow-emerald-900/30 hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-200" />
                <span>Instant WhatsApp</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-3 border-t border-cafe-800/60 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl font-bold text-amber-400">100%</p>
                <p className="text-xs text-cafe-300 font-medium">Fresh Ingredients</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl font-bold text-amber-400">₹20+</p>
                <p className="text-xs text-cafe-300 font-medium">Affordable Bites</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl font-bold text-amber-400">5.0 ★</p>
                <p className="text-xs text-cafe-300 font-medium">Warm Hospitality</p>
              </div>
            </div>

          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-amber-500/20 to-cafe-700/20 blur-xl opacity-70" />

              {/* Main Card */}
              <div className="relative rounded-2xl overflow-hidden bg-cafe-900/80 border border-cafe-700/50 shadow-2xl backdrop-blur-md p-3">
                <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
                    alt="Artisan Coffee and Pastry"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cafe-950 via-cafe-950/30 to-transparent" />
                  
                  {/* Floating badge inside image */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-cafe-950/80 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5 shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Special Bakes Daily</span>
                  </div>

                  {/* Card bottom text */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-cafe-950/85 backdrop-blur-md border border-cafe-700/60 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">House Specialty</p>
                        <p className="font-serif text-lg font-bold">Filter Coffee & Fresh Cakes</p>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold">
                        Freshly Brewed
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle Floating pill */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 px-4 py-2.5 rounded-2xl bg-cafe-900/90 border border-cafe-700 shadow-xl backdrop-blur-md flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-cafe-300">Curated by</p>
                  <p className="text-sm font-bold text-white">{CAFE_INFO.founder}</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

