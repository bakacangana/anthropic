export interface Keluarga { pengeluaran: number; tabungan: number; asuransi: number; cicilan: number; tahun: number }

/** Hitungan kasar tanpa inflasi dan tanpa hasil investasi. Itu ditulis juga di halamannya. */
export function hitungKeluarga({ pengeluaran, tabungan, asuransi, cicilan, tahun }: Keluarga) {
  const punya = tabungan + asuransi;
  const butuh = pengeluaran * 12 * tahun + cicilan;
  return { butuh, punya, bulan: Math.floor(punya / pengeluaran), kurang: Math.max(0, butuh - punya) };
}

export function lamaBertahan(bulan: number): string {
  const t = Math.floor(bulan / 12), b = bulan % 12;
  if (!bulan) return 'Kurang dari sebulan';
  return [t && `${t} tahun`, b && `${b} bulan`].filter(Boolean).join(' ');
}
