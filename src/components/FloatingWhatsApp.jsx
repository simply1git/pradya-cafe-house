import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleClick = () => {
    const text = encodeURIComponent(`Hi Prajwal! I'm on the Pradya Cafe House website and would love to ask about your menu / reserve a table.`);
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      
      {/* Tooltip Popup */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 py-2 px-3.5 rounded-2xl bg-white text-cafe-950 shadow-2xl border border-cafe-200 text-xs font-medium animate-bounce">
          <span>💬 Chat with Prajwal</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-cafe-400 hover:text-cafe-700"
            aria-label="Close message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={handleClick}
        className="relative group p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-emerald-950/40 hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-400/40 animate-ping pointer-events-none" />
        <MessageCircle className="w-6 h-6 text-white drop-shadow" />
      </button>

    </div>
  );
}

