// Menggabungkan seluruh situs menjadi satu berkas HTML (dist-demo/index.html) untuk ditinjau sebelum tayang.
import { mkdir, writeFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const { output } = await build({
  configFile: false, plugins: [react()], logLevel: 'warn',
  build: { write: false, assetsInlineLimit: 1e6, rollupOptions: { input: 'src/demo.tsx', output: { codeSplitting: false } } },
});
const js = output.find((o) => o.type === 'chunk').code.replace(/<\/script/gi, '<\\/script');
const css = output.find((o) => o.fileName.endsWith('.css')).source;
await mkdir('dist-demo', { recursive: true });
await writeFile('dist-demo/index.html', `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Demo proteksikamu.id</title>
<meta name="claude:search" content="Demo situs edukasi asuransi berbahasa Indonesia yang dikelola agen pribadi, bukan situs resmi perusahaan asuransi. Pengunjung membalas chat keluarga, menggeser umur untuk melihat rekap hidup, lalu membaca produk, mencoba simulasi, kuis, perbandingan, dan kamus istilah.">
<style>${css}</style></head><body><div id="root"></div><script type="module">${js}</script></body></html>
`);
