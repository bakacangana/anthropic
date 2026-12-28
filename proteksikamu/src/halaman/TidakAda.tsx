import { Oren } from '../komponen/Oren';
import { Tautan } from '../lib/pindah';
export const TidakAda = () => (
  <section className="sempit">
    <Oren suasana="lemas" className="oren-hilang" />
    <h1>Halaman ini tidak ada</h1>
    <p>Alamatnya mungkin salah ketik atau sudah berubah.</p>
    <Tautan className="tombol gelap" to="/">Kembali ke beranda</Tautan>
  </section>
);
