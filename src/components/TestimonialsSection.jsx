import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';
import { TESTIMONIALS } from '../data/menuData';

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-cafe-100 text-cafe-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cafe-200 text-cafe-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Heart className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
            <span>Community Love</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-cafe-950">
            What Our Guests Cherish
          </h2>
          <p className="mt-2 text-sm text-cafe-700">
            Every smile and return visit inspires us to brew with more heart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-white border border-cafe-200/80 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 mb-3 text-amber-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-cafe-700 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-cafe-100 flex items-center justify-between">
                <div>
                  <p className="font-serif font-bold text-sm text-cafe-900">{review.name}</p>
                  <p className="text-[11px] text-cafe-500">{review.role}</p>
                </div>
                <Quote className="w-6 h-6 text-cafe-200" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

