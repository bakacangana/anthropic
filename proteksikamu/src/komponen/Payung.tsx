import { motion } from 'motion/react';
import type { Ref } from 'react';
import { produk, type Slug } from '../data/produk';
import { warna } from '../data/warna';

const TEPI = [20, 92, 164, 236, 308, 380];
const juringSamping = TEPI.slice(0, -1).map((x, i) => {
  const y = TEPI[i + 1];
  const rx = Math.abs(x - 200), ry = Math.abs(y - 200);
  return `M200 30 A${rx} 160 0 0 ${x < 200 ? 0 : 1} ${x} 190 Q${(x + y) / 2} 166 ${y} 190 A${ry} 160 0 0 ${y < 200 ? 1 : 0} 200 30Z`;
});

/** Kubah payung dari samping, digambar di ruang 400 x 200. Tertutup = ramping, terbuka = lebar. */
export function Kubah({ buka, dasar, tua, acuan }: { buka: boolean; dasar: string; tua: string; acuan?: Ref<SVGGElement> }) {
  return (
    <motion.g
      initial={false}
      animate={{ scaleX: buka ? 1 : 0.13, scaleY: buka ? 1 : 1.12 }}
      transition={{ type: 'spring', stiffness: 170, damping: 15 }}
      style={{ originX: 0.5, originY: 0 }}
    >
      <g ref={acuan}>
        {juringSamping.map((d, i) => (
          <path key={d} d={d} style={{ fill: i % 2 ? tua : dasar, transition: 'fill .4s' }} />
        ))}
        {[56, 128, 200, 272, 344].map((x, i) => (
          <circle key={x} cx={200 + (x - 200) * 0.86} cy={[142, 118, 110, 118, 142][i]} r="7" fill="#fff" opacity=".85" />
        ))}
      </g>
    </motion.g>
  );
}

const titik = (derajat: number, r: number) => {
  const a = ((derajat - 90) * Math.PI) / 180;
  return [100 + r * Math.cos(a), 100 + r * Math.sin(a)].map((n) => n.toFixed(2)).join(' ');
};

/** Payung dilihat dari atas. Lima juring, satu untuk setiap produk. Juring aktif berputar ke atas. */
export function PayungAtas({ aktif, pilih, className }: { aktif: Slug; pilih?: (s: Slug) => void; className?: string }) {
  const i = produk.findIndex((p) => p.slug === aktif);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <motion.g
        initial={false}
        animate={{ rotate: -72 * i }}
        transition={{ type: 'spring', stiffness: 60, damping: 13 }}
        style={{ transformBox: 'view-box', transformOrigin: '100px 100px' } as never}
      >
        {produk.map((p, k) => {
          const w = warna[p.slug];
          const m = k * 72;
          const terpilih = p.slug === aktif;
          return (
            <g key={p.slug} onMouseEnter={() => pilih?.(p.slug)} onClick={() => pilih?.(p.slug)}
              style={{ opacity: terpilih ? 1 : 0.55, transition: 'opacity .3s' }}>
              <path d={`M100 100 L${titik(m - 36, 98)} Q${titik(m - 18, 90)} ${titik(m, 98)}Z`} fill={w.dasar} />
              <path d={`M100 100 L${titik(m, 98)} Q${titik(m + 18, 90)} ${titik(m + 36, 98)}Z`} fill={w.tua} />
              {[-24, -8, 8, 24].map((d) => {
                const [cx, cy] = titik(m + d, 76).split(' ');
                return <circle key={d} cx={cx} cy={cy} r="3.2" fill="#fff" opacity=".85" />;
              })}
              <circle cx={titik(m, 52).split(' ')[0]} cy={titik(m, 52).split(' ')[1]} r="4.5" fill="#fff" opacity=".85" />
            </g>
          );
        })}
        <circle cx="100" cy="100" r="6" fill="#12303A" />
      </motion.g>
    </svg>
  );
}

export function Lambang() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
      <path d="M20 5A16 16 0 0 0 4 21q4-3.6 8 0 4-3.6 8 0 4-3.6 8 0 4-3.6 8 0A16 16 0 0 0 20 5Z" fill="#B8264F" />
      <path d="M20 5a8 16 0 0 0-8 16q4-3.6 8 0 4-3.6 8 0A8 16 0 0 0 20 5Z" fill="#F4B52E" />
      <path d="M20 21v11a3.5 3.5 0 0 0 7 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
