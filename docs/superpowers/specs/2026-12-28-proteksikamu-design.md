# Rancangan proteksikamu.id

**Tujuan.** Situs pribadi seorang agen Allianz Indonesia. Calon nasabah betah membaca, paham lima produk, lalu menghubungi agen lewat WhatsApp.

**Bukan tujuan.** Bukan situs resmi Allianz, tidak menjual polis langsung, tidak menyimpan data pribadi, tidak menghitung premi pribadi.

**Kegagalan yang dihindari.** Terlihat seperti situs resmi Allianz; klaim yang tidak ada di dokumen; situs lambat di HP; biaya dan pengecualian disembunyikan.

**Isi yang disetujui**
1. Pembuka interaktif: keluarga, hujan, payung. Pilih kekhawatiran, payung terbuka, produk muncul.
2. Perjalanan hidup usia 25 sampai 60 yang bergerak saat digulir.
3. Lima halaman produk: manfaat, simulasi dari contoh resmi, biaya, pengecualian, tanya jawab.
4. Kuis, perbandingan, kamus istilah.
5. Profil agen dan tombol konsultasi yang selalu terlihat, dengan pesan WhatsApp terisi otomatis.

**Pendekatan.** WhatsApp dipilih (tanpa data pribadi tersimpan) dibanding formulir (butuh database, persetujuan, kebijakan privasi). Teknis: React + Vite dengan HTML statis per halaman agar terbaca Google. Motion untuk animasi antarmuka, Two.js untuk hujan. Remotion untuk video, menyusul.

**Aturan isi.** Sumber data: `docs/data/produk-allianz.md`. Persentase Hasanah Cash dan santunan meninggal Plan Lite tidak ditayangkan. Tanpa logo Allianz sebelum ada izin.

**Visual.** "Sedia payung sebelum hujan". Lima juring payung = lima produk, masing-masing satu warna. Huruf Sansita untuk judul, Plus Jakarta Sans untuk isi.
