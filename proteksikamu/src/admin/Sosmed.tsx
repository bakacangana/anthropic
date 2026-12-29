import { useEffect, useState, type FormEvent } from 'react';
import { SOSMED, rapikan, rapikanSemua, type DaftarSosmed } from '../../server/sosmed-aturan.js';
import { Lambang } from '../komponen/Gambar';
import { IkonSosmed, LogoSosmed } from '../komponen/Sosmed';
import type { Ambil } from './data';

const tanpaHttps = (u: string) => decodeURI(u).replace(/^https:\/\/(www\.)?/, '');

/** Isian disimpan di induk (`draf`), jadi tidak hilang saat pindah layar. */
export function Sosmed({ ambil, contoh, draf, setDraf }: { ambil: Ambil; contoh: boolean; draf: DaftarSosmed | null; setDraf: (d: DaftarSosmed) => void }) {
  const [tersimpan, setTersimpan] = useState<DaftarSosmed | null>(null);
  const [periksa, setPeriksa] = useState<DaftarSosmed>({});
  const [kabar, setKabar] = useState('');
  const [galat, setGalat] = useState('');
  const [sibuk, setSibuk] = useState(false);

  const muat = () => { setGalat(''); ambil.sosmed().then((x) => { setTersimpan(x); if (!draf) setDraf(x); }, (e: Error) => setGalat(e.message)); };
  useEffect(muat, []);

  if (!tersimpan || !draf) return <p role="status">{galat || 'Mengambil tautan yang tersimpan.'} {galat && <button type="button" className="tautan" onClick={muat}>Coba lagi</button>}</p>;

  const { sosmed: rapi, galat: salah } = rapikanSemua(draf);
  const berubah = SOSMED.some(({ kunci }) => (salah[kunci] ? true : (rapi[kunci] ?? '') !== (tersimpan[kunci] ?? '')));

  const simpan = async (e: FormEvent) => {
    e.preventDefault();
    setKabar(''); setGalat('');
    if (Object.keys(salah).length) {
      setPeriksa(salah);
      document.getElementById(`sosmed-${SOSMED.find(({ kunci }) => salah[kunci])!.kunci}`)?.focus();
      return setGalat('Ada tautan yang belum benar.');
    }
    setSibuk(true);
    try {
      const baru = await ambil.simpanSosmed(rapi);
      setTersimpan(baru); setDraf(baru); setPeriksa({});
      setKabar(contoh ? 'Tersimpan di demo ini saja.' : 'Tersimpan. Footer situs sudah berubah.');
    } catch (x) { setGalat((x as Error).message); } finally { setSibuk(false); }
  };

  return (
    <div className="sosmed-adm">
      <form onSubmit={simpan} noValidate>
        <h1>Media sosial di footer</h1>
        <p className="ket">Tulis username atau tempel tautan profil. Yang kosong tidak ditampilkan.</p>
        {SOSMED.map(({ kunci, nama }) => {
          const h = rapikan(kunci, draf[kunci]);
          const g = periksa[kunci] && h.galat;
          return (
            <div key={kunci} className={`sosmed-baris ${h.url ? 'isi' : ''}`}>
              <label htmlFor={`sosmed-${kunci}`}>{nama}</label>
              <i><LogoSosmed kunci={kunci} /></i>
              <input id={`sosmed-${kunci}`} value={draf[kunci] ?? ''} placeholder="@username atau tautan" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" aria-invalid={Boolean(g)} aria-describedby={`sosmed-${kunci}-ket`} disabled={sibuk}
                onChange={(e) => { setDraf({ ...draf, [kunci]: e.target.value }); setKabar(''); setGalat(''); }} onBlur={() => setPeriksa({ ...periksa, [kunci]: h.galat ?? '' })} />
              <small id={`sosmed-${kunci}-ket`} className={g ? 'galat' : ''}>{g || (h.url && (contoh ? tanpaHttps(h.url) : <a href={h.url} target="_blank" rel="noopener noreferrer">Cek {tanpaHttps(h.url)}</a>))}</small>
            </div>
          );
        })}
        <div className="sosmed-simpan">
          <button className="tombol" disabled={sibuk || !berubah}>{sibuk ? 'Menyimpan' : 'Simpan'}</button>
          <p role="status" className={galat ? 'galat' : ''}>{galat || kabar || (berubah ? 'Ada perubahan yang belum disimpan.' : '')}</p>
        </div>
      </form>
      <section className="sosmed-lihat" aria-label="Pratinjau footer">
        <h2>Tampilannya nanti</h2>
        <div>
          <p className="merek"><Lambang />proteksikamu</p>
          {Object.keys(rapi).length ? <IkonSosmed daftar={rapi} mati /> : <p>Belum ada ikon. Isi salah satu kolom.</p>}
        </div>
      </section>
    </div>
  );
}
