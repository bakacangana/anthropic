import type { ReactNode } from 'react';
import { agen } from '../data/agen';
import { catat } from '../lib/catat';
import { tautanWa } from '../lib/whatsapp';

export function TombolWa({ pesan, children, className = 'tombol' }: { pesan: string; children: ReactNode; className?: string }) {
  const href = tautanWa(agen.whatsapp, pesan);
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" onClick={() => catat('wa')}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.500 1 2.700c.2.2 1.900 2.900 4.500 4 1.700.7 2.300.8 3.200.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.2-.3-.2-.500-.300Z" />
      </svg>
      <span>{children}</span>
    </a>
  );
}

export function Pilihan<T extends string | number>({ label, nilai, opsi, ubah }: {
  label: string; nilai: T; opsi: { nilai: T; teks: string }[]; ubah: (v: T) => void;
}) {
  return (
    <fieldset className="pilihan">
      <legend>{label}</legend>
      <div>
        {opsi.map((o) => (
          <label key={o.nilai} className={o.nilai === nilai ? 'aktif' : undefined}>
            <input type="radio" name={label} checked={o.nilai === nilai} onChange={() => ubah(o.nilai)} />
            {o.teks}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
