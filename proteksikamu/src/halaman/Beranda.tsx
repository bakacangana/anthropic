import { agen } from '../data/agen';
import { produk } from '../data/produk';
import { Avatar } from '../komponen/Gambar';
import { Obrolan } from '../komponen/Obrolan';
import { Tagihan } from '../komponen/Tagihan';
import { TombolWa } from '../komponen/Umum';
import { Tautan } from '../lib/pindah';

export function Beranda() {
  return (
    <>
      <section className="pembuka">
        <div className="pembuka-judul">
          <h1 className="loncat">{['Amit-amit', 'sih,', 'tapi', 'kalau', 'kejadian?'].map((k, i) => <span key={k}><span style={{ '--i': i } as never}>{k}</span>{' '}</span>)}</h1>
          <p>Asuransi dijelasin kayak lagi chat sama teman. Pilih balasannya, lihat ujungnya.</p>
          <p className="kecil">Situs pribadi agen asuransi, bukan situs resmi Allianz. Ceritanya hanya contoh.</p>
        </div>
        <Obrolan />
      </section>

      <Tagihan />

      <section className="inbox" id="produk" aria-labelledby="judul-produk">
        <div>
          <h2 id="judul-produk">Lima asuransi, lima urusan</h2>
          <p>Buka yang paling dekat dengan hidupmu. Nggak semua orang butuh kelimanya.</p>
        </div>
        <ul>
          {produk.map((p) => (
            <li key={p.slug}>
              <Tautan to={`/produk/${p.slug}`}>
                <Avatar slug={p.slug} />
                <span><strong>{p.untuk}</strong><span>{p.janji}</span><small>{p.nama}, {p.jenis.charAt(0).toLowerCase() + p.jenis.slice(1)}</small></span>
              </Tautan>
            </li>
          ))}
        </ul>
      </section>

      <section className="ajakan">
        <div>
          <h2>Masih bingung mulai dari mana?</h2>
          <p>Pilih satu. Semuanya gratis, dan jawabanmu nggak disimpan.</p>
        </div>
        <ul className="ajakan-pilih">
          <li><Tautan to="/hitung"><strong>Hitung daya tahan keluarga</strong><span>Kalau gajimu berhenti, cukup berapa lama?</span></Tautan></li>
          <li><Tautan to="/mitos"><strong>Main mitos atau fakta</strong><span>Delapan kartu, geser kiri atau kanan</span></Tautan></li>
          <li><Tautan to="/kuis"><strong>Isi kuis singkat</strong><span>Lima pertanyaan, lalu lihat yang cocok</span></Tautan></li>
        </ul>
      </section>

      <section className="agen" id="agen" aria-labelledby="judul-agen">
        {agen.foto && <img src={agen.foto} alt={agen.nama} width="320" height="400" loading="lazy" />}
        <div>
          <h2 id="judul-agen">{agen.nama ? `Halo, aku ${agen.nama}` : 'Lanjut ngobrol sama agennya'}</h2>
          <p>{agen.perkenalan || 'Ceritain kondisimu. Aku bantu baca dokumennya, hitung kebutuhannya, dan bilang terus terang kalau ada produk yang nggak cocok.'}</p>
          {(agen.lisensi || agen.kota) && <p className="kecil">{[agen.lisensi && `Nomor lisensi ${agen.lisensi}`, agen.kota].filter(Boolean).join(', ')}</p>}
          <TombolWa pesan="Halo, saya dari proteksikamu.id dan ingin konsultasi.">Mulai konsultasi di WhatsApp</TombolWa>
        </div>
        <div className="siapkan">
          <h3>Siapin ini dulu biar cepat</h3>
          <ul>
            <li>Umur dan pekerjaan semua yang mau dilindungi</li>
            <li>Asuransi yang sudah ada, termasuk BPJS dan dari kantor</li>
            <li>Anggaran bulanan yang nggak mengganggu kebutuhan pokok</li>
          </ul>
        </div>
      </section>
    </>
  );
}
