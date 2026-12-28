import { useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from 'motion/react';

/** Hujan yang benar-benar tertahan kubah payung ketika payung terbuka. Digambar dengan Two.js. */
export function Hujan({ kubah, teduh }: { kubah: RefObject<SVGGElement | null>; teduh: boolean }) {
  const wadah = useRef<HTMLDivElement>(null);
  const teduhKini = useRef(teduh);
  teduhKini.current = teduh;
  const diam = useReducedMotion();

  useEffect(() => {
    const el = wadah.current;
    if (!el) return;
    let batal = false;
    let bersih = () => {};

    import('two.js').then(({ default: Two }) => {
      if (batal) return;
      const two = new Two({ type: Two.Types.canvas, width: el.clientWidth, height: el.clientHeight }).appendTo(el);
      const jumlah = el.clientWidth < 700 ? 70 : 150;
      const acak = (a: number, b: number) => a + Math.random() * (b - a);

      const tetes = Array.from({ length: jumlah }, () => {
        const panjang = acak(10, 24);
        const g = two.makeLine(0, -panjang / 2, 0, panjang / 2);
        g.stroke = '#ffffff';
        g.linewidth = 1.6;
        g.cap = 'round';
        g.opacity = acak(0.25, 0.7);
        g.translation.set(acak(0, two.width), acak(0, two.height));
        return { g, laju: panjang * 0.045 };
      });
      const percik = Array.from({ length: 24 }, () => {
        const g = two.makeCircle(-20, -20, 2);
        g.noStroke();
        g.fill = '#ffffff';
        return { g, vx: 0, vy: 0, umur: 0 };
      });
      let giliran = 0;

      let d = { cx: 0, atas: 0, rx: 0, ry: 0 };
      const ukur = () => {
        const k = kubah.current?.getBoundingClientRect();
        const w = el.getBoundingClientRect();
        if (k) d = { cx: k.left - w.left + k.width / 2, atas: k.top - w.top, rx: k.width / 2, ry: k.height };
      };

      let hitung = 0;
      two.bind('update', (_: number, dt: number) => {
        if (hitung++ % 6 === 0) ukur();
        const t = Math.min(dt || 16, 40);
        for (const { g, laju } of tetes) {
          g.translation.y += laju * t;
          const { x, y } = g.translation;
          const dx = (x - d.cx) / d.rx;
          if (teduhKini.current && Math.abs(dx) < 1) {
            const batas = d.atas + d.ry * (1 - Math.sqrt(1 - dx * dx));
            if (y >= batas) {
              const p = percik[giliran++ % percik.length];
              if (y < batas + 40) {
                p.g.translation.set(x, batas);
                p.vx = dx * 0.12 + acak(-0.04, 0.04);
                p.vy = -0.12;
                p.umur = 360;
              }
              g.translation.set(acak(0, two.width), acak(-60, -10));
            }
          }
          if (y > two.height + 20) g.translation.set(acak(0, two.width), acak(-60, -10));
        }
        for (const p of percik) {
          p.umur = Math.max(0, p.umur - t);
          p.g.opacity = p.umur / 360;
          p.g.translation.x += p.vx * t;
          p.g.translation.y += p.vy * t;
          p.vy += 0.0006 * t;
        }
      });

      const sesuaikan = new ResizeObserver(() => {
        two.renderer.setSize(el.clientWidth, el.clientHeight);
        two.width = el.clientWidth;
        two.height = el.clientHeight;
        two.update();
      });
      sesuaikan.observe(el);
      const terlihat = new IntersectionObserver(([e]) => (e.isIntersecting && !diam ? two.play() : two.pause()));
      terlihat.observe(el);

      bersih = () => {
        sesuaikan.disconnect();
        terlihat.disconnect();
        two.pause();
        two.unbind('update');
        el.replaceChildren();
      };
    });
    return () => {
      batal = true;
      bersih();
    };
  }, [kubah, diam]);

  return <div ref={wadah} className="hujan" aria-hidden="true" />;
}
