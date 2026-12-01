import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface DarkroomHeroProps {
  totalFilms: number;
  totalBrands: number;
  isoRangeLabel: string;
  formatCountLabel: string;
  loading: boolean;
  onStartSearch: () => void;
}

export function DarkroomHero({
  totalFilms,
  totalBrands,
  isoRangeLabel,
  formatCountLabel,
  loading,
  onStartSearch,
}: DarkroomHeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section className="bg-[#ffffff]">
      {/* Text-First Editorial Hero Field */}
      <div className="mx-auto max-w-[1320px] px-4 pt-8 pb-8 sm:px-8 sm:pt-20 sm:pb-16">
        <h1 className="font-editorial text-[36px] sm:text-[56px] lg:text-[64px] font-light leading-[1.08] text-[#181b22] max-w-4xl text-balance">
          Arsip terbuka stok film analog untuk setiap karakter cahaya.
        </h1>
      </div>

      {/* Full-Width Raw-Edge Blue Environmental Image (0px radius, no card, no shadow) */}
      <div className="w-full overflow-hidden rounded-none bg-[#4098ff]">
        {!heroImgFailed ? (
          <img
            src="/src/assets/images/hero_climate_blue_film_1796108815527.jpg"
            alt="Lembar kontak negatif 35mm dalam nuansa biru sianotipe dan putih kertas"
            className="h-[200px] sm:h-[360px] lg:h-[440px] w-full object-cover rounded-none"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
          />
        ) : (
          <div className="flex h-[200px] sm:h-[340px] w-full items-center justify-center bg-[#4098ff] px-6 text-center text-[#ffffff]">
            <p className="font-editorial text-[26px] sm:text-[30px] font-light">
              35mm &amp; 120 Medium Format Film Archive
            </p>
          </div>
        )}
      </div>

      {/* Editorial Intro Block + Charcoal Surface Dark Data Card */}
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:py-16 sm:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 items-start">
          {/* Narrow Left Reading Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-8 max-w-xl">
            <p className="text-[18px] sm:text-[20px] font-normal leading-[1.2] sm:leading-[21.6px] text-[#181b22]">
              Indeks terstruktur untuk roll film 35mm dan 120
            </p>

            <p className="text-[16px] sm:text-[18px] font-normal leading-[1.55] sm:leading-[27px] text-[#181b22]">
              Telusuri lebih dari seratus emulsi kamera analog dari Kodak,
              Ilford, Fujifilm, Cinestill, hingga produsen independen. Saring
              berdasarkan sensitivitas ISO, dukungan format gulungan, dan proses
              cuci kimia laboratorium tanpa distraksi visual.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-6 pt-1">
              <button
                type="button"
                onClick={onStartSearch}
                className="min-h-[44px] w-full sm:w-auto rounded-[8px] bg-[#dff9ff] px-6 py-3 sm:py-4 text-[16px] sm:text-[18px] font-normal leading-[1.4] text-[#181b22] hover:bg-[#c8f2fc] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
              >
                Cari Stok Film
              </button>

              <a
                href="#panduan-proses"
                className="inline-flex min-h-[44px] items-center justify-center sm:justify-start gap-1 text-[14px] font-medium leading-[27.02px] text-[#181b22] hover:text-[#4098ff] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Klasifikasi Proses Kimia</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Data & Curated Callout Column */}
          <div className="lg:col-span-6 grid gap-4 sm:grid-cols-12 items-stretch">
            {/* Dark Data Card (#1f232d, 16px radius, 24px/32px padding, no shadow) */}
            <div className="sm:col-span-7 rounded-[16px] bg-[#1f232d] p-6 sm:p-8 flex flex-col justify-between text-[#ffffff]">
              <div>
                <div className="text-[14px] leading-[1.32] text-[#8b8d90]">
                  Total Stok Terindeks
                </div>
                {loading ? (
                  <div
                    aria-hidden="true"
                    className="mt-2 sm:mt-3 h-[52px] sm:h-[76px] w-32 rounded-[8px] atlas-shimmer-dark"
                  />
                ) : (
                  <div className="mt-2 sm:mt-3 text-[52px] sm:text-[80px] font-normal leading-[1] tracking-[-2px] sm:tracking-[-2.96px] tabular-nums text-[#ffffff]">
                    {totalFilms}
                  </div>
                )}
              </div>

              <div className="mt-6 sm:mt-8 border-t border-white/15 pt-4 sm:pt-5 space-y-2 text-[14px] leading-[1.32] tabular-nums">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#8b8d90]">Merek terdaftar</span>
                  {loading ? (
                    <span
                      aria-hidden="true"
                      className="h-4 w-20 rounded-[4px] atlas-shimmer-dark"
                    />
                  ) : (
                    <span className="text-[#ffffff]">{totalBrands} merek</span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#8b8d90]">Rentang ISO</span>
                  {loading ? (
                    <span
                      aria-hidden="true"
                      className="h-4 w-24 rounded-[4px] atlas-shimmer-dark atlas-delay-1"
                    />
                  ) : (
                    <span className="text-[#ffffff]">{isoRangeLabel}</span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#8b8d90]">Dukungan 35mm / 120</span>
                  {loading ? (
                    <span
                      aria-hidden="true"
                      className="h-4 w-16 rounded-[4px] atlas-shimmer-dark atlas-delay-2"
                    />
                  ) : (
                    <span className="text-[#ffffff]">{formatCountLabel}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Signal Yellow Feature Card (#f8e645, 24px/32px radius, no shadow) */}
            <div className="sm:col-span-5 rounded-[24px] sm:rounded-[32px] bg-[#f8e645] p-6 sm:p-8 flex flex-col justify-between text-[#181b22]">
              <div>
                <div className="text-[14px] font-medium leading-[1.32]">
                  Panduan Cepat
                </div>
                <p className="mt-2 sm:mt-3 font-editorial text-[26px] sm:text-[30px] font-light leading-[1.2]">
                  Cocokkan ISO dengan kondisi cahaya lokasi pemotretan.
                </p>
              </div>

              <button
                type="button"
                onClick={onStartSearch}
                className="mt-5 sm:mt-6 inline-flex min-h-[44px] items-center justify-between rounded-[8px] bg-[#ffffff] px-4 py-2.5 text-[14px] font-medium text-[#181b22] hover:bg-[#f5f5f5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
              >
                <span>Filter ISO</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
