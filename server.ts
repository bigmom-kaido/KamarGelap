import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const UPSTREAM_FILMS_URL = 'https://filmapi.vercel.app/api/films';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedFilms {
  data: unknown[];
  fetchedAt: number;
}

let filmsCache: CachedFilms | null = null;

async function fetchUpstreamFilms(): Promise<unknown[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(UPSTREAM_FILMS_URL, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'KamarGelap-Catalog/1.0',
      },
    });

    if (!response.ok) {
      throw new Error(`Upstream API returned ${response.status}`);
    }

    const json = (await response.json()) as unknown;
    if (!Array.isArray(json)) {
      throw new Error('Unexpected upstream payload shape');
    }

    filmsCache = {
      data: json,
      fetchedAt: Date.now(),
    };

    return json;
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const distDir = path.resolve(__dirname, 'dist');
  const hasBuiltDist = fs.existsSync(path.join(distDir, 'index.html'));
  const isProd =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event === 'start' && hasBuiltDist);

  app.disable('x-powered-by');
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      status: 'ok',
      mode: isProd ? 'production' : 'development',
      cachePopulated: Boolean(filmsCache),
      cachedCount: filmsCache ? filmsCache.data.length : 0,
      uptimeSeconds: Math.round(process.uptime()),
    });
  });

  app.get('/api/films', async (_req: Request, res: Response) => {
    const isFresh =
      filmsCache && Date.now() - filmsCache.fetchedAt < CACHE_TTL_MS;
    if (isFresh && filmsCache) {
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(filmsCache.data);
      return;
    }

    try {
      const films = await fetchUpstreamFilms();
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(films);
    } catch (error) {
      if (filmsCache) {
        res.setHeader('Cache-Control', 'public, max-age=60');
        res.json(filmsCache.data);
        return;
      }

      const message =
        error instanceof Error
          ? error.message
          : 'Gagal mengambil data dari API stok film.';
      res.status(502).json({
        error: 'Tidak dapat terhubung ke katalog stok film upstream.',
        detail: message,
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      '/src/assets',
      express.static(path.join(distDir, 'src/assets'), {
        maxAge: '7d',
      })
    );
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(
      `KamarGelap server (${isProd ? 'production' : 'development'}) listening on http://0.0.0.0:${port}`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
