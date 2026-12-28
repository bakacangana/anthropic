import { cariProduk, type Slug } from '../data/produk';

export type Khawatir = 'sakit' | 'kritis' | 'meninggal' | 'dana';
export interface Jawaban {
  khawatir: Khawatir;
  prinsip: 'syariah' | 'bebas';
  kesehatan: 'punya' | 'belum';
  tanggungan: 'ya' | 'tidak';
  lama: 'pendek' | 'panjang';
}

export const produkUntuk: Record<Khawatir, Slug> = {
  sakit: 'preferred-medical',
  kritis: 'critical-plus',
  meninggal: 'smartlink-protection-life',
  dana: 'future-income',
};

export const sebutan: Record<Khawatir, string> = {
  sakit: 'biaya rumah sakit',
  kritis: 'penyakit kritis',
  meninggal: 'keluarga saya bila saya tiada',
  dana: 'dana masa depan',
};

export interface Hasil { utama: Slug | null; pendamping: Slug | null; catatan: string[] }

export function rekomendasi(j: Jawaban): Hasil {
  const catatan: string[] = [];
  let utama: Slug | null;
  let pendamping: Slug | null = null;

  if (j.prinsip === 'syariah') {
    const cocok = j.khawatir === 'kritis' || j.khawatir === 'meninggal';
    utama = cocok ? 'allisya-ci-hasanah' : null;
    if (!cocok)
      catatan.push('Belum ada produk syariah di situs ini untuk kebutuhan itu. Tanyakan pilihan syariah lainnya kepada saya.');
    if (j.kesehatan === 'belum' && j.khawatir !== 'sakit')
      catatan.push('Kamu belum punya jaminan kesehatan. Tanyakan pilihan kesehatan syariah, atau pastikan BPJS Kesehatan kamu aktif.');
  } else {
    utama = produkUntuk[j.khawatir];
    if (j.kesehatan === 'belum' && utama !== 'preferred-medical') pendamping = 'preferred-medical';
    else if (j.tanggungan === 'ya' && utama !== 'smartlink-protection-life') pendamping = 'smartlink-protection-life';
  }

  if (j.kesehatan === 'belum' && j.prinsip === 'bebas')
    catatan.push('Kamu belum punya jaminan kesehatan. Biasanya ini dibereskan lebih dulu, termasuk mengaktifkan BPJS Kesehatan.');
  if (j.lama === 'pendek' && [utama, pendamping].some((s) => s && s !== 'preferred-medical'))
    catatan.push('Produk ini dirancang untuk jangka panjang. Berhenti di tahun-tahun awal bisa membuat sebagian besar uang tidak kembali.');
  return { utama, pendamping, catatan };
}

export function pesanKuis(j: Jawaban): string {
  const h = rekomendasi(j);
  const nama = [h.utama, h.pendamping].filter((s): s is Slug => !!s).map((s) => cariProduk(s)!.nama);
  return [
    `Halo, saya baru mengisi kuis di proteksikamu.id. Yang paling saya pikirkan: ${sebutan[j.khawatir]}.`,
    j.prinsip === 'syariah' ? 'Saya ingin yang syariah.' : '',
    nama.length ? `Saya ingin tahu lebih lanjut tentang ${nama.join(' dan ')}.` : 'Saya ingin tahu pilihan yang tersedia.',
  ].filter(Boolean).join(' ');
}
