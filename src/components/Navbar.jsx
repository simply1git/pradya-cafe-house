import React, { useState, useEffect } from 'react';
import { Coffee, Phone, MessageCircle, Menu as MenuIcon, X, Clock } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Our Story', href: '#about' },
    { name: 'Contact & Location', href: '#contact' },
  ];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Hello Prajwal, I'm visiting the Pradya Cafe House website and would like to get in touch!`);
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${text}`, '_blank');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-cafe-950/90 backdrop-blur-md shadow-lg shadow-black/20 py-3 border-b border-cafe-800/40' 
        : 'bg-gradient-to-b from-cafe-950/90 via-cafe-950/60 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-600 to-cafe-800 flex items-center justify-center text-white shadow-md shadow-amber-900/30 group-hover:scale-105 transition-transform">
              <Coffee className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white block">
                Pradya <span className="text-amber-400 font-normal">Cafe House</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-amber-200/80 font-medium block">
                Where every sip feels like home
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-cafe-100 hover:text-amber-300 hover:bg-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${CAFE_INFO.phone}`}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-amber-400/40 text-amber-300 text-xs font-semibold hover:bg-amber-400/10 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Us</span>
            </a>

            <button
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-semibold shadow-md shadow-emerald-950/40 transition-all hover:scale-105"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href={`tel:${CAFE_INFO.phone}`}
              className="p-2 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
              aria-label="Call cafe"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-cafe-200 hover:text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cafe-950/98 backdrop-blur-xl border-b border-cafe-800/80 px-4 pt-3 pb-6 animate-fadeIn">
          <div className="space-y-1.5 pb-3 border-b border-cafe-800/50">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-base font-medium text-cafe-100 hover:text-amber-300 hover:bg-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 flex flex-col gap-2.5">
            <a
              href={`tel:${CAFE_INFO.phone}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-amber-400/30 text-amber-300 font-semibold text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call Prajwal Kumar ({CAFE_INFO.formattedPhone})</span>
            </a>
            <button
              onClick={() => {
                handleWhatsAppClick();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

