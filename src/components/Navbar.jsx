import { useState, useEffect } from 'react';
import { Menu, X, Ticket } from 'lucide-react';

const LINKS = [
  { id: 'hero', label: 'Beranda' },
  { id: 'story', label: 'Filosofi' },
  { id: 'menu', label: 'Menu' },
  { id: 'toppings', label: 'Topping' },
  { id: 'store', label: 'Kedai' },
];

function KamonCrest({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="21"
        stroke="#DFB484"
        strokeWidth="2"
        fill="#DFB484"
        fillOpacity="0.16"
      />
      <circle
        cx="24"
        cy="24"
        r="16.5"
        stroke="#281E46"
        strokeWidth="1.2"
        strokeOpacity="0.35"
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="24"
          cy="14.5"
          rx="3.4"
          ry="6"
          fill="#DFB484"
          fillOpacity="0.85"
          stroke="#281E46"
          strokeWidth="1"
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="4.2" fill="#281E46" />
      <circle cx="24" cy="24" r="1.6" fill="#FBF9F5" />
    </svg>
  );
}

export default function Navbar({
  cartCount,
  onOpenCart,
  activeView,
  onSelectView,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleNav = (id) => {
    onSelectView(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
        <div
          className={`mx-auto flex items-center justify-between rounded-full transition-all duration-300 ${
            scrolled
              ? 'max-w-5xl px-5 sm:px-6 h-14 bg-[#FBF9F5]/75 backdrop-blur-md border border-[#281E46]/15 shadow-md'
              : 'max-w-7xl px-3 sm:px-4 h-16 bg-transparent border border-transparent'
          }`}
        >
          {/* Left Kamon Crest + Wordmark */}
          <button
            onClick={() => handleNav('hero')}
            className="flex items-center gap-2.5 group shrink-0 cursor-pointer"
          >
            <KamonCrest className="w-9 h-9 transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-['Cormorant_Garamond'] text-2xl font-bold italic tracking-tight text-[#281E46]">
              kuroi
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#281E46]/8 text-[#281E46]/70 font-['Shippori_Mincho'] text-[10px] font-bold">
              黒麺
            </span>
          </button>

          {/* 5 Center Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#281E46] font-semibold'
                      : 'text-[#281E46]/65 hover:text-[#281E46]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#DFB484] transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Shokken Pill + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#281E46] hover:bg-[#3A2D63] text-[#FBF9F5] transition-colors text-xs font-semibold cursor-pointer"
            >
              <Ticket className="w-3.5 h-3.5 text-[#DFB484]" />
              <span className="hidden sm:inline">Shokken</span>
              <span className="px-2 py-0.5 rounded-full bg-[#DFB484] text-[#281E46] text-[10px] font-bold">
                {cartCount}
              </span>
            </button>

            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka sidebar navigasi"
              className="md:hidden p-2.5 rounded-full bg-[#281E46]/8 hover:bg-[#281E46]/15 text-[#281E46] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          sidebarOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setSidebarOpen(false)}
          className="absolute inset-0 bg-[#281E46]/45 backdrop-blur-xs"
        />

        <aside
          className={`absolute top-2 bottom-2 right-2 w-72 max-w-[82vw] bg-[#FBF9F5] rounded-3xl shadow-2xl border border-[#281E46]/10 p-6 flex flex-col justify-between transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : 'translate-x-[110%]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#281E46]/10">
              <div className="flex items-center gap-2.5">
                <KamonCrest className="w-8 h-8" />
                <span className="font-['Cormorant_Garamond'] text-xl font-bold italic text-[#281E46]">
                  kuroi
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup sidebar"
                className="p-2 rounded-full bg-[#281E46]/5 text-[#281E46] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {LINKS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#281E46] text-[#FBF9F5]'
                        : 'text-[#281E46] hover:bg-[#DFB484]/25'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#DFB484]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#281E46]/10 space-y-3">
            <button
              onClick={() => {
                setSidebarOpen(false);
                onOpenCart();
              }}
              className="w-full py-3 rounded-full bg-[#281E46] text-[#FBF9F5] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Ticket className="w-4 h-4 text-[#DFB484]" />
              <span>Buka Shokken ({cartCount})</span>
            </button>
            <p className="text-[11px] text-center text-[#281E46]/55">
              Jl. Melawai Raya No. 19, Blok M
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
