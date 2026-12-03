export default function CraftStrip({ onNavigate }) {
  return (
    <section className="py-6 sm:py-10 px-5 sm:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7 bg-[#281E46] text-[#FBF9F5] rounded-3xl p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#1D1535]">
                <img
                  src="https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=800&q=80"
                  alt="Mangkuk Ramen Kaldu Pekat"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="sm:col-span-7">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FBF9F5]/10 text-[#DFB484] text-[10px] uppercase tracking-[0.2em] font-semibold mb-3">
                18-Hour Broth
              </span>
              <h2 className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl font-bold text-[#FBF9F5] mb-3">
                Kaldu &amp; Mie Segar Setiap Pagi
              </h2>
              <p className="text-xs sm:text-sm text-[#FBF9F5]/75 leading-relaxed mb-6">
                Tulang pilihan direbus dengan api terkontrol selama 18 jam hingga
                menghasilkan emulsi kolagen yang gurih alami, dipadukan saus tare
                fermentasi khas Kyoto.
              </p>
              <button
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#DFB484] hover:bg-[#d1a26e] text-[#281E46] text-xs font-bold transition-colors cursor-pointer"
              >
                Jelajahi Menu
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:mt-14 bg-[#DFB484] text-[#281E46] rounded-3xl p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#c99d6c]">
                <img
                  src="https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=800&q=80"
                  alt="Suasana Kedai Jepang"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="sm:col-span-7">
              <span className="inline-block px-3 py-1 rounded-full bg-[#281E46]/10 text-[#281E46] text-[10px] uppercase tracking-[0.2em] font-semibold mb-3">
                Blok M Counter
              </span>
              <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#281E46] mb-2">
                Suasana Hangat Yatai
              </h3>
              <p className="text-xs sm:text-sm text-[#281E46]/80 leading-relaxed mb-5">
                Duduk di counter bar 14 kursi kami di Little Tokyo Blok M dan
                nikmati semangkuk ramen hangat langsung dari panci besi.
              </p>
              <button
                onClick={() => onNavigate('store')}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#281E46] hover:bg-[#3A2D63] text-[#FBF9F5] text-xs font-bold transition-colors cursor-pointer"
              >
                Lokasi Kedai
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
