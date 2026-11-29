import React, { useState } from 'react';
import { Search, X, Plus, Minus, Clock, Sparkles, ShoppingBag } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';

export default function MenuSection({ tray, onAddItem, onUpdateQty, onOpenTray }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNotes, setSelectedNotes] = useState({});

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const getCategoryCount = (catId) =>
    catId === 'all'
      ? MENU_ITEMS.length
      : MENU_ITEMS.filter((item) => item.category === catId).length;

  const getSelectedOption = (item) =>
    selectedNotes[item.id] ?? (item.options && item.options[0]) ?? '';

  const getTrayEntry = (item) => {
    const note = getSelectedOption(item);
    const key = `${item.id}::${note}`;
    return tray.find((entry) => entry.key === key);
  };

  const getTotalItemQtyInTray = (itemId) =>
    tray
      .filter((entry) => entry.id === itemId)
      .reduce((sum, entry) => sum + entry.qty, 0);

  const totalTrayItems = tray.reduce((sum, entry) => sum + entry.qty, 0);
  const totalTrayAmount = tray.reduce((sum, entry) => sum + entry.price * entry.qty, 0);

  return (
    <section id="menu" className="scroll-mt-20 py-16 sm:py-24 bg-parchment-50 text-roast-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-roast-100 border border-roast-200 text-roast-800 font-mono text-[11px] font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Freshly Brewed & Baked Daily</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-roast-950">
              Our Cafe Menu
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-roast-700 leading-relaxed">
              Tap <strong>Add to Tray</strong> to build an itemized order slip, customize your brew or spice preference, and send it straight to Prajwal on WhatsApp.
            </p>
          </div>

          {/* Live Tray Summary Pill on Desktop */}
          {totalTrayItems > 0 && (
            <button
              type="button"
              onClick={onOpenTray}
              className="self-start lg:self-auto inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-roast-950 text-white shadow-lg hover:bg-roast-900 active:scale-[0.98] transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold">
                {totalTrayItems} {totalTrayItems === 1 ? 'item' : 'items'} in Tray
              </span>
              <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                ₹{totalTrayAmount}
              </span>
              <span className="text-xs text-amber-400 font-bold">Review →</span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 mb-8 border-b border-roast-200/80">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-all shrink-0 ${
                    isActive
                      ? 'bg-roast-950 text-amber-300 shadow-md'
                      : 'bg-white text-roast-700 border border-roast-200 hover:border-roast-400'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md tabular-nums ${
                      isActive ? 'bg-white/10 text-amber-200' : 'bg-parchment-100 text-roast-500'
                    }`}
                  >
                    {getCategoryCount(cat.id)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <Search className="w-4 h-4 text-roast-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="menu-search"
              name="menuSearch"
              type="text"
              placeholder="Search chai, maggi, cakes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-roast-200 text-sm text-roast-950 placeholder-roast-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-roast-400 hover:text-roast-800 hover:bg-roast-100"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-roast-200/80">
            <p className="font-serif text-xl font-bold text-roast-900">No items match "{searchQuery}"</p>
            <p className="text-sm text-roast-600 mt-1">
              Try searching for tea, filter coffee, cake, cookies, Maggi, or omelette.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 h-10 px-5 rounded-xl bg-roast-950 text-amber-300 text-xs font-bold"
            >
              Show All {MENU_ITEMS.length} Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const selectedOption = getSelectedOption(item);
              const activeEntry = getTrayEntry(item);
              const totalForThisItem = getTotalItemQtyInTray(item.id);

              return (
                <article
                  key={item.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-roast-200/80 shadow-sm hover:shadow-[0_12px_36px_rgba(39,23,14,0.1)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Edge-to-Edge Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-roast-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onError={(e) => {
                          if (e.currentTarget.src !== item.fallbackImage) {
                            e.currentTarget.src = item.fallbackImage;
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-roast-950/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-200">
                          {item.tag}
                        </span>

                        {/* Veg / Egg Indian Cafe Indicator */}
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/95 text-[10px] font-mono font-bold ${
                            item.dietary === 'egg' ? 'text-amber-800' : 'text-emerald-800'
                          }`}
                          title={item.dietary === 'egg' ? 'Contains Egg' : '100% Vegetarian'}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              item.dietary === 'egg' ? 'bg-amber-600' : 'bg-emerald-600'
                            }`}
                          />
                          {item.dietary === 'egg' ? 'EGG' : 'VEG'}
                        </span>
                      </div>

                      {/* Bottom Metadata */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-white/95 drop-shadow">
                          <Clock className="w-3.5 h-3.5 text-amber-300" />
                          {item.prepTime}
                        </span>

                        <span className="px-3 py-1 rounded-full bg-amber-400 text-roast-950 font-mono font-extrabold text-sm tabular-nums shadow">
                          ₹{item.price}
                        </span>
                      </div>
                    </div>

                    {/* Card Text & Custom Options */}
                    <div className="p-5 pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg font-bold text-roast-950 leading-snug">
                          {item.name}
                        </h3>
                        {totalForThisItem > 0 && (
                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 shrink-0 tabular-nums">
                            {totalForThisItem} in tray
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs text-roast-600 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Quick Customization Chips */}
                      {item.options && item.options.length > 0 && (
                        <div className="mt-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-roast-400 mb-1.5">
                            Preference
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.options.map((opt) => {
                              const isSelected = selectedOption === opt;
                              return (
                                <button
                                  type="button"
                                  key={opt}
                                  onClick={() =>
                                    setSelectedNotes((prev) => ({ ...prev, [item.id]: opt }))
                                  }
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                                    isSelected
                                      ? 'bg-roast-900 text-amber-200 border-roast-900'
                                      : 'bg-parchment-50 text-roast-700 border-roast-200 hover:border-roast-400'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="px-5 pb-5 pt-2">
                    {activeEntry ? (
                      <div className="flex items-center justify-between h-11 px-2 rounded-xl bg-roast-950 text-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(activeEntry.key, activeEntry.qty - 1)}
                          className="w-9 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 active:scale-95 transition-all"
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus className="w-4 h-4 text-amber-300" />
                        </button>
                        <span className="font-mono text-xs font-bold tabular-nums">
                          {activeEntry.qty} × {selectedOption}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(activeEntry.key, activeEntry.qty + 1)}
                          className="w-9 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 active:scale-95 transition-all"
                          aria-label={`Add another ${item.name}`}
                        >
                          <Plus className="w-4 h-4 text-amber-300" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddItem(item, selectedOption)}
                        className="w-full h-11 rounded-xl bg-parchment-100 hover:bg-amber-500 text-roast-950 border border-roast-200 hover:border-amber-500 font-bold text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add to Tray · ₹{item.price}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Mobile Tray Bar (hidden on sm+ to never block desktop cards) */}
      {totalTrayItems > 0 && (
        <div className="sm:hidden fixed bottom-4 left-4 right-20 z-40">
          <button
            type="button"
            onClick={onOpenTray}
            className="w-full flex items-center justify-between gap-3 px-4 h-12 rounded-2xl bg-roast-950 hover:bg-roast-900 text-white border border-amber-400/35 shadow-[0_14px_40px_rgba(0,0,0,0.4)] active:scale-[0.98] transition-all"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-xs font-bold whitespace-nowrap">
                {totalTrayItems} {totalTrayItems === 1 ? 'Item' : 'Items'} ·{' '}
                <span className="font-mono text-amber-300 tabular-nums">₹{totalTrayAmount}</span>
              </span>
            </div>
            <span className="text-xs font-bold text-amber-400 whitespace-nowrap">
              Order Slip →
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
