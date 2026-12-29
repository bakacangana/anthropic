// Menjalankan folder api/ di komputer sendiri, untuk "npm run dev" dan "npm run preview".
import { loadEnv } from 'vite';

export function apiLokal() {
  const pasang = (server) => {
    for (const [k, v] of Object.entries(loadEnv('development', process.cwd(), ''))) process.env[k] ??= v;
    server.middlewares.use('/api', async (req, res) => {
      const url = new URL(req.originalUrl, `http://${req.headers.host}`);
      const nama = /^\/api\/(catat|masuk|statistik|langsung|sosmed)$/.exec(url.pathname)?.[1];
      const tangani = nama && (await import(new URL(`../api/${nama}.js`, import.meta.url).href))[req.method];
      if (!tangani) { res.statusCode = nama ? 405 : 404; return res.end(); }
      const bagian = [];
      for await (const b of req) bagian.push(b);
      const headers = new Headers(Object.entries(req.headers).filter(([, v]) => typeof v === 'string'));
      if (!headers.has('x-forwarded-for')) headers.set('x-forwarded-for', req.socket.remoteAddress);
      const j = await tangani(new Request(url, { method: req.method, headers, body: bagian.length ? Buffer.concat(bagian) : undefined }));
      res.writeHead(j.status, Object.fromEntries(j.headers));
      res.end(Buffer.from(await j.arrayBuffer()));
    });
  };
  return { name: 'api-lokal', configureServer: pasang, configurePreviewServer: pasang };
}
