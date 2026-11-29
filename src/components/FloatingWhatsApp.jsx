import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const text = encodeURIComponent(
      `Hi Prajwal! I'm on the Pradya Cafe House website and have a quick question.`
    );
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group h-12 sm:h-13 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.97] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] border border-emerald-400/40 flex items-center gap-2 transition-all duration-200"
      aria-label="Chat with Prajwal on WhatsApp"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold tracking-wide">Chat on WhatsApp</span>
    </button>
  );
}
