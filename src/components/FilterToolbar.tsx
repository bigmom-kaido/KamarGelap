import { useState, type RefObject } from 'react';
import {
  Check,
  ChevronDown,
  Link2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  formatTitle,
  type ColorTypeFilter,
  type FilterState,
  type FormatFilter,
  type IsoBandFilter,
  type ProcessFilter,
  type SortOption,
} from '../types/film';

interface BrandOption {
  brand: string;
  count: number;
}

interface FilterToolbarProps {
  filters: FilterState;
  onUpdate: (patch: Partial<FilterState>) => void;
  onReset: () => void;
  brands: BrandOption[];
  availableIsos: number[];
  filteredCount: number;
  totalCount: number;
  activeFilterCount: number;
  loading?: boolean;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

const FORMAT_OPTIONS: { value: FormatFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: '35mm', label: '35mm' },
  { value: '120', label: '120 Medium' },
];

const PROCESS_OPTIONS: { value: ProcessFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'c-41', label: 'C-41' },
  { value: 'b&w', label: 'B&W' },
  { value: 'e-6', label: 'E-6' },
  { value: 'ecn-2', label: 'ECN-2' },
];

const ISO_BAND_OPTIONS: { value: IsoBandFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'low', label: 'Lambat ≤100' },
  { value: 'medium', label: 'Sedang 125–250' },
  { value: 'fast', label: 'Cepat 320–400' },
  { value: 'ultra', label: 'Malam ≥800' },
];

const COLOR_OPTIONS: { value: ColorTypeFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'color', label: 'Warna' },
  { value: 'bw', label: 'Hitam-Putih' },
];

export function FilterToolbar({
  filters,
  onUpdate,
  onReset,
  brands,
  availableIsos,
  filteredCount,
  totalCount,
  activeFilterCount,
  loading = false,
  searchInputRef,
}: FilterToolbarProps) {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const advancedActiveCount =
    activeFilterCount - (filters.searchQuery.trim() ? 1 : 0);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[16px] bg-[#ffffff] p-4 sm:p-8 border border-[#d9d9d9] space-y-4 lg:space-y-6">
      {/* Always-Visible Search Bar + Desktop Sort */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b8d90]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={filters.searchQuery}
            onChange={(e) => onUpdate({ searchQuery: e.target.value })}
            placeholder="Cari nama film, merek, atau karakter..."
            aria-label="Cari stok film"
            className="w-full min-h-[44px] rounded-[8px] border border-[#d9d9d9] bg-[#ffffff] py-2.5 pl-10 pr-11 text-[16px] text-[#181b22] placeholder:text-[#8b8d90] focus:border-[#181b22] focus:outline-none transition-colors"
          />
          {filters.searchQuery && (
            <button
              type="button"
              onClick={() => onUpdate({ searchQuery: '' })}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-[#8b8d90] hover:text-[#181b22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Mobile Toggle + Sort Row */}
        <div className="flex items-center gap-2.5 lg:w-60 shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileFiltersOpen((prev) => !prev)}
            aria-expanded={isMobileFiltersOpen}
            className={`lg:hidden inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] px-4 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] ${
              isMobileFiltersOpen || advancedActiveCount > 0
                ? 'bg-[#dbffe7] text-[#181b22] border border-[#181b22]/20'
                : 'bg-[#ffffff] text-[#181b22] border border-[#181b22]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>
              Filter{advancedActiveCount > 0 ? ` (${advancedActiveCount})` : ''}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${
                isMobileFiltersOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <label htmlFor="sort-films" className="sr-only">
            Urutkan daftar film
          </label>
          <select
            id="sort-films"
            value={filters.sortBy}
            onChange={(e) => onUpdate({ sortBy: e.target.value as SortOption })}
            className="w-full min-h-[44px] rounded-[8px] border border-[#d9d9d9] bg-[#ffffff] px-3.5 py-2.5 text-[14px] leading-[1.32] text-[#181b22] focus:border-[#181b22] focus:outline-none cursor-pointer"
          >
            <option value="name-asc">Urutkan: Nama A–Z</option>
            <option value="brand-asc">Urutkan: Merek A–Z</option>
            <option value="iso-asc">Urutkan: ISO Terendah</option>
            <option value="iso-desc">Urutkan: ISO Tertinggi</option>
          </select>
        </div>
      </div>

      {/* Collapsible on Mobile (< lg), Always Visible on Desktop (lg+) */}
      <div
        className={`${
          isMobileFiltersOpen ? 'block' : 'hidden lg:block'
        } space-y-5 lg:space-y-6`}
      >
        <div className="grid gap-5 lg:gap-6 border-t border-[#d9d9d9] pt-5 lg:pt-6 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2.5">
            <span className="block text-[14px] leading-[1.32] text-[#8b8d90]">
              Format Roll
            </span>
            <div
              role="group"
              aria-label="Filter format roll"
              className="flex flex-wrap gap-2"
            >
              {FORMAT_OPTIONS.map((opt) => {
                const active = filters.format === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onUpdate({ format: opt.value })}
                    className={`min-h-[44px] lg:min-h-0 px-4 py-2 text-[14px] leading-[1.32] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] ${
                      active
                        ? 'rounded-[8px] bg-[#dbffe7] text-[#181b22] font-medium'
                        : 'rounded-[999px] border border-[#181b22] bg-transparent text-[#181b22] hover:bg-[#f5f5f5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <span className="block text-[14px] leading-[1.32] text-[#8b8d90]">
              Proses Kimia
            </span>
            <div
              role="group"
              aria-label="Filter proses kimia"
              className="flex flex-wrap gap-2"
            >
              {PROCESS_OPTIONS.map((opt) => {
                const active = filters.process === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onUpdate({ process: opt.value })}
                    className={`min-h-[44px] lg:min-h-0 px-4 py-2 text-[14px] leading-[1.32] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] ${
                      active
                        ? 'rounded-[8px] bg-[#dff9ff] text-[#181b22] font-medium'
                        : 'rounded-[999px] border border-[#181b22] bg-transparent text-[#181b22] hover:bg-[#f5f5f5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <span className="block text-[14px] leading-[1.32] text-[#8b8d90]">
              Tipe Emulsi
            </span>
            <div
              role="group"
              aria-label="Filter tipe warna"
              className="flex flex-wrap gap-2"
            >
              {COLOR_OPTIONS.map((opt) => {
                const active = filters.colorType === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onUpdate({ colorType: opt.value })}
                    className={`min-h-[44px] lg:min-h-0 px-4 py-2 text-[14px] leading-[1.32] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] ${
                      active
                        ? 'rounded-[8px] bg-[#dbffe7] text-[#181b22] font-medium'
                        : 'rounded-[999px] border border-[#181b22] bg-transparent text-[#181b22] hover:bg-[#f5f5f5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:gap-6 border-t border-[#d9d9d9] pt-5 lg:pt-6 lg:grid-cols-12 items-end">
          <div className="lg:col-span-7 space-y-2.5">
            <span className="block text-[14px] leading-[1.32] text-[#8b8d90]">
              Rentang Kecepatan ISO
            </span>
            <div
              role="group"
              aria-label="Filter rentang ISO"
              className="flex flex-wrap gap-2"
            >
              {ISO_BAND_OPTIONS.map((opt) => {
                const active =
                  filters.isoBand === opt.value && filters.exactIso === 'all';
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onUpdate({ isoBand: opt.value, exactIso: 'all' })
                    }
                    className={`min-h-[44px] lg:min-h-0 px-4 py-2 text-[14px] leading-[1.32] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] ${
                      active
                        ? 'rounded-[8px] bg-[#dbffe7] text-[#181b22] font-medium'
                        : 'rounded-[999px] border border-[#181b22] bg-transparent text-[#181b22] hover:bg-[#f5f5f5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-5 gap-4">
            <div className="space-y-2">
              <label
                htmlFor="exact-iso-select"
                className="block text-[14px] leading-[1.32] text-[#8b8d90]"
              >
                ISO Spesifik
              </label>
              <select
                id="exact-iso-select"
                value={
                  filters.exactIso === 'all' ? 'all' : String(filters.exactIso)
                }
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdate({
                    exactIso: val === 'all' ? 'all' : Number(val),
                    isoBand: 'all',
                  });
                }}
                className={`w-full min-h-[44px] rounded-[8px] border border-[#d9d9d9] px-3.5 py-2.5 text-[14px] tabular-nums text-[#181b22] focus:border-[#181b22] focus:outline-none cursor-pointer ${
                  filters.exactIso !== 'all' ? 'bg-[#dff9ff]' : 'bg-[#ffffff]'
                }`}
              >
                <option value="all">Semua ISO</option>
                {availableIsos.map((iso) => (
                  <option key={iso} value={iso}>
                    ISO {iso}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="brand-select"
                className="block text-[14px] leading-[1.32] text-[#8b8d90]"
              >
                Merek Produsen
              </label>
              <select
                id="brand-select"
                value={filters.brand}
                onChange={(e) => onUpdate({ brand: e.target.value })}
                className={`w-full min-h-[44px] rounded-[8px] border border-[#d9d9d9] px-3.5 py-2.5 text-[14px] text-[#181b22] focus:border-[#181b22] focus:outline-none cursor-pointer ${
                  filters.brand !== 'all' ? 'bg-[#dff9ff]' : 'bg-[#ffffff]'
                }`}
              >
                <option value="all">Semua Merek ({brands.length})</option>
                {brands.map(({ brand, count }) => (
                  <option key={brand} value={brand}>
                    {formatTitle(brand)} ({count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Always-Visible Results Summary & Quick Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d9d9d9] pt-4 lg:pt-5">
        {loading ? (
          <div className="flex items-center gap-3 text-[16px] sm:text-[18px] font-normal leading-[24px] sm:leading-[27px] text-[#8b8d90]">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-10 rounded-[4px] atlas-shimmer"
            />
            <span>Memuat indeks stok film…</span>
          </div>
        ) : (
          <div className="text-[16px] sm:text-[18px] font-normal leading-[24px] sm:leading-[27px] tabular-nums text-[#181b22]">
            Menampilkan <span className="font-medium">{filteredCount}</span> dari{' '}
            <span className="font-medium">{totalCount}</span> stok film
          </div>
        )}

        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[44px] lg:min-h-0 items-center gap-1.5 rounded-[8px] border border-[#181b22] bg-[#ffffff] px-3.5 py-2.5 text-[14px] font-medium text-[#181b22] hover:bg-[#f5f5f5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Tautan Disalin' : 'Salin Tautan'}</span>
            </button>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[44px] lg:min-h-0 items-center gap-2 rounded-[8px] bg-[#dff9ff] px-4 py-2.5 text-[14px] font-medium text-[#181b22] hover:bg-[#c8f2fc] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filter ({activeFilterCount})</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
