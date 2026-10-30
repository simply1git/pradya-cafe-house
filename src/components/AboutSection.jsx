import React from 'react';
import { Heart, Coffee, ShieldCheck, Users, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function AboutSection() {
  const pillars = [
    {
      icon: Coffee,
      title: "Artisanal Recipes",
      desc: "Slow-simmered Assam teas and rich filter coffee decoctions made from freshly crushed spices and roasted Arabica."
    },
    {
      icon: ShieldCheck,
      title: "Hygienic & Fresh Daily",
      desc: "Bakes delivered warm every morning and comfort meals cooked live on order with fresh farm ingredients."
    },
    {
      icon: Users,
      title: "Cozy Community Hub",
      desc: "Whether you need a quiet corner for laptop work, a chat with friends, or an evening chai, our door is always open."
    },
    {
      icon: Heart,
      title: "Personal Hospitality",
      desc: "Founded by Prajwal Kumar with the singular promise: every customer is treated like a beloved family guest."
    }
  ];

  return (
    <section id="about" className="py-20 bg-cafe-50 text-cafe-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Visual Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Back subtle glow */}
              <div className="absolute -inset-4 rounded-3xl bg-amber-400/10 blur-2xl -z-10" />

              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
                  alt="Cozy Cafe Corner"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cafe-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-serif italic text-base sm:text-lg">
                    "{CAFE_INFO.tagline}"
                  </p>
                  <p className="text-xs text-amber-300 font-semibold mt-1">— Prajwal Kumar, Founder</p>
                </div>
              </div>

              {/* Inset Badge */}
              <div className="absolute -top-6 -right-6 hidden sm:flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-cafe-200 shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-cafe-500 font-medium">Brewed with</p>
                  <p className="text-xs font-bold text-cafe-900">Love & Heritage</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cafe-200/80 border border-cafe-300 text-cafe-800 text-xs font-bold uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
              <span>Our Story & Heart</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-cafe-950 tracking-tight leading-tight">
              A Warm Sanctuary Built on Flavor and Friendship.
            </h2>

            <p className="text-sm sm:text-base text-cafe-700 leading-relaxed">
              At <strong className="text-cafe-900 font-semibold">Pradya Cafe House</strong>, we believe the best conversations happen over steaming cups and freshly baked treats. Founded by <strong className="text-amber-800 font-semibold">Prajwal Kumar</strong>, our cafe is a peaceful escape from busy city life.
            </p>

            <p className="text-sm sm:text-base text-cafe-700 leading-relaxed">
              Whether you crave a sharp early-morning ginger tea, our signature filter coffee, warm garlic Maggi on a rainy day, or velvety chocolate cakes with friends, you will always be greeted with genuine warmth and a welcoming smile.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-cafe-200/90 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-9 h-9 rounded-lg bg-cafe-100 text-amber-700 flex items-center justify-center mb-2.5">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif font-bold text-sm text-cafe-900">{pillar.title}</h3>
                    <p className="text-xs text-cafe-600 mt-1 leading-normal">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

