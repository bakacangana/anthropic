/** Daftar nilai yang boleh dicatat. Apa pun di luar daftar ini ditolak, jadi data pribadi tidak bisa ikut masuk. */
export const PRODUK = ['preferred-medical', 'critical-plus', 'smartlink-protection-life', 'future-income', 'allisya-ci-hasanah'];
export const HALAMAN = ['/', ...PRODUK.map((s) => `/produk/${s}`), '/kuis', '/hitung', '/mitos', '/bandingkan', '/kamus'];
export const TOPIK = ['sakit', 'kritis', 'meninggal', 'dana'];

export const JENIS = {
  lihat: null,
  baca: null,
  hitung: null,
  wa: null,
  topik: TOPIK,
  kuis: [...PRODUK, 'lainnya'],
  mitos: Array.from({ length: 9 }, (_, i) => String(i)),
};

const SUMBER = [
  ['Google', /(^|\.)google\./], ['Instagram', /instagram|^ig$/], ['TikTok', /tiktok/], ['Facebook', /facebook|fb\.|^fb$/],
  ['WhatsApp', /whatsapp|wa\.me|^wa$/], ['YouTube', /youtube|youtu\.be/], ['Pencarian AI', /chatgpt|openai|perplexity|claude|gemini|copilot/],
  ['Pencarian lain', /bing|yahoo|duckduckgo|yandex|ecosia/],
];
/** Asal kunjungan disederhanakan menjadi nama saluran. Alamat lengkapnya tidak disimpan. */
export function namaSumber(asal) {
  const s = String(asal ?? '').toLowerCase().slice(0, 100);
  if (!s) return 'Langsung';
  if (/gemini|copilot/.test(s)) return 'Pencarian AI';
  return SUMBER.find(([, pola]) => pola.test(s) || pola.test(`${s}.`))?.[0] ?? 'Situs lain';
}

export const perangkat = (ua) => (/ipad|tablet|android(?!.*mobile)/i.test(ua) ? 'Tablet' : /mobi|iphone|android/i.test(ua) ? 'HP' : 'Laptop');
export const robot = (ua) => !ua || /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|curl|wget|python|monitor/i.test(ua);
