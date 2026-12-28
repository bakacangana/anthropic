import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cariProduk } from '../data/produk';
import { warna } from '../data/warna';
import { pesanKuis, rekomendasi, type Jawaban } from '../lib/kuis';
import { TombolWa } from '../komponen/Umum';
import { catat } from '../lib/catat';
import { Tautan } from '../lib/pindah';

const SOAL: { kunci: keyof Jawaban; tanya: string; opsi: [string, string][] }[] = [
  { kunci: 'khawatir', tanya: 'Apa yang paling kamu pikirkan?', opsi: [['sakit', 'Biaya rumah sakit'], ['kritis', 'Sakit berat dan tidak bisa bekerja'], ['meninggal', 'Keluarga bila saya tiada'], ['dana', 'Dana masa depan']] },
  { kunci: 'kesehatan', tanya: 'Sudah punya jaminan kesehatan?', opsi: [['punya', 'Sudah, BPJS aktif atau dari kantor'], ['belum', 'Belum, atau tidak aktif']] },
  { kunci: 'tanggungan', tanya: 'Adakah yang bergantung pada penghasilan kamu?', opsi: [['ya', 'Ada, misalnya pasangan, anak, atau orang tua'], ['tidak', 'Belum ada']] },
  { kunci: 'prinsip', tanya: 'Apakah harus syariah?', opsi: [['syariah', 'Ya, harus syariah'], ['bebas', 'Tidak harus']] },
  { kunci: 'lama', tanya: 'Berapa lama kamu sanggup membayar rutin?', opsi: [['pendek', 'Kurang dari lima tahun, atau belum yakin'], ['panjang', 'Lima tahun atau lebih']] },
];

export function Kuis() {
  const [jawab, setJawab] = useState<Partial<Jawaban>>({});
  const [ke, setKe] = useState(0);
  const judul = useRef<HTMLHeadingElement>(null);
  const mulai = useRef(false);
  useEffect(() => { if (mulai.current) judul.current?.focus(); mulai.current = true; }, [ke]);

  const selesai = ke === SOAL.length;
  const j = jawab as Jawaban;
  const h = selesai ? rekomendasi(j) : null;
  const s = SOAL[ke];
  const hasil = h && (h.utama ?? 'lainnya');
  useEffect(() => { if (hasil) catat('kuis', hasil); }, [hasil]);

  return (
    <section className="sempit kuis">
      <h1>{selesai ? 'Mulai dari sini' : 'Kamu butuh yang mana?'}</h1>
      <div className="langkah" role="progressbar" aria-valuemin={0} aria-valuemax={5} aria-valuenow={ke} aria-label="Kemajuan kuis">
        {SOAL.map((x, i) => <motion.i key={x.kunci} initial={false} animate={{ scaleX: i < ke ? 1 : 0 }} style={{ originX: 0 }} />)}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={ke} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.2 }}>
          {!selesai && (
            <>
              <h2 ref={judul} tabIndex={-1}>{s.tanya}</h2>
              <div className="kuis-opsi">
                {s.opsi.map(([nilai, teks]) => (
                  <button key={nilai} type="button" aria-pressed={jawab[s.kunci] === nilai}
                    onClick={() => { setJawab({ ...jawab, [s.kunci]: nilai }); setKe(ke + 1); }}>{teks}</button>
                ))}
              </div>
            </>
          )}
          {h && (
            <>
              <h2 ref={judul} tabIndex={-1} className="kuis-hasil">{h.utama ? 'Produk yang layak kamu pelajari' : 'Lebih baik kita bicara dulu'}</h2>
              {[h.utama, h.pendamping].filter((x) => x !== null).map((slug, i) => {
                const p = cariProduk(slug)!;
                return (
                  <Tautan key={slug} to={`/produk/${slug}`} className="kuis-produk" style={{ '--w': warna[slug].dasar } as never}>
                    <strong>{p.nama}</strong><span>{i === 0 ? p.ringkas : `Pertimbangkan juga. ${p.ringkas}`}</span>
                  </Tautan>
                );
              })}
              {h.catatan.length > 0 && <ul className="ingat">{h.catatan.map((c) => <li key={c}>{c}</li>)}</ul>}
              <TombolWa pesan={pesanKuis(j)}>Kirim hasil ke WhatsApp</TombolWa>
              <p className="kecil">Hasil ini titik awal untuk belajar, bukan saran keuangan pribadi. Jawaban kamu tidak disimpan di situs ini.</p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
      {ke > 0 && <button type="button" className="tautan" onClick={() => setKe(selesai ? 0 : ke - 1)}>{selesai ? 'Ulangi kuis' : 'Kembali ke pertanyaan sebelumnya'}</button>}
    </section>
  );
}
