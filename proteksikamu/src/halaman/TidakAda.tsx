import { Link } from 'react-router-dom';

export const TidakAda = () => (
  <section className="sempit">
    <h1>Halaman ini tidak ada</h1>
    <p>Alamatnya mungkin salah ketik atau sudah berubah.</p>
    <Link className="tombol gelap" to="/">Kembali ke beranda</Link>
  </section>
);
