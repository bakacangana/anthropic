import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { alamat, aman, BelumSiap, dariSitusSendiri, jawab, tanya } from './db.js';

const LAMA = 7 * 24 * 3600;
const BATAS = 5;

export function acakSandi(sandi, garam = randomBytes(16).toString('hex')) {
  return `${garam}.${scryptSync(sandi, garam, 32).toString('hex')}`;
}
function rahasia() {
  const { ADMIN_SANDI, ADMIN_RAHASIA } = process.env;
  if (!/^[0-9a-f]{32}\.[0-9a-f]{64}$/.test(ADMIN_SANDI ?? '')) throw new BelumSiap('ADMIN_SANDI');
  if ((ADMIN_RAHASIA ?? '').length < 32) throw new BelumSiap('ADMIN_RAHASIA');
  return { sandi: ADMIN_SANDI, kunci: ADMIN_RAHASIA };
}
const sama = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Kata sandi ikut dalam tanda tangan, jadi menggantinya langsung mengeluarkan semua sesi lama. */
const tanda = (sampai, { sandi, kunci }) => createHmac('sha256', kunci).update(`${sampai}|${sandi}`).digest('hex');

export function sudahMasuk(request) {
  const r = rahasia();
  const [, sampai, t] = /(?:^|;\s*)admin=(\d+)\.([0-9a-f]{64})(?:;|$)/.exec(request.headers.get('cookie') ?? '') ?? [];
  return Boolean(t) && Number(sampai) > Date.now() / 1000 && sama(t, tanda(sampai, r));
}

const kue = (request, isi, umur) => {
  const lokal = /^(localhost|127\.0\.0\.1)(:|$)/.test(request.headers.get('host') ?? '');
  return `admin=${isi}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${umur}${lokal ? '' : '; Secure'}`;
};

export const masuk = aman(async (request) => {
  if (!dariSitusSendiri(request)) return jawab({ galat: 'Ditolak' }, 403);
  const r = rahasia();
  const siapa = createHash('sha256').update(`${r.kunci}|${alamat(request)}`).digest('hex').slice(0, 20);
  await tanya("delete from gagal_masuk where waktu < now() - interval '15 minutes'");
  // Percobaan dicatat sebelum sandi diperiksa, supaya tebakan serentak pun ikut terhitung.
  await tanya('insert into gagal_masuk (alamat) values ($1)', [siapa]);
  const [{ n }] = await tanya('select count(*)::int n from gagal_masuk where alamat = $1', [siapa]);
  if (n > BATAS) return jawab({ galat: 'Terlalu banyak percobaan. Tunggu 15 menit.' }, 429);

  const isi = await request.json().catch(() => null);
  const sandi = typeof isi?.sandi === 'string' ? isi.sandi.slice(0, 200) : '';
  if (!sama(acakSandi(sandi, r.sandi.split('.')[0]), r.sandi)) return jawab({ galat: 'Kata sandi salah.' }, 401);
  await tanya('delete from gagal_masuk where alamat = $1', [siapa]);
  const sampai = String(Math.floor(Date.now() / 1000) + LAMA);
  return jawab({ ok: true }, 200, { 'set-cookie': kue(request, `${sampai}.${tanda(sampai, r)}`, LAMA) });
});

export const keluar = aman(async (request) => (dariSitusSendiri(request) ? jawab({ ok: true }, 200, { 'set-cookie': kue(request, '', 0) }) : jawab({ galat: 'Ditolak' }, 403)));

export const khususAdmin = (tangani) => aman(async (request) => (sudahMasuk(request) ? tangani(request) : jawab({ galat: 'Silakan masuk dulu.' }, 401)));
