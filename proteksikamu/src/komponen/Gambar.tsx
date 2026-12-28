import type { ReactNode } from 'react';
import type { Slug } from '../data/produk';
import { warna } from '../data/warna';

const TINTA = '#20124d';

export function Lambang() {
  return (
    <svg viewBox="0 0 44 44" width="36" height="36" className="lambang" aria-hidden="true">
      <path d="M22 3a19 18 0 1 1-9 34L4 40l2.500-9A18 18 0 0 1 22 3Z" fill="#ffe14d" stroke={TINTA} strokeWidth="3" strokeLinejoin="round" />
      <g className="kedip"><circle cx="16" cy="18" r="2.800" fill={TINTA} /><circle cx="28" cy="18" r="2.800" fill={TINTA} /></g>
      <path d="M14 25q8 8 16 0" fill="none" stroke={TINTA} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const GAMBAR: Record<Slug, ReactNode> = {
  'preferred-medical': <path d="M24 14h16v10h10v16H40v10H24V40H14V24h10z" />,
  'critical-plus': <path d="M32 52C14 40 10 31 13 23c4-9 15-8 19 1 4-9 15-10 19-1 3 8-1 17-19 29z" />,
  'smartlink-protection-life': <path d="M10 32 32 13l22 19h-6v19H16V32z" />,
  'future-income': <><circle cx="32" cy="32" r="20" /><path d="M32 22v20M26 27h9a4 4 0 0 1 0 8h-9" fill="none" /></>,
  'allisya-ci-hasanah': <path d="M38 12a20 20 0 1 0 14 30 17 17 0 0 1-14-30z" />,
};

/** Foto profil produk, seperti di daftar chat. */
export const Avatar = ({ slug }: { slug: Slug }) => (
  <svg className="avatar" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill={warna[slug].dasar} stroke={TINTA} strokeWidth="3" />
    <g transform="translate(32 32) scale(.78) translate(-32 -32)" fill="#fffdf5" stroke={TINTA} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">{GAMBAR[slug]}</g>
  </svg>
);
