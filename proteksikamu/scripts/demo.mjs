// Menggabungkan seluruh situs menjadi satu berkas HTML (dist-demo/index.html) untuk ditinjau sebelum tayang.
import { mkdir, writeFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const buat = async (masukan, tujuan, judul, cari) => {
  const { output } = await build({
    configFile: false, plugins: [react()], logLevel: 'warn',
    build: { write: false, assetsInlineLimit: 1e6, rollupOptions: { input: masukan, output: { codeSplitting: false } } },
  });
  const js = output.find((o) => o.type === 'chunk').code.replace(/<\/script/gi, '<\\/script');
  const css = output.find((o) => o.fileName.endsWith('.css')).source;
  await mkdir(tujuan, { recursive: true });
  await writeFile(`${tujuan}/index.html`, `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${judul}</title>
<meta name="claude:search" content="${cari}">
<style>${css}</style></head><body><div id="root"></div><script type="module">${js}</script></body></html>
`);
};
await buat('src/demo.tsx', 'dist-demo', 'Demo proteksikamu.id', 'Demo situs edukasi asuransi berbahasa Indonesia yang dikelola agen pribadi, bukan situs resmi perusahaan asuransi. Pengunjung membalas chat keluarga, lalu membaca produk, mencoba simulasi, kuis, perbandingan, dan kamus istilah.');
await buat('src/demo-admin.tsx', 'dist-demo/admin', 'Demo dashboard proteksikamu.id', 'Demo dashboard admin proteksikamu.id dengan data contoh: kunjungan, klik WhatsApp, produk, asal pengunjung, dan jam ramai.');
