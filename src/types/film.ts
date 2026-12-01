export interface FilmKeyFeature {
  _id: string;
  feature: string;
}

export interface FilmStock {
  _id: string;
  brand: string;
  name: string;
  iso: number;
  formatThirtyFive: boolean;
  formatOneTwenty: boolean;
  color: boolean;
  process: string;
  staticImageUrl: string;
  description: string;
  customDescription?: string[];
  keyFeatures: FilmKeyFeature[];
  dateAdded?: string;
}

export type FormatFilter = 'all' | '35mm' | '120';
export type ProcessFilter = 'all' | 'c-41' | 'b&w' | 'e-6' | 'ecn-2';
export type IsoBandFilter = 'all' | 'low' | 'medium' | 'fast' | 'ultra';
export type ColorTypeFilter = 'all' | 'color' | 'bw';
export type SortOption = 'name-asc' | 'iso-asc' | 'iso-desc' | 'brand-asc';

export interface FilterState {
  searchQuery: string;
  format: FormatFilter;
  process: ProcessFilter;
  isoBand: IsoBandFilter;
  exactIso: number | 'all';
  brand: string;
  colorType: ColorTypeFilter;
  sortBy: SortOption;
}

export const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  format: 'all',
  process: 'all',
  isoBand: 'all',
  exactIso: 'all',
  brand: 'all',
  colorType: 'all',
  sortBy: 'name-asc',
};

const VALID_FORMATS = new Set<FormatFilter>(['all', '35mm', '120']);
const VALID_PROCESSES = new Set<ProcessFilter>([
  'all',
  'c-41',
  'b&w',
  'e-6',
  'ecn-2',
]);
const VALID_ISO_BANDS = new Set<IsoBandFilter>([
  'all',
  'low',
  'medium',
  'fast',
  'ultra',
]);
const VALID_COLOR_TYPES = new Set<ColorTypeFilter>(['all', 'color', 'bw']);
const VALID_SORTS = new Set<SortOption>([
  'name-asc',
  'iso-asc',
  'iso-desc',
  'brand-asc',
]);

export function parseFiltersFromSearch(search: string): FilterState {
  const params = new URLSearchParams(search);
  const next: FilterState = { ...DEFAULT_FILTERS };

  const q = params.get('q');
  if (q && q.length <= 100) {
    next.searchQuery = q;
  }

  const format = params.get('format') as FormatFilter | null;
  if (format && VALID_FORMATS.has(format)) {
    next.format = format;
  }

  const process = params.get('process') as ProcessFilter | null;
  if (process && VALID_PROCESSES.has(process)) {
    next.process = process;
  }

  const colorType = params.get('color') as ColorTypeFilter | null;
  if (colorType && VALID_COLOR_TYPES.has(colorType)) {
    next.colorType = colorType;
  }

  const isoRaw = params.get('iso');
  if (isoRaw) {
    const parsedIso = Number(isoRaw);
    if (Number.isFinite(parsedIso) && parsedIso > 0 && parsedIso <= 25600) {
      next.exactIso = parsedIso;
      next.isoBand = 'all';
    }
  } else {
    const isoBand = params.get('isoBand') as IsoBandFilter | null;
    if (isoBand && VALID_ISO_BANDS.has(isoBand)) {
      next.isoBand = isoBand;
    }
  }

  const brand = params.get('brand');
  if (brand && brand.length <= 60) {
    next.brand = brand.toLowerCase().trim();
  }

  const sortBy = params.get('sort') as SortOption | null;
  if (sortBy && VALID_SORTS.has(sortBy)) {
    next.sortBy = sortBy;
  }

  return next;
}

export function serializeFiltersToSearch(filters: FilterState): string {
  const params = new URLSearchParams();

  const trimmedQuery = filters.searchQuery.trim();
  if (trimmedQuery) params.set('q', trimmedQuery);
  if (filters.format !== 'all') params.set('format', filters.format);
  if (filters.process !== 'all') params.set('process', filters.process);
  if (filters.colorType !== 'all') params.set('color', filters.colorType);
  if (filters.exactIso !== 'all') {
    params.set('iso', String(filters.exactIso));
  } else if (filters.isoBand !== 'all') {
    params.set('isoBand', filters.isoBand);
  }
  if (filters.brand !== 'all') params.set('brand', filters.brand);
  if (filters.sortBy !== 'name-asc') params.set('sort', filters.sortBy);

  const str = params.toString();
  return str ? `?${str}` : '';
}

const BRAND_UPPERCASE_WORDS = new Set(['fpp', 'jch']);

export function formatTitle(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (BRAND_UPPERCASE_WORDS.has(lower)) {
        return lower.toUpperCase();
      }
      if (/^[a-z0-9-]+$/i.test(word) && /\d/.test(word) && word.length <= 5) {
        return word.toUpperCase();
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function formatProcessLabel(process: string): string {
  const p = process.toLowerCase().trim();
  if (p === 'b&w') return 'B&W';
  if (p === 'c-41') return 'C-41';
  if (p === 'e-6') return 'E-6';
  return p
    .split(',')
    .map((part) => part.trim().toUpperCase())
    .join(' / ');
}

export function getProcessColorHex(rawProcess: string): string {
  const p = rawProcess.toLowerCase();
  if (p.includes('ecn-2')) return '#ff7b1b';
  if (p.includes('e-6') || p.includes('cr-56') || p.includes('c6r')) return '#00b595';
  if (p.includes('c-41')) return '#5077ff';
  if (p.includes('b&w')) return '#a545e0';
  return '#181b22';
}

export function matchesProcessFilter(rawProcess: string, filter: ProcessFilter): boolean {
  if (filter === 'all') return true;
  const p = rawProcess.toLowerCase();
  if (filter === 'b&w') return p.includes('b&w');
  if (filter === 'c-41') return p.includes('c-41');
  if (filter === 'e-6') return p.includes('e-6') || p.includes('cr-56') || p.includes('c6r');
  if (filter === 'ecn-2') return p.includes('ecn-2');
  return true;
}

export function matchesIsoBand(iso: number, band: IsoBandFilter): boolean {
  if (band === 'all') return true;
  if (band === 'low') return iso <= 100;
  if (band === 'medium') return iso > 100 && iso <= 250;
  if (band === 'fast') return iso > 250 && iso <= 400;
  if (band === 'ultra') return iso >= 800;
  return true;
}

export function formatListFormats(film: FilmStock): string {
  const parts: string[] = [];
  if (film.formatThirtyFive) parts.push('35mm');
  if (film.formatOneTwenty) parts.push('120');
  return parts.length > 0 ? parts.join(' & ') : 'Khusus';
}

export function formatIsoValue(iso: number): string {
  return `ISO ${iso}`;
}
