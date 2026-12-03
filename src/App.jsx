import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CraftStrip from './components/CraftStrip';
import RamenMenu from './components/RamenMenu';
import ShokkenDrawer from './components/ShokkenDrawer';
import Footer from './components/Footer';

export default function App() {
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
    <div className="min-h-screen bg-[#FBF9F5] text-[#281E46] overflow-x-clip">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setDrawerOpen(true)}
      />
      <main>
        <Hero />
        <CraftStrip />
        <RamenMenu onAddItem={handleAddItem} />
      </main>
      <Footer />
      <ShokkenDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCart([])}
      />
    </div>
  );
}
