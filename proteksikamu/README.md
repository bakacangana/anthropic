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
