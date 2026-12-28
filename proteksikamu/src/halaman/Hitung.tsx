import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { hitungKeluarga, lamaBertahan, type Keluarga } from '../lib/hitung';
import { rupiahRingkas } from '../lib/simulasi';
import { TombolWa } from '../komponen/Umum';
import { catat } from '../lib/catat';
import { Tautan } from '../lib/pindah';

const JT = 1_000_000;
const ISIAN: { k: keyof Keluarga; label: string; min: number; max: number; step: number }[] = [
  { k: 'pengeluaran', label: 'Pengeluaran keluarga per bulan', min: JT, max: 50 * JT, step: 500_000 },
  { k: 'tabungan', label: 'Tabungan yang ada', min: 0, max: 1000 * JT, step: 5 * JT },
  { k: 'asuransi', label: 'Asuransi jiwa yang sudah ada', min: 0, max: 3000 * JT, step: 25 * JT },
  { k: 'cicilan', label: 'Sisa utang dan cicilan', min: 0, max: 2000 * JT, step: 10 * JT },
  { k: 'tahun', label: 'Mau keluarga aman berapa lama', min: 1, max: 20, step: 1 },
];
const KOTAK = 36;

export function Hitung() {
  const [d, setD] = useState<Keluarga>({ pengeluaran: 8 * JT, tabungan: 50 * JT, asuransi: 0, cicilan: 100 * JT, tahun: 5 });
  const h = hitungKeluarga(d);
  // Yang dicatat hanya bahwa kalkulator dipakai, bukan angkanya.
  const sudah = useRef(false);
  const pakai = () => { if (!sudah.current) catat('hitung'); sudah.current = true; };
  const tulis = (k: keyof Keluarga) => (k === 'tahun' ? `${d.tahun} tahun` : rupiahRingkas(d[k]));
  const kurang = useSpring(h.kurang, { stiffness: 140, damping: 22 });
  const angka = useTransform(kurang, (n) => rupiahRingkas(Math.max(0, Math.round(n / JT)) * JT));
  useEffect(() => { kurang.set(h.kurang); }, [h.kurang, kurang]);

  return (
    <section className="lebar hitung">
      <h1>Kalau gajimu berhenti, keluarga tahan berapa lama?</h1>
      <p>Geser sesuai kondisimu. Angkanya nggak disimpan dan nggak dikirim ke mana pun.</p>
      <div className="hitung-isi">
        <div className="hitung-isian">
          {ISIAN.map((x) => (
            <label key={x.k} className="geser">
              <span>{x.label}<strong>{tulis(x.k)}</strong></span>
              <input type="range" min={x.min} max={x.max} step={x.step} value={d[x.k]} aria-valuetext={tulis(x.k)} onChange={(e) => { pakai(); setD({ ...d, [x.k]: +e.target.value }); }} />
            </label>
          ))}
        </div>
        <div className="hitung-hasil">
          <h2>{lamaBertahan(h.bulan)}</h2>
          <p>Selama itu tabungan dan asuransimu menutup pengeluaran, sebelum cicilan dihitung.</p>
          <div className="bulan" aria-hidden="true">
            {Array.from({ length: KOTAK }, (_, i) => <motion.i key={i} initial={false} animate={i < h.bulan ? { scale: 1, backgroundColor: '#ffe14d' } : { scale: 0.72, backgroundColor: '#fffdf5' }} transition={{ type: 'spring', stiffness: 400, damping: 20, delay: (i % 12) * 0.012 }} />)}
          </div>
          <p className="kecil">Satu kotak satu bulan, sampai tiga tahun.</p>
          <p className="balon kami">{h.kurang ? <>Supaya aman {d.tahun} tahun dan cicilan lunas, masih kurang <motion.strong aria-hidden="true">{angka}</motion.strong><span className="sr">{rupiahRingkas(h.kurang)}</span></> : <>Untuk {d.tahun} tahun, tabungan dan asuransimu sudah cukup. Kamu mungkin nggak perlu tambah asuransi jiwa.</>}</p>
        </div>
      </div>
      <div className="baris-tombol">
        <TombolWa pesan={`Halo, saya baru menghitung di proteksikamu.id. Keluarga saya bisa bertahan ${lamaBertahan(h.bulan).toLowerCase()}${h.kurang ? `, dan masih kurang sekitar ${rupiahRingkas(h.kurang)} untuk ${d.tahun} tahun` : ''}. Boleh dibantu cek?`}>Bahas hasilnya di WhatsApp</TombolWa>
        <Tautan className="tombol garis" to="/kuis">Cari jenis asuransinya</Tautan>
      </div>
      <p className="kecil">Hitungan kasar: pengeluaran dikali lama waktu, ditambah cicilan, dikurangi tabungan dan asuransi. Belum memperhitungkan inflasi, hasil investasi, atau penghasilan pasangan. Ini bukan saran keuangan pribadi.</p>
    </section>
  );
}
