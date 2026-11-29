import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, Clock } from 'lucide-react';
import BrandMark from './BrandMark';
import { CAFE_INFO } from '../data/menuData';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-roast-950 text-roast-300 border-t border-white/[0.08] pt-14 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandMark className="w-10 h-10 shrink-0" dark />
              <div>
                <span className="font-serif text-lg font-bold text-white block">
                  Pradya <span className="text-amber-400 font-normal">Cafe House</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-roast-400">
                  Hosted by {CAFE_INFO.founder}
                </span>
              </div>
            </div>
            <p className="text-xs text-roast-300 leading-relaxed italic font-serif">
              "{CAFE_INFO.tagline}"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-[11px] font-bold text-white uppercase tracking-wider mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="hover:text-amber-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-amber-300 transition-colors">
                  Cafe Menu & Order Tray
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-300 transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-amber-300 transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-300 transition-colors">
                  Contact & Map
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-mono text-[11px] font-bold text-white uppercase tracking-wider mb-3">
              Contact
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href={`tel:${CAFE_INFO.phone}`} className="font-mono hover:text-white">
                  {CAFE_INFO.formattedPhone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href={`mailto:${CAFE_INFO.email}`} className="font-mono hover:text-white break-all">
                  {CAFE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                <span className="leading-relaxed">{CAFE_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="font-mono text-[11px] font-bold text-white uppercase tracking-wider mb-3">
              Visiting Hours
            </h4>
            <div className="p-4 rounded-2xl bg-roast-900/60 border border-white/[0.08] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-amber-300 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>Monday – Sunday</span>
              </div>
              <p className="font-mono text-sm font-bold text-white tabular-nums">
                {CAFE_INFO.hours.daily}
              </p>
              <p className="text-[11px] text-roast-400">Open all 7 days in Yelahanka New Town</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-roast-400 sm:pr-44">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="h-9 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] text-roast-200 hover:text-white inline-flex items-center gap-1.5 transition-colors"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
