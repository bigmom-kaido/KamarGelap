import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopHeaderProps {
  onExploreClick: () => void;
}

export function TopHeader({ onExploreClick }: TopHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#d9d9d9] bg-[#ffffff]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 sm:gap-8 px-4 py-2.5 sm:py-3 sm:px-8">
        <a
          href="#"
          onClick={handleNavClick}
          className="inline-flex items-center gap-2.5 text-[16px] font-normal leading-[1.32] text-[#181b22] whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] rounded-[4px]"
        >
          <svg
            viewBox="0 0 28 18"
            className="h-4 w-7 text-[#181b22]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.75" />
            <circle cx="19" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.75" />
          </svg>
          <span>KamarGelap</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-2 text-[16px] font-normal leading-[21.12px] text-[#181b22]"
        >
          <a
            href="#katalog"
            className="rounded-[999px] bg-[rgba(186,186,186,0.16)] px-4 py-[10px] hover:bg-[#dff9ff] transition-colors whitespace-nowrap shrink-0"
          >
            Katalog
          </a>
          <a
            href="#panduan-proses"
            className="rounded-[999px] bg-[rgba(186,186,186,0.16)] px-4 py-[10px] hover:bg-[#dff9ff] transition-colors whitespace-nowrap shrink-0"
          >
            Proses Kimia
          </a>
          <a
            href="#sumber-data"
            className="rounded-[999px] bg-[#f5f5f5] px-4 py-[10px] hover:bg-[#dff9ff] transition-colors whitespace-nowrap shrink-0"
          >
            Sumber Data
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsMenuOpen(false);
              onExploreClick();
            }}
            className="rounded-[8px] bg-[#dbffe7] px-4 sm:px-5 min-h-[44px] sm:min-h-0 sm:py-2.5 text-[14px] sm:text-[16px] font-normal leading-[21.12px] text-[#181b22] hover:bg-[#c8f7d8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
          >
            Jelajahi Film
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[8px] border border-[#d9d9d9] bg-[#ffffff] text-[#181b22] hover:bg-[#f5f5f5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-[#d9d9d9] bg-[#ffffff] px-4 py-3 space-y-1"
        >
          <a
            href="#katalog"
            onClick={handleNavClick}
            className="flex min-h-[44px] items-center rounded-[8px] px-3 text-[16px] text-[#181b22] hover:bg-[#dff9ff] transition-colors"
          >
            Katalog
          </a>
          <a
            href="#panduan-proses"
            onClick={handleNavClick}
            className="flex min-h-[44px] items-center rounded-[8px] px-3 text-[16px] text-[#181b22] hover:bg-[#dff9ff] transition-colors"
          >
            Proses Kimia
          </a>
          <a
            href="#sumber-data"
            onClick={handleNavClick}
            className="flex min-h-[44px] items-center rounded-[8px] px-3 text-[16px] text-[#181b22] hover:bg-[#dff9ff] transition-colors"
          >
            Sumber Data
          </a>
        </nav>
      )}
    </header>
  );
}
