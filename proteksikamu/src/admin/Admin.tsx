import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import type { DaftarSosmed } from '../../server/sosmed-aturan.js';
import { cariProduk, type Slug } from '../data/produk';
import { Avatar, Lambang } from '../komponen/Gambar';
import { Oren, type Suasana } from '../komponen/Oren';
import { angka, catatanOren, ceritakan, lama, namaHalaman, namaTopik, PerluMasuk, persen, sejak, tanggal, unduhCsv, type Ambil, type Hari, type Langsung, type Statistik } from './data';
import { Sosmed } from './Sosmed';
import { Alat, Batang, Corong, Naik, Ombak, Padat, pegas, Percikan } from './Grafik';

const RENTANG: [Hari, string][] = [[1, 'Hari ini'], [7, '7 hari'], [30, '30 hari'], [90, '90 hari']];
const LAYAR = { ringkasan: 'Ringkasan', isi: 'Isi situs', pengunjung: 'Pengunjung', sosmed: 'Sosmed' } as const;
type Layar = keyof typeof LAYAR;
const layarAwal = (): Layar => { const h = location.hash.slice(1); return h in LAYAR ? (h as Layar) : 'ringkasan'; };

export function Admin({ ambil, contoh = false }: { ambil: Ambil; contoh?: boolean }) {
  const [hari, setHari] = useState<Hari>(30);
  const [data, setData] = useState<Statistik | null>(null);
  const [langsung, setLangsung] = useState<Langsung | null>(null);
  const [perluMasuk, setPerluMasuk] = useState(false);
  const [galat, setGalat] = useState('');
  const [memuat, setMemuat] = useState(true);
  const urutan = useRef(0);

  const muat = useCallback(async (h: Hari) => {
    const ini = ++urutan.current;
    setMemuat(true);
    try {
      const s = await ambil.statistik(h);
      if (ini !== urutan.current) return;
      setData(s); setGalat(''); setPerluMasuk(false);
    } catch (e) {
      if (ini !== urutan.current) return;
      if (e instanceof PerluMasuk) { setPerluMasuk(true); setData(null); } else setGalat((e as Error).message);
    } finally { if (ini === urutan.current) setMemuat(false); }
  }, [ambil]);
  useEffect(() => { muat(hari); }, [hari, muat]);

  const siap = data !== null;
  useEffect(() => {
    if (!siap) return;
    const segar = () => { if (!document.hidden) ambil.langsung().then(setLangsung, (e) => { if (e instanceof PerluMasuk) setPerluMasuk(true); }); };
    segar();
    const a = setInterval(segar, contoh ? 4000 : 15_000);
    const b = setInterval(() => { if (!document.hidden) muat(hari); }, 120_000);
    return () => { clearInterval(a); clearInterval(b); };
  }, [siap, ambil, contoh, hari, muat]);

  return (
    <MotionConfig reducedMotion="user">
      {perluMasuk ? <Masuk masuk={async (s) => { await ambil.masuk(s); await muat(hari); }} />
        : data ? <Papan {...{ data, hari, setHari, langsung, memuat, galat, contoh, ambil }} ulang={() => muat(hari)} keluar={async () => { await ambil.keluar(); setData(null); setPerluMasuk(true); }} />
          : <main className="adm-tunggu"><Oren suasana={galat ? 'lemas' : 'biasa'} /><p role="status">{galat || 'Sebentar, Oren lagi ngitung.'}</p>{galat && <button className="tombol" type="button" onClick={() => muat(hari)}>Coba lagi</button>}</main>}
    </MotionConfig>
  );
}

function Masuk({ masuk }: { masuk: (sandi: string) => Promise<void> }) {
  const [sandi, setSandi] = useState('');
  const [intip, setIntip] = useState(false);
  const [galat, setGalat] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const kirim = async (e: FormEvent) => {
    e.preventDefault();
    setSibuk(true); setGalat('');
    try { await masuk(sandi); } catch (x) { setGalat((x as Error).message); setSandi(''); } finally { setSibuk(false); }
  };
  const suasana: Suasana = galat && !sandi ? 'kaget' : sandi ? 'salah' : intip ? 'biasa' : 'sapa';
  return (
    <main className="adm-masuk">
      <motion.form onSubmit={kirim} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={pegas}>
        <Oren suasana={suasana} />
        <h1>Masuk dulu</h1>
        <label htmlFor="sandi">Kata sandi</label>
        <motion.input key={galat ? 'g' : 'b'} id="sandi" type="password" autoComplete="current-password" autoFocus required value={sandi} aria-invalid={Boolean(galat)} aria-describedby="sandi-galat"
          onChange={(e) => { setSandi(e.target.value); }} onFocus={() => setIntip(true)} animate={galat ? { x: [0, -12, 12, -8, 8, 0] } : { x: 0 }} />
        <p id="sandi-galat" role="alert">{galat || (sandi ? 'Tenang, Oren tutup mata.' : '')}</p>
        <button className="tombol penuh" disabled={sibuk}>{sibuk ? 'Memeriksa' : 'Masuk'}</button>
      </motion.form>
    </main>
  );
}

function Papan({ ambil, data: s, hari, setHari, langsung, memuat, galat, contoh, ulang, keluar }: {
  ambil: Ambil; data: Statistik; hari: Hari; setHari: (h: Hari) => void; langsung: Langsung | null; memuat: boolean; galat: string; contoh: boolean; ulang: () => void; keluar: () => void;
}) {
  const [layar, setLayar] = useState<Layar>(layarAwal);
  const [draf, setDraf] = useState<DaftarSosmed | null>(null);
  const [kabar, setKabar] = useState(false);
  useEffect(() => { const f = () => setLayar(layarAwal()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return (
    <div className="adm">
      {contoh && <p className="adm-contoh">Semua angka di sini data contoh, bukan kunjungan asli.</p>}
      <header className="adm-atas">
        <a className="merek" href="#ringkasan" onClick={() => setLayar('ringkasan')}><Lambang />proteksikamu</a>
        <nav aria-label="Bagian dashboard">
          {(Object.keys(LAYAR) as Layar[]).map((k) => (
            <a key={k} href={`#${k}`} aria-current={k === layar ? 'page' : undefined} onClick={() => setLayar(k)}>{k === layar && <motion.i layoutId="layar" transition={pegas} />}<span>{LAYAR[k]}</span></a>
          ))}
        </nav>
        <p className="adm-daring"><i /><span><strong><Naik nilai={langsung?.daring ?? 0} /></strong> online</span></p>
        {!contoh && <button type="button" className="tautan" onClick={keluar}>Keluar</button>}
      </header>
      <main data-layar={layar}>
        {layar !== 'sosmed' && <div className="adm-saring">
          <fieldset><legend className="sr">Rentang waktu</legend>
            {RENTANG.map(([h, teks]) => <label key={h}><input type="radio" name="rentang" checked={h === hari} onChange={() => setHari(h)} />{h === hari && <motion.i layoutId="rentang" transition={pegas} />}<span>{teks}</span></label>)}
          </fieldset>
          <button type="button" className="tombol garis" onClick={() => (contoh ? setKabar(true) : unduhCsv(s))}>Unduh Excel (CSV)</button>
          {kabar && <p role="status">Unduhan aktif di situs asli.</p>}
          {galat && <p role="alert">{galat} <button type="button" className="tautan" onClick={ulang}>Coba lagi</button></p>}
        </div>}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={layar} className="adm-isi" aria-busy={memuat} initial={{ opacity: 0, y: 24 }} animate={{ opacity: memuat && s.hari !== hari ? 0.55 : 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.22 }}>
            {layar === 'ringkasan' ? <Ringkasan s={s} langsung={langsung} /> : layar === 'isi' ? <IsiSitus s={s} /> : layar === 'pengunjung' ? <Pengunjung s={s} /> : <Sosmed {...{ ambil, contoh, draf, setDraf }} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

const Bagian = ({ judul, ket, children, className = '' }: { judul: string; ket?: string; children: ReactNode; className?: string }) => (
  <section className={`kotak ${className}`}><h2>{judul}</h2>{ket && <p className="ket">{ket}</p>}{children}</section>
);

function Selisih({ kini, lalu }: { kini: number; lalu: number }) {
  if (!lalu) return <small className="selisih">belum ada pembanding</small>;
  const d = (kini - lalu) / lalu;
  const naik = d >= 0;
  return <small className={`selisih ${Math.abs(d) < 0.005 ? '' : naik ? 'naik' : 'turun'}`}><svg viewBox="0 0 12 12" aria-hidden="true"><path d={naik ? 'M6 1l5 9H1z' : 'M6 11L1 2h10z'} /></svg>{naik ? 'naik' : 'turun'} {Math.abs(d * 100).toLocaleString('id-ID', { maximumFractionDigits: 0 })}%</small>;
}

function Ringkasan({ s, langsung }: { s: Statistik; langsung: Langsung | null }) {
  const [tabel, setTabel] = useState(false);
  const { kini, lalu } = s;
  const suasana: Suasana = !kini.pengunjung ? 'lemas' : lalu.pengunjung && kini.pengunjung < lalu.pengunjung * 0.9 ? 'tenang' : 'sapa';
  const waktu = s.hari === 1 ? 'hari ini' : `dalam ${s.hari}\u00a0hari`;
  return (
    <>
      <section className="utama-grafik" aria-labelledby="judul-utama">
        <h1 id="judul-utama">{kini.pengunjung ? <><Naik nilai={kini.pengunjung} /> orang mampir {waktu}, <Naik nilai={kini.wa} /> lanjut ke WhatsApp</> : `Belum ada yang mampir ${waktu}`}</h1>
        {tabel ? (
          <div className="tabel"><table><thead><tr><th>{s.hari === 1 ? 'Jam' : 'Tanggal'}</th><th>Pengunjung</th><th>Halaman dibuka</th><th>Klik WhatsApp</th></tr></thead>
            <tbody>{[...s.deret].reverse().map((x) => <tr key={x.t}><th>{tanggal(x.t, s.hari)}</th><td>{angka(x.pengunjung)}</td><td>{angka(x.lihat)}</td><td>{angka(x.wa)}</td></tr>)}</tbody></table></div>
        ) : <Ombak deret={s.deret} hari={s.hari} suasana={suasana} />}
        <div className="grafik-kaki"><p><i className="kunci a" />Pengunjung</p><p><i className="kunci b" />Klik WhatsApp</p><button type="button" className="tautan" onClick={() => setTabel(!tabel)}>{tabel ? 'Lihat grafik' : 'Lihat tabel'}</button></div>
      </section>

      <dl className="kpi">
        <div><dt>Pengunjung</dt><dd><Naik nilai={kini.pengunjung} /></dd><Selisih kini={kini.pengunjung} lalu={lalu.pengunjung} /><Percikan nilai={s.deret.map((x) => x.pengunjung)} warna="#6a3fd6" /></div>
        <div><dt>Klik WhatsApp</dt><dd><Naik nilai={kini.wa} /></dd><Selisih kini={kini.wa} lalu={lalu.wa} /><Percikan nilai={s.deret.map((x) => x.wa)} warna="#d9480f" /></div>
        <div><dt>Halaman dibuka</dt><dd><Naik nilai={kini.lihat} /></dd><Selisih kini={kini.lihat} lalu={lalu.lihat} /><Percikan nilai={s.deret.map((x) => x.lihat)} warna="#6a3fd6" /></div>
        <div><dt>Rata-rata lama membaca</dt><dd><Naik nilai={kini.baca} tulis={lama} /></dd><Selisih kini={kini.baca} lalu={lalu.baca} /></div>
      </dl>
      <p className="ket">{s.hari === 1 ? 'Dibandingkan dengan kemarin sampai jam yang sama.' : `Dibandingkan dengan ${s.hari} hari sebelumnya.`} Orang yang sama di hari berbeda dihitung lagi, karena situs ini tidak melacak siapa pun.</p>

      <Bagian judul="Dari mampir sampai chat" ket="Mendalami artinya membuka produk atau mencoba fitur. Betah artinya memakai fitur atau membaca lebih dari 30 detik." className="lebar-penuh"><Corong c={s.corong} /></Bagian>

      <div className="dua">
        <section className="saran"><h2>Catatan Oren</h2><div><Oren suasana="biasa" /><ul>{catatanOren(s).map((x, i) => <motion.li key={x} className="balon kami" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} style={{ originX: 0, originY: 1 }} transition={{ ...pegas, delay: 0.3 + i * 0.25 }}>{x}</motion.li>)}</ul></div></section>
        <Bagian judul="Barusan terjadi">
          <ul className="barusan">
            <AnimatePresence initial={false}>
              {langsung?.terbaru.slice(0, 6).map((k) => (
                <motion.li key={k.id} layout className={k.jenis === 'wa' ? 'wa' : ''} initial={{ opacity: 0, y: -30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={pegas}>
                  <span>{ceritakan(k)}</span><time dateTime={k.waktu}>{sejak(k.waktu)}</time>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {langsung && !langsung.terbaru.length && <p className="kosong">Belum ada yang mampir.</p>}
        </Bagian>
      </div>
    </>
  );
}

function IsiSitus({ s }: { s: Statistik }) {
  const { main: m } = s;
  return (
    <>
      <div className="dua">
        <Bagian judul="Produk yang dibaca" ket="Berapa kali tiap halaman produk dibuka.">
          <Batang gambar={(k) => <Avatar slug={k as Slug} />} isi={[...s.produk].sort((a, b) => b.lihat - a.lihat).map((p) => ({ kunci: p.slug, nama: cariProduk(p.slug)!.nama, n: p.lihat, catatan: `${angka(p.wa)} orang klik WhatsApp, dibaca ${lama(p.detik)}` }))} />
        </Bagian>
        <Bagian judul="Yang paling dipikirkan" ket="Topik yang dipilih pengunjung di chat beranda.">
          <Batang isi={[...s.topik].sort((a, b) => b.n - a.n).map((t) => ({ kunci: t.nama, nama: namaTopik[t.nama], n: t.n }))} />
          <dl className="fitur">
            <div><dt>Selesai kuis</dt><dd><Naik nilai={m.kuis} /></dd></div><div><dt>Pakai kalkulator</dt><dd><Naik nilai={m.hitung} /></dd></div><div><dt>Selesai main mitos</dt><dd><Naik nilai={m.mitos} /></dd></div>
          </dl>
          {m.mitos > 0 && <p className="ket">Rata-rata skor mitos {m.skor.toLocaleString('id-ID', { maximumFractionDigits: 1 })} dari 8.</p>}
        </Bagian>
      </div>
      <Bagian judul="Semua halaman" className="lebar-penuh">
        <div className="tabel utuh"><table><thead><tr><th>Halaman</th><th>Dibuka</th><th>Lama dibaca</th><th>Klik WhatsApp</th></tr></thead>
          <tbody>{s.halaman.map((h) => <tr key={h.halaman}><th>{namaHalaman(h.halaman)}</th><td>{angka(h.lihat)}</td><td>{lama(h.detik)}</td><td>{angka(h.wa)}</td></tr>)}</tbody></table></div>
        {!s.halaman.length && <p className="kosong">Belum ada data di rentang ini.</p>}
      </Bagian>
    </>
  );
}

function Pengunjung({ s }: { s: Statistik }) {
  return (
    <>
      <div className="dua">
        <Bagian judul="Datang dari mana" ket="Asal pengunjung, dan berapa yang lanjut ke WhatsApp."><Batang isi={s.sumber.map((x) => ({ kunci: x.nama, nama: x.nama, n: x.n, catatan: `${angka(x.wa)} klik WhatsApp (${persen(x.wa, x.n)})` }))} /></Bagian>
        <Bagian judul="Jam ramai" ket="Waktu Indonesia Barat. Sentuh kotaknya untuk melihat angkanya."><Padat padat={s.padat} /></Bagian>
      </div>
      <div className="dua">
        <Bagian judul="Kota" ket="Perkiraan dari jaringan internet, bisa meleset."><Batang isi={s.kota.map((x) => ({ kunci: x.nama, ...x }))} /></Bagian>
        <Bagian judul="Perangkat"><Alat isi={s.perangkat} /></Bagian>
      </div>
    </>
  );
}
