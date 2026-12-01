interface FilmCardSkeletonProps {
  index: number;
  className?: string;
}

const SYSTEM_MARKERS = ['#5077ff', '#a545e0', '#00b595', '#ff7b1b'];
const TITLE_WIDTHS = ['w-3/4', 'w-2/3', 'w-4/5'];
const FEATURE_WIDTHS = ['w-5/6', 'w-4/5', 'w-3/4'];

export function FilmCardSkeleton({
  index,
  className = '',
}: FilmCardSkeletonProps) {
  const markerColor = SYSTEM_MARKERS[index % SYSTEM_MARKERS.length];
  const titleWidth = TITLE_WIDTHS[index % TITLE_WIDTHS.length];
  const featureWidth = FEATURE_WIDTHS[index % FEATURE_WIDTHS.length];
  const delayClass =
    index % 3 === 1 ? 'atlas-delay-1' : index % 3 === 2 ? 'atlas-delay-2' : '';

  return (
    <div
      aria-hidden="true"
      className={`flex h-full w-full flex-col rounded-[16px] border border-[#d9d9d9] bg-[#ffffff] p-5 sm:pt-8 sm:px-8 sm:pb-4 ${className}`}
    >
      {/* Square-cornered winter-light contact frame specimen */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-[#d9d9d9]/70 bg-[#f9f9f9] mb-4 sm:mb-5">
        <div className={`absolute inset-0 atlas-shimmer opacity-70 ${delayClass}`} />
        <svg
          viewBox="0 0 160 120"
          className="relative h-full w-full"
          fill="none"
        >
          {/* Minimalist film-frame registration marks */}
          <path d="M14 22V14H22" stroke="#181b22" strokeOpacity="0.16" strokeWidth="1" />
          <path d="M146 22V14H138" stroke="#181b22" strokeOpacity="0.16" strokeWidth="1" />
          <path d="M14 98V106H22" stroke="#181b22" strokeOpacity="0.16" strokeWidth="1" />
          <path d="M146 98V106H138" stroke="#181b22" strokeOpacity="0.16" strokeWidth="1" />
          <rect
            x="56"
            y="36"
            width="48"
            height="48"
            stroke="#4098ff"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line x1="80" y1="53" x2="80" y2="67" stroke="#4098ff" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="73" y1="60" x2="87" y2="60" stroke="#4098ff" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      </div>

      {/* Coded system marker + brand & color placeholder */}
      <div className="flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 shrink-0 opacity-35"
          style={{ backgroundColor: markerColor }}
        />
        <div className={`h-3.5 w-20 rounded-[4px] atlas-shimmer ${delayClass}`} />
        <span className="text-[14px] leading-[1.32] text-[#d9d9d9]">·</span>
        <div className={`h-3.5 w-14 rounded-[4px] atlas-shimmer ${delayClass}`} />
      </div>

      {/* Editorial serif title placeholder */}
      <div className={`mt-2.5 h-7 rounded-[4px] atlas-shimmer ${titleWidth} ${delayClass}`} />

      {/* 1-line feature excerpt placeholder */}
      <div className={`mt-3 h-3.5 rounded-[4px] atlas-shimmer ${featureWidth} ${delayClass}`} />

      {/* Ruled tabular specification footer */}
      <div className="mt-auto w-full pt-4">
        <div className="border-t border-[#d9d9d9] pt-3 flex items-center gap-2.5">
          <div className={`h-3.5 w-14 rounded-[4px] atlas-shimmer ${delayClass}`} />
          <span className="text-[14px] leading-[1.32] text-[#d9d9d9]">·</span>
          <div className={`h-3.5 w-10 rounded-[4px] atlas-shimmer ${delayClass}`} />
          <span className="text-[14px] leading-[1.32] text-[#d9d9d9]">·</span>
          <div className={`h-3.5 w-16 rounded-[4px] atlas-shimmer ${delayClass}`} />
        </div>
      </div>
    </div>
  );
}
