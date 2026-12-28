import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, useScroll } from 'motion/react';
import { cariProduk, produk } from '../data/produk';
import { Avatar } from '../komponen/Gambar';
import { Simulasi } from '../komponen/Simulasi';
import { TombolWa } from '../komponen/Umum';
import { TidakAda } from './TidakAda';
import { Tautan } from '../lib/pindah';

const BAGIAN = [
  ['cocok', 'Cocok untuk siapa'], ['manfaat', 'Manfaat'], ['simulasi', 'Simulasi'],
  ['biaya', 'Biaya'], ['pengecualian', 'Yang tidak ditanggung'], ['tanya', 'Tanya jawab'],
] as const;

export function HalamanProduk() {
  const p = cariProduk(useParams().slug);
  return p ? <Isi key={p.slug} slug={p.slug} /> : <TidakAda />;
}

function Isi({ slug }: { slug: string }) {
  const p = cariProduk(slug)!;
  const { scrollYProgress } = useScroll();
  const [aktif, setAktif] = useState<string>('');
  const lain = produk.filter((x) => x.slug !== p.slug);

  // Di HP daftar isi bergulir mendatar, jadi bagian aktif dibawa ke pandangan.
  const isi = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const ul = isi.current, a = ul?.querySelector<HTMLElement>('[aria-current]');
    if (ul && a) ul.scrollTo({ left: a.offsetLeft - ul.offsetLeft - 20 });
  }, [aktif]);

  useEffect(() => {
    const amati = new IntersectionObserver(
      (e) => e.forEach((x) => x.isIntersecting && setAktif(x.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    BAGIAN.forEach(([id]) => { const el = document.getElementById(id); if (el) amati.observe(el); });
    return () => amati.disconnect();
  }, []);

  return (
    <article className="produk" style={{ '--w': '#c22f10', '--tua': '#c22f10', '--muda': 'var(--lila-muda)', '--dasar': 'var(--lila)', '--t': '#fff' } as never}>
      <motion.div className="kemajuan" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <header className="produk-kepala">
        <div>
          <h1>{p.nama}</h1>
          <p className="janji">{p.janji}</p>
          <TombolWa className="tombol" pesan={`Halo, saya sedang membaca ${p.nama} di proteksikamu.id dan ingin bertanya.`}>Tanya tentang {p.nama}</TombolWa>
          <p className="kecil">{p.jenis}. Prinsip {p.prinsip.toLowerCase()}. Diterbitkan oleh {p.penerbit}.</p>
        </div>
        <motion.div initial={{ rotate: -4 }} animate={{ rotate: 2 }} transition={{ type: 'spring', stiffness: 90, damping: 9 }} className="produk-chat">
          <Avatar slug={p.slug} />
          <div className="balon aku sapa" style={{ '--i': 0 } as never}><p>Ini buat apa sih?</p></div>
          <div className="balon kami sapa" style={{ '--i': 1 } as never}><p>{p.ringkas}</p></div>
        </motion.div>
      </header>
      <div className="produk-badan">
        <nav aria-label="Isi halaman">
          <ul ref={isi}>{BAGIAN.map(([id, teks]) => <li key={id}><a href={`#${id}`} aria-current={aktif === id ? 'true' : undefined}>{teks}</a></li>)}</ul>
        </nav>
        <div className="produk-isi">
          <section id="cocok" className="cocok">
            <h2>Cocok untuk siapa</h2>
            <div>
              <div><h3>Cocok bila kamu</h3><ul className="ya">{p.cocok.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3>Kurang cocok bila kamu</h3><ul className="tidak">{p.kurangCocok.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          </section>
          <section id="manfaat">
            <h2>Manfaat</h2>
            <dl className="manfaat">{p.manfaat.map((m) => <div key={m.judul}><dt>{m.judul}</dt><dd>{m.isi}</dd></div>)}</dl>
          </section>
          <section id="simulasi"><h2>Simulasi</h2><Simulasi jenis={p.simulasi} /></section>
          <section id="biaya">
            <h2>Biaya</h2>
            <dl className="daftar">{p.biaya.map((b) => <div key={b.nama}><dt>{b.nama}</dt><dd>{b.isi}</dd></div>)}</dl>
          </section>
          <section id="pengecualian">
            <h2>Yang tidak ditanggung</h2>
            <p>Ini yang paling sering membuat klaim ditolak. Daftar lengkapnya ada di polis.</p>
            <ul className="tidak">{p.pengecualian.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          <section id="tanya">
            <h2>Tanya jawab</h2>
            {p.tanya.map((x) => <details key={x.t}><summary>{x.t}</summary><p className="balon kami">{x.j}</p></details>)}
          </section>
          <aside className="catatan">
            <p>Ringkasan ini disusun dari {p.sumber}. Yang mengikat adalah polis. Baca RIPLAY Umum dan RIPLAY Personal sebelum memutuskan.</p>
            {p.slug === 'smartlink-protection-life' && <p>SmartLink Protection Life adalah produk asuransi yang dikaitkan dengan investasi. Komponen investasinya mengandung risiko. Kinerja masa lalu tidak mencerminkan kinerja masa datang.</p>}
          </aside>
          <nav className="lain" aria-label="Produk lain">
            <h2>Lihat produk lainnya</h2>
            <ul>{lain.map((x) => <li key={x.slug}><Tautan to={`/produk/${x.slug}`}><Avatar slug={x.slug} /><span><strong>{x.untuk}</strong><small>{x.nama}</small></span></Tautan></li>)}</ul>
          </nav>
        </div>
      </div>
    </article>
  );
}
