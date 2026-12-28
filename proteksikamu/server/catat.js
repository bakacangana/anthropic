import { createHash, randomBytes } from 'node:crypto';
import { HALAMAN, JENIS, namaSumber, perangkat, robot } from './aturan.js';
import { alamat, aman, dariSitusSendiri, jawab, tanya } from './db.js';

let garamKini = { hari: '', nilai: '' };

/** Garam acak yang berganti tiap hari lalu dihapus, sehingga pengunjung tidak bisa dilacak antarhari. */
async function garam() {
  const hari = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
  if (garamKini.hari !== hari) {
    await tanya('insert into garam (hari, nilai) values ($1, $2) on conflict do nothing', [hari, randomBytes(24).toString('hex')]);
    const [g] = await tanya('select nilai from garam where hari = $1', [hari]);
    await tanya('delete from garam where hari < $1', [hari]);
    garamKini = { hari, nilai: g.nilai };
  }
  return garamKini.nilai;
}
export const lupakanGaram = () => { garamKini = { hari: '', nilai: '' }; };

export const catat = aman(async (request) => {
  if (!dariSitusSendiri(request)) return jawab({ galat: 'Ditolak' }, 403);
  const teks = await request.text();
  if (teks.length > 1000) return jawab({ galat: 'Terlalu besar' }, 413);
  let k;
  try { k = JSON.parse(teks); } catch { return jawab({ galat: 'Bukan JSON' }, 400); }

  const nilaiBoleh = k && Object.hasOwn(JENIS, k.jenis) ? JENIS[k.jenis] : undefined;
  const nilai = k?.nilai ?? null;
  if (nilaiBoleh === undefined || !HALAMAN.includes(k.halaman) || (nilaiBoleh ? !nilaiBoleh.includes(nilai) : nilai !== null)) return jawab({ galat: 'Tidak dikenal' }, 400);

  const ua = request.headers.get('user-agent') ?? '';
  if (robot(ua)) return jawab(null, 204);

  // Alamat IP hanya dipakai untuk membuat kode acak harian ini, lalu dibuang.
  const pengunjung = createHash('sha256').update(`${await garam()}|${alamat(request)}|${ua}`).digest('hex').slice(0, 20);
  const detik = k.jenis === 'baca' && Number.isFinite(k.detik) ? Math.max(0, Math.min(1800, Math.round(k.detik))) : null;
  let kota = null;
  try { kota = decodeURIComponent(request.headers.get('x-vercel-ip-city') ?? '').slice(0, 60) || null; } catch { /* nama kota rusak diabaikan */ }

  await tanya(
    `insert into kejadian (jenis, halaman, nilai, detik, sumber, perangkat, kota, pengunjung)
     select $1::text, $2::text, $3::text, $4::int, $5::text, $6::text, $7::text, $8::text
     where (select count(*) from kejadian where pengunjung = $8::text and waktu > now() - interval '1 minute') < 60`,
    [k.jenis, k.halaman, nilai, detik, namaSumber(k.sumber), perangkat(ua), kota, pengunjung],
  );
  return jawab(null, 204);
});
