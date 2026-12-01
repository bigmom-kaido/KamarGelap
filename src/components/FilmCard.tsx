import {
  formatIsoValue,
  formatListFormats,
  formatProcessLabel,
  formatTitle,
  getProcessColorHex,
  type FilmStock,
} from '../types/film';
import { FilmImage } from './FilmImage';

interface FilmCardProps {
  film: FilmStock;
  onSelect: (film: FilmStock) => void;
}

export function FilmCard({ film, onSelect }: FilmCardProps) {
  const brandLabel = formatTitle(film.brand);
  const nameLabel = formatTitle(film.name);
  const colorLabel = film.color ? 'Warna' : 'Hitam-Putih';
  const primaryFeature = film.keyFeatures?.[0]?.feature;
  const processColor = getProcessColorHex(film.process);

  return (
    <button
      type="button"
      onClick={() => onSelect(film)}
      className="group flex h-full w-full flex-col rounded-[16px] border border-[#d9d9d9] bg-[#ffffff] p-5 sm:pt-8 sm:px-8 sm:pb-4 text-left transition-colors duration-150 hover:border-[#181b22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] cursor-pointer"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-none mb-4 sm:mb-5">
        <FilmImage film={film} size="card" />
      </div>

      <div className="flex items-center gap-2 text-[14px] leading-[1.32] text-[#8b8d90]">
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 shrink-0"
          style={{ backgroundColor: processColor }}
        />
        <span className="truncate text-[#181b22]">{brandLabel}</span>
        <span aria-hidden="true">·</span>
        <span className="shrink-0">{colorLabel}</span>
      </div>

      <h3 className="mt-1.5 font-editorial text-[26px] sm:text-[28px] font-light leading-[1.2] text-[#181b22] group-hover:text-[#4098ff] transition-colors line-clamp-1">
        {nameLabel}
      </h3>

      {primaryFeature && (
        <p className="mt-2 text-[14px] leading-[1.45] text-[#8b8d90] line-clamp-1">
          {primaryFeature.charAt(0).toUpperCase() + primaryFeature.slice(1)}
        </p>
      )}

      <div className="mt-auto w-full pt-4">
        <div className="border-t border-[#d9d9d9] pt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] leading-[1.32] tabular-nums text-[#181b22]">
          <span>{formatIsoValue(film.iso)}</span>
          <span aria-hidden="true" className="text-[#d9d9d9]">
            ·
          </span>
          <span>{formatProcessLabel(film.process)}</span>
          <span aria-hidden="true" className="text-[#d9d9d9]">
            ·
          </span>
          <span>{formatListFormats(film)}</span>
        </div>
      </div>
    </button>
  );
}
