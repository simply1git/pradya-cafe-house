import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  UserPlus,
  Clock,
  Coffee,
} from 'lucide-react';
import { CAFE_INFO, CAFE_IMAGES } from '../data/menuData';
import { getCafeOpenStatus } from '../utils/cafeHours';
import { downloadCafeVCard } from '../utils/vcard';

export default function Hero({ onNotify }) {
  const [status, setStatus] = useState(() => getCafeOpenStatus());

  useEffect(() => {
    const timer = setInterval(() => setStatus(getCafeOpenStatus()), 60000);
    return () => clearInterval(timer);
  }, []);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Prajwal, I'm visiting Pradya Cafe House's website and would love to connect!`
    );
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleSaveContact = () => {
    downloadCafeVCard();
    onNotify('Contact card saved! Open the .vcf file to add Prajwal Kumar to your contacts.', 'success');
  };

  return (
    <section
      id="home"
      className="scroll-mt-20 relative min-h-[92vh] flex items-center pt-28 pb-16 sm:pb-24 overflow-hidden bg-roast-950 text-white"
    >
      {/* Bespoke Editorial Cafe Photography Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={CAFE_IMAGES.hero}
          alt="Sunlit corner table at Pradya Cafe House with steaming coffee and pastries"
          className="w-full h-full object-cover object-center opacity-45 animate-subtleZoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-roast-950 via-roast-950/85 to-roast-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-roast-950 via-transparent to-roast-950/55" />
        <div className="grain-overlay absolute inset-0 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 min-w-0 space-y-6 animate-fadeUp">
            {/* Live IST Status & Location Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-full bg-roast-900/80 border border-white/15 backdrop-blur-md text-xs font-mono">
              <span className="inline-flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <span className={status.isOpen ? 'text-emerald-300 font-semibold' : 'text-amber-300 font-semibold'}>
                  {status.label}
                </span>
              </span>
              <span className="text-white/25">|</span>
              <span className="text-roast-200">RWF West Colony, Yelahanka</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              Where Every Sip <br />
              <span className="italic font-semibold text-amber-300">
                Feels Like Home.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-roast-100/90 max-w-xl leading-relaxed">
              Welcome to <strong className="text-white font-semibold">Pradya Cafe House</strong> in{' '}
              <span className="text-amber-200">Yelahanka New Town</span> — hosted by{' '}
              <strong className="text-white font-semibold">{CAFE_INFO.founder}</strong>. Drop by for freshly pounded ginger tea, frothy filter coffee, oven-warm cakes, masala Maggi, and crispy bread omelettes.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#menu"
                className="group inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 active:scale-[0.98] text-roast-950 font-bold text-sm shadow-xl shadow-black/30 transition-all"
              >
                <span>Build Your Order</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white/[0.08] hover:bg-white/[0.15] active:scale-[0.98] text-white font-semibold text-sm border border-white/15 backdrop-blur-md transition-all"
              >
                <MapPin className="w-4 h-4 text-amber-300" />
                <span>Contact & Directions</span>
              </a>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 h-12 px-5 rounded-full bg-emerald-600/90 hover:bg-emerald-500 active:scale-[0.98] text-white font-semibold text-sm border border-emerald-400/30 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>
            </div>

            {/* Key Quick-Fact Strip */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-start gap-x-7 gap-y-3 max-w-lg">
              <div>
                <p className="font-mono text-base sm:text-xl font-bold text-amber-300 tabular-nums">
                  8 AM – 10 PM
                </p>
                <p className="text-[11px] text-roast-300 mt-0.5">Open Every Day</p>
              </div>
              <div>
                <p className="font-mono text-base sm:text-xl font-bold text-amber-300 tabular-nums">
                  ₹25 – ₹90
                </p>
                <p className="text-[11px] text-roast-300 mt-0.5">Honest Cafe Pricing</p>
              </div>
              <div>
                <p className="font-mono text-base sm:text-xl font-bold text-amber-300">
                  Freshly Made
                </p>
                <p className="text-[11px] text-roast-300 mt-0.5">Brewed on Order</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Host & Signature Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative rounded-3xl bg-roast-900/75 border border-white/12 backdrop-blur-xl p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden">
                <img
                  src={CAFE_IMAGES.chai}
                  alt="Steaming kulhad masala chai with fresh crushed ginger and spices"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-roast-950 via-roast-950/20 to-transparent" />

                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-roast-950/80 backdrop-blur-md border border-white/15 font-mono text-[11px] text-amber-200">
                  <Coffee className="w-3.5 h-3.5 text-amber-400" />
                  <span>Freshly Poured Daily</span>
                </div>

                <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 sm:p-4 rounded-2xl bg-roast-950/85 backdrop-blur-md border border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                        Direct Host Line
                      </p>
                      <p className="font-serif text-base font-bold text-white mt-0.5">
                        {CAFE_INFO.founder}
                      </p>
                      <p className="font-mono text-xs text-roast-200 mt-0.5">
                        {CAFE_INFO.formattedPhone}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSaveContact}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 text-[11px] font-semibold transition-colors shrink-0"
                      title="Save Prajwal Kumar to your phone contacts"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Save Contact</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Address Strip below visual */}
              <div className="px-2 sm:px-3 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-roast-200">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{CAFE_INFO.shortAddress}</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-roast-300 shrink-0">
                  <Clock className="w-3 h-3 text-amber-400" />
                  <span>{status.istTime} IST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
