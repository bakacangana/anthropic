import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { cariProduk, type Slug } from '../data/produk';
import { warna } from '../data/warna';
import { Kubah } from './Payung';
import { Anak, Ayah, Ibu } from './Orang';

const TAHAP: { usia: number; judul: string; isi: string; slug: Slug; lebar: number }[] = [
  { usia: 25, judul: 'Gaji pertama, tabungan masih tipis', isi: 'Belum banyak yang bergantung pada Anda. Yang paling cepat menghabiskan tabungan adalah satu kali masuk rumah sakit.', slug: 'preferred-medical', lebar: 0.52 },
  { usia: 32, judul: 'Berdua, lalu mulai mencicil', isi: 'Penghasilan Anda kini menopang orang lain. Pertanyaannya berubah: kalau saya tidak ada, siapa yang melanjutkan cicilan?', slug: 'smartlink-protection-life', lebar: 0.72 },
  { usia: 40, judul: 'Anak sekolah, kebutuhan di puncak', isi: 'Sakit berat di usia ini berarti berhenti bekerja saat pengeluaran paling besar. Uang tunai membantu keluarga tetap berjalan.', slug: 'critical-plus', lebar: 0.88 },
  { usia: 48, judul: 'Mulai memikirkan masa pensiun', isi: 'Masih ada waktu untuk menyiapkan dana dengan jadwal yang jelas, selama uangnya memang tidak akan dipakai dalam waktu dekat.', slug: 'future-income', lebar: 1 },
  { usia: 60, judul: 'Pintu masuk mulai menutup', isi: 'Beberapa perlindungan penyakit kritis hanya menerima peserta baru sampai usia 50, 55, atau 60, tergantung masa bayarnya. Lebih mudah menyiapkannya saat masih sehat.', slug: 'allisya-ci-hasanah', lebar: 1 },
];

const masuk = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.35 } };

export function Perjalanan() {
  const ref = useRef<HTMLDivElement>(null);
  const [tahap, setTahap] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const usia = useTransform(scrollYProgress, [0.1, 0.3, 0.5, 0.7, 0.9], TAHAP.map((t) => t.usia));
  const usiaBulat = useTransform(usia, (u) => Math.round(u));
  useMotionValueEvent(scrollYProgress, 'change', (v) => setTahap(Math.min(4, Math.max(0, Math.floor(v * 5)))));
  const t = TAHAP[tahap];
  const w = warna[t.slug];

  return (
    <section className="perjalanan" aria-labelledby="judul-perjalanan">
      <h2 id="judul-perjalanan">Payung yang Anda butuhkan ikut berubah seiring usia</h2>
      <div className="perjalanan-isi" ref={ref}>
        <div className="perjalanan-gambar" aria-hidden="true">
          <motion.div className="usia" initial={false}><small>Usia</small><motion.span>{usiaBulat}</motion.span></motion.div>
          <svg viewBox="0 0 400 420">
            <motion.g initial={false} animate={{ scale: t.lebar }} transition={{ type: 'spring', stiffness: 90, damping: 16 }}
              style={{ transformBox: 'view-box', transformOrigin: '200px 200px' } as never}>
              <Kubah buka dasar={w.dasar} tua={w.tua} />
            </motion.g>
            <line x1="200" y1="190" x2="200" y2="270" stroke="#12303A" strokeWidth="5" strokeLinecap="round" />
            <g transform="translate(0 408)">
              <Ayah x={174} angkat uban={tahap === 4} />
              <AnimatePresence initial={false}>
                {tahap >= 1 && <motion.g key="ibu" {...masuk}><Ibu x={252} /></motion.g>}
                {(tahap === 2 || tahap === 3) && <motion.g key="anak" {...masuk}><Anak x={104} skala={tahap === 2 ? 0.8 : 1.15} /></motion.g>}
                {tahap === 4 && <motion.g key="dewasa" {...masuk}><Ayah x={92} /></motion.g>}
              </AnimatePresence>
            </g>
            <line x1="20" y1="412" x2="380" y2="412" stroke="#12303A" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <ol className="perjalanan-teks">
          {TAHAP.map((x, i) => (
            <li key={x.usia} className={i === tahap ? 'aktif' : undefined}>
              <p className="usia-kecil">Usia {x.usia}</p>
              <h3>{x.judul}</h3>
              <p>{x.isi}</p>
              <Link to={`/produk/${x.slug}`}>Baca tentang {cariProduk(x.slug)!.nama}</Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
