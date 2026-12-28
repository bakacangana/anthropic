/** Cerita gulir di beranda. Angkanya contoh rekaan, dan ditulis begitu di layar. */
export const TABUNGAN = 50_000_000;
export const tagihan = [
  { dari: 'Rumah sakit', isi: 'Kak, depositnya hari ini ya.', jumlah: 25_000_000 },
  { dari: 'Apotek', isi: 'Obatnya sudah siap.', jumlah: 9_000_000 },
  { dari: 'Bank', isi: 'Cicilan rumah jatuh tempo besok.', jumlah: 7_000_000 },
  { dari: 'Sekolah', isi: 'Bu, SPP-nya belum masuk.', jumlah: 5_000_000 },
  { dari: 'Mama', isi: 'Belanja bulan ini gimana?', jumlah: 4_000_000 },
  { dari: 'HRD', isi: 'Cutimu tinggal dua hari ya.', jumlah: 0 },
];
export const sisaSetelah = (n: number) => TABUNGAN - tagihan.slice(0, n).reduce((a, t) => a + t.jumlah, 0);
