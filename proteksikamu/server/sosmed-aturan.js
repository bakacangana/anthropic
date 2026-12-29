/** Aturan tautan media sosial. Dipakai server untuk menyimpan, dan dashboard untuk memeriksa sebelum dikirim. */
export const SOSMED = [
  { kunci: 'instagram', nama: 'Instagram', situs: ['instagram.com'], awalan: '' },
  { kunci: 'tiktok', nama: 'TikTok', situs: ['tiktok.com'], awalan: '@' },
  { kunci: 'facebook', nama: 'Facebook', situs: ['facebook.com', 'fb.com'], awalan: '' },
  { kunci: 'youtube', nama: 'YouTube', situs: ['youtube.com'], awalan: '@' },
  { kunci: 'threads', nama: 'Threads', situs: ['threads.com', 'threads.net'], awalan: '@' },
  { kunci: 'linkedin', nama: 'LinkedIn', situs: ['linkedin.com'], awalan: 'in/' },
  { kunci: 'x', nama: 'X', situs: ['x.com', 'twitter.com'], awalan: '' },
];

/**
 * Mengubah username atau tautan menjadi alamat https yang rapi. Kosong berarti tidak ditampilkan.
 * Hanya alamat milik media sosial itu sendiri yang diterima, jadi footer tidak bisa diarahkan ke situs lain.
 */
export function rapikan(kunci, isi) {
  const s = SOSMED.find((x) => x.kunci === kunci);
  const teks = typeof isi === 'string' ? isi.trim() : '';
  if (!s || !teks) return { url: null };
  const milik = (h) => s.situs.some((x) => h === x || h.endsWith(`.${x}`));
  if (!/[/:]/.test(teks) && !milik(teks.toLowerCase())) {
    const akun = teks.replace(/^@/, '');
    if (!/^[\p{L}\p{N}._-]{1,100}$/u.test(akun)) return { galat: 'Ini bukan username. Tempel tautan profilnya saja.' };
    return { url: `https://www.${s.situs[0]}/${s.awalan}${encodeURIComponent(akun)}` };
  }
  let u;
  try { u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(teks) ? teks : `https://${teks}`); } catch { return { galat: 'Tautannya tidak terbaca. Salin ulang dari aplikasinya.' }; }
  if (!/^https?:$/.test(u.protocol) || !milik(u.hostname)) return { galat: `Ini bukan tautan ${s.nama}.` };
  const jalur = u.pathname.replace(/\/+$/, '');
  if (!jalur) return { galat: 'Tautannya belum menuju ke profil kamu.' };
  try { decodeURI(jalur); } catch { return { galat: 'Tautannya tidak terbaca. Salin ulang dari aplikasinya.' }; }
  // Ekor pelacak dari tombol bagikan dibuang. Profil Facebook tanpa username memang memakai ?id=.
  const id = jalur === '/profile.php' && /^\d+$/.test(u.searchParams.get('id') ?? '') ? `?id=${u.searchParams.get('id')}` : '';
  const url = `https://${u.hostname}${jalur}${id}`;
  return url.length > 300 ? { galat: 'Tautannya terlalu panjang.' } : { url };
}

/** Memeriksa semua kolom sekaligus. Kunci yang tidak dikenal diabaikan. */
export function rapikanSemua(isi) {
  const sosmed = {}, galat = {};
  for (const { kunci } of SOSMED) {
    const h = rapikan(kunci, isi?.[kunci]);
    if (h.galat) galat[kunci] = h.galat; else if (h.url) sosmed[kunci] = h.url;
  }
  return { sosmed, galat };
}
