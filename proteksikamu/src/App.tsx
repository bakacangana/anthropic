import { useEffect, useRef } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { agen } from './data/agen';
import { cariProduk, produk } from './data/produk';
import { Bandingkan } from './halaman/Bandingkan';
import { Beranda } from './halaman/Beranda';
import { HalamanProduk } from './halaman/HalamanProduk';
import { Hitung } from './halaman/Hitung';
import { Kamus } from './halaman/Kamus';
import { Kuis } from './halaman/Kuis';
import { Mitos } from './halaman/Mitos';
import { TidakAda } from './halaman/TidakAda';
import { Lambang } from './komponen/Gambar';
import { TombolWa } from './komponen/Umum';
import { meta } from './meta';
import { Tautan, tandaiSiap } from './lib/pindah';

export function App() {
  const { pathname, hash } = useLocation();
  const utama = useRef<HTMLElement>(null);
  const pertama = useRef(true);

  useEffect(() => {
    document.title = meta(pathname).judul;
    // Tunggu satu bingkai: cerita gulir di beranda baru memanjang setelah terpasang.
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    else if (!pertama.current) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      utama.current?.focus({ preventScroll: true });
    }
    pertama.current = false;
    tandaiSiap();
  }, [pathname, hash]);

  const p = cariProduk(pathname.split('/')[2]);
  return (
    <MotionConfig reducedMotion="user">
      <a className="lompat" href="#utama">Langsung ke isi</a>
      <header className="kepala">
        <Tautan to="/" className="merek"><Lambang />proteksikamu</Tautan>
        <nav aria-label="Menu utama">
          <Tautan to="/#produk">Produk</Tautan>
          <NavLink to="/hitung">Hitung</NavLink>
          <NavLink to="/kuis">Kuis</NavLink>
          <NavLink to="/mitos">Mitos</NavLink>
          <NavLink to="/kamus">Kamus</NavLink>
        </nav>
      </header>
      <main id="utama" ref={utama} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/produk/:slug" element={<HalamanProduk />} />
          <Route path="/kuis" element={<Kuis />} />
          <Route path="/hitung" element={<Hitung />} />
          <Route path="/mitos" element={<Mitos />} />
          <Route path="/bandingkan" element={<Bandingkan />} />
          <Route path="/kamus" element={<Kamus />} />
          <Route path="*" element={<TidakAda />} />
        </Routes>
      </main>
      <footer className="kaki">
        <div>
          <p className="merek"><Lambang />proteksikamu</p>
          <p>Situs ini dikelola oleh {agen.nama || 'agen asuransi'} secara pribadi. <strong>Ini bukan situs resmi Allianz Indonesia.</strong></p>
          <p>Produk diterbitkan oleh PT Asuransi Allianz Life Indonesia dan PT Asuransi Allianz Life Syariah Indonesia, yang berizin dan diawasi oleh Otoritas Jasa Keuangan.</p>
          <p>Isi situs ini ringkasan untuk belajar, bukan penawaran atau kontrak. Yang mengikat adalah polis. Baca RIPLAY dan syarat lengkap sebelum membeli.</p>
        </div>
        <nav aria-label="Semua produk"><h2>Produk</h2><ul>{produk.map((x) => <li key={x.slug}><Tautan to={`/produk/${x.slug}`}>{x.nama}</Tautan></li>)}<li><Tautan to="/bandingkan">Bandingkan produk</Tautan></li></ul></nav>
        <div>
          <h2>Layanan resmi Allianz</h2>
          <ul>
            <li><a href="tel:1500136">AllianzCare 1500 136</a></li>
            <li><a href="tel:1500139">AllianzCare Syariah 1500 139</a></li>
            <li><a href="https://www.allianz.co.id" rel="noopener noreferrer" target="_blank">www.allianz.co.id</a></li>
          </ul>
        </div>
      </footer>
      <TombolWa className="wa-apung" pesan={p ? `Halo, saya sedang membaca ${p.nama} di proteksikamu.id dan ingin bertanya.` : 'Halo, saya dari proteksikamu.id dan ingin konsultasi.'}>Konsultasi</TombolWa>
    </MotionConfig>
  );
}
