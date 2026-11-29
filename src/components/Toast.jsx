import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const styles = {
    success: 'bg-emerald-950/95 border-emerald-500/40 text-emerald-100',
    error: 'bg-rose-950/95 border-rose-500/40 text-rose-100',
    info: 'bg-roast-900/95 border-amber-500/40 text-parchment-50',
  };

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />,
    info: <Info className="w-4 h-4 text-amber-400 shrink-0" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-20 right-4 sm:right-6 z-[70] max-w-sm w-[calc(100%-2rem)] sm:w-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-2xl backdrop-blur-md animate-fadeUp ${
        styles[toast.type] || styles.info
      }`}
    >
      {icons[toast.type] || icons.info}
      <p className="text-xs sm:text-sm font-medium leading-snug flex-1">{toast.message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="p-1 rounded-lg hover:bg-white/10 transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="w-3.5 h-3.5 opacity-75" />
      </button>
    </div>
  );
}
