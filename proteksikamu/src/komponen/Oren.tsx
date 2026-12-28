import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export type Suasana = 'biasa' | 'sapa' | 'tenang' | 'kaget' | 'lemas' | 'senang' | 'salah';

const T = '#20124d', O = '#ff8a3d', LORENG = '#d9561a', KRIM = '#fff3df';
const garis = { stroke: T, strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const kosong = { ...garis, fill: 'none' } as const;

const LENGAN: Partial<Record<Suasana, string>> = {
  sapa: 'M118 298C80 290 58 262 50 226',
  senang: 'M118 298C80 290 58 262 50 226',
  salah: 'M112 304C28 290 16 176 116 120',
};
const ALIS: Partial<Record<Suasana, string>> = {
  biasa: 'M118 124l40 10M282 124l-40 10', sapa: 'M118 124l40 10M282 124l-40 10',
  kaget: 'M120 108q26-16 46-4M280 108q-26-16-46-4',
  lemas: 'M120 132l38-14M280 132l-38-14', tenang: 'M126 124q18-8 36 0M274 124q-18-8-36 0',
};
const MULUT: Partial<Record<Suasana, string>> = { lemas: 'M178 214q22-18 44 0', salah: 'M176 208q12-10 24 0t24 0' };
const LONCAT = {
  biasa: { y: 0, scaleX: 1, scaleY: 1 }, sapa: { y: 0, scaleX: 1, scaleY: 1 }, tenang: { y: 0, scaleX: 1, scaleY: 1 },
  kaget: { y: [0, -48, 0], scaleX: 1, scaleY: [1, 1.06, 1] }, senang: { y: [0, -40, 0, -22, 0], scaleX: 1, scaleY: 1 },
  salah: { y: 0, scaleX: 1, scaleY: 1 }, lemas: { y: 0, scaleX: 1.06, scaleY: 0.88 },
};

/** Oren hanya hiasan. Semua yang ia "rasakan" juga tertulis di halaman. */
export function Oren({ suasana = 'biasa', className = '' }: { suasana?: Suasana; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const bola = useRef<SVGGElement>(null);
  const melek = suasana !== 'senang' && suasana !== 'salah';

  useEffect(() => {
    if (!melek || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const lirik = (e: PointerEvent) => {
      const k = svg.current?.getBoundingClientRect();
      if (!k || !bola.current) return;
      const dx = e.clientX - (k.left + k.width / 2), dy = e.clientY - (k.top + k.height * 0.38);
      const j = Math.hypot(dx, dy) || 1, r = Math.min(10, j / 14);
      bola.current.style.transform = `translate(${(dx / j) * r}px, ${(dy / j) * r}px)`;
    };
    window.addEventListener('pointermove', lirik, { passive: true });
    return () => window.removeEventListener('pointermove', lirik);
  }, [melek]);

  const telinga = suasana === 'lemas' || suasana === 'salah' ? 34 : 0;
  const besar = suasana === 'kaget' ? 32 : 25, pupil = suasana === 'kaget' ? 8 : 13;
  return (
    <svg ref={svg} viewBox="0 10 400 380" className={`oren ${className}`} aria-hidden="true">
      <g className="oren-ekor">
        <path {...kosong} strokeWidth="40" d="M280 350C375 350 385 270 345 232" />
        <path d="M280 350C375 350 385 270 345 232" fill="none" stroke={O} strokeWidth="26" strokeLinecap="round" />
        <path d="M362 292l-24-8M366 262l-24 6" stroke={LORENG} strokeWidth="9" strokeLinecap="round" />
      </g>
      <motion.g initial={false} animate={LONCAT[suasana]} transition={{ duration: 0.55 }} style={{ originX: 0.5, originY: 1 }}>
        <path {...garis} fill={O} d="M112 380C96 290 130 220 200 220s104 70 88 160z" />
        <path fill={KRIM} d="M152 376c-8-70 14-112 48-112s56 42 48 112z" />
        <path {...garis} fill={KRIM} d="M128 382a30 22 0 0 1 60 0zM212 382a30 22 0 0 1 60 0z" />
        <g className="oren-telinga" style={{ transform: `rotate(${-telinga}deg)`, transformOrigin: '118px 104px' }}><path {...garis} fill={O} d="M82 130 78 32 158 78z" /><path fill="#ffa6d3" d="M96 96 94 58 126 78z" /></g>
        <g className="oren-telinga" style={{ transform: `rotate(${telinga}deg)`, transformOrigin: '282px 104px' }}><path {...garis} fill={O} d="M318 130 322 32 242 78z" /><path fill="#ffa6d3" d="M304 96 306 58 274 78z" /></g>
        <path {...garis} fill={O} d="M200 66c84 0 134 42 134 98s-54 92-134 92S66 220 66 164 116 66 200 66z" />
        <path d="M200 70v34M172 74l5 24M228 74l-5 24M72 150l28 6M72 180l28-2M328 150l-28 6M328 180l-28-2" stroke={LORENG} strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="200" cy="204" rx="52" ry="36" fill={KRIM} />
        {melek ? (
          <g className="oren-kedip">
            <circle cx="146" cy="158" r={besar} fill="#fff" {...garis} /><circle cx="254" cy="158" r={besar} fill="#fff" {...garis} />
            <g ref={bola}><circle cx="148" cy="159" r={pupil} fill={T} /><circle cx="252" cy="159" r={pupil} fill={T} /><circle cx="152" cy="154" r="4" fill="#fff" /><circle cx="256" cy="154" r="4" fill="#fff" /></g>
          </g>
        ) : <path {...kosong} strokeWidth="9" d={suasana === 'senang' ? 'M122 164q24-30 48 0M230 164q24-30 48 0' : 'M126 142l36 17-36 17M274 142l-36 17 36 17'} />}
        {ALIS[suasana] && <path {...kosong} d={ALIS[suasana]} />}
        <path {...garis} strokeWidth="4" fill={T} d="M190 186h20l-10 11z" />
        {suasana === 'kaget' ? <ellipse cx="200" cy="218" rx="12" ry="15" fill="#ff5a36" {...garis} />
          : suasana === 'senang' ? <path {...garis} fill="#ff5a36" d="M174 204h52c0 38-52 38-52 0z" />
          : <path {...kosong} d={MULUT[suasana] ?? 'M200 198c0 16-24 18-28 6M200 198c0 16 24 18 28 6'} />}
        {LENGAN[suasana] && (
          <g className={suasana === 'salah' ? undefined : 'oren-lambai'}>
            <path {...kosong} strokeWidth="46" d={LENGAN[suasana]} /><path d={LENGAN[suasana]} fill="none" stroke={O} strokeWidth="32" strokeLinecap="round" />
            <circle cx={suasana === 'salah' ? 118 : 50} cy={suasana === 'salah' ? 119 : 224} r="13" fill={KRIM} />
          </g>
        )}
      </motion.g>
    </svg>
  );
}

const CELOTEH = ['Kucing katanya punya sembilan nyawa. Kamu cuma satu.', 'Miaw. Aku nekat, kamu jangan.', 'Pilih satu pertanyaan di HP-nya. Aku temenin.'];

/** Oren di beranda. Bicara sekali setelah chat pembuka selesai, lalu tiap kali disentuh. */
export function OrenBicara({ suasana }: { suasana: Suasana }) {
  const [ke, setKe] = useState(-1);
  const [bicara, setBicara] = useState(false);
  useEffect(() => {
    if (!matchMedia('(min-width: 861px)').matches) return;
    const t = setTimeout(() => { setKe((k) => Math.max(k, 0)); setBicara(true); }, 3400);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!bicara) return;
    const t = setTimeout(() => setBicara(false), 5500);
    return () => clearTimeout(t);
  }, [bicara, ke]);
  // Saat obrolan berat dibuka, Oren berhenti berceloteh.
  useEffect(() => { if (suasana === 'tenang') setBicara(false); }, [suasana]);
  return (
    <div className="oren-duduk">
      <button type="button" aria-label="Sapa Oren si kucing" onClick={() => { setKe((ke + 1) % CELOTEH.length); setBicara(true); }}>
        <Oren suasana={bicara ? 'sapa' : suasana} />
      </button>
      <div role="status">
        <AnimatePresence>
          {bicara && <motion.p key={ke} className="balon" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.7, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 24 }}>{CELOTEH[ke]}</motion.p>}
        </AnimatePresence>
      </div>
    </div>
  );
}
