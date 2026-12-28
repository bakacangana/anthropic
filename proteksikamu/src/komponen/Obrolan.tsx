import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { pembuka, topik, type Pesan } from '../data/obrolan';
import { cariProduk } from '../data/produk';
import { sebutan, type Khawatir } from '../lib/kuis';
import { Avatar, Lambang } from './Gambar';
import { OrenBicara } from './Oren';
import { TombolWa } from './Umum';
import { catat } from '../lib/catat';
import { Tautan } from '../lib/pindah';

const semuaTopik = Object.keys(topik) as Khawatir[];

export function Obrolan() {
  const [pesan, setPesan] = useState<Pesan[]>(pembuka);
  const [antre, setAntre] = useState<Pesan[]>([]);
  const [pilih, setPilih] = useState<Khawatir | null>(null);
  const [sudah, setSudah] = useState<string[]>([]);
  const kotak = useRef<HTMLDivElement>(null);
  const diam = useReducedMotion();
  const t = pilih && topik[pilih];

  // HP sedikit menoleh ke arah kursor. Layar sentuh tidak punya kursor, jadi diam.
  const lereng = { stiffness: 120, damping: 16 };
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateY = useSpring(x, lereng), rotateX = useSpring(y, lereng);
  useEffect(() => {
    if (diam || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ikut = (e: PointerEvent) => {
      const dekat = window.scrollY < window.innerHeight;
      x.set(dekat ? (e.clientX / window.innerWidth - 0.5) * 16 : 0);
      y.set(dekat ? (0.5 - e.clientY / window.innerHeight) * 10 : 0);
    };
    window.addEventListener('pointermove', ikut, { passive: true });
    return () => window.removeEventListener('pointermove', ikut);
  }, [diam, x, y]);

  // Pesan balasan muncul satu per satu, didahului tanda sedang mengetik.
  useEffect(() => {
    if (!antre.length) return;
    const jeda = setTimeout(() => {
      setPesan((p) => [...p, antre[0]]);
      setAntre(antre.slice(1));
    }, diam ? 0 : 500 + Math.min(900, antre[0].isi.length * 8));
    return () => clearTimeout(jeda);
  }, [antre, diam]);

  useEffect(() => {
    kotak.current?.scrollTo({ top: kotak.current.scrollHeight, behavior: diam || pesan === pembuka ? 'auto' : 'smooth' });
  }, [pesan, antre, diam]);

  const kirim = (isi: string, balasan: Pesan[]) => {
    setPesan((p) => [...p, { dari: 'aku', isi }]);
    setAntre(balasan);
    kotak.current?.focus({ preventScroll: true });
  };
  const mulai = (k: Khawatir) => {
    const x = topik[k];
    setPilih(k);
    catat('topik', k);
    setSudah([]);
    kirim(x.label, x.buka.map((isi, i) => ({ dari: 'proteksikamu', isi, kartu: i === x.buka.length - 1 ? x.slug : undefined })));
  };

  return (
    <div className="hp-luar">
    <OrenBicara suasana={pilih === 'kritis' || pilih === 'meninggal' ? 'tenang' : 'biasa'} />
    <motion.div className="hp" style={{ rotateX, rotateY, transformPerspective: 1100 }} initial={false} animate={{ rotate: pilih ? 0 : 2.5 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
      <div className="hp-atas"><Lambang /><span>Grup Keluarga</span></div>
      <div className="hp-isi" ref={kotak} tabIndex={0} role="log" aria-label="Obrolan contoh Grup Keluarga">
        {pesan.map((p, i) => (
          <motion.div key={i} className={`balon ${p.dari === 'aku' ? 'aku' : ''} ${p.dari === 'proteksikamu' ? 'kami' : ''} ${i < pembuka.length ? 'sapa' : ''}`}
            initial={i < pembuka.length ? false : { opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            style={{ originX: p.dari === 'aku' ? 1 : 0, originY: 1, '--i': i } as never} transition={{ type: 'spring', stiffness: 380, damping: 26 }}>
            {p.dari !== 'aku' && p.dari !== pesan[i - 1]?.dari && <b>{p.dari}</b>}
            <p>{p.isi}</p>
            {p.kartu && (
              <Tautan className="balon-kartu" to={`/produk/${p.kartu}`}>
                <Avatar slug={p.kartu} /><span>Pelajari {cariProduk(p.kartu)!.nama}</span>
              </Tautan>
            )}
          </motion.div>
        ))}
        {antre.length > 0 && <div className="balon ketik" aria-label="Sedang mengetik"><i /><i /><i /></div>}
      </div>
      <div className="hp-bawah">
        <p>{antre.length ? 'Sebentar ya' : t ? 'Tanya apa lagi?' : 'Kamu paling takut yang mana?'}</p>
        <div className={t ? 'balas satu' : 'balas'}>
          {!t && semuaTopik.map((k) => <button key={k} type="button" onClick={() => mulai(k)}>{topik[k].label}</button>)}
          {t && t.tanya.filter((x) => !sudah.includes(x.t)).map((x) => (
            <button key={x.t} type="button" disabled={antre.length > 0}
              onClick={() => { setSudah([...sudah, x.t]); kirim(x.t, [{ dari: 'proteksikamu', isi: x.j, kartu: x.kartu }]); }}>{x.t}</button>
          ))}
          {t && <button type="button" className="polos" disabled={antre.length > 0} onClick={() => setPilih(null)}>Ganti topik</button>}
        </div>
        {t && pilih && <TombolWa className="tombol penuh" pesan={`Halo, saya dari proteksikamu.id. Saya memikirkan ${sebutan[pilih]} dan ingin tahu tentang ${cariProduk(t.slug)!.nama}.`}>Lanjut ngobrol di WhatsApp</TombolWa>}
      </div>
    </motion.div>
    </div>
  );
}
