import { MapPin, Clock, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <section id="footer" className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-4">
      <div className="relative w-full bg-[#281E46] text-[#FBF9F5] rounded-3xl overflow-hidden shadow-xl">
        {/* Subtle Japanese Ramen Shop Background Image */}
        <img
          src="https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1400&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#281E46]/90 via-[#281E46]/70 to-[#281E46]/85 pointer-events-none" />

        <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-[#DFB484] text-[#281E46] flex items-center justify-center font-['Shippori_Mincho'] font-extrabold text-lg">
                麺
              </div>
              <div>
                <div className="font-['Cormorant_Garamond'] text-3xl font-bold">
                  Kuroi Ramen
                </div>
                <div className="font-['Shippori_Mincho'] text-xs text-[#DFB484]">
                  黒ラーメン • 東京スタイル
                </div>
              </div>
            </div>
            <p className="text-sm text-[#FBF9F5]/80 leading-relaxed max-w-md">
              Kedai ramen bergaya yatai &amp; counter bar di kawasan Little Tokyo
              Blok M. Disajikan hangat langsung dari panci besi.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#1D1535]/75 backdrop-blur-xs rounded-2xl p-6 space-y-3 border border-[#FBF9F5]/10">
              <div className="text-xs uppercase tracking-[0.2em] text-[#DFB484] font-semibold">
                Lokasi &amp; Jam Buka
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[#FBF9F5]/85">
                <MapPin className="w-4 h-4 text-[#DFB484] shrink-0 mt-0.5" />
                <span>Jl. Melawai Raya No. 19, Blok M, Jakarta Selatan</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#FBF9F5]/80">
                <Clock className="w-4 h-4 text-[#DFB484] shrink-0 mt-0.5" />
                <div>
                  <div>Senin – Kamis: 11:30 – 23:00 WIB</div>
                  <div>Jumat – Minggu: 11:30 – 01:00 WIB</div>
                </div>
              </div>
            </div>

            <div className="bg-[#1D1535]/75 backdrop-blur-xs rounded-2xl p-6 space-y-3 border border-[#FBF9F5]/10">
              <div className="text-xs uppercase tracking-[0.2em] text-[#DFB484] font-semibold">
                Kontak Kedai
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#FBF9F5]/85">
                <Phone className="w-4 h-4 text-[#DFB484]" />
                <span>+62 21 7200 4411</span>
              </div>
              <p className="text-xs text-[#FBF9F5]/65 leading-relaxed">
                Walk-in untuk Counter Bar • @kuroiramen.jkt
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
