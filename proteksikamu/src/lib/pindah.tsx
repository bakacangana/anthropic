import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate, type LinkProps } from 'react-router-dom';

let halamanSiap: (() => void) | null = null;

/** Dipanggil App setelah halaman baru terpasang, supaya peramban boleh memotret tampilan barunya. */
export const tandaiSiap = () => { halamanSiap?.(); halamanSiap = null; };

/** Tautan dalam situs. Bila berisi foto profil produk, foto itu terbang ke halaman berikutnya. */
export function Tautan({ onClick, ...sisa }: LinkProps & { to: string }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const klik = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const biasa = e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    if (e.defaultPrevented || biasa || !document.startViewTransition || sisa.to.split('#')[0] === pathname
      || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    const foto = e.currentTarget.querySelector<SVGElement>('.avatar');
    if (foto) {
      document.querySelectorAll<SVGElement>('.avatar').forEach((x) => { x.style.viewTransitionName = 'none'; });
      foto.style.viewTransitionName = 'foto-produk';
    }
    const gerak = document.startViewTransition(() => new Promise<void>((ok) => {
      halamanSiap = ok;
      setTimeout(ok, 600);
      navigate(sisa.to);
    }));
    gerak.ready.catch(() => {});
    gerak.finished.catch(() => {});
  };
  return <Link {...sisa} onClick={klik} />;
}
