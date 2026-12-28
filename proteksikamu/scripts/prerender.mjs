// Menulis HTML statis untuk setiap halaman agar isi terbaca mesin pencari dan tampil tanpa JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const { agenLengkap, cariProduk, daftarRute, meta, render, situs } = await import('../dist-ssr/entry-server.js');
const pola = await readFile('dist/index.html', 'utf8');
const aman = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

async function tulis(rute, berkas, indeks) {
  const { judul, deskripsi } = meta(rute);
  const p = cariProduk(rute.split('/')[2]);
  const faq = p && {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: p.tanya.map((x) => ({ '@type': 'Question', name: x.t, acceptedAnswer: { '@type': 'Answer', text: x.j } })),
  };
  const kepala = [
    `<title>${aman(judul)}</title>`,
    `<meta name="description" content="${aman(deskripsi)}" />`,
    indeks ? `<link rel="canonical" href="${situs}${rute}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:title" content="${aman(judul)}" />`,
    `<meta property="og:description" content="${aman(deskripsi)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="id_ID" />',
    faq ? `<script type="application/ld+json">${JSON.stringify(faq).replace(/</g, '\\u003c')}</script>` : '',
  ].join('\n    ');
  const tujuan = join('dist', berkas);
  await mkdir(dirname(tujuan), { recursive: true });
  await writeFile(tujuan, pola.replace('<!--kepala-->', () => kepala).replace('<!--isi-->', () => render(rute)));
}

for (const r of daftarRute) await tulis(r, r === '/' ? 'index.html' : `${r.slice(1)}.html`, agenLengkap);
await tulis('/404', '404.html', false);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${daftarRute.map((r) => `<url><loc>${situs}${r}</loc></url>`).join('')}</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${situs}/sitemap.xml\n`);
await rm('dist-ssr', { recursive: true });
console.log(`${daftarRute.length} halaman ditulis${agenLengkap ? '' : ' (noindex: identitas agen belum lengkap)'}`);
