import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Mail,
  ShoppingBag,
  Clock,
  Utensils,
  ChevronDown,
} from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export default function OrderTrayDrawer({
  isOpen,
  onClose,
  tray,
  onUpdateQty,
  onRemoveItem,
  onClearTray,
  onNotify,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [serviceType, setServiceType] = useState('Dine-In');
  const [arrivalTime, setArrivalTime] = useState('In 15 mins');
  const [kitchenNote, setKitchenNote] = useState('');
  const [fieldError, setFieldError] = useState('');

  if (!isOpen) return null;

  const totalItems = tray.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = tray.reduce((sum, entry) => sum + entry.price * entry.qty, 0);

  const buildOrderSlipText = () => {
    const lines = tray.map(
      (entry, idx) =>
        `${idx + 1}. ${entry.name} x${entry.qty} = ₹${entry.price * entry.qty}${
          entry.note ? ` (${entry.note})` : ''
        }`
    );

    return [
      `*NEW ORDER SLIP — PRADYA CAFE HOUSE*`,
      `────────────────────────`,
      `👤 *Guest:* ${customerName.trim()}`,
      `📞 *Phone:* ${customerPhone.trim()}`,
      `🍽️ *Mode:* ${serviceType} (${arrivalTime})`,
      ``,
      `*Items:*`,
      ...lines,
      `────────────────────────`,
      `💰 *Estimated Total:* ₹${subtotal}`,
      kitchenNote.trim() ? `📝 *Kitchen Note:* ${kitchenNote.trim()}` : null,
      ``,
      `Sent from Pradya Cafe House Website · Yelahanka New Town`,
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const validateGuest = () => {
    if (!customerName.trim()) {
      setFieldError('Please enter your name so Prajwal knows who the order is for.');
      return false;
    }
    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 10) {
      setFieldError('Please enter a valid 10-digit phone number for order confirmation.');
      return false;
    }
    setFieldError('');
    return true;
  };

  const handleWhatsAppDispatch = () => {
    if (!validateGuest()) return;
    const text = encodeURIComponent(buildOrderSlipText());
    window.open(`https://wa.me/91${CAFE_INFO.phone}?text=${text}`, '_blank', 'noopener,noreferrer');
    onNotify('Order slip opened in WhatsApp! Send the message to confirm with Prajwal.', 'success');
  };

  const handleEmailDispatch = () => {
    if (!validateGuest()) return;
    const subject = encodeURIComponent(`Cafe Order Slip — ${customerName.trim()} (${serviceType})`);
    const body = encodeURIComponent(buildOrderSlipText());
    window.location.href = `mailto:${CAFE_INFO.email}?subject=${subject}&body=${body}`;
    onNotify('Order slip prepared in your email app.', 'success');
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-label="Cafe Order Slip">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Slide-over Receipt Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-parchment-50 text-roast-950 h-full shadow-2xl border-l border-roast-200 flex flex-col animate-slideInRight">
        {/* Header */}
        <div className="px-6 py-4 bg-roast-950 text-white flex items-center justify-between border-b border-roast-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold leading-tight">Your Cafe Tray</h2>
              <p className="font-mono text-[11px] text-amber-300/90">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} · Freshly Prepared
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-roast-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close tray"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {tray.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-roast-100 text-roast-400 flex items-center justify-center mx-auto">
                <Utensils className="w-6 h-6" />
              </div>
              <p className="font-serif text-lg font-bold text-roast-900">Your tray is empty</p>
              <p className="text-xs text-roast-600 max-w-xs mx-auto leading-relaxed">
                Tap <strong>+ Add</strong> on any tea, coffee, cake, Maggi, or bread omelette to build an itemized order slip for Prajwal.
              </p>
            </div>
          ) : (
            <>
              {/* Itemized Receipt List */}
              <div className="bg-white rounded-2xl border border-roast-200/80 shadow-sm overflow-hidden">
                <div className="px-4 py-2.5 bg-parchment-100 border-b border-roast-200/70 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-roast-700">
                    Order Slip Preview
                  </span>
                  <button
                    type="button"
                    onClick={onClearTray}
                    className="text-[11px] font-semibold text-rose-700 hover:text-rose-900 transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                <ul className="divide-y divide-roast-100">
                  {tray.map((entry) => (
                    <li key={entry.key} className="p-4 flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="font-serif font-bold text-sm text-roast-950 leading-snug">
                          {entry.name}
                        </p>
                        {entry.note && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-amber-100/80 text-amber-900 font-mono text-[10px] font-medium">
                            {entry.note}
                          </span>
                        )}
                        <p className="font-mono text-xs text-roast-600 mt-1 tabular-nums">
                          ₹{entry.price} × {entry.qty} ={' '}
                          <span className="font-bold text-roast-950">₹{entry.price * entry.qty}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="flex items-center rounded-lg border border-roast-200 bg-parchment-50">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, entry.qty - 1)}
                            className="p-1.5 text-roast-700 hover:bg-roast-200/60 rounded-l-lg transition-colors"
                            aria-label={`Decrease ${entry.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 font-mono text-xs font-bold tabular-nums">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, entry.qty + 1)}
                            className="p-1.5 text-roast-700 hover:bg-roast-200/60 rounded-r-lg transition-colors"
                            aria-label={`Increase ${entry.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.key)}
                          className="p-1.5 text-roast-400 hover:text-rose-600 transition-colors"
                          aria-label={`Remove ${entry.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="px-4 py-3 bg-parchment-100/70 border-t border-dashed border-roast-300 flex items-center justify-between">
                  <span className="text-xs font-semibold text-roast-700">Estimated Total</span>
                  <span className="font-mono text-lg font-extrabold text-roast-950 tabular-nums">
                    ₹{subtotal}
                  </span>
                </div>
              </div>

              {/* Guest Details for Order */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-roast-700 mb-2">
                    Order Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Dine-In', 'Takeaway Pickup'].map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => setServiceType(mode)}
                        className={`h-10 rounded-xl text-xs font-bold border transition-all ${
                          serviceType === mode
                            ? 'bg-roast-950 text-amber-300 border-roast-950 shadow-sm'
                            : 'bg-white text-roast-700 border-roast-200 hover:border-roast-400'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="tray-name" className="block text-xs font-semibold text-roast-800 mb-1">
                      Your Name *
                    </label>
                    <input
                      id="tray-name"
                      name="trayName"
                      type="text"
                      placeholder="e.g. Karthik"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        setFieldError('');
                      }}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-roast-200 text-sm text-roast-950 placeholder-roast-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="tray-phone" className="block text-xs font-semibold text-roast-800 mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="tray-phone"
                      name="trayPhone"
                      type="tel"
                      placeholder="10-digit mobile"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        setFieldError('');
                      }}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-roast-200 text-sm text-roast-950 placeholder-roast-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tray-arrival" className="block text-xs font-semibold text-roast-800 mb-1">
                    Arrival / Pickup Timing
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-roast-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="tray-arrival"
                      name="trayArrival"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-roast-200 text-sm text-roast-950 appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600"
                    >
                      <option value="Right now (At cafe)">Right now (Already at cafe)</option>
                      <option value="In 15 mins">In 15 minutes</option>
                      <option value="In 30 mins">In 30 minutes</option>
                      <option value="In 1 hour">In 1 hour</option>
                      <option value="Evening">Later this evening</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-roast-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label htmlFor="tray-note" className="block text-xs font-semibold text-roast-800 mb-1">
                    Kitchen Notes (Optional)
                  </label>
                  <input
                    id="tray-note"
                    name="trayNote"
                    type="text"
                    placeholder="e.g. Less sugar in tea, extra butter on bread omelette"
                    value={kitchenNote}
                    onChange={(e) => setKitchenNote(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-roast-200 text-sm text-roast-950 placeholder-roast-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600"
                  />
                </div>

                {fieldError && (
                  <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                    {fieldError}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer Actions */}
        {tray.length > 0 && (
          <div className="p-5 bg-white border-t border-roast-200 space-y-2.5">
            <button
              type="button"
              onClick={handleWhatsAppDispatch}
              className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-emerald-950/20 flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Order on WhatsApp (₹{subtotal})</span>
            </button>
            <button
              type="button"
              onClick={handleEmailDispatch}
              className="w-full h-10 rounded-xl bg-parchment-100 hover:bg-parchment-200 active:scale-[0.98] text-roast-900 font-semibold text-xs border border-roast-200 flex items-center justify-center gap-2 transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-roast-700" />
              <span>Or Send Order via Email</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
