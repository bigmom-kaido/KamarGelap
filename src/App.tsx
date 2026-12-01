import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Film, RotateCcw } from 'lucide-react';
import { DarkroomHero } from './components/DarkroomHero';
import { FilmCard } from './components/FilmCard';
import { FilmCardSkeleton } from './components/FilmCardSkeleton';
import { FilmDetailModal } from './components/FilmDetailModal';
import { FilterToolbar } from './components/FilterToolbar';
import { Footer } from './components/Footer';
import { MobileScrollTopButton } from './components/MobileScrollTopButton';
import { ProcessGuideSection } from './components/ProcessGuideSection';
import { TopHeader } from './components/TopHeader';
import { useFilms } from './hooks/useFilms';
import {
  DEFAULT_FILTERS,
  matchesIsoBand,
  matchesProcessFilter,
  parseFiltersFromSearch,
  serializeFiltersToSearch,
  type FilmStock,
  type FilterState,
  type ProcessFilter,
} from './types/film';

export default function App() {
  const { films, loading, error, retry } = useFilms();
  const [filters, setFilters] = useState<FilterState>(() =>
    typeof window !== 'undefined'
      ? parseFiltersFromSearch(window.location.search)
      : DEFAULT_FILTERS
  );
  const [activeFilm, setActiveFilm] = useState<FilmStock | null>(null);

  const catalogRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const nextSearch = serializeFiltersToSearch(filters);
    const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [filters]);

  const scrollToCatalog = (focusSearch = false) => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (focusSearch) {
      window.setTimeout(() => {
        searchInputRef.current?.focus({ preventScroll: true });
      }, 320);
    }
  };

  const updateFilters = (patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const stats = useMemo(() => {
    if (films.length === 0) {
      return {
        totalFilms: 0,
        totalBrands: 0,
        isoRangeLabel: '—',
        formatCountLabel: '—',
        brands: [] as { brand: string; count: number }[],
        availableIsos: [] as number[],
      };
    }

    const brandMap = new Map<string, number>();
    const isoSet = new Set<number>();
    let count35 = 0;
    let count120 = 0;

    for (const film of films) {
      const b = film.brand.toLowerCase().trim();
      brandMap.set(b, (brandMap.get(b) ?? 0) + 1);
      if (typeof film.iso === 'number' && !Number.isNaN(film.iso)) {
        isoSet.add(film.iso);
      }
      if (film.formatThirtyFive) count35 += 1;
      if (film.formatOneTwenty) count120 += 1;
    }

    const availableIsos = Array.from(isoSet).sort((a, b) => a - b);
    const minIso = availableIsos[0];
    const maxIso = availableIsos[availableIsos.length - 1];

    const brands = Array.from(brandMap.entries())
      .map(([brand, count]) => ({ brand, count }))
      .sort((a, b) => a.brand.localeCompare(b.brand));

    return {
      totalFilms: films.length,
      totalBrands: brands.length,
      isoRangeLabel:
        minIso !== undefined && maxIso !== undefined
          ? `${minIso} – ${maxIso}`
          : '—',
      formatCountLabel: `${count35} / ${count120}`,
      brands,
      availableIsos,
    };
  }, [films]);

  const filteredFilms = useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();

    const list = films.filter((film) => {
      if (filters.format === '35mm' && !film.formatThirtyFive) return false;
      if (filters.format === '120' && !film.formatOneTwenty) return false;

      if (!matchesProcessFilter(film.process, filters.process)) return false;

      if (filters.colorType === 'color' && !film.color) return false;
      if (filters.colorType === 'bw' && film.color) return false;

      if (filters.exactIso !== 'all') {
        if (film.iso !== filters.exactIso) return false;
      } else if (!matchesIsoBand(film.iso, filters.isoBand)) {
        return false;
      }

      if (
        filters.brand !== 'all' &&
        film.brand.toLowerCase().trim() !== filters.brand.toLowerCase().trim()
      ) {
        return false;
      }

      if (query.length > 0) {
        const haystack = [
          film.brand,
          film.name,
          String(film.iso),
          film.process,
          film.description,
          ...(film.keyFeatures?.map((k) => k.feature) ?? []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    list.sort((a, b) => {
      if (filters.sortBy === 'iso-asc') {
        return a.iso - b.iso || a.name.localeCompare(b.name);
      }
      if (filters.sortBy === 'iso-desc') {
        return b.iso - a.iso || a.name.localeCompare(b.name);
      }
      if (filters.sortBy === 'brand-asc') {
        return a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });

    return list;
  }, [films, filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery.trim()) count += 1;
    if (filters.format !== 'all') count += 1;
    if (filters.process !== 'all') count += 1;
    if (filters.isoBand !== 'all') count += 1;
    if (filters.exactIso !== 'all') count += 1;
    if (filters.brand !== 'all') count += 1;
    if (filters.colorType !== 'all') count += 1;
    return count;
  }, [filters]);

  const handleQuickFilterBrand = (brand: string) => {
    setActiveFilm(null);
    updateFilters({ brand: brand.toLowerCase().trim() });
    scrollToCatalog(false);
  };

  const handleQuickFilterProcess = (process: ProcessFilter) => {
    setActiveFilm(null);
    updateFilters({ process });
    scrollToCatalog(false);
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#181b22] flex flex-col overflow-x-clip">
      <TopHeader onExploreClick={() => scrollToCatalog(true)} />

      <main className="flex-1">
        <DarkroomHero
          totalFilms={stats.totalFilms}
          totalBrands={stats.totalBrands}
          isoRangeLabel={stats.isoRangeLabel}
          formatCountLabel={stats.formatCountLabel}
          loading={loading}
          onStartSearch={() => scrollToCatalog(true)}
        />

        {/* Large Quiet Panel (#f9f9f9, 20px mobile / 32px desktop radius) */}
        <section
          id="katalog"
          ref={catalogRef}
          className="mx-auto max-w-[1320px] px-3 pb-12 sm:px-8 sm:pb-16 scroll-mt-16"
        >
          <div className="rounded-[20px] sm:rounded-[32px] bg-[#f9f9f9] p-4 sm:p-10">
            <div className="mb-6 sm:mb-8 flex flex-col gap-2 sm:gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[16px] sm:text-[20px] font-normal leading-[1.2] sm:leading-[21.6px] text-[#181b22]">
                  Eksplorasi Emulsi
                </p>
                <h2 className="mt-1.5 sm:mt-2 font-editorial text-[30px] sm:text-[38px] font-light leading-[1.25] sm:leading-[1.32] text-[#181b22] text-balance">
                  Katalog &amp; Pencari Stok Film
                </h2>
              </div>
              <p className="text-[14px] sm:text-[16px] leading-[1.5] text-[#8b8d90] max-w-md">
                Pilih kartu film untuk membaca lembar spesifikasi teknis, fitur
                emulsi, serta kecocokan proses cuci.
              </p>
            </div>

            <FilterToolbar
              filters={filters}
              onUpdate={updateFilters}
              onReset={resetFilters}
              brands={stats.brands}
              availableIsos={stats.availableIsos}
              filteredCount={filteredFilms.length}
              totalCount={films.length}
              activeFilterCount={activeFilterCount}
              loading={loading}
              searchInputRef={searchInputRef}
            />

            <div className="mt-6 sm:mt-8">
              {loading && (
                <div
                  aria-busy="true"
                  aria-label="Memuat katalog film"
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {Array.from({ length: 9 }).map((_, index) => (
                    <FilmCardSkeleton
                      key={index}
                      index={index}
                      className={index >= 6 ? 'hidden lg:flex' : ''}
                    />
                  ))}
                </div>
              )}

              {!loading && error && (
                <div className="rounded-[16px] border border-[#d9d9d9] bg-[#ffffff] p-6 sm:p-8 text-center">
                  <AlertCircle
                    className="mx-auto h-8 w-8 text-[#181b22]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-editorial text-[26px] sm:text-[30px] font-light leading-[1.32] text-[#181b22]">
                    Gagal Memuat Katalog Film
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-md text-[16px] sm:text-[18px] leading-[1.5] sm:leading-[27px] text-[#8b8d90]">
                    {error}
                  </p>
                  <button
                    type="button"
                    onClick={retry}
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#dbffe7] px-6 py-3 text-[16px] text-[#181b22] hover:bg-[#c8f7d8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Coba Muat Ulang</span>
                  </button>
                </div>
              )}

              {!loading && !error && filteredFilms.length === 0 && (
                <div className="rounded-[16px] border border-[#d9d9d9] bg-[#ffffff] p-8 sm:p-10 text-center">
                  <Film
                    className="mx-auto h-8 w-8 text-[#8b8d90]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-editorial text-[26px] sm:text-[30px] font-light leading-[1.32] text-[#181b22]">
                    Tidak Ada Stok Film yang Cocok
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-[16px] sm:text-[18px] leading-[1.5] sm:leading-[27px] text-[#8b8d90]">
                    Kombinasi filter ISO, format, proses kimia, atau kata kunci
                    Anda belum menemukan hasil.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#dff9ff] px-6 py-3 text-[16px] text-[#181b22] hover:bg-[#c8f2fc] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Reset Semua Filter</span>
                  </button>
                </div>
              )}

              {!loading && !error && filteredFilms.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredFilms.map((film) => (
                    <FilmCard
                      key={film._id}
                      film={film}
                      onSelect={(selected) => setActiveFilm(selected)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <ProcessGuideSection
          films={films}
          activeProcess={filters.process}
          onSelectProcess={handleQuickFilterProcess}
        />
      </main>

      <Footer />

      <MobileScrollTopButton hidden={activeFilm !== null} />

      <FilmDetailModal
        film={activeFilm}
        onClose={() => setActiveFilm(null)}
        onFilterByBrand={handleQuickFilterBrand}
        onFilterByProcess={handleQuickFilterProcess}
      />
    </div>
  );
}
