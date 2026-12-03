import { useState } from 'react';
import { X, Plus, Minus, Trash2, TicketCheck } from 'lucide-react';

function formatRp(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function ShokkenDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onClear,
}) {
  const [ordered, setOrdered] = useState(false);

  if (!isOpen) return null;

  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  const handleConfirm = () => {
    setOrdered(true);
    setTimeout(() => {
      onClear();
    }, 300);
  };

  const handleClose = () => {
    setOrdered(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end p-2 sm:p-3 bg-[#281E46]/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#FBF9F5] text-[#281E46] h-full rounded-3xl flex flex-col shadow-2xl overflow-hidden border border-[#281E46]/10">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#281E46] text-[#FBF9F5] flex items-center justify-between">
          <div>
            <div className="font-['Shippori_Mincho'] text-[11px] text-[#DFB484] tracking-[0.2em]">
              食券機 • Shokken Ticket
            </div>
            <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold">
              Tiket Pesanan Anda
            </h3>
          </div>
          <button
            onClick={handleClose}
            aria-label="Tutup Shokken"
            className="p-2 rounded-full bg-[#FBF9F5]/10 hover:bg-[#FBF9F5]/20 text-[#FBF9F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {ordered ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-16 h-16 rounded-full bg-[#DFB484] text-[#281E46] flex items-center justify-center mb-4">
                <TicketCheck className="w-8 h-8" />
              </div>
              <div className="font-['Shippori_Mincho'] text-sm text-[#281E46]/70 font-bold mb-1">
                ご注文ありがとうございます
              </div>
              <h4 className="font-['Cormorant_Garamond'] text-3xl font-bold text-[#281E46] mb-2">
                Tiket #KR-042 Diterima!
              </h4>
              <p className="text-sm text-[#281E46]/70 leading-relaxed mb-6">
                Koki kami sedang merebus mie segar dan memanaskan mangkuk Anda.
                Silakan duduk di Counter Bar.
              </p>
              <button
                onClick={handleClose}
                className="px-7 py-3 rounded-full bg-[#281E46] text-[#FBF9F5] text-xs font-semibold cursor-pointer"
              >
                Kembali ke Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-[#281E46]/55 px-6">
              <div className="font-['Shippori_Mincho'] text-2xl text-[#281E46]/25 mb-2">
                空の食券
              </div>
              <p className="text-sm">
                Belum ada mangkuk di tiket Anda. Pilih ramen atau topping dari
                daftar menu terlebih dahulu.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#281E46]/10 p-4 flex flex-col gap-2.5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-['Shippori_Mincho'] text-[11px] text-[#281E46]/60 font-semibold">
                        {item.jpName}
                      </div>
                      <div className="font-['Cormorant_Garamond'] text-xl font-bold text-[#281E46]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#281E46]/60">
                        {item.note}
                      </div>
                    </div>
                    <button
                      onClick={() => onUpdateQty(item.id, 0)}
                      aria-label="Hapus item"
                      className="p-1.5 rounded-full hover:bg-[#281E46]/10 text-[#281E46]/50 hover:text-[#281E46] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-[#281E46]/10">
                    <div className="inline-flex items-center rounded-full bg-[#F3EDE3] p-1">
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#281E46] hover:text-[#FBF9F5] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.qty}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#281E46] hover:text-[#FBF9F5] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-['Cormorant_Garamond'] text-lg font-bold">
                      {formatRp(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !ordered && (
          <div className="p-5 bg-white border-t border-[#281E46]/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#281E46]/60">
                Total Shokken
              </span>
              <span className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#281E46]">
                {formatRp(total)}
              </span>
            </div>
            <button
              onClick={handleConfirm}
              className="w-full py-3.5 rounded-full bg-[#DFB484] hover:bg-[#d1a26e] text-[#281E46] text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Kirim Tiket ke Dapur
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
