export interface TahunArus { ke: number; bayar: number; terima: number }

/** Manfaat Future Income bila tertanggung hidup sampai akhir masa asuransi dan premi dibayar tahunan. */
export function arusFutureIncome(masa: 15 | 20, premi: number) {
  const akhir = masa === 15 ? 5 : 5.25;
  const tahun: TahunArus[] = Array.from({ length: masa }, (_, i) => {
    const ke = i + 1;
    return {
      ke,
      bayar: ke <= 5 ? premi : 0,
      terima: ke === masa ? premi * akhir : ke >= 5 ? premi * 0.2 : 0,
    };
  });
  const jumlah = (k: 'bayar' | 'terima') => tahun.reduce((s, t) => s + t[k], 0);
  return { tahun, totalBayar: jumlah('bayar'), totalTerima: jumlah('terima') };
}

/** Persentase premi dasar yang menjadi biaya akuisisi SmartLink Protection Life. */
export const biayaAkuisisi = (tahun: number) => (tahun <= 3 ? 40 : tahun <= 6 ? 20 : 0);

export type Jaringan = 'preferred' | 'asia' | 'sg';
const RISIKO_SENDIRI: Record<1 | 2, Record<Jaringan, number>> = {
  1: { preferred: 6_000_000, asia: 12_000_000, sg: 25_000_000 },
  2: { preferred: 10_000_000, asia: 20_000_000, sg: 40_000_000 },
};

/** Pembagian tagihan pertama dalam satu tahun polis, Plan Premier, seluruh tagihan disetujui. */
export function bagiTagihan(tagihan: number, opsi: 1 | 2, jaringan: Jaringan) {
  const anda = Math.min(tagihan, RISIKO_SENDIRI[opsi][jaringan]);
  return { anda, allianz: tagihan - anda };
}

const angka = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 3 });
export const rupiah = (n: number) => `Rp${angka.format(Math.round(n))}`;
export const rupiahRingkas = (n: number) =>
  n >= 1e9 ? `Rp${angka.format(n / 1e9)} miliar` : n >= 1e6 ? `Rp${angka.format(n / 1e6)} juta` : rupiah(n);
