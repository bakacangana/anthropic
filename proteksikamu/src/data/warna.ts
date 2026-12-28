import type { Slug } from './produk';

/** Warna foto profil tiap produk, juga penanda di perbandingan. */
export const warna: Record<Slug, { dasar: string }> = {
  'preferred-medical': { dasar: '#8ed0ff' },
  'critical-plus': { dasar: '#ff8a6b' },
  'smartlink-protection-life': { dasar: '#ffa6d3' },
  'future-income': { dasar: '#ffe14d' },
  'allisya-ci-hasanah': { dasar: '#86e0b4' },
};
