import React, { useState } from 'react';

interface HeroBannerProps {
  onShopNow: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onShopNow }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 pb-4">
      <div
        onClick={onShopNow}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onShopNow();
          }
        }}
        aria-label="স্মার্ট পাঞ্জাবী শপ থেকে কেনাকাটা করে ৫জন বিজয়ী পাবেন পবিত্র উমরাহ্ পালনের সুযোগ"
        className="relative w-full overflow-hidden rounded-2xl shadow-sm border border-lime-200/60 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#034e54]"
      >
        <div className="relative aspect-[16/8.2] sm:aspect-[16/6.5] md:aspect-[16/5.4] w-full bg-gradient-to-r from-[#eef7d6] via-[#f7f7e0] to-[#dcecb2]">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_panjabi_umrah_1796714058759.jpg"
              alt="Smart Panjabi Shop Eid & Umrah Campaign"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-left transition-transform duration-500 group-hover:scale-[1.015]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-[#eef7d6] via-[#f9f6df] to-[#d9ebac]" />
          )}

          {/* Subtle luminous readability veil on the right side for crisp Bengali typography */}
          <div
            className="absolute inset-0 bg-gradient-to-l from-[#f8fae8]/95 via-[#f6f8e2]/80 to-transparent pointer-events-none"
            style={{ maskImage: 'linear-gradient(to left, black 48%, transparent 72%)' }}
          />

          {/* Right-side Campaign Typography matching screenshot 1 */}
          <div className="absolute inset-y-0 right-0 w-[58%] sm:w-[54%] md:w-[50%] flex flex-col justify-center items-center text-center px-2.5 sm:px-6 md:px-10 py-3">
            {/* Kaaba + 7th Edition Umrah crest */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 mb-1 sm:mb-2">
              <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-amber-950 text-amber-200 text-[9px] sm:text-xs font-bold border border-amber-400/50">
                ৭ম আয়োজন
              </span>
              <span className="font-bold text-slate-900 text-xs sm:text-lg md:text-xl tracking-tight">
                Umrah
              </span>
              {/* Minimalist Kaaba SVG emblem */}
              <svg
                viewBox="0 0 28 28"
                className="w-5 h-5 sm:w-8 sm:h-8 shrink-0"
                aria-hidden="true"
              >
                <rect x="4" y="6" width="20" height="19" rx="1.5" fill="#18181b" />
                <rect x="4" y="10" width="20" height="3" fill="#eab308" />
                <rect x="11" y="16" width="4" height="9" fill="#ca8a04" rx="0.5" />
              </svg>
            </div>

            <p className="text-[10px] sm:text-sm md:text-base font-semibold text-slate-800 leading-tight">
              স্মার্ট পাঞ্জাবী শপ থেকে কেনাকাটা করে
            </p>
            <p className="text-[13px] sm:text-xl md:text-3xl font-extrabold leading-tight mt-0.5">
              <span className="text-[#dc2626]">৫জন</span>{' '}
              <span className="text-[#034e54]">বিজয়ী পাবেন</span>
            </p>
            <p className="text-[11px] sm:text-base md:text-xl font-bold text-slate-900 leading-tight mt-0.5">
              পবিত্র <span className="text-[#991b1b]">উমরাহ্</span> পালনের সুযোগ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
