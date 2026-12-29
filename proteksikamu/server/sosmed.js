import { aman, dariSitusSendiri, jawab, tanya } from './db.js';
import { khususAdmin } from './masuk.js';
import { rapikanSemua } from './sosmed-aturan.js';

/** Terbuka untuk umum: dibaca footer situs. Isinya diperiksa lagi saat dibaca. */
export const bacaSosmed = aman(async () => {
  const [p] = await tanya("select nilai from pengaturan where kunci = 'sosmed'");
  return jawab({ sosmed: rapikanSemua(p?.nilai).sosmed });
});

export const simpanSosmed = khususAdmin(async (request) => {
  if (!dariSitusSendiri(request)) return jawab({ galat: 'Ditolak' }, 403);
  const teks = await request.text();
  if (teks.length > 5000) return jawab({ galat: 'Terlalu besar' }, 413);
  let isi;
  try { isi = JSON.parse(teks); } catch { /* ditolak di bawah */ }
  if (!isi || typeof isi !== 'object' || Array.isArray(isi)) return jawab({ galat: 'Isinya tidak terbaca' }, 400);
  const { sosmed, galat } = rapikanSemua(isi);
  if (Object.keys(galat).length) return jawab({ galat: 'Ada tautan yang belum benar.', kolom: galat }, 400);
  await tanya("insert into pengaturan (kunci, nilai) values ('sosmed', $1::jsonb) on conflict (kunci) do update set nilai = excluded.nilai", [JSON.stringify(sosmed)]);
  return jawab({ sosmed });
});
