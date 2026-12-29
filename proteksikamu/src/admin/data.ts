import type { DaftarSosmed } from '../../server/sosmed-aturan.js';
import { cariProduk } from '../data/produk';
import { BUKAN_PENGUNJUNG } from '../lib/catat';
import type { Khawatir } from '../lib/kuis';

export type Hari = 1 | 7 | 30 | 90;
export interface Ringkas { pengunjung: number; lihat: number; wa: number; baca: number }
export interface Titik { t: string; pengunjung: number; lihat: number; wa: number }
export interface Statistik {
  hari: Hari; kini: Ringkas; lalu: Ringkas; deret: Titik[];
  corong: { datang: number; produk: number; aktif: number; wa: number };
  halaman: { halaman: string; lihat: number; wa: number; detik: number }[];
  sumber: { nama: string; n: number; wa: number }[];
  perangkat: { nama: string; n: number }[];
  kota: { nama: string; n: number }[];
  padat: { hari: number; jam: number; n: number }[];
  produk: { slug: string; lihat: number; wa: number; detik: number; kuis: number }[];
  topik: { nama: Khawatir; n: number }[];
  main: { kuis: number; mitos: number; hitung: number; skor: number };
}
export interface Kejadian { id: number; waktu: string; jenis: string; halaman: string; nilai: string | null; kota: string | null; sumber: string }
export interface Langsung { daring: number; terbaru: Kejadian[] }
export interface Ambil {
  statistik(hari: Hari): Promise<Statistik>;
  langsung(): Promise<Langsung>;
  masuk(sandi: string): Promise<void>;
  keluar(): Promise<void>;
  sosmed(): Promise<DaftarSosmed>;
  simpanSosmed(isi: DaftarSosmed): Promise<DaftarSosmed>;
}

export class PerluMasuk extends Error {}

async function minta<T>(jalur: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`/api/${jalur}`, init).catch(() => { throw new Error('Tidak tersambung ke internet.'); });
  const isi = await r.json().catch(() => null);
  if (r.status === 401 && !init) throw new PerluMasuk();
  if (!r.ok || !isi) throw new Error(isi?.galat ?? 'Server tidak menjawab. Coba lagi sebentar.');
  return isi;
}
export const dariServer: Ambil = {
  statistik: (hari) => minta(`statistik?hari=${hari}`),
  langsung: () => minta('langsung'),
  masuk: async (sandi) => {
    await minta('masuk', { method: 'POST', body: JSON.stringify({ sandi }) });
    try { localStorage.setItem(BUKAN_PENGUNJUNG, '1'); } catch { /* penyimpanan diblokir */ }
  },
  keluar: async () => { await minta('masuk', { method: 'DELETE' }); },
  sosmed: async () => (await minta<{ sosmed: DaftarSosmed }>('sosmed')).sosmed,
  simpanSosmed: async (isi) => (await minta<{ sosmed: DaftarSosmed }>('sosmed', { method: 'PUT', body: JSON.stringify(isi) })).sosmed,
};

export const angka = (n: number) => Math.round(n).toLocaleString('id-ID');
export const persen = (a: number, b: number) => (b ? `${((a / b) * 100).toLocaleString('id-ID', { maximumFractionDigits: a / b < 0.1 ? 1 : 0 })}%` : '0%');
export const lama = (d: number) => (d < 60 ? `${Math.round(d)} dtk` : `${Math.floor(d / 60)} mnt ${Math.round(d % 60)} dtk`);

const NAMA: Record<string, string> = { '/': 'Beranda', '/kuis': 'Kuis', '/hitung': 'Hitung', '/mitos': 'Mitos atau fakta', '/bandingkan': 'Bandingkan', '/kamus': 'Kamus' };
export const namaHalaman = (h: string) => NAMA[h] ?? cariProduk(h.split('/')[2])?.nama ?? h;
export const namaTopik: Record<Khawatir, string> = { sakit: 'Masuk rumah sakit', kritis: 'Sakit berat, nggak bisa kerja', meninggal: 'Keluarga kalau aku nggak ada', dana: 'Nanti tua, duitnya dari mana' };
export const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export function tanggal(t: string, hari: Hari, panjang = true) {
  const d = new Date(`${t}:00Z`);
  if (hari === 1) return `${String(d.getUTCHours()).padStart(2, '0')}.00`;
  return d.toLocaleDateString('id-ID', { timeZone: 'UTC', day: 'numeric', month: 'short', ...(panjang && { weekday: 'long' }) });
}

export function ceritakan(k: Kejadian) {
  const h = namaHalaman(k.halaman);
  const apa: Record<string, string> = {
    lihat: `membuka ${h}`, wa: `menekan WhatsApp di ${h}`, hitung: 'mencoba kalkulator', mitos: `selesai main mitos, skor ${k.nilai} dari 8`,
    kuis: `selesai kuis, hasilnya ${cariProduk(k.nilai ?? '')?.nama ?? 'pilihan lain'}`,
    topik: `memilih "${namaTopik[k.nilai as Khawatir] ?? ''}"`,
  };
  return `${k.kota ? `Seseorang dari ${k.kota}` : 'Seseorang'} ${apa[k.jenis] ?? 'mampir'}`;
}
export function sejak(waktu: string, kini = Date.now()) {
  const m = Math.floor((kini - Date.parse(waktu)) / 60_000);
  return m < 1 ? 'baru saja' : m < 60 ? `${m} menit lalu` : m < 1440 ? `${Math.floor(m / 60)} jam lalu` : `${Math.floor(m / 1440)} hari lalu`;
}

/** Dua jam paling ramai dalam seminggu. */
export function puncak(padat: Statistik['padat']) {
  const kotak = new Map<string, number>();
  for (const x of padat) { const k = `${x.hari}-${Math.floor(x.jam / 2)}`; kotak.set(k, (kotak.get(k) ?? 0) + x.n); }
  const [k, n] = [...kotak].sort((a, b) => b[1] - a[1])[0] ?? [];
  if (!k || !n) return null;
  const [h, j] = k.split('-').map(Number);
  return { hari: HARI[h - 1], dari: j * 2, sampai: j * 2 + 2, n };
}

/** Catatan Oren. Hanya bicara kalau datanya cukup, supaya tidak menyimpulkan dari satu dua orang. */
export function catatanOren(s: Statistik): string[] {
  const hasil: string[] = [];
  if (s.kini.pengunjung < 20) return ['Datanya masih sedikit. Sebarkan dulu tautan situsnya, nanti aku kasih saran.'];
  const p = puncak(s.padat);
  if (p && s.hari >= 7 && p.n >= 5) hasil.push(`Paling ramai ${p.hari} jam ${p.dari}.00 sampai ${p.sampai}.00. Coba posting sekitar satu jam sebelumnya.`);
  const cukup = s.sumber.filter((x) => x.n >= 20 && x.wa >= 3).sort((a, b) => b.wa / b.n - a.wa / a.n);
  if (cukup.length > 1) hasil.push(`Pengunjung dari ${cukup[0].nama} paling sering lanjut ke WhatsApp, ${persen(cukup[0].wa, cukup[0].n)} dari mereka.`);
  const sepi = s.produk.filter((x) => x.lihat >= 30).sort((a, b) => a.wa / a.lihat - b.wa / b.lihat)[0];
  if (sepi && s.produk.some((x) => x.lihat >= 30 && x.wa / x.lihat > (sepi.wa / sepi.lihat) * 1.5)) hasil.push(`${cariProduk(sepi.slug)?.nama} banyak dibaca tapi jarang ditanyakan. Bisa jadi bahan konten berikutnya.`);
  const t = [...s.topik].sort((a, b) => b.n - a.n)[0];
  if (t.n >= 10) hasil.push(`Topik yang paling sering dipilih: "${namaTopik[t.nama]}".`);
  return hasil.length ? hasil.slice(0, 3) : ['Belum ada pola yang menonjol di rentang ini.'];
}

export function unduhCsv(s: Statistik) {
  const baris: (string | number)[][] = [
    [s.hari === 1 ? 'Jam' : 'Tanggal', 'Pengunjung', 'Halaman dibuka', 'Klik WhatsApp'], ...s.deret.map((x) => [s.hari === 1 ? x.t.slice(11) : x.t.slice(0, 10), x.pengunjung, x.lihat, x.wa]),
    [], ['Halaman', 'Dibuka', 'Klik WhatsApp', 'Rata-rata baca (detik)'], ...s.halaman.map((x) => [namaHalaman(x.halaman), x.lihat, x.wa, x.detik]),
    [], ['Asal', 'Pengunjung', 'Klik WhatsApp'], ...s.sumber.map((x) => [x.nama, x.n, x.wa]),
  ];
  const a = document.createElement('a');
  // Excel berbahasa Indonesia memisahkan kolom dengan titik koma.
  a.href = URL.createObjectURL(new Blob([`\ufeff${baris.map((b) => b.join(';')).join('\r\n')}`], { type: 'text/csv' }));
  a.download = `kunjungan-${s.hari}-hari.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
