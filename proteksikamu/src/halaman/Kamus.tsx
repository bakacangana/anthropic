import { useState } from 'react';
import { kamus } from '../data/kamus';

export function Kamus() {
  const [cari, setCari] = useState('');
  const k = cari.trim().toLowerCase();
  const hasil = kamus.filter((x) => `${x.istilah} ${x.arti}`.toLowerCase().includes(k));
  return (
    <section className="sempit kamus">
      <h1>Kamus asuransi</h1>
      <p>Istilah yang sering muncul di polis, dijelaskan dengan bahasa sehari-hari.</p>
      <label className="cari">Cari istilah<input type="search" value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Misalnya: masa tunggu" /></label>
      <p className="kecil" role="status">{hasil.length ? `${hasil.length} istilah` : 'Tidak ada istilah yang cocok. Coba kata yang lebih pendek.'}</p>
      <dl className="daftar">{hasil.map((x) => <div key={x.istilah}><dt>{x.istilah}</dt><dd>{x.arti}</dd></div>)}</dl>
    </section>
  );
}
