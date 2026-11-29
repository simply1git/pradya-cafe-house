import React from 'react';
import { Coffee, ShieldCheck, Users, Heart } from 'lucide-react';
import { CAFE_INFO, CAFE_IMAGES } from '../data/menuData';

export default function AboutSection() {
  const pillars = [
    {
      icon: Coffee,
      title: 'Brewed Fresh on Order',
      desc: 'No batch-warmed tea or stale coffee — every cup is brewed when you ask for it, tuned to your sweetness and strength.',
    },
    {
      icon: ShieldCheck,
      title: 'Clean Open Kitchen',
      desc: 'Prepared fresh with pure milk, whole spices, and quality ingredients in a warm neighborhood setting.',
    },
    {
      icon: Users,
      title: 'Yelahanka Gathering Spot',
      desc: 'Whether stopping by RWF West Colony for morning chai, evening Maggi with friends, or quiet reading time.',
    },
    {
      icon: Heart,
      title: 'Hosted by Prajwal Kumar',
      desc: 'Built on personal hospitality — honest food, welcoming smiles, and a calm atmosphere that feels like home.',
    },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-24 bg-parchment-100 text-roast-950 border-y border-roast-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Asymmetric Editorial Photo Stack */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border border-roast-200 shadow-xl">
              <img
                src={CAFE_IMAGES.comfort}
                alt="Hot cafe-style masala tadka Maggi and crispy toasted bread omelette"
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-roast-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-mono text-[10px] uppercase tracking-widest text-amber-300">
                  House Comforts
                </p>
                <p className="font-serif italic text-base sm:text-lg mt-0.5">
                  "{CAFE_INFO.tagline}"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-roast-200/80">
                <p className="font-mono text-[11px] uppercase tracking-wider text-roast-500">
                  Neighborhood
                </p>
                <p className="font-serif font-bold text-sm text-roast-950 mt-1">
                  RWF West Colony, Yelahanka New Town
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-roast-950 text-white border border-roast-900">
                <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                  Daily Service
                </p>
                <p className="font-mono font-bold text-sm mt-1 tabular-nums">
                  {CAFE_INFO.hours.daily}
                </p>
              </div>
            </div>
          </div>

          {/* Right Story & 4 Pillars */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-700 mb-2">
                Our Story & Hospitality
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-roast-950 tracking-tight leading-tight">
                A Cozy Neighborhood Table in Yelahanka New Town.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-roast-700 leading-relaxed">
              Founded by <strong className="text-roast-950 font-semibold">{CAFE_INFO.founder}</strong>,{' '}
              <strong className="text-roast-950 font-semibold">Pradya Cafe House</strong> brings together the everyday comforts we all love — steaming ginger chai, strong filter coffee, warm bakery slices, buttery bread omelettes, and steaming plates of masala Maggi.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {pillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-2xl bg-white border border-roast-200/80 shadow-sm hover:border-amber-500/40 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-parchment-100 text-amber-700 flex items-center justify-center mb-3">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif font-bold text-sm text-roast-950">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-roast-600 mt-1.5 leading-relaxed">
                      {pillar.desc}
                    </p>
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
