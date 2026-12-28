import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { JenisSimulasi } from '../data/produk';
import { arusFutureIncome, bagiTagihan, biayaAkuisisi, rupiah, rupiahRingkas, type Jaringan } from '../lib/simulasi';
import { Pilihan } from './Umum';

const pegas = { type: 'spring', stiffness: 140, damping: 20 } as const;

function Tagihan() {
  const [tagihan, setTagihan] = useState(100_000_000);
  const [opsi, setOpsi] = useState<1 | 2>(1);
  const [jaringan, setJaringan] = useState<Jaringan>('preferred');
  const { anda, allianz } = bagiTagihan(tagihan, opsi, jaringan);
  return (
    <>
      <p>Geser besar tagihan untuk melihat siapa membayar berapa pada Plan Premier.</p>
      <label className="geser">
        <span>Tagihan rumah sakit <strong>{rupiahRingkas(tagihan)}</strong></span>
        <input type="range" min={5e6} max={500e6} step={5e6} value={tagihan} aria-valuetext={rupiahRingkas(tagihan)}
          onChange={(e) => setTagihan(+e.target.value)} />
      </label>
      <Pilihan label="Rumah sakit" nilai={jaringan} ubah={setJaringan} opsi={[
        { nilai: 'preferred', teks: 'Preferred Network' },
        { nilai: 'asia', teks: 'Jaringan lain di Asia' },
        { nilai: 'sg', teks: 'Singapura, Hong Kong, Jepang, Australia' },
      ]} />
      <Pilihan label="Risiko sendiri" nilai={opsi} ubah={setOpsi} opsi={[{ nilai: 1, teks: 'Opsi 1' }, { nilai: 2, teks: 'Opsi 2' }]} />
      <div className="belah" aria-hidden="true">
        <motion.i className="belah-anda" animate={{ flexGrow: anda / tagihan }} initial={false} transition={pegas} />
        <motion.i className="belah-allianz" animate={{ flexGrow: allianz / tagihan }} initial={false} transition={pegas} />
      </div>
      <dl className="hasil" aria-live="polite">
        <div><dt><i className="belah-anda" />Anda bayar</dt><dd>{rupiah(anda)}</dd></div>
        <div><dt><i className="belah-allianz" />Allianz bayar</dt><dd>{rupiah(allianz)}</dd></div>
      </dl>
      <p className="kecil">Dihitung untuk klaim pertama di tahun polis itu, bila seluruh tagihan disetujui. Singapura, Hong Kong, Jepang, dan Australia hanya ada di Plan Premier.</p>
    </>
  );
}

function Arus() {
  const [masa, setMasa] = useState<15 | 20>(15);
  const { tahun, totalBayar, totalTerima } = arusFutureIncome(masa, 20_000_000);
  return (
    <>
      <p>Contoh resmi: premi Rp20 juta per tahun selama lima tahun, dibayar tahunan, tertanggung hidup sampai akhir.</p>
      <Pilihan label="Masa asuransi" nilai={masa} ubah={setMasa} opsi={[{ nilai: 15, teks: '15 tahun' }, { nilai: 20, teks: '20 tahun' }]} />
      <div className="arus" role="img" aria-label={`Bayar ${rupiahRingkas(totalBayar)} dalam lima tahun, terima ${rupiahRingkas(totalTerima)} sampai tahun ke-${masa}`}>
        {tahun.map((t) => (
          <div key={`${masa}-${t.ke}`}>
            <span className="arus-atas">
              {t.terima > 0 && <motion.i initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
                transition={{ ...pegas, delay: t.ke * 0.05 }} style={{ height: `${(t.terima / 105e6) * 100}%`, originY: 1 }} />}
            </span>
            <span className="arus-bawah">
              {t.bayar > 0 && <motion.i initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
                transition={{ ...pegas, delay: t.ke * 0.05 }} style={{ height: `${(t.bayar / 35e6) * 100}%`, originY: 0 }} />}
            </span>
            <small>{t.ke === 1 || t.ke % 5 === 0 ? t.ke : ''}</small>
          </div>
        ))}
      </div>
      <p className="sumbu">Tahun polis</p>
      <dl className="hasil" aria-live="polite">
        <div><dt><i className="warna-bayar" />Total bayar</dt><dd>{rupiah(totalBayar)}</dd></div>
        <div><dt><i className="warna-terima" />Total terima</dt><dd>{rupiah(totalTerima)}</dd></div>
      </dl>
      <p className="kecil">Angka ini nilai nominal. Karena inflasi, uang yang sama akan lebih kecil daya belinya {masa} tahun lagi.</p>
    </>
  );
}

function Premi() {
  const [tahun, setTahun] = useState(1);
  const biaya = biayaAkuisisi(tahun);
  return (
    <>
      <p>Dari premi dasar Rp1 juta, berapa yang masuk ke dana investasi setelah biaya akuisisi?</p>
      <label className="geser">
        <span>Tahun polis <strong>ke-{tahun}{tahun === 10 ? ' dan seterusnya' : ''}</strong></span>
        <input type="range" min={1} max={10} value={tahun} onChange={(e) => setTahun(+e.target.value)} />
      </label>
      <div className="koin" aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => {
          const potong = i < biaya / 5;
          return <motion.i key={i} initial={false} animate={{ scale: potong ? 0.55 : 1 }}
            transition={{ ...pegas, delay: i * 0.012 }} className={potong ? 'potong' : undefined} />;
        })}
      </div>
      <dl className="hasil" aria-live="polite">
        <div><dt><i className="warna-bayar" />Biaya akuisisi {biaya}%</dt><dd>{rupiah(biaya * 10_000)}</dd></div>
        <div><dt><i className="warna-terima" />Masuk dana investasi</dt><dd>{rupiah((100 - biaya) * 10_000)}</dd></div>
      </dl>
      <p className="kecil">Belum termasuk biaya asuransi, administrasi, dan pengelolaan dana yang dipotong dari Nilai Investasi. Nilai Investasi tidak dijamin.</p>
    </>
  );
}

interface Kejadian { usia: number; judul: string; isi: string; dapat: number }
const KRITIS: Kejadian[] = [
  { usia: 35, judul: 'Polis dimulai', isi: 'Uang Pertanggungan Rp1 miliar. Naik menjadi Rp1,5 miliar di tahun kedua berkat booster.', dapat: 0 },
  { usia: 37, judul: 'Pasang ring jantung', isi: '25% Uang Pertanggungan melebihi batas, jadi dibayar maksimal Rp250 juta.', dapat: 250e6 },
  { usia: 40, judul: 'Penyakit kritis tahap awal', isi: 'Dibayar 25% dari Rp1,5 miliar. Premi dasar berikutnya dibebaskan.', dapat: 375e6 },
  { usia: 53, judul: 'Penyakit kritis tahap lanjut', isi: '100% dari Rp1,5 miliar, dikurangi manfaat tahap awal. Polis berakhir.', dapat: 1125e6 },
];
const HASANAH: Kejadian[] = [
  { usia: 30, judul: 'Polis dimulai', isi: 'Santunan dasar Rp500 juta. Dengan Hasanah Booster menjadi Rp750 juta.', dapat: 0 },
  { usia: 40, judul: 'Kontribusi selesai', isi: 'Kontribusi 10 tahun lunas. Perlindungan tetap berjalan.', dapat: 0 },
  { usia: 45, judul: 'Penyakit arteri koroner ringan', isi: 'Tahap awal, dibayar 25% dari Rp750 juta. Polis tetap aktif.', dapat: 187.5e6 },
  { usia: 55, judul: 'Stroke', isi: 'Tahap lanjut, dibayar Rp750 juta dikurangi manfaat tahap awal. Polis berakhir.', dapat: 562.5e6 },
];

function LiniMasa({ data, pembuka, penutup }: { data: Kejadian[]; pembuka: string; penutup: string }) {
  const [i, setI] = useState(0);
  const total = data.slice(0, i + 1).reduce((s, k) => s + k.dapat, 0);
  return (
    <>
      <p>{pembuka}</p>
      <div className="lini">
        <div className="lini-rel"><motion.i initial={false} animate={{ scaleX: i / (data.length - 1) }} style={{ originX: 0 }} transition={pegas} /></div>
        {data.map((k, n) => (
          <button key={k.usia} type="button" style={{ left: `${(n / (data.length - 1)) * 100}%` }}
            className={n <= i ? 'lewat' : undefined} aria-pressed={n === i} aria-label={`Usia ${k.usia}, ${k.judul}`} onClick={() => setI(n)}>
            {k.usia}
          </button>
        ))}
      </div>
      <div className="kejadian" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.18 }}>
            <h4>Usia {data[i].usia}: {data[i].judul}</h4>
            <p>{data[i].isi}</p>
          </motion.div>
        </AnimatePresence>
        <dl className="hasil">
          <div><dt>Diterima saat ini</dt><dd>{rupiahRingkas(data[i].dapat)}</dd></div>
          <div><dt>Total diterima</dt><dd>{rupiahRingkas(total)}</dd></div>
        </dl>
      </div>
      <button type="button" className="tombol garis" onClick={() => setI((i + 1) % data.length)}>
        {i === data.length - 1 ? 'Ulangi dari awal' : 'Lanjut ke kejadian berikutnya'}
      </button>
      <p className="kecil">{penutup}</p>
    </>
  );
}

export function Simulasi({ jenis }: { jenis: JenisSimulasi }) {
  return (
    <div className="simulasi">
      {jenis === 'tagihan' && <Tagihan />}
      {jenis === 'arus' && <Arus />}
      {jenis === 'premi' && <Premi />}
      {jenis === 'kritis' && <LiniMasa data={KRITIS}
        pembuka="Contoh resmi: pria 35 tahun, tidak merokok, premi Rp27.927.000 per tahun selama 15 tahun."
        penutup="Tiga penyakit dalam satu hidup hanya untuk menunjukkan cara kerja manfaat. Setiap klaim harus memenuhi definisi penyakit dalam polis." />}
      {jenis === 'hasanah' && <LiniMasa data={HASANAH}
        pembuka="Contoh resmi: pria 30 tahun, tidak merokok, Plan Max dengan Early CI 25%, Booster, dan Hasanah Cash. Kontribusi Rp19.285.000 per tahun selama 10 tahun."
        penutup="Contoh ini menunjukkan cara kerja manfaat. Setiap klaim harus memenuhi definisi penyakit dalam polis." />}
    </div>
  );
}
