import { PRODUK, TOPIK } from './aturan.js';
import { jawab, tanya } from './db.js';
import { khususAdmin } from './masuk.js';

const WIB = "at time zone 'Asia/Jakarta'";
const MULAI = `((date_trunc('day', now() ${WIB}) - make_interval(days => $1::int - 1)) ${WIB})`;
const KINI = `waktu >= ${MULAI}`;
/** Masa pembanding berhenti di jam yang sama, supaya hari yang belum selesai tidak tampak turun. */
const LALU = `waktu >= ${MULAI} - make_interval(days => $1::int) and waktu < now() - make_interval(days => $1::int)`;
const INTERAKSI = "jenis in ('topik', 'kuis', 'mitos', 'hitung')";

const RINGKAS = (syarat) => `select
  count(distinct pengunjung) filter (where jenis = 'lihat')::int pengunjung,
  count(*) filter (where jenis = 'lihat')::int lihat,
  count(distinct pengunjung) filter (where jenis = 'wa')::int wa,
  coalesce(sum(detik) / nullif(count(distinct pengunjung) filter (where jenis = 'baca'), 0), 0)::int baca
  from kejadian where ${syarat}`;

export async function hitungStatistik(hari) {
  const q = (sql) => tanya(sql, [hari]);
  const jam = hari === 1;
  const petak = jam ? 'hour' : 'day';
  const [[kini], [lalu], deret, [corong], halaman, sumber, perangkat, kota, padat, nilai] = await Promise.all([
    q(RINGKAS(KINI)),
    q(RINGKAS(LALU)),
    q(`select to_char(g, 'YYYY-MM-DD"T"HH24:MI') t,
        count(distinct k.pengunjung) filter (where k.jenis = 'lihat')::int pengunjung,
        count(*) filter (where k.jenis = 'lihat')::int lihat,
        count(distinct k.pengunjung) filter (where k.jenis = 'wa')::int wa
      from generate_series(date_trunc('day', now() ${WIB}) - make_interval(days => $1::int - 1), date_trunc('${petak}', now() ${WIB}), interval '1 ${petak}') g
      left join (select *, date_trunc('${petak}', waktu ${WIB}) petak from kejadian where ${KINI}) k on k.petak = g
      group by g order by g`),
    q(`select count(*) filter (where lihat)::int datang, count(*) filter (where lihat and produk)::int produk,
        count(*) filter (where lihat and produk and aktif)::int aktif, count(*) filter (where lihat and produk and aktif and wa)::int wa
      from (select bool_or(jenis = 'lihat') lihat, bool_or(jenis = 'lihat' and halaman like '/produk/%' or ${INTERAKSI}) produk,
        bool_or(${INTERAKSI} or (jenis = 'baca' and detik >= 30)) aktif, bool_or(jenis = 'wa') wa from kejadian where ${KINI} group by pengunjung) x`),
    q(`select halaman, count(*) filter (where jenis = 'lihat')::int lihat, count(distinct pengunjung) filter (where jenis = 'wa')::int wa,
        coalesce(sum(detik) / nullif(count(distinct pengunjung) filter (where jenis = 'baca'), 0), 0)::int detik from kejadian where ${KINI} group by halaman order by lihat desc, halaman`),
    q(`select sumber nama, count(distinct pengunjung) filter (where jenis = 'lihat')::int n, count(distinct pengunjung) filter (where jenis = 'wa')::int wa from kejadian where ${KINI} group by sumber order by n desc, nama`),
    q(`select perangkat nama, count(distinct pengunjung)::int n from kejadian where ${KINI} and jenis = 'lihat' group by perangkat order by n desc`),
    q(`select kota nama, count(distinct pengunjung)::int n from kejadian where ${KINI} and jenis = 'lihat' and kota is not null group by kota order by n desc, nama limit 8`),
    q(`select extract(isodow from waktu ${WIB})::int hari, extract(hour from waktu ${WIB})::int jam, count(distinct pengunjung)::int n from kejadian where ${KINI} and jenis = 'lihat' group by 1, 2`),
    q(`select jenis, nilai, count(distinct pengunjung)::int n from kejadian where ${KINI} and jenis in ('topik', 'kuis', 'mitos', 'hitung') group by 1, 2`),
  ]);
  const jumlah = (jenis, v) => nilai.filter((x) => x.jenis === jenis && (v === undefined || x.nilai === v)).reduce((a, x) => a + x.n, 0);
  return {
    hari, kini, lalu, deret, corong, halaman, sumber, perangkat, kota, padat,
    produk: PRODUK.map((slug) => { const h = halaman.find((x) => x.halaman === `/produk/${slug}`); return { slug, lihat: h?.lihat ?? 0, wa: h?.wa ?? 0, detik: h?.detik ?? 0, kuis: jumlah('kuis', slug) }; }),
    topik: TOPIK.map((nama) => ({ nama, n: jumlah('topik', nama) })),
    main: { kuis: jumlah('kuis'), mitos: jumlah('mitos'), hitung: jumlah('hitung'), skor: nilai.filter((x) => x.jenis === 'mitos').reduce((a, x) => a + x.n * x.nilai, 0) / (jumlah('mitos') || 1) },
  };
}

export async function hitungLangsung() {
  const [[{ daring }], terbaru] = await Promise.all([
    tanya("select count(distinct pengunjung)::int daring from kejadian where waktu > now() - interval '5 minutes'"),
    tanya("select id::int, waktu, jenis, halaman, nilai, kota, sumber, perangkat from kejadian where jenis <> 'baca' order by id desc limit 12"),
  ]);
  return { daring, terbaru };
}

export const statistik = khususAdmin(async (request) => {
  const hari = Number(new URL(request.url).searchParams.get('hari'));
  return [1, 7, 30, 90].includes(hari) ? jawab(await hitungStatistik(hari)) : jawab({ galat: 'Rentang tidak dikenal.' }, 400);
});
export const langsung = khususAdmin(async () => jawab(await hitungLangsung()));
