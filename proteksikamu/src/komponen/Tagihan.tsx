import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { Oren, type Suasana } from './Oren';
import { sisaSetelah, TABUNGAN, tagihan } from '../data/tagihan';

const rp = (n: number) => `Rp${(Math.max(0, Math.round(n / 100_000)) * 100_000).toLocaleString('id-ID')}`;
const AKHIR = tagihan.length;
const MIRING = [-2.5, -3, 3, 2.5, -3, 2.5];

/** Setiap gulir mendatangkan satu chat penagih, dan cairan kuning (tabungan) surut. Tanpa JavaScript, akhirnya langsung terlihat. */
export function Tagihan() {
  const bagian = useRef<HTMLElement>(null);
  const [hidup, setHidup] = useState(false);
  const [tiba, setTiba] = useState(AKHIR);
  const { scrollYProgress } = useScroll({ target: bagian, offset: ['start start', 'end end'] });
  const hitung = (p: number) => Math.max(0, Math.min(AKHIR, Math.floor(p * (AKHIR + 1.5))));

  const sisa = useSpring(sisaSetelah(AKHIR), { stiffness: 70, damping: 18 });
  const teks = useTransform(sisa, rp);
  const surut = useTransform(sisa, (n) => `${100 - (Math.max(0, n) / TABUNGAN) * 78}%`);

  useLayoutEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 600px)');
    const atur = () => setHidup(mq.matches);
    atur();
    mq.addEventListener('change', atur);
    return () => mq.removeEventListener('change', atur);
  }, []);
  useEffect(() => { setTiba(hidup ? hitung(scrollYProgress.get()) : AKHIR); }, [hidup, scrollYProgress]);
  useMotionValueEvent(scrollYProgress, 'change', (p) => { if (hidup) setTiba(hitung(p)); });
  useEffect(() => { sisa.set(sisaSetelah(tiba)); }, [tiba, sisa]);

  // Tiap tagihan datang Oren terlonjak, lalu lemas kalau tabungan sudah habis.
  const [kaget, setKaget] = useState(false);
  const lalu = useRef(tiba);
  useEffect(() => {
    const bertambah = tiba > lalu.current;
    lalu.current = tiba;
    if (!bertambah) { setKaget(false); return; }
    setKaget(true);
    const t = setTimeout(() => setKaget(false), 700);
    return () => clearTimeout(t);
  }, [tiba]);
  const suasana: Suasana = kaget ? 'kaget' : tiba === AKHIR ? 'lemas' : tiba ? 'tenang' : 'senang';

  return (
    <section ref={bagian} className={hidup ? 'tagihan hidup' : 'tagihan'} aria-labelledby="judul-tagihan">
      <div className="tagihan-layar">
        <motion.div className="cairan" style={{ top: surut }} aria-hidden="true">
          <svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 20q75-26 150 0t150 0 150 0 150 0 150 0 150 0 150 0 150 0V40H0Z" /></svg>
        </motion.div>
        <motion.div className="oren-apung" style={{ top: surut }}><Oren suasana={suasana} /></motion.div>
        <div className="tagihan-teks">
          <h2 id="judul-tagihan">Tagihan nggak nunggu kamu sembuh</h2>
          <p className="saldo"><span>Sisa tabungan</span><motion.strong aria-hidden="true">{teks}</motion.strong><span className="sr">Dari {rp(TABUNGAN)} menjadi {rp(0)}</span><Oren suasana={suasana} className="oren-saldo" /></p>
          <motion.p className="balon kami" initial={false} animate={tiba === AKHIR ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.7, y: 16 }} style={{ originX: 0, originY: 1 }} transition={{ type: 'spring', stiffness: 320, damping: 20 }}>
            Asuransi nggak bisa mencegah sakit. Yang bisa dibantu itu tagihannya, sesuai polis.
          </motion.p>
        </div>
        <ul>
          {tagihan.map((t, i) => (
            <motion.li key={t.dari} initial={false}
              animate={i < tiba ? { opacity: 1, y: 0, scale: 1, rotate: MIRING[i] } : { opacity: 0, y: 50, scale: 0.3, rotate: MIRING[i] * 5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 16 }}>
              <b>{t.dari}</b> <span>{t.isi}{t.jumlah > 0 && <strong> Rp{t.jumlah / 1_000_000} juta</strong>}</span>
            </motion.li>
          ))}
        </ul>
        <p className="kecil">Angka contoh, bukan data rumah sakit.</p>
      </div>
    </section>
  );
}
