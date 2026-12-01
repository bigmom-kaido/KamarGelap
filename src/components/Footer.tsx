export function Footer() {
  return (
    <footer
      id="sumber-data"
      className="bg-[#ffffff] border-t border-[#d9d9d9] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-12 items-start">
          <div className="sm:col-span-5">
            <div className="text-[18px] font-normal text-[#181b22]">
              KamarGelap
            </div>
            <p className="mt-2 max-w-sm text-[14px] leading-[1.5] text-[#8b8d90]">
              Arsip editorial stok film kamera analog 35mm dan medium format
              120 dengan klasifikasi ISO serta proses kimia.
            </p>
          </div>

          <div className="sm:col-span-3 space-y-2">
            <div className="text-[14px] font-medium text-[#8b8d90]">
              Navigasi
            </div>
            <ul className="space-y-1 text-[16px] leading-[1.32] text-[#181b22]">
              <li>
                <a
                  href="#katalog"
                  className="inline-flex min-h-[40px] sm:min-h-0 items-center py-1 hover:text-[#4098ff] transition-colors"
                >
                  Katalog Film
                </a>
              </li>
              <li>
                <a
                  href="#panduan-proses"
                  className="inline-flex min-h-[40px] sm:min-h-0 items-center py-1 hover:text-[#4098ff] transition-colors"
                >
                  Proses Kimia
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-4 space-y-2">
            <div className="text-[14px] font-medium text-[#8b8d90]">
              Sumber Data API
            </div>
            <p className="text-[16px] leading-[1.5] text-[#181b22]">
              <a
                href="https://filmapi.vercel.app/api/films"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] sm:min-h-0 items-center text-[#4098ff] underline underline-offset-4 hover:text-[#181b22] transition-colors break-all sm:break-normal"
              >
                filmapi.vercel.app/api/films
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 border-t border-[#d9d9d9] pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[14px] leading-[1.4] text-[#8b8d90]">
          <p>
            Seluruh data merek, ISO, dan foto kemasan roll film bersumber dari
            Film API.
          </p>
          <a
            href="#"
            className="inline-flex min-h-[40px] sm:min-h-0 items-center text-[#181b22] hover:text-[#4098ff] transition-colors whitespace-nowrap shrink-0"
          >
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
