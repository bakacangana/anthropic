import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { agen } from '../data/agen';
import { cariProduk, produk, type Slug } from '../data/produk';
import { warna } from '../data/warna';
import { produkUntuk, sebutan, type Khawatir } from '../lib/kuis';
import { Hujan } from '../komponen/Hujan';
import { Anak, Ayah, Ibu } from '../komponen/Orang';
import { Kubah, PayungAtas } from '../komponen/Payung';
import { Perjalanan } from '../komponen/Perjalanan';
import { TombolWa } from '../komponen/Umum';

const KHAWATIR: { nilai: Khawatir; teks: string }[] = [
  { nilai: 'sakit', teks: 'Biaya rumah sakit' },
  { nilai: 'kritis', teks: 'Sakit berat dan tidak bisa bekerja' },
  { nilai: 'meninggal', teks: 'Keluarga bila saya tiada' },
  { nilai: 'dana', teks: 'Dana masa depan' },
];

function Pembuka() {
  const [pilih, setPilih] = useState<Khawatir | null>(null);
  const kubah = useRef<SVGGElement>(null);
  const jawaban = useRef<HTMLDivElement>(null);
  // Di layar kecil jawaban muncul di bawah lipatan, jadi dibawa ke pandangan.
  useEffect(() => {
    if (!pilih) return;
    const t = setTimeout(() => jawaban.current?.scrollIntoView({ block: 'nearest' }), 450);
    return () => clearTimeout(t);
  }, [pilih]);
  const slug = pilih && produkUntuk[pilih];
  const p = slug ? cariProduk(slug)! : null;
  const w = warna[slug ?? 'critical-plus'];

  return (
    <section className={`pembuka ${pilih ? 'cerah' : ''}`}>
      <Hujan kubah={kubah} teduh={!!pilih} />
      <div className="pembuka-judul">
        <h1>Sedia payung sebelum hujan</h1>
        <p>Asuransi itu payung. Pilih hujan yang paling Anda khawatirkan, lalu lihat payung mana yang bisa menahannya.</p>
      </div>
      <svg className="adegan" viewBox="0 0 400 470" role="img" aria-label={pilih ? 'Sebuah keluarga berteduh di bawah payung yang terbuka' : 'Sebuah keluarga berdiri di tengah hujan dengan payung yang masih tertutup'}>
        <line x1="200" y1="18" x2="200" y2="318" stroke="#12242B" strokeWidth="5" strokeLinecap="round" />
        <Kubah buka={!!pilih} dasar={w.dasar} tua={w.tua} acuan={kubah} />
        <g transform="translate(0 462)"><Ibu x={262} /><Ayah x={174} angkat /><Anak x={104} /></g>
      </svg>
      <div className="pembuka-pilih">
        <div className="khawatir" role="group" aria-label="Yang paling Anda khawatirkan">
          {KHAWATIR.map((k) => (
            <button key={k.nilai} type="button" aria-pressed={pilih === k.nilai}
              onClick={() => setPilih(pilih === k.nilai ? null : k.nilai)}
              style={{ '--w': warna[produkUntuk[k.nilai]].dasar, '--t': warna[produkUntuk[k.nilai]].teks } as never}>
              {k.teks}
            </button>
          ))}
        </div>
        <div className="jawaban" ref={jawaban} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {p && pilih && (
              <motion.div key={p.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <h2>{p.nama}</h2>
                <p>{p.ringkas}</p>
                <div className="baris-tombol">
                  <Link className="tombol gelap" to={`/produk/${p.slug}`}>Pelajari {p.nama}</Link>
                  <TombolWa className="tombol garis" pesan={`Halo, saya dari proteksikamu.id. Saya memikirkan ${sebutan[pilih]} dan ingin tahu tentang ${p.nama}.`}>Tanya di WhatsApp</TombolWa>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function LimaJuring() {
  const [aktif, setAktif] = useState<Slug>('preferred-medical');
  return (
    <section className="juring" id="produk" aria-labelledby="judul-produk">
      <PayungAtas aktif={aktif} pilih={setAktif} className="juring-payung" />
      <div>
        <h2 id="judul-produk">Satu payung, lima perlindungan</h2>
        <p className="pengantar">Setiap produk menahan hujan yang berbeda. Tidak semua orang butuh kelimanya.</p>
        <ul>
          {produk.map((p) => (
            <li key={p.slug} className={p.slug === aktif ? 'aktif' : undefined} style={{ '--w': warna[p.slug].dasar } as never}>
              <Link to={`/produk/${p.slug}`} onMouseEnter={() => setAktif(p.slug)} onFocus={() => setAktif(p.slug)}>
                <strong>{p.untuk}</strong>
                <span>{p.nama}, {p.jenis.charAt(0).toLowerCase() + p.jenis.slice(1)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Agen() {
  return (
    <section className="agen" id="agen" aria-labelledby="judul-agen">
      {agen.foto && <img src={agen.foto} alt={agen.nama} width="320" height="400" loading="lazy" />}
      <div>
        <h2 id="judul-agen">{agen.nama ? `Saya ${agen.nama}, agen asuransi Anda` : 'Bicara dengan agen, bukan mesin'}</h2>
        <p>{agen.perkenalan || 'Ceritakan kondisi Anda. Saya bantu membaca dokumennya, menghitung kebutuhannya, dan mengatakan terus terang bila sebuah produk tidak cocok.'}</p>
        {(agen.lisensi || agen.kota) && <p className="kecil">{[agen.lisensi && `Nomor lisensi ${agen.lisensi}`, agen.kota].filter(Boolean).join(', ')}</p>}
        <h3>Yang sebaiknya Anda siapkan</h3>
        <ul>
          <li>Usia dan pekerjaan semua yang ingin dilindungi</li>
          <li>Asuransi yang sudah ada, termasuk BPJS dan dari kantor</li>
          <li>Anggaran bulanan yang tidak mengganggu kebutuhan pokok</li>
        </ul>
        <TombolWa pesan="Halo, saya dari proteksikamu.id dan ingin konsultasi.">Mulai konsultasi di WhatsApp</TombolWa>
      </div>
    </section>
  );
}

export function Beranda() {
  return (
    <>
      <Pembuka />
      <Perjalanan />
      <LimaJuring />
      <section className="ajakan">
        <div>
          <h2>Masih bingung mulai dari mana?</h2>
          <p>Jawab lima pertanyaan singkat. Jawaban Anda tidak disimpan.</p>
        </div>
        <div className="baris-tombol">
          <Link className="tombol gelap" to="/kuis">Isi kuis singkat</Link>
          <Link className="tombol garis" to="/bandingkan">Bandingkan produk</Link>
        </div>
      </section>
      <Agen />
    </>
  );
}
