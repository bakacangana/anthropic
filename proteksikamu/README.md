# proteksikamu.id

Situs pribadi agen asuransi. React, Vite, dan Motion. Setiap halaman ditulis sebagai HTML statis.

- `npm run dev` menjalankan situs di komputer
- `npm test` menguji perhitungan, kuis, dan tautan WhatsApp
- `npm run build` menghasilkan situs siap tayang di `dist/`
- `npm run cek-rilis` memastikan identitas agen sudah lengkap

Identitas agen diisi di `src/data/agen.ts`. Selama nama, nomor WhatsApp, atau lisensi kosong, situs meminta mesin pencari untuk tidak menampilkannya.

Isi produk ada di `src/data/produk.ts`, bersumber dari `../docs/data/produk-allianz.md`.

Isi obrolan ada di `src/data/obrolan.ts`.

Halaman `/hitung` memakai rumus di `src/lib/hitung.ts`. Kartu `/mitos` ada di `src/data/mitos.ts`, gambar Story dibuat di `src/lib/gambar.ts`.

## Dashboard admin

Alamatnya `/admin`. Situs mencatat kunjungan lewat `api/catat.js` ke PostgreSQL, dan dashboard membacanya lewat `api/statistik.js` dan `api/langsung.js`. Logikanya ada di `server/`, tampilannya di `src/admin/`.

Menyiapkannya:

1. Buat database PostgreSQL, lalu isi `DATABASE_URL`. Tabel dibuat sendiri saat pertama dipakai.
2. Jalankan `npm run sandi`, ketik kata sandi admin, lalu isi `ADMIN_SANDI` dan `ADMIN_RAHASIA` dengan hasilnya.
3. Di komputer sendiri, ketiganya ditulis di `.env` (contohnya `.env.contoh`). Di hosting, tulis di pengaturan environment variables.

Yang dicatat: halaman, asal, kota, jenis perangkat, lama baca, dan fitur yang dipakai. Alamat IP tidak disimpan, tidak ada cookie untuk pengunjung, dan kode pengunjung berganti tiap hari. Nilai yang boleh dicatat dibatasi oleh `server/aturan.js`. Kalau menambah halaman, tambahkan juga di sana.

Tautan media sosial di footer diatur di `/admin`, bagian Sosmed, dan tersimpan di tabel `pengaturan`. Aturan tautan yang diterima ada di `server/sosmed-aturan.js`.
