import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform } from 'motion/react';
import { komentar, mitos } from '../data/mitos';
import { kartuSkor } from '../lib/gambar';
import { catat } from '../lib/catat';
import { Oren } from '../komponen/Oren';
import { TombolWa } from '../komponen/Umum';

export function Mitos() {
  const [ke, setKe] = useState(0);
  const [jawab, setJawab] = useState<boolean | null>(null);
  const [skor, setSkor] = useState(0);
  const lanjut = useRef<HTMLButtonElement>(null);
  const selesai = ke === mitos.length;
  const m = mitos[ke];
  useEffect(() => { if (selesai) catat('mitos', String(skor)); }, [selesai]);

  const pilih = (fakta: boolean) => {
    if (jawab !== null) return;
    setJawab(fakta);
    if (fakta === m.fakta) setSkor(skor + 1);
    setTimeout(() => lanjut.current?.focus({ preventScroll: true }), 50);
  };

  if (selesai) return <Hasil skor={skor} ulang={() => { setKe(0); setSkor(0); setJawab(null); }} />;
  return (
    <section className="sempit mitos">
      <h1>Mitos atau fakta?</h1>
      <p>Geser kartunya. Ke kiri kalau mitos, ke kanan kalau fakta.</p>
      <div className="tumpukan">
        <Oren suasana={jawab === null ? 'biasa' : jawab === m.fakta ? 'senang' : 'salah'} />
        <i /><i />
        <AnimatePresence mode="popLayout" initial={false}>
          <Kartu key={ke} nomor={ke} jawab={jawab} pilih={pilih} />
        </AnimatePresence>
      </div>
      {jawab === null ? (
        <div className="mitos-pilih">
          <button type="button" className="tombol tomat" onClick={() => pilih(false)}>Mitos</button>
          <button type="button" className="tombol kuning" onClick={() => pilih(true)}>Fakta</button>
        </div>
      ) : (
        <button ref={lanjut} type="button" className="tombol" onClick={() => { setKe(ke + 1); setJawab(null); }}>{ke + 1 === mitos.length ? 'Lihat skorku' : 'Kartu berikutnya'}</button>
      )}
      <p className="kecil">Kartu {ke + 1} dari {mitos.length}, benar {skor}</p>
    </section>
  );
}

function Kartu({ nomor, jawab, pilih, ref }: { nomor: number; jawab: boolean | null; pilih: (f: boolean) => void; ref?: React.Ref<HTMLDivElement> }) {
  const m = mitos[nomor];
  const x = useMotionValue(0);
  const putar = useTransform(x, [-220, 220], [-14, 14]);
  const kiri = useTransform(x, [-110, -20], [1, 0]);
  const kanan = useTransform(x, [20, 110], [0, 1]);
  const buka = jawab !== null;
  return (
    <motion.div ref={ref} className="kartu-geser" style={{ x, rotate: putar }} drag={buka ? false : 'x'} dragSnapToOrigin dragElastic={0.9}
      onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 90 || Math.abs(i.velocity.x) > 600) pilih(i.offset.x > 0); }}
      initial={{ scale: 0.9, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ y: -500, rotate: -18, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
      <motion.div className="kartu-balik" initial={false} animate={{ rotateY: buka ? 180 : 0 }} transition={{ type: 'spring', stiffness: 160, damping: 18 }}>
        <div className="muka" aria-hidden={buka}>
          <motion.b className="cap kiri" style={{ opacity: kiri }} aria-hidden="true">Mitos</motion.b>
          <motion.b className="cap kanan" style={{ opacity: kanan }} aria-hidden="true">Fakta</motion.b>
          <p>{m.kata}</p>
        </div>
        <div className={m.fakta ? 'muka belakang fakta' : 'muka belakang'} aria-hidden={!buka}>
          <strong>{m.fakta ? 'Fakta' : 'Mitos'}</strong>
          {buka && <p role="status"><b>{jawab === m.fakta ? 'Tebakanmu benar.' : 'Tebakanmu meleset.'}</b> {m.jelas}</p>}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Hasil({ skor, ulang }: { skor: number; ulang: () => void }) {
  const [kabar, setKabar] = useState('');
  const oren = useRef<HTMLDivElement>(null);
  const judul = useRef<HTMLHeadingElement>(null);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); judul.current?.focus({ preventScroll: true }); }, []);
  const bagikan = async () => {
    setKabar('Menyiapkan gambar');
    try {
      const file = await kartuSkor(skor, mitos.length, komentar(skor), oren.current?.querySelector('svg'));
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
        setKabar('');
      } else {
        const url = URL.createObjectURL(file);
        Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
        setKabar('Gambar diunduh. Tinggal pasang di Story.');
      }
    } catch (e) {
      setKabar((e as Error).name === 'AbortError' ? '' : 'Gambar gagal dibuat. Coba tangkap layar saja.');
    }
  };
  return (
    <section className="sempit mitos">
      <h1 ref={judul} tabIndex={-1}>{komentar(skor)}</h1>
      <div ref={oren} className="oren-skor"><Oren suasana={skor >= 5 ? 'senang' : 'sapa'} /></div>
      <motion.p className="skor" initial={{ scale: 0.3, rotate: -25 }} animate={{ scale: 1, rotate: -3 }} transition={{ type: 'spring', stiffness: 200, damping: 11 }}>
        <strong>{skor}/{mitos.length}</strong>tebakan benar
      </motion.p>
      <div className="baris-tombol">
        <button type="button" className="tombol" onClick={bagikan}>Bagikan ke Story</button>
        <TombolWa className="tombol garis" pesan={`Halo, saya dapat ${skor} dari ${mitos.length} di permainan mitos asuransi proteksikamu.id. Ada yang mau saya tanyakan.`}>Tanya agennya</TombolWa>
      </div>
      <p role="status">{kabar}</p>
      <button type="button" className="tautan" onClick={ulang}>Main lagi</button>
      <p className="kecil">Penjelasannya ringkasan. Yang berlaku adalah isi polis.</p>
    </section>
  );
}
