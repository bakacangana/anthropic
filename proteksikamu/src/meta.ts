import { cariProduk, produk } from './data/produk';

export const daftarRute = ['/', ...produk.map((p) => `/produk/${p.slug}`), '/kuis', '/bandingkan', '/kamus'];

export function meta(path: string): { judul: string; deskripsi: string } {
  const p = cariProduk(path.match(/^\/produk\/([^/]+)/)?.[1]);
  if (p) return { judul: `${p.nama}: manfaat, biaya, dan pengecualian | proteksikamu.id`, deskripsi: p.ringkas };
  const lain: Record<string, [string, string]> = {
    '/': ['Asuransi dijelasin kayak lagi chat | proteksikamu.id', 'Pahami asuransi kesehatan, jiwa, penyakit kritis, dan syariah dengan bahasa sederhana, lalu konsultasi langsung dengan agen lewat WhatsApp.'],
    '/kuis': ['Kuis: asuransi mana yang perlu dipelajari dulu? | proteksikamu.id', 'Lima pertanyaan singkat untuk menemukan perlindungan yang layak kamu pelajari lebih dulu.'],
    '/bandingkan': ['Bandingkan lima produk asuransi | proteksikamu.id', 'Bandingkan usia masuk, premi, manfaat, dan hal yang perlu diperhatikan dari lima produk.'],
    '/kamus': ['Kamus istilah asuransi | proteksikamu.id', 'Arti istilah polis seperti masa tunggu, nilai tebus, risiko sendiri, dan ujrah dalam bahasa sehari-hari.'],
  };
  const [judul, deskripsi] = lain[path.replace(/(.)\/$/, '$1')] ?? ['Halaman tidak ada | proteksikamu.id', 'Halaman ini tidak ditemukan.'];
  return { judul, deskripsi };
}
