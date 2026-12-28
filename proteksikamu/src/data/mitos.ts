/** Setiap penjelasan harus bisa ditelusuri ke produk.ts atau kamus.ts. */
export const mitos: { kata: string; fakta: boolean; jelas: string }[] = [
  { kata: 'Daftar hari ini, besok langsung bisa klaim semua penyakit', fakta: false, jelas: 'Ada masa tunggu. Di Preferred Medical umumnya 30 hari, dan beberapa penyakit khusus lebih lama. Di Critical Plus 80 hari.' },
  { kata: 'Nilai investasi di unit link bisa turun', fakta: true, jelas: 'Nilainya naik turun dan nggak dijamin. Hasilnya bisa lebih kecil dari premi yang kamu bayar.' },
  { kata: 'Riwayat sakit nggak usah diceritain, nanti malah ditolak', fakta: false, jelas: 'Justru harus jujur. Penyakit yang sudah ada sebelum polis berlaku dan nggak diungkapkan bisa bikin klaim ditolak.' },
  { kata: 'Polis yang baru diterima masih bisa dibatalkan', fakta: true, jelas: 'Kamu punya 14 hari kalender buat mempelajarinya. Kalau batal, premi kembali setelah dikurangi biaya.' },
  { kata: 'Berhenti bayar di tengah jalan, uangnya balik utuh', fakta: false, jelas: 'Nilai yang kembali bisa jauh di bawah premi yang sudah dibayar, apalagi di tahun-tahun awal.' },
  { kata: 'Asuransi penyakit kritis ngasih uang, bukan bayar tagihan RS', fakta: true, jelas: 'Kalau diagnosisnya sesuai definisi polis, kamu terima uang tunai. Bebas dipakai, termasuk buat cicilan.' },
  { kata: 'Future Income itu sama kayak deposito', fakta: false, jelas: 'Bukan. Ini asuransi, dananya terikat lama, dan nggak dijamin Lembaga Penjamin Simpanan.' },
  { kata: 'Kamar lebih mahal dari plan? Kamu cuma bayar selisih kamarnya', fakta: false, jelas: 'Di Preferred Medical klaimnya dihitung pro rata, jadi seluruh tagihan ikut berkurang. Tanya harga kamar sebelum dirawat.' },
];
export const komentar = (skor: number) => skor === mitos.length ? 'Kamu nggak gampang dikibulin' : skor >= 5 ? 'Lumayan, tinggal dikit lagi' : 'Untung ketahuan sekarang';
