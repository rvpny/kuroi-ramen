import { MapPin, Clock, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="px-4 sm:px-8 pb-6">
      <div className="max-w-7xl mx-auto bg-[#281E46] text-[#FBF9F5] rounded-3xl overflow-hidden">
        <div className="px-6 sm:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#FBF9F5]/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#DFB484] text-[#281E46] flex items-center justify-center font-['Shippori_Mincho'] font-extrabold text-lg">
                麺
              </div>
              <div>
                <div className="font-['Cormorant_Garamond'] text-2xl font-bold">
                  Kuroi Ramen
                </div>
                <div className="font-['Shippori_Mincho'] text-xs text-[#DFB484]">
                  黒ラーメン • 東京スタイル
                </div>
              </div>
            </div>
            <p className="text-sm text-[#FBF9F5]/70 leading-relaxed max-w-sm">
              Kedai ramen bergaya yatai &amp; counter bar di kawasan Little Tokyo
              Blok M. Disajikan hangat langsung dari panci besi.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#FBF9F5]/80">
            <div className="text-xs uppercase tracking-[0.2em] text-[#DFB484] font-semibold mb-2">
              Lokasi &amp; Jam Buka
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#DFB484] shrink-0 mt-0.5" />
              <span>Jl. Melawai Raya No. 19, Blok M, Jakarta Selatan</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#DFB484] shrink-0 mt-0.5" />
              <div>
                <div>Senin – Kamis: 11:30 – 23:00 WIB</div>
                <div>Jumat – Minggu: 11:30 – 01:00 WIB</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm text-[#FBF9F5]/80">
            <div className="text-xs uppercase tracking-[0.2em] text-[#DFB484] font-semibold mb-2">
              Kontak Kedai
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#DFB484]" />
              <span>+62 21 7200 4411</span>
            </div>
            <div className="text-xs text-[#FBF9F5]/60">
              Walk-in untuk Counter Bar • @kuroiramen.jkt
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBF9F5]/55">
          <span>© 2026 Kuroi Ramen. All rights reserved.</span>
          <span className="font-['Shippori_Mincho'] text-[#DFB484]/80">
            一杯入魂 — Satu Mangkuk, Sepenuh Jiwa
          </span>
        </div>
      </div>
    </footer>
  );
}
