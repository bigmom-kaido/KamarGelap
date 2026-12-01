import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  formatIsoValue,
  formatProcessLabel,
  formatTitle,
  getProcessColorHex,
  type FilmStock,
  type ProcessFilter,
} from '../types/film';
import { FilmImage } from './FilmImage';

interface FilmDetailModalProps {
  film: FilmStock | null;
  onClose: () => void;
  onFilterByBrand: (brand: string) => void;
  onFilterByProcess: (process: ProcessFilter) => void;
}

function resolvePrimaryProcessFilter(rawProcess: string): ProcessFilter {
  const p = rawProcess.toLowerCase();
  if (p.includes('ecn-2')) return 'ecn-2';
  if (p.includes('e-6') || p.includes('cr-56') || p.includes('c6r')) return 'e-6';
  if (p.includes('c-41')) return 'c-41';
  if (p.includes('b&w')) return 'b&w';
  return 'all';
}

export function FilmDetailModal({
  film,
  onClose,
  onFilterByBrand,
  onFilterByProcess,
}: FilmDetailModalProps) {
  useEffect(() => {
    if (!film) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [film, onClose]);

  if (!film) return null;

  const brandLabel = formatTitle(film.brand);
  const nameLabel = formatTitle(film.name);
  const processLabel = formatProcessLabel(film.process);
  const processColor = getProcessColorHex(film.process);
  const primaryProcessFilter = resolvePrimaryProcessFilter(film.process);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="film-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-[#181b22]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[92vh] sm:max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-[24px] sm:rounded-[16px] border border-[#d9d9d9] bg-[#ffffff] p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1 w-10 rounded-[999px] bg-[#d9d9d9] sm:hidden"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail film"
          className="absolute right-4 top-4 sm:right-5 sm:top-5 inline-flex h-11 w-11 items-center justify-center rounded-[999px] border border-[#181b22] bg-[#ffffff] text-[#181b22] hover:bg-[#f5f5f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-12 items-start pt-2 sm:pt-0">
          <div className="md:col-span-5">
            <div className="aspect-[4/3] sm:aspect-square w-full overflow-hidden rounded-none border border-[#d9d9d9]">
              <FilmImage film={film} size="modal" />
            </div>
          </div>

          <div className="md:col-span-7 min-w-0 sm:pr-4">
            <div className="flex flex-wrap items-center gap-2 pr-12 sm:pr-0 text-[14px] leading-[1.32] text-[#8b8d90]">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 shrink-0"
                style={{ backgroundColor: processColor }}
              />
              <span className="text-[#181b22]">{brandLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{film.color ? 'Film Warna' : 'Film Hitam-Putih'}</span>
            </div>

            <h2
              id="film-modal-title"
              className="mt-2 font-editorial text-[30px] sm:text-[38px] font-light leading-[1.2] text-[#181b22] text-balance break-words"
            >
              {nameLabel}
            </h2>

            <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-4 border-y border-[#d9d9d9] py-4">
              <div>
                <div className="text-[13px] sm:text-[14px] leading-[1.32] text-[#8b8d90]">
                  Sensitivitas
                </div>
                <div className="mt-1 text-[16px] sm:text-[18px] font-medium leading-[1.4] tabular-nums text-[#181b22]">
                  {formatIsoValue(film.iso)}
                </div>
              </div>

              <div>
                <div className="text-[13px] sm:text-[14px] leading-[1.32] text-[#8b8d90]">
                  Proses Cuci
                </div>
                <div className="mt-1 text-[16px] sm:text-[18px] font-medium leading-[1.4] text-[#181b22]">
                  {processLabel}
                </div>
              </div>

              <div>
                <div className="text-[13px] sm:text-[14px] leading-[1.32] text-[#8b8d90]">
                  Format 35mm
                </div>
                <div className="mt-1 text-[15px] sm:text-[16px] leading-[1.4] text-[#181b22]">
                  {film.formatThirtyFive ? 'Tersedia' : 'Tidak tersedia'}
                </div>
              </div>

              <div>
                <div className="text-[13px] sm:text-[14px] leading-[1.32] text-[#8b8d90]">
                  Format 120 Medium
                </div>
                <div className="mt-1 text-[15px] sm:text-[16px] leading-[1.4] text-[#181b22]">
                  {film.formatOneTwenty ? 'Tersedia' : 'Tidak tersedia'}
                </div>
              </div>
            </div>

            {film.description && (
              <div className="mt-5 sm:mt-6">
                <h3 className="text-[14px] font-medium leading-[1.32] text-[#8b8d90]">
                  Deskripsi Emulsi
                </h3>
                <p className="mt-2 text-[16px] sm:text-[18px] font-normal leading-[1.55] sm:leading-[27px] text-[#181b22]">
                  {film.description}
                </p>
              </div>
            )}

            {film.keyFeatures && film.keyFeatures.length > 0 && (
              <div className="mt-5 sm:mt-6">
                <h3 className="text-[14px] font-medium leading-[1.32] text-[#8b8d90]">
                  Karakter &amp; Fitur Utama
                </h3>
                <ul className="mt-2.5 space-y-2 text-[15px] sm:text-[16px] leading-[1.5] text-[#181b22]">
                  {film.keyFeatures.map((item) => (
                    <li key={item._id} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#181b22] shrink-0"
                      />
                      <span>
                        {item.feature.charAt(0).toUpperCase() +
                          item.feature.slice(1)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3 border-t border-[#d9d9d9] pt-5 sm:pt-6">
              <button
                type="button"
                onClick={() => onFilterByBrand(film.brand)}
                className="min-h-[44px] w-full sm:w-auto rounded-[8px] bg-[#dff9ff] px-5 py-3 text-[15px] sm:text-[16px] font-normal text-[#181b22] hover:bg-[#c8f2fc] transition-colors text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
              >
                Lihat semua {brandLabel}
              </button>

              {primaryProcessFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => onFilterByProcess(primaryProcessFilter)}
                  className="min-h-[44px] w-full sm:w-auto rounded-[8px] bg-[#dbffe7] px-5 py-3 text-[15px] sm:text-[16px] font-normal text-[#181b22] hover:bg-[#c8f7d8] transition-colors text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
                >
                  Filter proses {processLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
