import type { Slug } from './produk';

/** `dasar` untuk bidang besar dengan teks tinta, `tua` untuk tanda dan grafik, `muda` untuk latar simulasi. */
export const warna: Record<Slug, { dasar: string; tua: string; muda: string }> = {
  'preferred-medical': { dasar: '#8ed0ff', tua: '#1a5fc4', muda: '#dcf0ff' },
  'critical-plus': { dasar: '#ff8a6b', tua: '#c22f10', muda: '#ffe3da' },
  'smartlink-protection-life': { dasar: '#ffa6d3', tua: '#a82474', muda: '#ffe3f1' },
  'future-income': { dasar: '#ffe14d', tua: '#8f5b00', muda: '#fff5c2' },
  'allisya-ci-hasanah': { dasar: '#86e0b4', tua: '#0d7049', muda: '#dbf6e8' },
};
