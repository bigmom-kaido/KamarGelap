const UPSTREAM_FILMS_URL = 'https://filmapi.vercel.app/api/films';

export async function onRequestGet(): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(UPSTREAM_FILMS_URL, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'KamarGelap-CloudflarePages/1.0',
      },
    });

    if (!response.ok) {
      return Response.json(
        {
          error: 'Tidak dapat terhubung ke katalog stok film upstream.',
          detail: `Upstream API returned ${response.status}`,
        },
        {
          status: 502,
          headers: {
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
          },
        }
      );
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return Response.json(
        {
          error: 'Format data dari katalog stok film upstream tidak valid.',
        },
        {
          status: 502,
          headers: {
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
          },
        }
      );
    }

    return Response.json(data, {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=300, s-maxage=900',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Gagal mengambil data dari API stok film.';
    return Response.json(
      {
        error: 'Tidak dapat terhubung ke katalog stok film upstream.',
        detail: message,
      },
      {
        status: 502,
        headers: {
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      }
    );
  } finally {
    clearTimeout(timeout);
  }
}
