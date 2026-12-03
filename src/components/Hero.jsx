export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center relative">
        {/* Left Editorial Text */}
        <div className="lg:col-span-5 z-10 text-center lg:text-left">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DFB484]/30 text-[#281E46] text-[11px] font-semibold uppercase tracking-[0.2em] mb-5">
            Authentic Ramen House
          </span>

          <h1 className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl xl:text-7xl font-bold text-[#281E46] leading-[1.03] mb-5">
            Pengalaman
            <br />
            Ramen Otentik
          </h1>

          <p className="max-w-md mx-auto lg:mx-0 text-sm sm:text-base text-[#281E46]/70 leading-relaxed mb-8">
            Kaldu tulang pekat yang direbus perlahan 18 jam, dipadukan dengan
            minyak bawang putih hitam bakar dan mie alkalin segar buatan sendiri.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="#menu"
              className="px-7 py-3.5 rounded-full bg-[#DFB484] hover:bg-[#d1a26e] text-[#281E46] text-xs font-bold tracking-wide transition-colors shadow-sm"
            >
              Lihat Menu
            </a>
            <a
              href="#story"
              className="px-7 py-3.5 rounded-full bg-[#281E46]/5 hover:bg-[#281E46]/10 text-[#281E46] text-xs font-semibold tracking-wide transition-colors"
            >
              Cerita Dapur
            </a>
          </div>
        </div>

        {/* Right Circular Ramen Cutout + Giant Indigo Kanji */}
        <div className="lg:col-span-7 relative flex items-center justify-center py-4">
          {/* Giant Background Kanji - hidden/scaled safely so it never collides on mobile */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none font-['Shippori_Mincho'] font-extrabold text-[#281E46] text-[220px] lg:text-[310px] leading-none absolute right-0 lg:-right-6 top-1/2 -translate-y-1/2 opacity-90 z-0"
          >
            麺
          </div>

          {/* Subtle mobile kanji badge */}
          <div className="relative z-10 w-64 h-64 sm:w-88 sm:h-88 lg:w-[410px] lg:h-[410px] rounded-full overflow-hidden border-8 border-[#FBF9F5] shadow-2xl bg-[#281E46]/10">
            <img
              src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=85"
              alt="Kuroi Black Garlic Tonkotsu Ramen"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
