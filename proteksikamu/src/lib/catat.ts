import { daftarRute } from '../meta';

type Jenis = 'lihat' | 'baca' | 'wa' | 'topik' | 'kuis' | 'mitos' | 'hitung';
export const BUKAN_PENGUNJUNG = 'bukan-pengunjung';

let aktif = false;
let sumber = '';
let halaman = '';
let sejak = 0;
let terkumpul = 0;

/** Dinyalakan hanya di situs asli, bukan di demo. Tanpa cookie, dan admin sendiri tidak ikut dihitung. */
export function mulaiMencatat() {
  let admin = false;
  try { admin = localStorage.getItem(BUKAN_PENGUNJUNG) === '1'; } catch { /* penyimpanan diblokir */ }
  if (admin || (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl) return;
  aktif = true;
  const utm = new URLSearchParams(location.search).get('utm_source');
  try { const h = document.referrer && new URL(document.referrer).host; sumber = utm || (h === location.host ? '' : h); } catch { sumber = utm ?? ''; }
  // Perpindahan ke tab lain juga menutup hitungan, karena di HP halaman sering tidak pernah benar-benar ditutup.
  document.addEventListener('visibilitychange', () => { if (document.hidden) selesaiBaca(); else sejak = performance.now(); });
  window.addEventListener('pagehide', selesaiBaca);
}

function kirim(isi: object) {
  if (!aktif || !halaman) return;
  navigator.sendBeacon?.('/api/catat', JSON.stringify({ halaman, sumber, ...isi }));
}

function selesaiBaca() {
  if (sejak) terkumpul += performance.now() - sejak;
  sejak = 0;
  const detik = Math.round(terkumpul / 1000);
  if (detik < 1) return;
  terkumpul = 0;
  kirim({ jenis: 'baca', detik });
}

export function catatHalaman(jalur: string) {
  const baru = jalur.replace(/(.)\/$/, '$1');
  selesaiBaca();
  terkumpul = 0;
  halaman = daftarRute.includes(baru) ? baru : '';
  sejak = document.hidden ? 0 : performance.now();
  kirim({ jenis: 'lihat' });
}

export const catat = (jenis: Jenis, nilai?: string) => kirim({ jenis, nilai });
