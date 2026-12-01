import { useCallback, useEffect, useState } from 'react';
import type { FilmStock } from '../types/film';

interface UseFilmsResult {
  films: FilmStock[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useFilms(): UseFilmsResult {
  const [films, setFilms] = useState<FilmStock[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    async function loadFilms() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/films', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`Server mengembalikan status ${response.status}`);
        }

        const payload = (await response.json()) as unknown;
        if (!Array.isArray(payload)) {
          throw new Error('Format data katalog film tidak valid.');
        }

        if (isMounted) {
          setFilms(payload as FilmStock[]);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Terjadi kesalahan saat memuat katalog film.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadFilms();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [attempt]);

  return { films, loading, error, retry };
}
