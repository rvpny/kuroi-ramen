import { useState } from 'react';
import { Flame, Plus, Check } from 'lucide-react';
import {
  MENU_TABS,
  MENU_DATA,
  SPICE_LEVELS,
  NOODLE_FIRMNESS,
  EXTRA_TOPPINGS,
} from '../data/ramenData';

function formatRp(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function RamenMenu({ onAddItem }) {
  const [activeTab, setActiveTab] = useState('ramen');
  const [spice, setSpice] = useState('normal');
  const [noodle, setNoodle] = useState('katame');
  const [justAddedId, setJustAddedId] = useState(null);

  const items = MENU_DATA[activeTab] || [];
  const isNoodleCategory = activeTab === 'ramen' || activeTab === 'tsukemen';

  const handleAdd = (item) => {
    const spiceLabel = SPICE_LEVELS.find((s) => s.id === spice)?.label;
    const noodleLabel = NOODLE_FIRMNESS.find((n) => n.id === noodle)?.label;

    onAddItem({
      id: isNoodleCategory ? `${item.id}-${spice}-${noodle}` : item.id,
      name: item.name,
      jpName: item.jpName,
      price: item.price,
      note: isNoodleCategory ? `${spiceLabel} • ${noodleLabel}` : item.badge,
    });

    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 900);
  };

  return (
    <section
      id="menu"
      className="py-16 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Header + Customizer */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFB484]/30 text-[#281E46] text-[11px] font-semibold uppercase tracking-[0.2em] mb-3">
            お品書き • Daftar Menu
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-bold text-[#281E46]">
            Pilihan Mangkuk Ramen
          </h2>
        </div>

        {/* Rounded Spice & Noodle Customizer */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 bg-[#F3EDE3] rounded-3xl p-4 sm:p-5 border border-[#281E46]/10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#281E46]/60 mb-2">
              Level Pedas (辛さ)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SPICE_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setSpice(lvl.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    spice === lvl.id
                      ? 'bg-[#281E46] text-[#FBF9F5]'
                      : 'bg-[#FBF9F5] text-[#281E46]/80 hover:bg-[#DFB484]/35'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#281E46]/60 mb-2">
              Tekstur Mie (麺の硬さ)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {NOODLE_FIRMNESS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setNoodle(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    noodle === f.id
                      ? 'bg-[#DFB484] text-[#281E46]'
                      : 'bg-[#FBF9F5] text-[#281E46]/80 hover:bg-[#DFB484]/35'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Pill Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {MENU_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full transition-all cursor-pointer flex items-center gap-2 text-xs sm:text-sm font-semibold ${
                active
                  ? 'bg-[#281E46] text-[#FBF9F5] shadow-md'
                  : 'bg-[#F3EDE3] text-[#281E46]/75 hover:bg-[#DFB484]/35 hover:text-[#281E46]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-['Shippori_Mincho'] text-xs ${
                  active ? 'text-[#DFB484]' : 'text-[#281E46]/50'
                }`}
              >
                {tab.jp}
              </span>
            </button>
          );
        })}
      </div>

      {/* Menu Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => {
          const added = justAddedId === item.id;
          return (
            <article
              key={item.id}
              className="bg-white rounded-3xl p-4 sm:p-5 border border-[#281E46]/10 shadow-sm hover:shadow-lg transition-shadow flex flex-col sm:flex-row gap-5 group"
            >
              <div className="w-full sm:w-44 h-48 sm:h-auto shrink-0 rounded-2xl overflow-hidden relative bg-[#F3EDE3]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#281E46]/85 backdrop-blur-xs text-[#DFB484] text-[10px] font-semibold">
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col flex-1 justify-between py-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-['Shippori_Mincho'] text-xs text-[#281E46]/60 font-semibold">
                      {item.jpName}
                    </span>
                    <div
                      className="flex items-center gap-0.5"
                      title="Kepekatan Kuah"
                    >
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <Flame
                          key={dot}
                          className={`w-3 h-3 ${
                            dot <= item.richness
                              ? 'text-[#DFB484] fill-[#DFB484]'
                              : 'text-[#281E46]/15'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#281E46] mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#281E46]/70 leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#281E46]/10 flex items-center justify-between gap-3">
                  <span className="font-['Cormorant_Garamond'] text-xl font-bold text-[#281E46]">
                    {formatRp(item.price)}
                  </span>
                  <button
                    onClick={() => handleAdd(item)}
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      added
                        ? 'bg-[#2E6F4E] text-white'
                        : 'bg-[#281E46] hover:bg-[#DFB484] text-[#FBF9F5] hover:text-[#281E46]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Ditambahkan
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Tambah Tiket
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Extra Toppings Rounded Container */}
      <div
        id="toppings"
        className="mt-14 bg-[#281E46] text-[#FBF9F5] rounded-3xl p-6 sm:p-9 shadow-xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <span className="font-['Shippori_Mincho'] text-xs text-[#DFB484] tracking-[0.2em]">
              トッピング • Extra Toppings
            </span>
            <h3 className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl font-bold mt-1">
              Tambahan Khas Kedai
            </h3>
          </div>
          <span className="text-xs text-[#FBF9F5]/65">
            Sentuh untuk menambahkan ke Shokken
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {EXTRA_TOPPINGS.map((top) => (
            <button
              key={top.id}
              onClick={() =>
                onAddItem({
                  id: `top-${top.id}`,
                  name: top.name,
                  jpName: top.jp,
                  price: top.price,
                  note: 'Extra Topping',
                })
              }
              className="text-left p-4 rounded-2xl bg-[#342859] hover:bg-[#DFB484] hover:text-[#281E46] transition-colors cursor-pointer group"
            >
              <div className="font-['Shippori_Mincho'] text-[11px] text-[#DFB484] group-hover:text-[#281E46]/70">
                {top.jp}
              </div>
              <div className="font-semibold text-sm mt-0.5">{top.name}</div>
              <div className="text-xs opacity-80 mt-2 font-semibold">
                + {formatRp(top.price)}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
