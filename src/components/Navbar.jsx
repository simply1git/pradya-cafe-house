import React, { useState, useEffect } from 'react';
import { Phone, ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { CAFE_INFO } from '../data/menuData';
import { getCafeOpenStatus } from '../utils/cafeHours';

export default function Navbar({ trayCount, onOpenTray }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState(() => getCafeOpenStatus());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    const interval = setInterval(() => setStatus(getCafeOpenStatus()), 60000);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Our Story', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact & Visit', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-roast-950/95 backdrop-blur-lg shadow-xl shadow-black/25 py-3 border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-roast-950/95 via-roast-950/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <BrandMark className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 group-hover:scale-105 transition-transform duration-200" />
            <div className="min-w-0">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white block truncate">
                Pradya <span className="text-amber-400 font-normal">Cafe House</span>
              </span>
              <span className="font-mono text-[10px] tracking-wider uppercase text-roast-300 block truncate">
                Yelahanka New Town<span className="hidden sm:inline"> · 560064</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-roast-100 hover:text-amber-300 hover:bg-white/[0.06] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live IST Hours Chip */}
            <div
              className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-mono text-roast-100"
              title={`Current Bengaluru time: ${status.istTime}`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span>{status.shortLabel}</span>
            </div>

            {/* Cafe Tray Button */}
            <button
              type="button"
              onClick={onOpenTray}
              className="relative flex items-center gap-2 h-10 px-3.5 rounded-full bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-roast-950 font-bold text-xs shadow-lg shadow-amber-950/30 transition-all"
              aria-label="Open order tray"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Order Tray</span>
              <span className="font-mono inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-roast-950 text-amber-300 text-[11px] tabular-nums">
                {trayCount}
              </span>
            </button>

            {/* Call CTA */}
            <a
              href={`tel:${CAFE_INFO.phone}`}
              className="hidden sm:flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] text-white text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <span>{CAFE_INFO.phone}</span>
            </a>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl text-roast-100 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-roast-950 border-t border-white/10 mt-3 px-4 py-5 space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-mono text-roast-100">
              <span
                className={`w-2 h-2 rounded-full ${
                  status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span>{status.label}</span>
            </div>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center h-11 px-3 rounded-xl text-sm font-medium text-roast-100 hover:text-amber-300 hover:bg-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href={`tel:${CAFE_INFO.phone}`}
            className="flex items-center justify-center gap-2 w-full h-11 rounded-xl bg-amber-500 text-roast-950 font-bold text-sm"
          >
            <Phone className="w-4 h-4" />
            <span>Call Prajwal ({CAFE_INFO.formattedPhone})</span>
          </a>
        </div>
      )}
    </header>
  );
}
