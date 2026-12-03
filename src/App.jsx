import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CraftStrip from './components/CraftStrip';
import RamenMenu from './components/RamenMenu';
import ToppingsView from './components/ToppingsView';
import ShokkenDrawer from './components/ShokkenDrawer';
import Footer from './components/Footer';

export default function App() {
  const [activeView, setActiveView] = useState('hero');
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddItem = (newItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...newItem, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: nextQty } : i))
    );
  };

  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-dvh bg-[#FBF9F5] text-[#281E46] flex flex-col overflow-x-clip">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setDrawerOpen(true)}
        activeView={activeView}
        onSelectView={setActiveView}
      />
      <main className="flex-1 flex items-center justify-center py-4">
        <div key={activeView} className="w-full animate-page">
          {activeView === 'hero' && <Hero onNavigate={setActiveView} />}
          {activeView === 'story' && <CraftStrip onNavigate={setActiveView} />}
          {activeView === 'menu' && <RamenMenu onAddItem={handleAddItem} />}
          {activeView === 'toppings' && (
            <ToppingsView onAddItem={handleAddItem} />
          )}
          {activeView === 'store' && <Footer />}
        </div>
      </main>
      <ShokkenDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCart([])}
      />
      <footer className="shrink-0 py-3.5 px-6 text-center text-[11px] text-[#281E46]/55">
        © 2026 Kuroi Ramen. All rights reserved.
      </footer>
    </div>
  );
}
