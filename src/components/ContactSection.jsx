import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  UserPlus,
  Eye,
  ChevronDown,
} from 'lucide-react';
import { CAFE_INFO, MENU_ITEMS } from '../data/menuData';
import { getCafeOpenStatus } from '../utils/cafeHours';
import { downloadCafeVCard } from '../utils/vcard';

export default function ContactSection({ tray, onNotify }) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [status, setStatus] = useState(() => getCafeOpenStatus());
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'Table Reservation',
    guests: '2 Guests',
    date: todayIso,
    time: '6:30 PM',
    selectedItems: [],
    message: '',
  });

  const [copiedKey, setCopiedKey] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [submittedChannel, setSubmittedChannel] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setStatus(getCafeOpenStatus()), 60000);
    return () => clearInterval(timer);
  }, []);

  const copyToClipboard = async (text, key, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(`${label} copied to clipboard.`, 'info');
      setTimeout(() => setCopiedKey(''), 2200);
    } catch {
      onNotify(`Could not copy automatically: ${text}`, 'info');
    }
  };

  const toggleItemSelection = (itemName) => {
    setFormData((prev) => {
      const exists = prev.selectedItems.includes(itemName);
      return {
        ...prev,
        selectedItems: exists
          ? prev.selectedItems.filter((name) => name !== itemName)
          : [...prev.selectedItems, itemName],
      };
    });
  };

  const buildMessageContent = () => {
    const trayLines =
      tray.length > 0
        ? `\n🛒 *Tray Items:*\n` +
          tray.map((t) => `  • ${t.name} x${t.qty} (₹${t.price * t.qty})`).join('\n')
        : '';

    const quickItemsLine =
      formData.selectedItems.length > 0
        ? `\n☕ *Items of Interest:* ${formData.selectedItems.join(', ')}`
        : '';

    const scheduleLine =
      formData.inquiryType === 'Table Reservation'
        ? `\n👥 *Party Size:* ${formData.guests}\n📅 *Date & Time:* ${formData.date} at ${formData.time}`
        : `\n📅 *Preferred Date & Time:* ${formData.date} (${formData.time})`;

    return [
      `*INQUIRY — PRADYA CAFE HOUSE*`,
      `────────────────────────`,
      `👤 *Name:* ${formData.name.trim() || 'Guest'}`,
      `📞 *Phone:* ${formData.phone.trim() || 'Not provided'}`,
      formData.email.trim() ? `✉️ *Email:* ${formData.email.trim()}` : null,
      `📌 *Type:* ${formData.inquiryType}${scheduleLine}${quickItemsLine}${trayLines}`,
      `💬 *Note:* ${formData.message.trim() || 'Looking forward to visiting Yelahanka New Town!'}`,
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setFieldError('Please enter your name so Prajwal knows who to address.');
      return false;
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      setFieldError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return false;
    }
    setFieldError('');
    return true;
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const message = encodeURIComponent(buildMessageContent());
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${message}`, '_blank', 'noopener,noreferrer');
    setSubmittedChannel('WhatsApp');
    onNotify('Inquiry opened in WhatsApp! Tap send to connect with Prajwal.', 'success');
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const subject = encodeURIComponent(
      `${formData.inquiryType} — Pradya Cafe House (${formData.name.trim()})`
    );
    const body = encodeURIComponent(buildMessageContent());
    window.location.href = `mailto:${CAFE_INFO.email}?subject=${subject}&body=${body}`;
    setSubmittedChannel('Email');
    onNotify('Inquiry formatted in your email app.', 'success');
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-24 bg-roast-950 text-white relative overflow-hidden">
      <div className="grain-overlay absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-400 mb-2">
            Visit & Connect
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Reach Prajwal Kumar Directly
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-roast-200 leading-relaxed">
            Reserve a table, request a birthday cake, or drop by our cozy spot at{' '}
            <strong className="text-white">RWF West Colony, Yelahanka New Town</strong>.
          </p>
        </div>

        {/* 4 Direct Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {/* Card 1: Phone */}
          <div className="p-5 rounded-2xl bg-roast-900/60 border border-white/[0.08] hover:border-amber-500/40 backdrop-blur-md flex flex-col justify-between transition-colors">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/25 text-amber-300 flex items-center justify-center mb-4">
                <Phone className="w-4 h-4" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-roast-300">
                Direct Call
              </p>
              <h3 className="font-mono text-base font-bold text-white mt-1 tabular-nums">
                {CAFE_INFO.formattedPhone}
              </h3>
              <p className="text-xs text-roast-300 mt-1">Ask about fresh bakes or table space.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center gap-2">
              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="flex-1 h-9 inline-flex items-center justify-center rounded-xl bg-amber-400 hover:bg-amber-300 text-roast-950 text-xs font-bold transition-colors"
              >
                Call Now
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(CAFE_INFO.phone, 'phone', 'Phone number')}
                className="h-9 w-9 inline-flex items-center justify-center rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-roast-200 transition-colors"
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="p-5 rounded-2xl bg-roast-900/60 border border-white/[0.08] hover:border-emerald-500/40 backdrop-blur-md flex flex-col justify-between transition-colors">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 flex items-center justify-center mb-4">
                <MessageCircle className="w-4 h-4" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-roast-300">
                WhatsApp Host
              </p>
              <h3 className="font-serif text-base font-bold text-white mt-1">
                {CAFE_INFO.founder}
              </h3>
              <p className="text-xs text-roast-300 mt-1">Quick pre-orders & takeaway requests.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/[0.08]">
              <a
                href={`https://wa.me/91${CAFE_INFO.phone}?text=${encodeURIComponent(
                  'Hi Prajwal, I would like to connect with Pradya Cafe House!'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 3: Email */}
          <div className="p-5 rounded-2xl bg-roast-900/60 border border-white/[0.08] hover:border-amber-500/40 backdrop-blur-md flex flex-col justify-between transition-colors">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/25 text-amber-300 flex items-center justify-center mb-4">
                <Mail className="w-4 h-4" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-roast-300">
                Official Email
              </p>
              <h3 className="font-mono text-xs sm:text-sm font-bold text-white mt-1 break-all">
                {CAFE_INFO.email}
              </h3>
              <p className="text-xs text-roast-300 mt-1">Events, catering & group bookings.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center gap-2">
              <a
                href={`mailto:${CAFE_INFO.email}`}
                className="flex-1 h-9 inline-flex items-center justify-center rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-bold transition-colors"
              >
                Write Email
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(CAFE_INFO.email, 'email', 'Email address')}
                className="h-9 w-9 inline-flex items-center justify-center rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-roast-200 transition-colors"
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Card 4: Hours + Save vCard */}
          <div className="p-5 rounded-2xl bg-roast-900/60 border border-white/[0.08] hover:border-amber-500/40 backdrop-blur-md flex flex-col justify-between transition-colors">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/25 text-amber-300 flex items-center justify-center mb-4">
                <Clock className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <p
                  className={`font-mono text-[10px] uppercase tracking-wider font-bold ${
                    status.isOpen ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {status.shortLabel}
                </p>
              </div>
              <h3 className="font-mono text-base font-bold text-white mt-1 tabular-nums">
                {CAFE_INFO.hours.daily}
              </h3>
              <p className="text-xs text-roast-300 mt-1">Open every day · IST ({status.istTime})</p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  downloadCafeVCard();
                  onNotify('Contact card saved to your device!', 'success');
                }}
                className="w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-amber-200 text-xs font-bold transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Save Contact (.vcf)</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Interactive Hub: Reservation/Inquiry Form + Yelahanka Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 min-w-0 rounded-3xl bg-roast-900/70 border border-white/[0.09] p-6 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-white/[0.08]">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Book a Table or Send an Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-roast-300 mt-1">
                  Dispatches straight to Prajwal on WhatsApp or Email with zero middlemen.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-[11px] font-mono text-amber-200 shrink-0 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{showPreview ? 'Hide Slip' : 'Preview Slip'}</span>
              </button>
            </div>

            {submittedChannel && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-950/70 border border-emerald-500/40 flex items-center gap-3 text-emerald-100 text-xs sm:text-sm animate-fadeUp">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="font-bold text-white">
                    Message prepared for {submittedChannel}!
                  </p>
                  <p className="text-xs text-emerald-200/90 mt-0.5">
                    Confirm sending inside {submittedChannel}, or call {CAFE_INFO.formattedPhone} directly.
                  </p>
                </div>
              </div>
            )}

            <form className="space-y-5" noValidate>
              {/* Purpose selector */}
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-roast-300 mb-2">
                  Inquiry Purpose
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    'Table Reservation',
                    'Takeaway Order',
                    'Birthday / Cakes',
                    'General Inquiry',
                  ].map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setFormData({ ...formData, inquiryType: type })}
                      className={`h-10 px-3 rounded-xl text-xs font-semibold border transition-all ${
                        formData.inquiryType === type
                          ? 'bg-amber-400 text-roast-950 border-amber-400 font-bold shadow-md'
                          : 'bg-roast-950/70 text-roast-200 border-white/[0.08] hover:border-white/25'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-roast-200 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="contactName"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      setFieldError('');
                    }}
                    className="w-full h-11 px-4 rounded-xl bg-roast-950/80 border border-white/10 text-sm text-white placeholder-roast-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-roast-200 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    name="contactPhone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      setFieldError('');
                    }}
                    className="w-full h-11 px-4 rounded-xl bg-roast-950/80 border border-white/10 text-sm text-white placeholder-roast-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Date, Time, Guests (Always visible cleanly!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="contact-date" className="block text-xs font-medium text-roast-200 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="contact-date"
                    name="contactDate"
                    type="date"
                    value={formData.date}
                    min={todayIso}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-xl bg-roast-950/80 border border-white/10 text-sm text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
                  />
                </div>
                <div>
                  <label htmlFor="contact-time" className="block text-xs font-medium text-roast-200 mb-1.5">
                    Time (8 AM – 10 PM)
                  </label>
                  <div className="relative">
                    <select
                      id="contact-time"
                      name="contactTime"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-roast-950/80 border border-white/10 text-sm text-white appearance-none [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
                    >
                      <option value="8:30 AM">8:30 AM (Morning)</option>
                      <option value="10:30 AM">10:30 AM (Mid-Morning)</option>
                      <option value="1:00 PM">1:00 PM (Afternoon)</option>
                      <option value="4:30 PM">4:30 PM (Evening Chai)</option>
                      <option value="6:30 PM">6:30 PM (Evening)</option>
                      <option value="8:30 PM">8:30 PM (Night)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-roast-300 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                {formData.inquiryType === 'Table Reservation' ? (
                  <div>
                    <label htmlFor="contact-guests" className="block text-xs font-medium text-roast-200 mb-1.5">
                      Guests
                    </label>
                    <div className="relative">
                      <select
                        id="contact-guests"
                        name="contactGuests"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-roast-950/80 border border-white/10 text-sm text-white appearance-none [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
                      >
                        <option value="1 Guest">1 Guest</option>
                        <option value="2 Guests">2 Guests</option>
                        <option value="3–4 Guests">3–4 Guests</option>
                        <option value="5–8 Guests">5–8 Guests</option>
                        <option value="8+ Guests">8+ Guests</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-roast-300 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-roast-200 mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      id="contact-email"
                      name="contactEmail"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl bg-roast-950/80 border border-white/10 text-sm text-white placeholder-roast-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
                    />
                  </div>
                )}
              </div>

              {/* Menu Item Chips */}
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-roast-300 mb-2">
                  Mention Specific Menu Items (Optional)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {MENU_ITEMS.map((item) => {
                    const selected = formData.selectedItems.includes(item.name);
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => toggleItemSelection(item.name)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-all ${
                          selected
                            ? 'bg-amber-400 text-roast-950 border-amber-400 font-bold'
                            : 'bg-roast-950/60 text-roast-200 border-white/[0.08] hover:border-white/25'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '}
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-roast-200 mb-1.5">
                  Notes or Special Request
                </label>
                <textarea
                  id="contact-message"
                  name="contactMessage"
                  rows="3"
                  placeholder="e.g. Celebrating a birthday, extra ginger in chai, or quiet table..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3.5 rounded-xl bg-roast-950/80 border border-white/10 text-sm text-white placeholder-roast-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 resize-none"
                />
              </div>

              {/* Live Message Preview Box */}
              {showPreview && (
                <pre className="p-4 rounded-2xl bg-roast-950 border border-amber-500/30 font-mono text-[11px] text-amber-100 whitespace-pre-wrap leading-relaxed">
                  {buildMessageContent()}
                </pre>
              )}

              {fieldError && (
                <p className="text-xs font-semibold text-rose-200 bg-rose-950/80 border border-rose-500/40 rounded-xl px-4 py-3">
                  {fieldError}
                </p>
              )}

              {/* Dispatch Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full sm:w-auto sm:flex-1 h-12 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="w-full sm:w-auto h-12 px-6 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] active:scale-[0.98] text-white font-semibold text-sm border border-white/15 flex items-center justify-center gap-2 transition-all"
                >
                  <Mail className="w-4 h-4 text-amber-300" />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right: Real Yelahanka Location & Map */}
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <div className="p-6 rounded-3xl bg-roast-900/70 border border-white/[0.09] backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/25 text-amber-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Find Us in Yelahanka</h3>
                  <p className="font-mono text-[11px] text-roast-300">PIN · 560064</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-roast-950/80 border border-white/[0.08] mb-5 space-y-3">
                <div>
                  <p className="font-serif font-bold text-sm text-white">{CAFE_INFO.name}</p>
                  <p className="text-xs text-roast-200 mt-1 leading-relaxed">
                    {CAFE_INFO.address}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 underline underline-offset-4"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(CAFE_INFO.address, 'address', 'Cafe address')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-roast-300 hover:text-white transition-colors"
                  >
                    {copiedKey === 'address' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>Copy Address</span>
                  </button>
                </div>
              </div>

              {/* Embedded Map Centered on RWF West Colony, Yelahanka New Town */}
              <div className="h-64 rounded-2xl overflow-hidden border border-white/10 bg-roast-950">
                <iframe
                  title="Pradya Cafe House — RWF West Colony, Yelahanka New Town, Bengaluru 560064"
                  src={CAFE_INFO.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-roast-300">
                <span>Daily Hours</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {CAFE_INFO.hours.daily}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
