import { PGlite } from '@electric-sql/pglite';
import { beforeEach, expect, it } from 'vitest';
import { daftarRute } from '../src/meta';
import { HALAMAN, namaSumber, perangkat, robot } from './aturan.js';
import { catat, lupakanGaram } from './catat.js';
import { pakaiDb, tanya } from './db.js';
import { acakSandi, keluar, masuk } from './masuk.js';
import { bacaSosmed, simpanSosmed } from './sosmed.js';
import { rapikan } from './sosmed-aturan.js';
import { hitungLangsung, hitungStatistik, langsung, statistik } from './statistik.js';

const HP = 'Mozilla/5.0 (iPhone) Mobile Safari';
const minta = (jalur, { isi, ...kepala } = {}, method = isi === undefined ? 'GET' : 'POST') => new Request(`https://proteksikamu.id/api/${jalur}`, {
  method, body: isi === undefined ? undefined : typeof isi === 'string' ? isi : JSON.stringify(isi),
  headers: { host: 'proteksikamu.id', origin: 'https://proteksikamu.id', 'user-agent': HP, 'x-forwarded-for': '1.1.1.1', ...kepala },
});
const kirim = async (isi, kepala) => (await catat(minta('catat', { isi, ...kepala }))).status;
const isiTabel = () => tanya('select * from kejadian order by id');

beforeEach(async () => {
  pakaiDb(new PGlite());
  lupakanGaram();
  process.env.ADMIN_SANDI = acakSandi('kucing-oren-nekat');
  process.env.ADMIN_RAHASIA = 'r'.repeat(40);
});

it('daftar halaman sama dengan halaman situs', () => expect([...HALAMAN].sort()).toEqual([...daftarRute].sort()));

it('mengenali asal, perangkat, dan robot', () => {
  expect(['', 'www.google.co.id', 'l.instagram.com', 'ig', 'vt.tiktok.com', 'chatgpt.com', 'gemini.google.com', 'blog.contoh.id'].map(namaSumber))
    .toEqual(['Langsung', 'Google', 'Instagram', 'Instagram', 'TikTok', 'Pencarian AI', 'Pencarian AI', 'Situs lain']);
  expect([HP, 'Mozilla (Linux; Android 14; SM-X200)', 'Mozilla (Windows NT 10.0)'].map(perangkat)).toEqual(['HP', 'Tablet', 'Laptop']);
  expect([robot('Googlebot/2.1'), robot(''), robot(HP)]).toEqual([true, true, false]);
});

it('mencatat kunjungan tanpa menyimpan IP atau peramban', async () => {
  expect(await kirim({ jenis: 'lihat', halaman: '/', sumber: 'l.instagram.com' }, { 'x-vercel-ip-city': 'Kota%20Bandung' })).toBe(204);
  const [k] = await isiTabel();
  expect(k).toMatchObject({ jenis: 'lihat', halaman: '/', sumber: 'Instagram', perangkat: 'HP', kota: 'Kota Bandung' });
  expect(JSON.stringify(k)).not.toMatch(/1\.1\.1\.1|iPhone/);
});

it('menolak isi yang tidak dikenal, situs lain, dan robot', async () => {
  expect(await kirim({ jenis: 'lihat', halaman: '/rahasia' })).toBe(400);
  expect(await kirim({ jenis: 'toString', halaman: '/' })).toBe(400);
  expect(await kirim({ jenis: 'topik', halaman: '/', nilai: 'nama saya Budi' })).toBe(400);
  expect(await kirim({ jenis: 'wa', halaman: '/', nilai: '0812' })).toBe(400);
  expect(await kirim('null')).toBe(400);
  expect(await kirim('x'.repeat(2000))).toBe(413);
  expect(await kirim({ jenis: 'lihat', halaman: '/' }, { origin: 'https://jahat.com' })).toBe(403);
  expect(await kirim({ jenis: 'lihat', halaman: '/' }, { 'user-agent': 'Googlebot' })).toBe(204);
  expect(await isiTabel()).toHaveLength(0);
});

it('membatasi 60 catatan per menit per pengunjung', async () => {
  for (let i = 0; i < 65; i++) await kirim({ jenis: 'lihat', halaman: '/' });
  expect(await isiTabel()).toHaveLength(60);
});

it('statistik hanya untuk yang sudah masuk', async () => {
  expect((await statistik(minta('statistik?hari=7'))).status).toBe(401);
  expect((await langsung(minta('langsung', { cookie: `admin=9999999999.${'a'.repeat(64)}` }))).status).toBe(401);
  expect((await masuk(minta('masuk', { isi: { sandi: 'salah' } }))).status).toBe(401);
  const m = await masuk(minta('masuk', { isi: { sandi: 'kucing-oren-nekat' } }));
  expect(m.status).toBe(200);
  const kue = m.headers.get('set-cookie');
  expect(kue).toMatch(/HttpOnly; SameSite=Strict; .*Secure/);
  const cookie = kue.split(';')[0];
  expect((await statistik(minta('statistik?hari=7', { cookie }))).status).toBe(200);
  expect((await statistik(minta('statistik?hari=5000', { cookie }))).status).toBe(400);
  expect((await statistik(minta('statistik?hari=7', { cookie: cookie.replace(/=(\d+)/, (_, n) => `=${+n + 1}`) }))).status).toBe(401);
  process.env.ADMIN_SANDI = acakSandi('sandi-yang-baru');
  expect((await statistik(minta('statistik?hari=7', { cookie }))).status).toBe(401);
  expect((await keluar(minta('masuk', {}, 'DELETE'))).headers.get('set-cookie')).toMatch(/Max-Age=0/);
});

it('mengunci setelah lima tebakan, juga bila serentak', async () => {
  const hasil = await Promise.all(Array.from({ length: 8 }, () => masuk(minta('masuk', { isi: { sandi: 'tebak' } })).then((r) => r.status)));
  expect(hasil.filter((s) => s === 401).length).toBeLessThanOrEqual(5);
  expect((await masuk(minta('masuk', { isi: { sandi: 'kucing-oren-nekat' } }))).status).toBe(429);
  expect((await masuk(minta('masuk', { isi: { sandi: 'kucing-oren-nekat' }, 'x-forwarded-for': '2.2.2.2' }))).status).toBe(200);
});

it('memberi tahu bila kata sandi belum diisi', async () => {
  delete process.env.ADMIN_SANDI;
  expect((await statistik(minta('statistik?hari=7', { cookie: 'admin=1.a' }))).status).toBe(503);
});

it('menghitung ringkasan, corong, produk, dan masa pembanding', async () => {
  const A = { 'x-forwarded-for': '1.1.1.1', 'x-vercel-ip-city': 'Bandung' }, B = { 'x-forwarded-for': '2.2.2.2' };
  await kirim({ jenis: 'lihat', halaman: '/' }, A);
  await kirim({ jenis: 'lihat', halaman: '/produk/critical-plus' }, A);
  await kirim({ jenis: 'baca', halaman: '/produk/critical-plus', detik: 90 }, A);
  await kirim({ jenis: 'topik', halaman: '/', nilai: 'kritis' }, A);
  await kirim({ jenis: 'wa', halaman: '/produk/critical-plus' }, A);
  await kirim({ jenis: 'mitos', halaman: '/mitos', nilai: '6' }, A);
  await kirim({ jenis: 'lihat', halaman: '/' }, B);
  await tanya("insert into kejadian (waktu, jenis, halaman, sumber, perangkat, pengunjung) values (now() - interval '7 days 1 minute', 'lihat', '/', 'Google', 'HP', 'lama')");
  const s = await hitungStatistik(7);
  expect(s.kini).toEqual({ pengunjung: 2, lihat: 3, wa: 1, baca: 90 });
  expect(s.lalu).toMatchObject({ pengunjung: 1, wa: 0 });
  expect(s.corong).toEqual({ datang: 2, produk: 1, aktif: 1, wa: 1 });
  expect(s.deret).toHaveLength(7);
  expect(s.deret.at(-1)).toMatchObject({ pengunjung: 2, wa: 1 });
  expect(s.produk.find((p) => p.slug === 'critical-plus')).toEqual({ slug: 'critical-plus', lihat: 1, wa: 1, detik: 90, kuis: 0 });
  expect(s.topik.find((t) => t.nama === 'kritis').n).toBe(1);
  expect(s.kota).toEqual([{ nama: 'Bandung', n: 1 }]);
  expect(s.main).toMatchObject({ mitos: 1, skor: 6 });
  expect(s.padat.reduce((a, x) => a + x.n, 0)).toBe(2);
  const l = await hitungLangsung();
  expect(l.daring).toBe(2);
  expect(l.terbaru[0]).toMatchObject({ jenis: 'lihat', halaman: '/' });
  expect(l.terbaru.some((x) => 'pengunjung' in x)).toBe(false);
  expect((await hitungStatistik(1)).deret.length).toBe(new Date(Date.now() + 7 * 3600_000).getUTCHours() + 1);
});

it('tetap jalan saat database masih kosong', async () => {
  const s = await hitungStatistik(30);
  expect(s.kini).toEqual({ pengunjung: 0, lihat: 0, wa: 0, baca: 0 });
  expect(s.deret).toHaveLength(30);
});

it('merapikan username dan tautan media sosial', () => {
  const r = (k, x) => rapikan(k, x).url ?? rapikan(k, x).galat ?? null;
  expect(r('instagram', ' @budi.asuransi ')).toBe('https://www.instagram.com/budi.asuransi');
  expect(r('tiktok', 'budi')).toBe('https://www.tiktok.com/@budi');
  expect(r('linkedin', 'budi-s')).toBe('https://www.linkedin.com/in/budi-s');
  expect(r('instagram', 'http://instagram.com/budi/?igsh=abc#x')).toBe('https://instagram.com/budi');
  expect(r('tiktok', 'vt.tiktok.com/ZS123/')).toBe('https://vt.tiktok.com/ZS123');
  expect(r('facebook', 'https://web.facebook.com/profile.php?id=1000123&ref=x')).toBe('https://web.facebook.com/profile.php?id=1000123');
  expect(r('x', '')).toBeNull();
  for (const [k, x] of [['instagram', 'https://jahat.com/instagram.com'], ['instagram', 'https://instagram.com.jahat.com/a'], ['instagram', 'https://instagram.com@jahat.com/a'], ['instagram', 'javascript:alert(1)//instagram.com/a'],
    ['instagram', 'https://tiktok.com/@budi'], ['instagram', 'instagram.com'], ['youtube', 'youtube.com/@budi%zz'], ['facebook', 'Budi Santoso'], ['x', `https://x.com/${'a'.repeat(400)}`]]) expect(rapikan(k, x), x).toHaveProperty('galat');
});

it('tautan media sosial dibaca umum, diubah hanya oleh admin', async () => {
  const baca = async () => (await (await bacaSosmed(minta('sosmed'))).json()).sosmed;
  const simpan = (isi, kepala) => simpanSosmed(minta('sosmed', { isi, ...kepala }, 'PUT'));
  expect(await baca()).toEqual({});
  expect((await simpan({ instagram: 'jahat' })).status).toBe(401);
  const cookie = (await masuk(minta('masuk', { isi: { sandi: 'kucing-oren-nekat' } }))).headers.get('set-cookie').split(';')[0];
  expect((await simpan({ instagram: 'jahat' }, { cookie, origin: 'https://jahat.com' })).status).toBe(403);
  expect((await simpan({ instagram: '@budi', tiktok: 'budi', lain: 'x' }, { cookie })).status).toBe(200);
  const isi = { instagram: 'https://www.instagram.com/budi', tiktok: 'https://www.tiktok.com/@budi' };
  expect(await baca()).toEqual(isi);
  const salah = await simpan({ instagram: 'https://jahat.com/a' }, { cookie });
  expect([salah.status, Object.keys((await salah.json()).kolom)]).toEqual([400, ['instagram']]);
  expect((await simpan('bukan json', { cookie })).status).toBe(400);
  expect(await baca()).toEqual(isi);
  expect((await simpan({}, { cookie })).status).toBe(200);
  expect(await baca()).toEqual({});
});
