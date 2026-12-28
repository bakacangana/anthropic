import { useState } from 'react';
import { Link } from 'react-router-dom';
import { produk, type Produk, type Slug } from '../data/produk';
import { warna } from '../data/warna';

const BARIS: [string, (p: Produk) => string][] = [
  ['Jenis', (p) => p.jenis], ['Prinsip', (p) => p.prinsip], ['Usia masuk', (p) => p.banding.usia],
  ['Lama perlindungan', (p) => p.banding.masa], ['Lama membayar', (p) => p.banding.bayar], ['Bayar mulai', (p) => p.banding.minimum],
  ['Bila meninggal', (p) => p.banding.meninggal], ['Bila sakit kritis', (p) => p.banding.kritis],
  ['Uang kembali', (p) => p.banding.kembali], ['Perlu diperhatikan', (p) => p.banding.perhatikan],
];

export function Bandingkan() {
  const [pilih, setPilih] = useState<Slug[]>(['critical-plus', 'allisya-ci-hasanah']);
  const tampil = produk.filter((p) => pilih.includes(p.slug));
  const ubah = (s: Slug) => setPilih(pilih.includes(s) ? pilih.filter((x) => x !== s) : [...pilih, s]);

  return (
    <section className="lebar">
      <h1>Bandingkan produk</h1>
      <p>Pilih dua atau tiga produk. Produk ini menjawab kebutuhan yang berbeda, jadi yang termurah belum tentu yang paling cocok.</p>
      <fieldset className="pilih-produk">
        <legend>Produk yang dibandingkan</legend>
        {produk.map((p) => {
          const ada = pilih.includes(p.slug);
          return (
            <label key={p.slug} style={{ '--w': warna[p.slug].dasar, '--t': warna[p.slug].teks } as never}>
              <input type="checkbox" checked={ada} disabled={ada ? pilih.length <= 2 : pilih.length >= 3} onChange={() => ubah(p.slug)} />{p.nama}
            </label>
          );
        })}
      </fieldset>
      <div className="gulir" tabIndex={0} role="region" aria-label="Tabel perbandingan">
        <table style={{ '--n': tampil.length } as never}>
          <thead><tr><th scope="col">Hal</th>{tampil.map((p) => <th key={p.slug} scope="col" style={{ borderColor: warna[p.slug].dasar }}><Link to={`/produk/${p.slug}`}>{p.nama}</Link></th>)}</tr></thead>
          <tbody>{BARIS.map(([nama, isi]) => <tr key={nama}><th scope="row">{nama}</th>{tampil.map((p) => <td key={p.slug}>{isi(p)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="kecil">Ringkasan dari brosur dan RIPLAY Umum. Syarat lengkap ada di polis.</p>
    </section>
  );
}
