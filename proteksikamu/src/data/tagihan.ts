/** Cerita gulir di beranda. Angkanya contoh rekaan, dan ditulis begitu di layar. */
export const TABUNGAN = 50_000_000;
export const tagihan = [
  { nama: 'Deposit operasi', jumlah: 25_000_000 },
  { nama: 'Obat dan kontrol', jumlah: 9_000_000 },
  { nama: 'Cicilan rumah', jumlah: 7_000_000 },
  { nama: 'Uang sekolah', jumlah: 5_000_000 },
  { nama: 'Belanja bulanan', jumlah: 4_000_000 },
];
export const sisaSetelah = (n: number) => TABUNGAN - tagihan.slice(0, n).reduce((a, t) => a + t.jumlah, 0);
