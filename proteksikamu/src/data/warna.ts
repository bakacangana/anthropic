import type { Slug } from './produk';

/** Satu warna juring payung untuk setiap produk. `teks` dipakai di atas `dasar`. */
export const warna: Record<Slug, { dasar: string; tua: string; muda: string; teks: string }> = {
  'preferred-medical': { dasar: '#2467A6', tua: '#174A7C', muda: '#DCEAF7', teks: '#FFFFFF' },
  'critical-plus': { dasar: '#B8264F', tua: '#8C1739', muda: '#FADFE6', teks: '#FFFFFF' },
  'smartlink-protection-life': { dasar: '#633C8C', tua: '#482A69', muda: '#EAE0F4', teks: '#FFFFFF' },
  'future-income': { dasar: '#F4B52E', tua: '#D8930A', muda: '#FDF0CF', teks: '#12303A' },
  'allisya-ci-hasanah': { dasar: '#1C7A58', tua: '#115A40', muda: '#D7EFE5', teks: '#FFFFFF' },
};
