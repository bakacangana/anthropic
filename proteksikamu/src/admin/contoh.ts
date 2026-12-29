import type { DaftarSosmed } from '../../server/sosmed-aturan.js';
import { produk } from '../data/produk';
import { daftarRute } from '../meta';
import type { Ambil, Hari, Kejadian, Statistik, Titik } from './data';

/** Data rekaan untuk demo. Tidak pernah ikut ke situs asli. */
const acak = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const bagi = (total: number, bobot: number[]) => { const j = bobot.reduce((a, b) => a + b, 0); return bobot.map((b) => Math.round((total * b) / j)); };
const JAM = [2, 1, 1, 1, 2, 4, 8, 12, 14, 13, 14, 18, 22, 16, 13, 14, 16, 19, 24, 34, 44, 38, 22, 9];
const MINGGU = [1, 1.05, 1.1, 1.35, 1, 0.8, 1.15];

function statistik(hari: Hari): Statistik {
  const kini = new Date(Date.now() + 7 * 3600_000);
  const awal = Date.UTC(kini.getUTCFullYear(), kini.getUTCMonth(), kini.getUTCDate());
  const deret: Titik[] = hari === 1
    ? JAM.slice(0, kini.getUTCHours() + 1).map((b, j) => titik(awal + j * 3600_000, Math.round(b * 0.16 + acak(j) * 2), j))
    : Array.from({ length: hari }, (_, i) => {
      const t = awal - (hari - 1 - i) * 86400_000, d = Math.round(t / 86400_000);
      const n = (38 + 46 * (1 - (hari - 1 - i) / 90)) * MINGGU[(new Date(t).getUTCDay() + 6) % 7] * (0.82 + acak(d) * 0.36) * (acak(d + 5) > 0.94 ? 1.7 : 1);
      return titik(t, Math.round(i === hari - 1 ? n * 0.7 : n), d);
    });
  function titik(t: number, pengunjung: number, d: number): Titik {
    return { t: new Date(t).toISOString().slice(0, 16), pengunjung, lihat: Math.round(pengunjung * (2.6 + acak(d + 2))), wa: Math.round(pengunjung * (0.07 + acak(d + 3) * 0.09)) };
  }
  const total = (k: 'pengunjung' | 'lihat' | 'wa') => deret.reduce((a, x) => a + x[k], 0);
  const n = total('pengunjung'), wa = total('wa'), lihat = total('lihat');
  const hl = bagi(lihat, [34, 13, 8, 10, 7, 6, 9, 7, 8, 2, 3]), hw = bagi(wa, [30, 20, 9, 5, 4, 5, 12, 9, 4, 1, 1]);
  const halaman = daftarRute.map((h, i) => ({ halaman: h, lihat: hl[i], wa: hw[i], detik: Math.round(40 + acak(i + 40) * 110) })).sort((a, b) => b.lihat - a.lihat);
  const beri = (nama: string[], bobot: number[], jumlah = n) => { const v = bagi(jumlah, bobot); return nama.map((x, i) => ({ nama: x, n: v[i] })); };
  const asalWa = bagi(wa, [30, 34, 10, 15, 4, 5, 2]);
  const topik = bagi(n * 0.42, [40, 22, 17, 21]);
  return {
    hari, deret, halaman,
    kini: { pengunjung: n, lihat, wa, baca: 138 },
    lalu: { pengunjung: Math.round(n * 0.81), lihat: Math.round(lihat * 0.86), wa: Math.round(wa * 0.74), baca: 146 },
    corong: { datang: n, produk: Math.round(n * 0.63), aktif: Math.round(n * 0.38), wa: Math.round(wa * 0.92) },
    sumber: beri(['Instagram', 'WhatsApp', 'TikTok', 'Google', 'Langsung', 'Facebook', 'Pencarian AI'], [36, 18, 19, 12, 7, 5, 3]).map((x, i) => ({ ...x, wa: asalWa[i] })).sort((a, b) => b.n - a.n),
    perangkat: beri(['HP', 'Laptop', 'Tablet'], [81, 16, 3]),
    kota: beri(['Jakarta', 'Surabaya', 'Bandung', 'Bekasi', 'Tangerang', 'Medan', 'Semarang', 'Makassar'], [29, 13, 11, 8, 7, 6, 5, 3], n * 0.82),
    padat: MINGGU.flatMap((m, h) => JAM.map((j, jam) => ({ hari: h + 1, jam, n: Math.round((n / 2600) * m * j * (0.7 + acak(h * 24 + jam) * 0.6)) }))),
    produk: produk.map((p, i) => ({ slug: p.slug, lihat: hl[i + 1], wa: hw[i + 1], detik: Math.round(60 + acak(i + 70) * 100), kuis: Math.round(n * 0.02 * (5 - i)) })),
    topik: (['sakit', 'kritis', 'meninggal', 'dana'] as const).map((nama, i) => ({ nama, n: topik[i] })),
    main: { kuis: Math.round(n * 0.16), mitos: Math.round(n * 0.12), hitung: Math.round(n * 0.14), skor: 5.4 },
  };
}

let nomor = 100;
const RAGAM: [string, string, string | null][] = [
  ['lihat', '/', null], ['topik', '/', 'sakit'], ['lihat', '/produk/preferred-medical', null], ['wa', '/produk/preferred-medical', null], ['mitos', '/mitos', '7'], ['lihat', '/kuis', null],
  ['kuis', '/kuis', 'critical-plus'], ['lihat', '/produk/future-income', null], ['hitung', '/hitung', null], ['topik', '/', 'dana'], ['wa', '/', null], ['lihat', '/kamus', null],
];
const KOTA = ['Jakarta', 'Bandung', 'Surabaya', null, 'Medan', 'Bekasi', 'Semarang'];
const buat = (umur: number): Kejadian => { const i = nomor++; const [jenis, halaman, nilai] = RAGAM[(i * 5) % RAGAM.length]; return { id: i, waktu: new Date(Date.now() - umur).toISOString(), jenis, halaman, nilai, kota: KOTA[i % KOTA.length], sumber: 'Instagram' }; };
let terbaru = Array.from({ length: 8 }, (_, i) => buat((8 - i) * 95_000)).reverse();

let sosmed: DaftarSosmed = { instagram: 'https://www.instagram.com/namaakunmu', tiktok: 'https://www.tiktok.com/@namaakunmu' };

export const dariContoh: Ambil = {
  statistik: async (hari) => { await new Promise((ok) => setTimeout(ok, 250)); return statistik(hari); },
  langsung: async () => { terbaru = [buat(0), ...terbaru].slice(0, 12); return { daring: 3 + (nomor % 4), terbaru }; },
  masuk: async () => {}, keluar: async () => {},
  sosmed: async () => sosmed, simpanSosmed: async (isi) => { await new Promise((ok) => setTimeout(ok, 400)); return (sosmed = isi); },
};
