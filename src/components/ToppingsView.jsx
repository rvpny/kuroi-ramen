import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { EXTRA_TOPPINGS } from '../data/ramenData';

function formatRp(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function ToppingsView({ onAddItem }) {
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (top) => {
    onAddItem({
      id: `top-${top.id}`,
      name: top.name,
      jpName: top.jp,
      price: top.price,
      note: 'Extra Topping',
    });
    setAddedId(top.id);
    setTimeout(() => setAddedId(null), 800);
  };

  return (
    <section className="py-8 px-5 sm:px-8 max-w-6xl mx-auto w-full">
      <div className="bg-[#281E46] text-[#FBF9F5] rounded-3xl p-6 sm:p-10 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FBF9F5]/10 text-[#DFB484] font-['Shippori_Mincho'] text-xs tracking-[0.2em] mb-2">
              トッピング • Extra Toppings
            </span>
            <h2 className="font-['Cormorant_Garamond'] text-3xl sm:text-5xl font-bold">
              Tambahan Khas Kedai
            </h2>
          </div>
          <span className="text-xs text-[#FBF9F5]/65">
            Klik untuk langsung masuk ke Shokken
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXTRA_TOPPINGS.map((top) => {
            const added = addedId === top.id;
            return (
              <button
                key={top.id}
                onClick={() => handleAdd(top)}
                className="text-left p-5 rounded-2xl bg-[#342859] hover:bg-[#DFB484] hover:text-[#281E46] transition-colors cursor-pointer group flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-['Shippori_Mincho'] text-xs text-[#DFB484] group-hover:text-[#281E46]/70">
                    {top.jp}
                  </div>
                  <div className="font-['Cormorant_Garamond'] text-xl font-bold mt-0.5">
                    {top.name}
                  </div>
                  <div className="text-xs opacity-80 mt-1.5 font-semibold">
                    + {formatRp(top.price)}
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#FBF9F5]/15 group-hover:bg-[#281E46] group-hover:text-[#FBF9F5] flex items-center justify-center shrink-0">
                  {added ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
