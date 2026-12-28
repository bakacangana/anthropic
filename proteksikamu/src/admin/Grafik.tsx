import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { animate, motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Oren, type Suasana } from '../komponen/Oren';
import { angka, HARI, persen, tanggal, type Hari, type Statistik, type Titik } from './data';

export const pegas = { type: 'spring', stiffness: 130, damping: 20 } as const;

/** Angka yang menghitung sampai nilainya. Pembaca layar langsung mendapat nilai akhir. */
export function Naik({ nilai, tulis = angka }: { nilai: number; tulis?: (n: number) => string }) {
  const s = useSpring(0, { stiffness: 70, damping: 18 });
  const teks = useTransform(s, (n) => tulis(Math.max(0, n)));
  const diam = useReducedMotion();
  useEffect(() => { if (diam) s.jump(nilai); else s.set(nilai); }, [nilai, s, diam]);
  return <><motion.span aria-hidden="true">{teks}</motion.span><span className="sr">{tulis(nilai)}</span></>;
}

function useLebar() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const o = new ResizeObserver(([e]) => setW(e.contentRect.width));
    o.observe(ref.current!);
    return () => o.disconnect();
  }, []);
  return [ref, w] as const;
}

/** Nilai lama mengalir ke nilai baru. Kalau jumlah titiknya berubah, ombak tumbuh dari dasar. */
function useMengalir(tuju: number[]) {
  const [v, setV] = useState(() => tuju.map(() => 0));
  const kini = useRef(v);
  const diam = useReducedMotion();
  const kunci = tuju.join();
  useLayoutEffect(() => {
    const dari = kini.current.length === tuju.length ? kini.current : tuju.map(() => 0);
    const pasang = (x: number[]) => { kini.current = x; setV(x); };
    if (diam) { pasang(tuju); return; }
    pasang(dari);
    const a = animate(0, 1, { duration: 1.1, ease: [0.2, 0.9, 0.3, 1], onUpdate: (p) => pasang(tuju.map((t, i) => dari[i] + (t - dari[i]) * p)) });
    return () => a.stop();
  }, [kunci, diam]);
  return v.length === tuju.length ? v : tuju.map(() => 0);
}

/** Garis halus yang tidak pernah melewati nilai aslinya. */
function halus(p: [number, number][]) {
  if (p.length < 2) return p.length ? `M${p[0]}h.01` : '';
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length; i++) { const [x0, y0] = p[i - 1], [x1, y1] = p[i], t = (x0 + x1) / 2; d += `C${t} ${y0} ${t} ${y1} ${x1} ${y1}`; }
  return d;
}
const bulat = (n: number) => { const p = 10 ** Math.floor(Math.log10(n)); return [1, 1.5, 2, 3, 4, 6, 8, 10].map((k) => k * p).find((k) => k >= n)!; };

/** Grafik utama. Oren berdiri di atas ombak pengunjung dan melompat ke hari yang ditunjuk. */
export function Ombak({ deret, hari, suasana }: { deret: Titik[]; hari: Hari; suasana: Suasana }) {
  const [ref, w] = useLebar();
  const [tunjuk, setTunjuk] = useState<number | null>(null);
  const [loncat, setLoncat] = useState(false);
  const id = useId();
  const sempit = w < 620;
  const T = sempit ? 320 : 410, atas = 104, bawah = 34, kiri = 40, kanan = sempit ? 16 : 40;
  const maks = bulat(Math.max(4, ...deret.map((x) => x.pengunjung)));
  const a = useMengalir(deret.map((x) => x.pengunjung)), b = useMengalir(deret.map((x) => x.wa));
  const x = (i: number) => kiri + (deret.length < 2 ? 0.5 : i / (deret.length - 1)) * (w - kiri - kanan);
  const y = (n: number) => T - bawah - (n / maks) * (T - atas - bawah);
  const ke = Math.min(tunjuk ?? deret.length - 1, deret.length - 1);
  const titik = deret[ke];
  const pa = halus(a.map((n, i) => [x(i), y(n)])), pb = halus(b.map((n, i) => [x(i), y(n)]));
  useEffect(() => { setTunjuk(null); }, [hari]);
  useEffect(() => {
    if (tunjuk === null) return;
    setLoncat(true);
    const t = setTimeout(() => setLoncat(false), 450);
    return () => clearTimeout(t);
  }, [tunjuk]);

  const cari = (e: PointerEvent<SVGSVGElement>) => {
    const k = e.currentTarget.getBoundingClientRect();
    setTunjuk(Math.max(0, Math.min(deret.length - 1, Math.round(((e.clientX - k.left - kiri) / (w - kiri - kanan)) * (deret.length - 1)))));
  };
  const tombol = (e: KeyboardEvent) => {
    const g = { ArrowLeft: ke - 1, ArrowRight: ke + 1, Home: 0, End: deret.length - 1 }[e.key];
    if (g === undefined) return;
    e.preventDefault();
    setTunjuk(Math.max(0, Math.min(deret.length - 1, g)));
  };
  const jarak = Math.max(1, Math.ceil(deret.length / (sempit ? 3 : 8)));
  const oren = sempit ? 72 : 96, balon = sempit ? 174 : 210;
  // Di layar sempit, balon naik ke atas Oren bila kiri dan kanannya sama-sama tidak cukup.

  const kananPenuh = x(ke) + oren / 2 + balon + 8 > w;
  const terjepit = kananPenuh && x(ke) - oren / 2 - balon < -12;
  return (
    <div className="ombak" ref={ref} style={{ height: T }}>
      {w > 0 && (
        <>
          <svg width={w} height={T} role="slider" tabIndex={0} aria-label="Pengunjung dan klik WhatsApp. Gunakan panah kiri dan kanan." aria-valuemin={0} aria-valuemax={deret.length - 1} aria-valuenow={ke}
            aria-valuetext={`${tanggal(titik.t, hari)}: ${titik.pengunjung} pengunjung, ${titik.wa} klik WhatsApp`}
            onPointerMove={cari} onPointerDown={cari} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setTunjuk(null); }} onKeyDown={tombol} onBlur={() => setTunjuk(null)}>
            <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a3fd6" stopOpacity="0.42" /><stop offset="1" stopColor="#6a3fd6" stopOpacity="0.04" /></linearGradient></defs>
            {[0, 0.5, 1].map((p) => <g key={p}><line x1={kiri} x2={w - kanan} y1={y(maks * p)} y2={y(maks * p)} className="kisi" /><text x={kiri - 10} y={y(maks * p) + 5} textAnchor="end">{angka(maks * p)}</text></g>)}
            <path d={`${pa}L${x(deret.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`} fill={`url(#${id})`} />
            <path d={pa} className="garis-a" /><path d={pb} className="garis-b" />
            <line x1={x(ke)} x2={x(ke)} y1={y(a[ke])} y2={y(0)} className="tunjuk" />
            <circle cx={x(ke)} cy={y(a[ke])} r="7" className="bulat a" /><circle cx={x(ke)} cy={y(b[ke])} r="6" className="bulat b" />
            {deret.map((t, i) => ((deret.length - 1 - i) % jarak === 0 ? <text key={t.t} x={x(i)} y={T - 8} textAnchor={i === deret.length - 1 && !sempit ? 'middle' : i === deret.length - 1 ? 'end' : i === 0 ? 'start' : 'middle'}>{tanggal(t.t, hari, false)}</text> : null))}
          </svg>
          <motion.div className="ombak-oren" initial={false} animate={{ x: x(ke) - oren / 2 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }} style={{ width: oren, top: y(a[ke]) - oren * 0.95 }}>
            <Oren suasana={loncat ? 'senang' : suasana} />
          </motion.div>
          <motion.div className="ombak-balon balon kami" aria-hidden="true" initial={false} animate={{ x: terjepit ? w - balon : kananPenuh ? Math.max(-8, x(ke) - oren / 2 - balon - 4) : x(ke) + oren / 2 + 4 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} style={{ width: balon, top: Math.max(terjepit ? -40 : 0, y(a[ke]) - oren - (terjepit ? 78 : sempit ? 8 : 0)) }}>
            <span>{tunjuk === null ? (hari === 1 ? 'Jam ini' : 'Hari ini') : tanggal(titik.t, hari)}</span>
            <p><i className="kunci a" /><strong>{angka(titik.pengunjung)}</strong> pengunjung</p>
            <p><i className="kunci b" /><strong>{angka(titik.wa)}</strong> klik WhatsApp</p>
          </motion.div>
        </>
      )}
    </div>
  );
}

export function Percikan({ nilai, warna }: { nilai: number[]; warna: string }) {
  const m = Math.max(1, ...nilai);
  const d = halus(nilai.map((n, i) => [(i / Math.max(1, nilai.length - 1)) * 116 + 2, 34 - (n / m) * 30]));
  return <svg viewBox="0 0 120 38" className="percikan" aria-hidden="true"><motion.path key={nilai.length} d={d} fill="none" stroke={warna} strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.3 }} /></svg>;
}

const TAHAP = ['#b49af3', '#9471e8', '#6a3fd6', '#45239c'];
/** Aliran pengunjung yang menyempit dari datang sampai menekan WhatsApp. */
export function Corong({ c }: { c: Statistik['corong'] }) {
  const t = [['Mampir', c.datang], ['Mulai mendalami', c.produk], ['Betah', c.aktif], ['Klik WhatsApp', c.wa]] as const;
  const v = useMengalir(t.map((x) => (c.datang ? Math.max(0.035, x[1] / c.datang) : 0.035)));
  const s = (i: number) => (v[Math.min(i, 3)] * 150) / 2;
  return (
    <div className="corong">
      <ol>{t.map(([nama, n], i) => <li key={nama}><span>{nama}</span><strong><Naik nilai={n} /></strong><small>{i ? `${persen(n, c.datang)} dari yang mampir` : 'pengunjung'}</small></li>)}</ol>
      <svg viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
        {TAHAP.map((w, i) => { const x0 = i * 100 + (i ? 1 : 0), x1 = x0 + (i ? 99 : 100), a = s(i), b = i === 3 ? s(3) : s(i + 1); return <path key={w} fill={w} d={`M${x0} ${80 - a}C${x0 + 60} ${80 - a} ${x0 + 40} ${80 - b} ${x1} ${80 - b}V${80 + b}C${x0 + 40} ${80 + b} ${x0 + 60} ${80 + a} ${x0} ${80 + a}Z`} />; })}
        <g className="gelembung">{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx="-10" cy={80 + (i % 3 - 1) * 5} rx="3" ry="4.5" style={{ animationDelay: `${i * -1.1}s` }} />)}</g>
      </svg>
    </div>
  );
}

/** Batang berurutan. Nilainya selalu tertulis, jadi tidak ada yang hanya bisa dilihat lewat kursor. */
export function Batang({ isi, warna = '#6a3fd6', gambar }: { isi: { kunci: string; nama: string; n: number; catatan?: string }[]; warna?: string; gambar?: (kunci: string) => ReactNode }) {
  const m = Math.max(1, ...isi.map((x) => x.n));
  if (!isi.length) return <p className="kosong">Belum ada data di rentang ini.</p>;
  return (
    <ul className={gambar ? 'batang bergambar' : 'batang'}>
      {isi.map((x, i) => (
        <motion.li key={x.kunci} layout transition={pegas}>
          {gambar?.(x.kunci)}
          <div className="batang-isi">
            <span className="batang-nama">{x.nama}</span><strong><Naik nilai={x.n} /></strong>
            <i><motion.b style={{ background: warna, originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: x.n / m }} transition={{ ...pegas, delay: i * 0.05 }} /></i>
            {x.catatan && <small>{x.catatan}</small>}
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

const RAMP = ['#f1ebff', '#d6c6fb', '#b49af3', '#8a63e2', '#6233cc', '#3b1c8c'];
export function Padat({ padat }: { padat: Statistik['padat'] }) {
  const kotak = useMemo(() => HARI.map((_, h) => Array.from({ length: 12 }, (_, j) => padat.filter((x) => x.hari === h + 1 && Math.floor(x.jam / 2) === j).reduce((a, x) => a + x.n, 0))), [padat]);
  const m = Math.max(...kotak.flat());
  const [pilih, setPilih] = useState<[number, number] | null>(null);
  const jam = (j: number) => `${j * 2}.00`;
  const p = pilih ?? (m ? kotak.flatMap((b, h) => b.map((n, j) => [h, j, n] as const)).sort((a, b) => b[2] - a[2])[0] : null);
  return (
    <div className="padat">
      <p role="status">{p ? <><strong>{HARI[p[0]]}, {jam(p[1])} sampai {jam(p[1] + 1)}</strong> {angka(kotak[p[0]][p[1]])} pengunjung{!pilih && ', paling ramai'}</> : 'Belum ada data di rentang ini.'}</p>
      <div className="padat-kisi" onPointerLeave={() => setPilih(null)}>
        <span />{Array.from({ length: 12 }, (_, j) => <span key={j} className="padat-jam">{j % 3 === 0 ? jam(j) : ''}</span>)}
        {kotak.map((b, h) => [
          <span key={`h${h}`} className="padat-hari">{HARI[h].slice(0, 3)}</span>,
          ...b.map((n, j) => <button key={`${h}-${j}`} type="button" tabIndex={-1} aria-label={`${HARI[h]} ${jam(j)}: ${n}`} style={{ background: RAMP[m && n ? Math.ceil((n / m) * 5) : 0], '--d': `${(h + j) * 28}ms` } as CSSProperties} onPointerEnter={() => setPilih([h, j])} onClick={() => setPilih([h, j])} />),
        ])}
      </div>
      <p className="padat-kunci"><span>Sepi</span>{RAMP.map((r) => <i key={r} style={{ background: r }} />)}<span>Ramai</span></p>
    </div>
  );
}

const ALAT: Record<string, string> = { HP: '#6a3fd6', Laptop: '#d9480f', Tablet: '#0f8a5f' };
export function Alat({ isi }: { isi: Statistik['perangkat'] }) {
  const j = isi.reduce((a, x) => a + x.n, 0);
  if (!j) return <p className="kosong">Belum ada data di rentang ini.</p>;
  return (
    <div className="alat">
      <div aria-hidden="true">{isi.map((x) => <motion.i key={x.nama} style={{ background: ALAT[x.nama] }} initial={{ flexGrow: 0.001 }} animate={{ flexGrow: x.n / j }} transition={pegas} />)}</div>
      <ul>{isi.map((x) => <li key={x.nama}><i style={{ background: ALAT[x.nama] }} /><span>{x.nama}</span><strong>{persen(x.n, j)}</strong></li>)}</ul>
    </div>
  );
}
