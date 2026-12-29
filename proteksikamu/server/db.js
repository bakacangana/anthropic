import pg from 'pg';

const TABEL = `
create table if not exists kejadian (
  id bigint generated always as identity primary key,
  waktu timestamptz not null default now(),
  jenis text not null, halaman text not null, nilai text, detik int,
  sumber text not null, perangkat text not null, kota text, pengunjung text not null
);
create index if not exists kejadian_waktu on kejadian (waktu);
create index if not exists kejadian_pengunjung on kejadian (pengunjung, waktu);
create table if not exists garam (hari date primary key, nilai text not null);
create table if not exists pengaturan (kunci text primary key, nilai jsonb not null);
create table if not exists gagal_masuk (alamat text not null, waktu timestamptz not null default now());
create index if not exists gagal_masuk_alamat on gagal_masuk (alamat, waktu);
`;

let db;
let siap;

/** Dipakai pengujian untuk memasang database lain. */
export function pakaiDb(lain) { db = lain; siap = undefined; }

export async function tanya(sql, isi) {
  if (!db) {
    if (!process.env.DATABASE_URL) throw new BelumSiap('DATABASE_URL');
    db = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
    db.on('error', (e) => console.error('koneksi database terputus:', e.message));
  }
  siap ??= buatTabel(db).catch((e) => { siap = undefined; throw e; });
  await siap;
  return (await db.query(sql, isi)).rows;
}

async function buatTabel(d) {
  for (const s of TABEL.split(';').map((x) => x.trim()).filter(Boolean)) {
    // Dua permintaan pertama yang bersamaan bisa saling mendahului membuat tabel yang sama.
    await d.query(s).catch((e) => { if (!['23505', '42P07'].includes(e.code)) throw e; });
  }
}

export class BelumSiap extends Error {}

/** Membungkus penangan supaya kesalahan tidak membocorkan rincian ke luar. */
export const aman = (tangani) => async (request) => {
  try {
    return await tangani(request);
  } catch (e) {
    if (e instanceof BelumSiap) return jawab({ galat: `Backend belum disiapkan: ${e.message} belum diisi.` }, 503);
    console.error(e);
    return jawab({ galat: 'Ada masalah di server. Coba lagi sebentar.' }, 500);
  }
};

export const jawab = (isi, status = 200, kepala = {}) => new Response(isi === null ? null : JSON.stringify(isi), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...kepala },
});

export const alamat = (request) => (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'tidak-diketahui';

/** Hanya menerima permintaan dari halaman situs ini sendiri. */
export function dariSitusSendiri(request) {
  const asal = request.headers.get('origin');
  if (!asal) return false;
  try { return new URL(asal).host === (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? new URL(request.url).host); } catch { return false; }
}
