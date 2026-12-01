import { useState } from 'react';
import { formatProcessLabel, formatTitle, type FilmStock } from '../types/film';

interface FilmImageProps {
  film: FilmStock;
  className?: string;
  size?: 'card' | 'modal';
}

export function FilmImage({
  film,
  className = '',
  size = 'card',
}: FilmImageProps) {
  const [hasError, setHasError] = useState(false);

  const brandTitle = formatTitle(film.brand);
  const filmTitle = formatTitle(film.name);
  const processLabel = formatProcessLabel(film.process);

  if (hasError || !film.staticImageUrl) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#f9f9f9] p-4 text-center ${className}`}
      >
        <svg
          viewBox="0 0 120 88"
          className={size === 'modal' ? 'h-24 w-32' : 'h-16 w-24'}
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="22"
            y="14"
            width="52"
            height="62"
            fill="#ffffff"
            stroke="#181b22"
            strokeWidth="1.25"
          />
          <rect x="26" y="8" width="44" height="6" fill="#181b22" />
          <rect x="38" y="3" width="20" height="5" fill="#1f232d" />
          <rect x="26" y="76" width="44" height="4" fill="#181b22" />
          <path
            d="M74 26H106V62H74V26Z"
            fill="#dff9ff"
            stroke="#181b22"
            strokeWidth="1.15"
          />
          <rect x="79" y="30" width="5" height="4" fill="#181b22" />
          <rect x="89" y="30" width="5" height="4" fill="#181b22" />
          <rect x="99" y="30" width="5" height="4" fill="#181b22" />
          <rect x="79" y="54" width="5" height="4" fill="#181b22" />
          <rect x="89" y="54" width="5" height="4" fill="#181b22" />
          <rect x="99" y="54" width="5" height="4" fill="#181b22" />
          <text
            x="48"
            y="43"
            textAnchor="middle"
            fill="#181b22"
            fontSize="9"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
          >
            {film.iso}
          </text>
          <text
            x="48"
            y="55"
            textAnchor="middle"
            fill="#4098ff"
            fontSize="6.5"
            fontFamily="Inter, sans-serif"
            fontWeight="500"
          >
            {processLabel}
          </text>
        </svg>

        <div className="mt-2 max-w-full px-2">
          <div className="truncate text-[12px] text-[#8b8d90]">
            {brandTitle}
          </div>
          <div className="truncate text-[14px] font-medium text-[#181b22]">
            {filmTitle}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-[#ffffff] p-4 ${className}`}
    >
      <img
        src={film.staticImageUrl}
        alt={`Kemasan roll film ${brandTitle} ${filmTitle} ISO ${film.iso}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="max-h-full max-w-full object-contain rounded-none transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
}
