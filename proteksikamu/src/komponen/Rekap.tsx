import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { cariProduk, produk } from '../data/produk';
import { indeksTahap, produkTerbuka, tahap } from '../lib/rekap';

export function Rekap() {
  const [umur, setUmur] = useState(49);
  const [buka, setBuka] = useState(false);
  const i = indeksTahap(umur);
  const t = tahap[i];
  const terbuka = produkTerbuka(umur).length;
  const pegas = { type: 'spring', stiffness: 70, damping: 14 } as const;

  return (
    <section className="rekap" aria-labelledby="judul-rekap">
      <motion.i className="bulat kuning" initial={false} animate={{ x: `${(i - 2) * -5}%`, scale: 0.85 + i * 0.06 }} transition={pegas} />
      <motion.i className="bulat oranye" initial={false} animate={{ x: `${(i - 2) * 7}%`, y: `${(i - 2) * -6}%` }} transition={pegas} />
      <motion.i className="bulat biru" initial={false} animate={{ x: `${(i - 2) * 45}%` }} transition={pegas} />
      <div className="rekap-garis" aria-hidden="true">{tahap.map((x, n) => <i key={x.dari} className={n <= i ? 'isi' : undefined} />)}</div>
      <div className="rekap-judul">
        <h2 id="judul-rekap">Rekap hidupmu, versi nanti</h2>
        <p>Geser umurnya. Lihat siapa yang bergantung sama kamu, dan asuransi apa yang masuk akal.</p>
        <label className="geser">
          <span>Umur</span>
          <input type="range" min={20} max={65} value={umur} aria-valuetext={`${umur} tahun`} onChange={(e) => setUmur(+e.target.value)} />
        </label>
      </div>
      <p className="rekap-umur" aria-hidden="true"><small>Umur kamu nanti</small>{umur}</p>
      <div className="rekap-fakta">
        {t.fakta.map(([nama, isi], n) => (
          <div key={n}><small>{nama}</small>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong key={isi} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.15 }}>{isi}</motion.strong>
            </AnimatePresence>
          </div>
        ))}
        <button type="button" aria-expanded={buka} aria-controls="rekap-jawab" onClick={() => setBuka(!buka)}>
          <small>{t.tanya}</small><strong>{buka ? 'Tutup jawabannya' : 'Lihat jawabannya'}</strong>
        </button>
      </div>
      <motion.div id="rekap-jawab" className="rekap-jawab" initial={false} animate={{ height: buka ? 'auto' : 0 }} style={{ visibility: buka ? 'visible' : 'hidden' }} aria-live="polite">
        <div>
          <p>{t.jawab}</p>
          <p className="kecil">Di umur {umur}, {terbuka} dari {produk.length} produk di situs ini masih menerima peserta baru. Gambaran di atas hanya contoh, hidup tiap orang beda.</p>
          {t.slug ? <Link className="tombol" to={`/produk/${t.slug}`}>Pelajari {cariProduk(t.slug)!.nama}</Link> : <Link className="tombol" to="/bandingkan">Bandingkan produk</Link>}
        </div>
      </motion.div>
    </section>
  );
}
