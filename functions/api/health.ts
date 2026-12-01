export async function onRequestGet(): Promise<Response> {
  return Response.json(
    {
      status: 'ok',
      runtime: 'cloudflare-pages',
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  );
}
