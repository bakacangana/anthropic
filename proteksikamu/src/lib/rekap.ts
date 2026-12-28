import { produk, type Slug } from '../data/produk';

export interface Tahap {
  dari: number;
  fakta: [string, string][];
  tanya: string;
  jawab: string;
  slug: Slug | null;
}

/** Gambaran umum tiap rentang umur. Ini ilustrasi, bukan data statistik. */
export const tahap: Tahap[] = [
  { dari: 20, fakta: [['Yang kamu tanggung', 'Diri sendiri'], ['Cicilan', 'Kos dan motor'], ['Orang tua', 'Masih kerja']],
    tanya: 'Kalau harus rawat inap?', jawab: 'Tabungan masih tipis, jadi satu kali rawat inap bisa menghabiskannya. Mulai dari kesehatan. Pastikan BPJS aktif, lalu lihat apakah perlu tambahan.', slug: 'preferred-medical' },
  { dari: 28, fakta: [['Yang kamu tanggung', 'Pasangan'], ['Cicilan', 'Rumah, baru mulai'], ['Orang tua', 'Menjelang pensiun']],
    tanya: 'Kalau kamu nggak ada?', jawab: 'Sekarang ada yang bergantung pada gajimu. Hitung berapa lama mereka bisa bertahan tanpa itu, lalu pelajari asuransi jiwa.', slug: 'smartlink-protection-life' },
  { dari: 36, fakta: [['Yang kamu tanggung', 'Pasangan dan anak'], ['Cicilan', 'Rumah, masih panjang'], ['Orang tua', 'Mulai sering kontrol']],
    tanya: 'Kalau kamu sakit berat?', jawab: 'Pengeluaran sedang tinggi, dan sakit berat bisa menghentikan penghasilan. Uang tunai dari asuransi penyakit kritis membantu rumah tetap jalan.', slug: 'critical-plus' },
  { dari: 46, fakta: [['Yang kamu tanggung', 'Keluarga dan orang tua'], ['Cicilan', 'Rumah, tinggal sedikit'], ['Orang tua', 'Butuh biaya obat']],
    tanya: 'Pensiun nanti pakai uang apa?', jawab: 'Masih ada waktu menyiapkan dana berjadwal, asal uangnya memang nggak akan dipakai 15 sampai 20 tahun.', slug: 'future-income' },
  { dari: 55, fakta: [['Yang kamu tanggung', 'Kamu dan pasangan'], ['Cicilan', 'Semoga sudah lunas'], ['Anak', 'Mulai mandiri']],
    tanya: 'Masih bisa daftar?', jawab: 'Masih, tapi pilihannya menyempit. Produk penyakit kritis di sini menerima peserta baru paling tua umur 60, dan preminya mengikuti umur.', slug: null },
];

export const indeksTahap = (umur: number) => tahap.findLastIndex((t) => umur >= t.dari);

/** Produk yang masih menerima peserta baru pada umur itu, menurut usia masuk tertinggi. */
export const produkTerbuka = (umur: number) => produk.filter((p) => umur <= Number(p.banding.usia.match(/(\d+) tahun$/)![1]));
