import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import OrderTrayDrawer from './components/OrderTrayDrawer';
import Toast from './components/Toast';

export default function App() {
  const [tray, setTray] = useState([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3600);
  }, []);

  const handleAddItem = useCallback(
    (item, note = '') => {
      const key = `${item.id}::${note}`;
      setTray((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, qty: entry.qty + 1 } : entry
          );
        }
        return [
          ...prev,
          {
            key,
            id: item.id,
            name: item.name,
            price: item.price,
            note,
            qty: 1,
          },
        ];
      });
      showToast(`Added ${item.name}${note ? ` (${note})` : ''} to tray.`, 'success');
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((key, nextQty) => {
    if (nextQty <= 0) {
      setTray((prev) => prev.filter((entry) => entry.key !== key));
      return;
    }
    setTray((prev) =>
      prev.map((entry) => (entry.key === key ? { ...entry, qty: nextQty } : entry))
    );
  }, []);

  const handleRemoveItem = useCallback((key) => {
    setTray((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const handleClearTray = useCallback(() => {
    setTray([]);
    showToast('Order tray cleared.', 'info');
  }, [showToast]);

  const totalTrayCount = tray.reduce((sum, entry) => sum + entry.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-parchment-50 text-roast-950 font-sans">
      <Navbar trayCount={totalTrayCount} onOpenTray={() => setTrayOpen(true)} />

      <main className="flex-grow">
        <Hero onNotify={showToast} />
        <MenuSection
          tray={tray}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
          onOpenTray={() => setTrayOpen(true)}
        />
        <AboutSection />
        <ReviewsSection onNotify={showToast} />
        <ContactSection tray={tray} onNotify={showToast} />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <OrderTrayDrawer
        isOpen={trayOpen}
        onClose={() => setTrayOpen(false)}
        tray={tray}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearTray={handleClearTray}
        onNotify={showToast}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
