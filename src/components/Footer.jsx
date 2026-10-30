import React from 'react';
import { Coffee, Phone, Mail, MapPin, Heart, ArrowUp } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cafe-950 text-cafe-300 border-t border-cafe-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-cafe-900">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-white">
                <Coffee className="w-5 h-5 text-amber-200" />
              </div>
              <span className="font-serif text-xl font-bold text-white tracking-tight">
                Pradya <span className="text-amber-400 font-normal">Cafe House</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-cafe-400 leading-relaxed font-light">
              "{CAFE_INFO.tagline}." <br />
              An artisanal cafe in Bengaluru serving hot teas, filter coffee, artisan pastries, and comforting bites with heartfelt hospitality.
            </p>
            <p className="text-xs text-amber-400/90 font-semibold">
              Proudly founded & hosted by {CAFE_INFO.founder}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="hover:text-amber-300 transition-colors">Home & Welcome</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-amber-300 transition-colors">Signature Menu</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-300 transition-colors">Our Story & Heritage</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-300 transition-colors">Table Reservation & Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-white transition-colors">
                  {CAFE_INFO.formattedPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${CAFE_INFO.email}`} className="hover:text-white transition-colors break-all">
                  {CAFE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>{CAFE_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
              Opening Hours
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-cafe-300">
              <p className="flex justify-between">
                <span>Mon – Fri:</span>
                <span className="font-semibold text-white">{CAFE_INFO.hours.weekdays}</span>
              </p>
              <p className="flex justify-between">
                <span>Sat – Sun:</span>
                <span className="font-semibold text-white">{CAFE_INFO.hours.weekends}</span>
              </p>
              <div className="mt-4 pt-3 border-t border-cafe-900 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for Dine-In & Takeaway</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cafe-500">
          <p>© {new Date().getFullYear()} Pradya Cafe House. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Prajwal Kumar
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-cafe-900 hover:bg-cafe-800 text-cafe-300 hover:text-white transition-colors"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

