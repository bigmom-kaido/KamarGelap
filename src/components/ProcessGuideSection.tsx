import { useState } from 'react';
import { ChevronRight, Minus, Plus } from 'lucide-react';
import {
  matchesProcessFilter,
  type FilmStock,
  type ProcessFilter,
} from '../types/film';

interface ProcessGuideSectionProps {
  films: FilmStock[];
  activeProcess: ProcessFilter;
  onSelectProcess: (process: ProcessFilter) => void;
}

const PROCESS_SYSTEMS: {
  id: Exclude<ProcessFilter, 'all'>;
  code: string;
  title: string;
  color: string;
  summary: string;
  usage: string;
}[] = [
  {
    id: 'c-41',
    code: 'C-41',
    title: 'Negatif Warna Standar',
    color: '#5077ff',
    summary:
      'Proses kimia paling umum untuk film negatif warna harian. Tersedia di hampir seluruh laboratorium cuci film analog dan memberikan toleransi eksposur yang luas.',
    usage: 'Potret, dokumentasi harian, dan pemandangan luar ruang.',
  },
  {
    id: 'b&w',
    code: 'B&W',
    title: 'Hitam-Putih Klasik',
    color: '#a545e0',
    summary:
      'Pengembangan monokrom berbasis halida perak yang sangat fleksibel untuk teknik push maupun pull serta dapat diproses secara mandiri di kamar gelap.',
    usage: 'Fotografi jalanan, kontras dramatis, dan arsip jangka panjang.',
  },
  {
    id: 'e-6',
    code: 'E-6',
    title: 'Slide Positif Warna',
    color: '#00b595',
    summary:
      'Menghasilkan gambar transparansi positif langsung pada gulungan film dengan saturasi tajam, butiran halus, serta akurasi warna alami di atas meja cahaya.',
    usage: 'Lanskap, arsitektur, dan pemotretan studio.',
  },
  {
    id: 'ecn-2',
    code: 'ECN-2',
    title: 'Emulsi Sinema',
    color: '#ff7b1b',
    summary:
      'Proses kimia film gerak layar lebar dengan lapisan karbon remjet atau keseimbangan cahaya tungsten yang memberi karakter halation khas pada sumber cahaya malam.',
    usage: 'Fotografi malam hari, cahaya neon, dan nuansa sinematik.',
  },
];

export function ProcessGuideSection({
  films,
  activeProcess,
  onSelectProcess,
}: ProcessGuideSectionProps) {
  const [expandedId, setExpandedId] = useState<string>('c-41');

  return (
    <section
      id="panduan-proses"
      className="bg-[#ffffff] py-12 sm:py-24 border-t border-[#d9d9d9]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 items-start">
          {/* Left Serif Heading Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <h2 className="font-editorial text-[32px] sm:text-[38px] font-light leading-[1.25] sm:leading-[1.32] text-[#181b22] text-balance">
              Klasifikasi Proses Cuci Kimia
            </h2>

            <p className="text-[16px] sm:text-[18px] font-normal leading-[1.55] sm:leading-[27px] text-[#181b22]">
              Setiap stok film membutuhkan reaksi kimia laboratorium yang
              spesifik. Pilih sistem proses di samping untuk melihat jumlah
              stok dan menyaring katalog.
            </p>

            <div className="pt-1 flex flex-wrap gap-x-5 gap-y-2.5 text-[14px] leading-[1.32] text-[#181b22]">
              {PROCESS_SYSTEMS.map((sys) => (
                <div key={sys.id} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-3 shrink-0"
                    style={{ backgroundColor: sys.color }}
                  />
                  <span>{sys.code}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Ruled System Accordion List */}
          <div className="lg:col-span-7">
            <div className="border-b border-[#d9d9d9]">
              {PROCESS_SYSTEMS.map((sys) => {
                const count = films.filter((f) =>
                  matchesProcessFilter(f.process, sys.id)
                ).length;
                const isOpen = expandedId === sys.id;
                const isActiveFilter = activeProcess === sys.id;

                return (
                  <div
                    key={sys.id}
                    className="border-t border-[#d9d9d9] bg-[#ffffff]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedId(isOpen ? '' : sys.id)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-3 py-5 sm:py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
                    >
                      <div className="flex min-w-0 items-baseline gap-2.5 sm:gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-block h-3 w-3 shrink-0 self-center"
                          style={{ backgroundColor: sys.color }}
                        />
                        <span className="text-[19px] leading-[1.35] sm:text-[26px] sm:leading-[39px] font-normal text-[#181b22]">
                          {sys.code} — {sys.title}
                        </span>
                        <span className="text-[16px] sm:text-[18px] font-normal leading-[1.4] sm:leading-[27px] tabular-nums text-[#8b8d90] shrink-0">
                          {count}
                        </span>
                      </div>

                      <span className="text-[#181b22] shrink-0 pl-2">
                        {isOpen ? (
                          <Minus className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Plus className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-6 pr-0 sm:pr-8 space-y-4 sm:space-y-5">
                        <p className="text-[16px] sm:text-[18px] font-normal leading-[1.55] sm:leading-[27px] text-[#181b22]">
                          {sys.summary}
                        </p>
                        <p className="text-[14px] leading-[1.4] text-[#8b8d90]">
                          Rekomendasi penggunaan: {sys.usage}
                        </p>

                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => onSelectProcess(sys.id)}
                            className={`min-h-[44px] w-full sm:w-auto rounded-[8px] px-6 py-3 sm:py-4 text-[16px] sm:text-[18px] font-normal leading-[1.4] text-[#181b22] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22] ${
                              isActiveFilter
                                ? 'bg-[#dbffe7]'
                                : 'bg-[#dff9ff] hover:bg-[#c8f2fc]'
                            }`}
                          >
                            {isActiveFilter
                              ? `Filter ${sys.code} Aktif`
                              : `Tampilkan Stok ${sys.code} (${count})`}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 sm:pt-5">
              <button
                type="button"
                onClick={() => onSelectProcess('all')}
                className="inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium leading-[27.02px] text-[#181b22] hover:text-[#4098ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
              >
                <span>Lihat semua stok film tanpa filter proses</span>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
