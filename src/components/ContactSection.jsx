import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Send, 
  Calendar, 
  Users, 
  CheckCircle, 
  Sparkles, 
  Coffee, 
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'Table Reservation',
    guests: '2 Guests',
    date: '',
    time: '',
    selectedItems: [],
    message: '',
  });

  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState(null);

  const availableQuickItems = [
    'Filter Coffee', 
    'Masala Tea', 
    'Ginger Tea', 
    'Lemon Tea', 
    'Chocolate Cake', 
    'Pastries', 
    'Cookies & Biscuits', 
    'Masala Maggi', 
    'Bread Omelette'
  ];

  const toggleItemSelection = (item) => {
    setFormData(prev => {
      const exists = prev.selectedItems.includes(item);
      return {
        ...prev,
        selectedItems: exists 
          ? prev.selectedItems.filter(i => i !== item)
          : [...prev.selectedItems, item]
      };
    });
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(CAFE_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CAFE_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const buildMessageContent = () => {
    const itemsPart = formData.selectedItems.length > 0 
      ? `\n☕ Items of Interest: ${formData.selectedItems.join(', ')}` 
      : '';
    const reservationPart = formData.inquiryType === 'Table Reservation' 
      ? `\n👥 Party Size: ${formData.guests}\n📅 Preferred Date/Time: ${formData.date || 'Today'} ${formData.time || 'Evening'}` 
      : '';

    return `*Inquiry for Pradya Cafe House*
👤 *Name*: ${formData.name || 'Valued Guest'}
📞 *Phone*: ${formData.phone || 'Not provided'}
✉️ *Email*: ${formData.email || 'Not provided'}
📌 *Purpose*: ${formData.inquiryType}${reservationPart}${itemsPart}
💬 *Message*: ${formData.message || 'Looking forward to visiting!'}`;
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!formData.name && !formData.phone) {
      alert("Please provide your name or contact number so Prajwal can assist you!");
      return;
    }
    const message = encodeURIComponent(buildMessageContent());
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${message}`, '_blank');
    setSubmittedStatus('whatsapp');
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pradya Cafe House Inquiry from ${formData.name || 'Guest'}`);
    const body = encodeURIComponent(buildMessageContent());
    window.location.href = `mailto:${CAFE_INFO.email}?subject=${subject}&body=${body}`;
    setSubmittedStatus('email');
  };

  return (
    <section id="contact" className="py-20 bg-cafe-950 text-white relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-cafe-700/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>We Would Love to Host You</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Get in Touch with Prajwal Kumar
          </h2>
          <p className="mt-3 text-sm sm:text-base text-cafe-200/90 font-light">
            Have a question, craving our special chai & cakes, or planning a group reservation? Reach out anytime — we reply promptly!
          </p>
        </div>

        {/* 4 Direct Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          
          {/* Card 1: Direct Call */}
          <div className="p-5 rounded-2xl bg-cafe-900/80 border border-cafe-800 hover:border-amber-500/40 transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-xs uppercase tracking-wider text-cafe-400 font-semibold">Direct Phone Call</p>
              <h3 className="font-serif text-lg font-bold text-white mt-1">{CAFE_INFO.formattedPhone}</h3>
              <p className="text-xs text-cafe-300 mt-1">Direct line to Prajwal Kumar. Quickest for table inquiries.</p>
            </div>
            <div className="pt-4 mt-3 border-t border-cafe-800 flex items-center gap-2">
              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="flex-1 text-center py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-cafe-950 text-xs font-bold transition-colors"
              >
                Call Now
              </a>
              <button
                onClick={handleCopyPhone}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-cafe-300 hover:text-white transition-colors"
                title="Copy Phone Number"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Card 2: WhatsApp Chat */}
          <div className="p-5 rounded-2xl bg-cafe-900/80 border border-cafe-800 hover:border-emerald-500/40 transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <p className="text-xs uppercase tracking-wider text-cafe-400 font-semibold">Instant WhatsApp</p>
              <h3 className="font-serif text-lg font-bold text-white mt-1">+91 8296507938</h3>
              <p className="text-xs text-cafe-300 mt-1">Pre-order snacks, ask menu specials, or send instant feedback.</p>
            </div>
            <div className="pt-4 mt-3 border-t border-cafe-800">
              <a
                href={`https://wa.me/91${CAFE_INFO.phone}?text=${encodeURIComponent("Hi Prajwal! I would like to inquire about Pradya Cafe House.")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-950 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 3: Direct Email */}
          <div className="p-5 rounded-2xl bg-cafe-900/80 border border-cafe-800 hover:border-amber-500/40 transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-xs uppercase tracking-wider text-cafe-400 font-semibold">Official Email</p>
              <h3 className="font-serif text-sm sm:text-base font-bold text-white mt-1 break-all">{CAFE_INFO.email}</h3>
              <p className="text-xs text-cafe-300 mt-1">Perfect for corporate catering, partnerships, and event booking.</p>
            </div>
            <div className="pt-4 mt-3 border-t border-cafe-800 flex items-center gap-2">
              <a
                href={`mailto:${CAFE_INFO.email}`}
                className="flex-1 text-center py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                Write Email
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-cafe-300 hover:text-white transition-colors"
                title="Copy Email Address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Card 4: Operating Hours & Host */}
          <div className="p-5 rounded-2xl bg-cafe-900/80 border border-cafe-800 hover:border-amber-500/40 transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">Open All 7 Days</p>
              </div>
              <h3 className="font-serif text-base font-bold text-white mt-1">7:30 AM – 10:30 PM</h3>
              <p className="text-xs text-cafe-300 mt-1">Weekend extended service until 11:00 PM for late tea cravings.</p>
            </div>
            <div className="pt-4 mt-3 border-t border-cafe-800 text-[11px] text-cafe-400 flex items-center justify-between">
              <span>Hosted with care by</span>
              <span className="font-semibold text-amber-300">{CAFE_INFO.founder}</span>
            </div>
          </div>

        </div>

        {/* Main 2-Column Layout: Interactive Form + Map & Visit Info */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Inquiry & Reservation Form */}
          <div className="lg:col-span-7 bg-cafe-900/90 rounded-3xl p-6 sm:p-8 border border-cafe-800 shadow-2xl backdrop-blur-md">
            
            <div className="flex items-center justify-between pb-6 border-b border-cafe-800 mb-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">Send an Inquiry or Reserve a Table</h3>
                <p className="text-xs sm:text-sm text-cafe-300 mt-1">
                  Choose your preferences; you can instantly dispatch via WhatsApp or Email.
                </p>
              </div>
              <div className="hidden sm:block">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                  Instant Dispatch
                </span>
              </div>
            </div>

            {submittedStatus && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-600/50 flex items-center gap-3 text-emerald-200 text-xs sm:text-sm animate-fadeIn">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Thank you! Your inquiry was prepared.</p>
                  <p className="text-emerald-300/90 text-xs mt-0.5">
                    Prajwal Kumar received your inquiry via {submittedStatus === 'whatsapp' ? 'WhatsApp' : 'Email'}. You can also call directly anytime.
                  </p>
                </div>
              </div>
            )}

            <form className="space-y-5">
              
              {/* Inquiry Type Radio / Buttons */}
              <div>
                <label className="block text-xs font-semibold text-cafe-300 uppercase tracking-wider mb-2">
                  What can we help you with?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    'Table Reservation', 
                    'Takeaway Order', 
                    'Party Catering', 
                    'General Inquiry'
                  ].map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setFormData({ ...formData, inquiryType: type })}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all border ${
                        formData.inquiryType === type
                          ? 'bg-amber-500 text-cafe-950 border-amber-400 shadow-md font-bold'
                          : 'bg-cafe-950/60 text-cafe-300 border-cafe-800 hover:border-cafe-700 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name and Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-cafe-300 mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Chandra"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-cafe-950/80 border border-cafe-800 text-sm text-white placeholder-cafe-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-cafe-300 mb-1.5">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-cafe-950/80 border border-cafe-800 text-sm text-white placeholder-cafe-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Email & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-cafe-300 mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="yourname@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-cafe-950/80 border border-cafe-800 text-sm text-white placeholder-cafe-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                  />
                </div>

                {formData.inquiryType === 'Table Reservation' ? (
                  <div>
                    <label className="block text-xs font-medium text-cafe-300 mb-1.5">
                      Number of Guests
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-cafe-950/80 border border-cafe-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                    >
                      <option value="1 Guest">1 Guest</option>
                      <option value="2 Guests">2 Guests (Cozy Pair)</option>
                      <option value="3-4 Guests">3-4 Guests (Small Group)</option>
                      <option value="5-8 Guests">5-8 Guests (Celebration)</option>
                      <option value="8+ Guests">8+ Guests (Party Table)</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-cafe-300 mb-1.5">
                      Preferred Date or Time
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Today evening / Saturday 5 PM"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-cafe-950/80 border border-cafe-800 text-sm text-white placeholder-cafe-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                    />
                  </div>
                )}
              </div>

              {/* Quick Item Selection for pre-orders */}
              <div>
                <label className="block text-xs font-semibold text-cafe-300 uppercase tracking-wider mb-2">
                  Select Items You're Interested In (Click to toggle):
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableQuickItems.map((item) => {
                    const isSelected = formData.selectedItems.includes(item);
                    return (
                      <button
                        type="button"
                        key={item}
                        onClick={() => toggleItemSelection(item)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                          isSelected
                            ? 'bg-amber-500 text-cafe-950 border-amber-400 font-bold'
                            : 'bg-cafe-950/50 text-cafe-300 border-cafe-800 hover:border-cafe-600'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}{item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special Message */}
              <div>
                <label className="block text-xs font-medium text-cafe-300 mb-1.5">
                  Special Notes or Requirements
                </label>
                <textarea
                  rows="3"
                  placeholder="e.g. Need extra spicy Maggi, birthday candle on chocolate cake, or quiet corner for reading..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-cafe-950/80 border border-cafe-800 text-sm text-white placeholder-cafe-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-950/50 transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-200" />
                  <span>Send via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all"
                >
                  <Mail className="w-4 h-4 text-amber-300" />
                  <span>Send via Email</span>
                </button>
              </div>

              <p className="text-[11px] text-center text-cafe-400">
                🔒 We respect your privacy. Inquiries are sent directly to Prajwal Kumar ({CAFE_INFO.phone}) without third-party tracking.
              </p>

            </form>
          </div>

          {/* Right Column: Interactive Map, Address & Cafe Amenities */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address & Direction Card */}
            <div className="p-6 rounded-3xl bg-cafe-900/90 border border-cafe-800 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-white">Visit Pradya Cafe House</h4>
                  <p className="text-xs text-cafe-300">Cozy seating in Bengaluru</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cafe-950/70 border border-cafe-800/80 mb-5">
                <p className="text-sm font-semibold text-white">Pradya Cafe House</p>
                <p className="text-xs text-cafe-300 mt-1 leading-relaxed">
                  {CAFE_INFO.address}
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs">
                  <a
                    href="https://maps.google.com/?q=Pradya+Cafe+House+Bengaluru"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="h-64 rounded-2xl overflow-hidden border border-cafe-800 shadow-inner relative">
                <iframe
                  title="Pradya Cafe House Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124414.54474775439!2d77.534072!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'contrast(1.05) saturate(1.1)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Amenities list */}
              <div className="mt-6 pt-5 border-t border-cafe-800">
                <p className="text-xs font-semibold text-cafe-300 uppercase tracking-wider mb-3">
                  Cafe Highlights & Amenities
                </p>
                <div className="grid grid-cols-2 gap-2.5 text-xs text-cafe-200">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400">☕</span>
                    <span>Fresh Decoction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400">📶</span>
                    <span>Free High-Speed Wi-Fi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400">🛵</span>
                    <span>Takeaway & Delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400">🅿️</span>
                    <span>Easy Two-Wheeler Parking</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

