# Rancangan proteksikamu.id

**Tujuan.** Situs pribadi seorang agen Allianz Indonesia. Calon nasabah betah membaca, paham lima produk, lalu menghubungi agen lewat WhatsApp.

**Bukan tujuan.** Bukan situs resmi Allianz, tidak menjual polis langsung, tidak menyimpan data pribadi, tidak menghitung premi pribadi.

**Kegagalan yang dihindari.** Terlihat seperti situs resmi Allianz; klaim yang tidak ada di dokumen; situs lambat di HP; biaya dan pengecualian disembunyikan.

**Isi yang disetujui**
1. Pembuka: obrolan "Grup Keluarga". Pilih kekhawatiran, dapat penjelasan, tanya lanjutan, produk, dan tombol WhatsApp.
2. Daftar lima produk seperti kotak masuk chat.
3. Lima halaman produk: manfaat, simulasi dari contoh resmi, biaya, pengecualian, tanya jawab.
4. Kuis, perbandingan, kamus istilah.
5. Profil agen dan tombol konsultasi yang selalu terlihat, dengan pesan WhatsApp terisi otomatis.

**Pendekatan.** WhatsApp dipilih (tanpa data pribadi tersimpan) dibanding formulir (butuh database, persetujuan, kebijakan privasi). Teknis: React + Vite dengan HTML statis per halaman agar terbaca Google. Motion untuk animasi antarmuka. Remotion untuk video, menyusul.

**Aturan isi.** Sumber data: `docs/data/produk-allianz.md`. Persentase Hasanah Cash dan santunan meninggal Plan Lite tidak ditayangkan. Tanpa logo Allianz sebelum ada izin.

**Visual (diganti setelah umpan balik pengguna).** Tema payung ditolak. Tema sekarang: chat keluarga, "Amit-amit sih, tapi kalau kejadian?". Lila, tomat, kuning, tinta ungu; judul Bagel Fat One, teks Figtree. Hanya konsep ini yang dipakai; rekap umur dicabut atas permintaan pengguna. Semua halaman memakai palet yang sama, warna produk hanya di foto profilnya. Balon chat dipakai lagi di halaman produk, tanya jawab, dan kuis. Penjelasan asuransi selalu dari "proteksikamu", bukan tokoh keluarga.

**Gerak.** Chat pembuka mengetik sendiri; HP menoleh ke kursor; cerita gulir "Tagihan nggak nunggu kamu sembuh" berupa chat penagih yang masuk bertubi-tubi sambil tabungan surut (angka contoh di `src/data/tagihan.ts`); foto profil produk terbang ke halaman produk. Semua berhenti bila pengunjung memilih gerak minimal, dan isi tetap terbaca tanpa JavaScript.

**Fitur tambahan.** `/hitung`: berapa lama keluarga bertahan tanpa gaji, hitungan kasar tanpa inflasi. `/mitos`: delapan kartu geser, skor bisa dibagikan sebagai gambar Story. Semuanya dihitung di perangkat pengunjung.

**Tokoh.** Oren, kucing oren nekat (`src/komponen/Oren.tsx`), satu-satunya tokoh. Ada di beranda, cerita tagihan, permainan mitos, gambar Story, dan halaman tidak ditemukan. Tidak dipasang di halaman produk. Saat topik sakit berat atau meninggal ia tenang dan tidak bercanda.

**Dashboard admin.** Di `/admin`, terpisah dari berkas situs publik. Tiga layar: Ringkasan, Isi situs, Pengunjung, dengan rentang hari ini, 7, 30, dan 90 hari. Oren berdiri di atas grafik kunjungan dan memberi catatan dari data. Login satu kata sandi (scrypt), sesi 7 hari, lima percobaan per 15 menit. Pencatatan tanpa cookie dan tanpa menyimpan IP. Data tersimpan di PostgreSQL standar, hosting belum dipilih.

**Media sosial.** Footer menampilkan ikon Instagram, TikTok, Facebook, YouTube, Threads, LinkedIn, dan X. Admin mengisinya di layar Sosmed dengan username atau tautan. Yang kosong tidak tampil, dan hanya alamat milik media sosial itu yang diterima.
