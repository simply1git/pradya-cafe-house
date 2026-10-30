import React, { useState } from 'react';
import { Coffee, Cake, Utensils, Sparkles, Clock, Search, MessageCircle, Heart } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, CAFE_INFO } from '../data/menuData';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOrderWhatsApp = (itemName, price) => {
    const message = encodeURIComponent(`Hello Prajwal, I would like to order / inquire about "${itemName}" (₹${price}) from Pradya Cafe House.`);
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${message}`, '_blank');
  };

  return (
    <section id="menu" className="py-20 bg-cafe-100 text-cafe-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cafe-200 border border-cafe-300 text-cafe-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Handcrafted Flavors</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-cafe-950 tracking-tight">
            Our Signature Menu
          </h2>
          <p className="mt-3 text-base text-cafe-700">
            From sunrise chai and pour-over coffee to oven-hot pastries and hearty comfort snacks, every recipe is made with authentic love.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-cafe-200">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-cafe-900 text-amber-300 shadow-md shadow-cafe-950/20 scale-105'
                      : 'bg-white text-cafe-700 hover:bg-cafe-200/80 border border-cafe-200'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-cafe-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search chai, maggi, cake..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-cafe-300 text-xs sm:text-sm text-cafe-900 placeholder-cafe-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-cafe-400 hover:text-cafe-700"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-cafe-200">
            <Coffee className="w-12 h-12 text-cafe-300 mx-auto mb-3" />
            <p className="text-lg font-serif font-bold text-cafe-800">No matching items found</p>
            <p className="text-sm text-cafe-500 mt-1">Try searching for coffee, tea, cake, or biscuits.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-lg bg-cafe-900 text-amber-300 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden border border-cafe-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-cafe-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Tag badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-cafe-950 shadow-sm">
                    {item.tag}
                  </span>

                  {/* Price Tag */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-cafe-950/85 backdrop-blur-sm text-amber-300 font-serif font-bold text-base shadow">
                    ₹{item.price}
                  </div>

                  {/* Prep Time */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] font-medium text-white/90 drop-shadow">
                    <Clock className="w-3.5 h-3.5 text-amber-300" />
                    <span>{item.prepTime}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-cafe-950 group-hover:text-amber-800 transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-cafe-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="mt-5 pt-4 border-t border-cafe-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-cafe-500 capitalize">
                      {item.category === 'drinks' ? 'Beverage' : item.category === 'bakery' ? 'Bakery Item' : 'Hot Meal'}
                    </span>

                    <button
                      onClick={() => handleOrderWhatsApp(item.name, item.price)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300/60 text-emerald-800 text-xs font-bold transition-colors"
                      title="Quick Order via WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Order on WhatsApp</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-cafe-900 to-cafe-950 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-cafe-800">
          <div>
            <h4 className="font-serif text-xl sm:text-2xl font-bold">Have special dietary preferences or bulk orders?</h4>
            <p className="text-xs sm:text-sm text-cafe-200 mt-1">
              We cater for birthday parties, meetings, and personalized sweet boxes.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-cafe-950 font-bold text-xs sm:text-sm shadow-md whitespace-nowrap transition-colors"
          >
            Talk to Prajwal Kumar
          </a>
        </div>

      </div>
    </section>
  );
}

