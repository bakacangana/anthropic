/**
 * Identitas agen. Isi semua kolom sebelum situs ditayangkan.
 * Selama ada yang kosong, situs meminta Google untuk tidak menampilkannya.
 */
export const agen = {
  nama: '',
  /** Contoh: 0812-3456-7890 */
  whatsapp: '0812-8606-0686',
  /** Nomor lisensi agen (AAJI, dan AASI untuk produk syariah) */
  lisensi: '',
  kota: '',
  /** Letakkan foto di folder public, lalu tulis misalnya /foto-agen.jpg */
  foto: '',
  perkenalan: '',
};

export const situs = 'https://proteksikamu.id';
export const agenLengkap = Boolean(agen.nama && agen.whatsapp && agen.lisensi);
