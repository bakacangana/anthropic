export type Slug =
  | 'preferred-medical'
  | 'critical-plus'
  | 'smartlink-protection-life'
  | 'future-income'
  | 'allisya-ci-hasanah';

export type JenisSimulasi = 'tagihan' | 'kritis' | 'premi' | 'arus' | 'hasanah';

export interface Produk {
  slug: Slug;
  nama: string;
  namaResmi: string;
  penerbit: string;
  jenis: string;
  prinsip: 'Konvensional' | 'Syariah';
  /** Kebutuhan yang dijawab, dalam bahasa sehari-hari */
  untuk: string;
  janji: string;
  ringkas: string;
  cocok: string[];
  kurangCocok: string[];
  manfaat: { judul: string; isi: string }[];
  simulasi: JenisSimulasi;
  biaya: { nama: string; isi: string }[];
  pengecualian: string[];
  tanya: { t: string; j: string }[];
  banding: {
    usia: string; masa: string; bayar: string; minimum: string;
    meninggal: string; kritis: string; kembali: string; perhatikan: string;
  };
  sumber: string;
}

const PREEXISTING = 'Penyakit, gejala, atau kondisi yang sudah ada sebelum polis berlaku, termasuk yang tidak disadari.';

export const produk: Produk[] = [
  {
    slug: 'preferred-medical',
    nama: 'Preferred Medical',
    namaResmi: 'Allianz Preferred Medical',
    penerbit: 'PT Asuransi Allianz Life Indonesia',
    jenis: 'Asuransi kesehatan',
    prinsip: 'Konvensional',
    untuk: 'Biaya rumah sakit',
    janji: 'Tagihan rumah sakit tidak perlu menguras tabungan.',
    ringkas: 'Mengganti biaya rawat inap, operasi, dan perawatan penyakit berat. Ada tiga plan, dari perlindungan di Indonesia sampai Asia dan Australia.',
    cocok: [
      'Belum punya asuransi kesehatan pribadi, atau merasa BPJS dan jaminan kantor belum cukup.',
      'Ingin pilihan berobat di luar negeri lewat Plan Extra atau Premier.',
      'Sanggup menanggung sebagian biaya di awal lewat risiko sendiri.',
    ],
    kurangCocok: [
      'Mencari jaminan rawat jalan sehari-hari atau persalinan. Keduanya tidak ditanggung secara umum.',
      'Berharap ada uang kembali. Ini perlindungan murni.',
    ],
    manfaat: [
      { judul: 'Rawat inap dan operasi', isi: 'Plan Extra dan Premier membayar sebagian besar biaya rawat inap sesuai tagihan. Plan Standard punya batas untuk setiap jenis biaya.' },
      { judul: 'Batas tahunan sampai Rp20 miliar', isi: 'Standard Rp1 miliar, Extra Rp15 miliar, Premier Rp20 miliar. Tersedia batas tambahan sebesar itu lagi untuk serangan jantung, stroke, dan kanker invasif.' },
      { judul: 'Kamar satu tempat tidur', isi: 'Batas harga kamar per hari Rp700.000 di Standard, Rp1.300.000 di Extra, dan Rp1.650.000 di Premier. Di Extra dan Premier berlaku kamar terendah dengan satu tempat tidur bila harganya lebih tinggi.' },
      { judul: 'Cuci darah dan kanker', isi: 'Extra dan Premier membayar sesuai tagihan. Di Standard, batasnya Rp60 juta setahun untuk cuci darah dan Rp120 juta untuk rawat jalan kanker.' },
      { judul: 'Demam berdarah dan tifus tanpa opname', isi: 'Rawat jalan karena demam berdarah atau tifus ditanggung sampai Rp8 juta setahun, dengan hasil laboratorium yang memenuhi syarat.' },
      { judul: 'Hemat premi 5%', isi: 'Premi perpanjangan dipotong 5% bila tidak ada klaim selama satu periode pengamatan dan pembayaran memakai autodebit.' },
    ],
    simulasi: 'tagihan',
    biaya: [
      { nama: 'Premi', isi: 'Tergantung usia, plan, dan pilihan risiko sendiri. Contoh di RIPLAY: usia 30 tahun, Plan Premier, Rp18.828.000 per tahun.' },
      { nama: 'Cara bayar', isi: 'Bayar bulanan totalnya 120% dari premi tahunan. Semesteran 104%, kuartalan 108%.' },
      { nama: 'Risiko sendiri', isi: 'Plan Extra dan Premier: Rp6 juta sampai Rp40 juta per tahun, tergantung opsi dan rumah sakit.' },
      { nama: 'Meterai', isi: 'Rp20.000, hanya di pembayaran pertama.' },
    ],
    pengecualian: [
      PREEXISTING + ' Jika diungkapkan jujur saat mendaftar dan disetujui, sebagian bisa ditanggung.',
      'Penyakit dalam 30 hari pertama. Kecelakaan tidak kena masa tunggu ini.',
      'Kanker dalam enam bulan pertama. Kanker yang muncul di tiga bulan pertama tidak ditanggung seterusnya.',
      'Penyakit khusus seperti jantung, hipertensi, diabetes, katarak, dan hernia punya masa tunggu lebih panjang. Standard baru menanggungnya di tahun perpanjangan. Extra dan Premier setelah enam bulan, lalu enam bulan berikutnya dengan risiko sendiri Rp100 juta.',
      'Kehamilan, persalinan, kosmetik, kelainan bawaan, gangguan mental, dan pemeriksaan kesehatan rutin.',
      'Olahraga berbahaya seperti balap, panjat tebing, dan terjun payung.',
    ],
    tanya: [
      { t: 'Apakah tetap perlu BPJS Kesehatan?', j: 'Ya. BPJS wajib dan menanggung banyak hal yang tidak ditanggung di sini. Asuransi ini melengkapi, bukan menggantikan.' },
      { t: 'Apa itu risiko sendiri?', j: 'Bagian tagihan yang Anda bayar lebih dulu dalam satu tahun polis. Setelah jumlahnya tercapai, klaim berikutnya di tahun itu tidak dipotong lagi. Kecelakaan tidak kena risiko sendiri.' },
      { t: 'Bagaimana kalau kamar yang dipilih lebih mahal dari plan?', j: 'Klaim dihitung pro rata, jadi seluruh tagihan yang memenuhi syarat ikut dikurangi, bukan hanya selisih kamar. Tanyakan dulu harga kamar sebelum dirawat.' },
      { t: 'Sampai usia berapa bisa diperpanjang?', j: 'Diperpanjang setiap tahun sampai usia 100. Usia masuk paling tua 75 tahun.' },
    ],
    banding: {
      usia: '1 bulan sampai 75 tahun', masa: 'Setahun, diperpanjang sampai usia 100', bayar: 'Setiap tahun selama polis berlaku',
      minimum: 'Tergantung usia dan plan', meninggal: 'Rp15 juta, atau Rp30 juta mulai usia 80', kritis: 'Biaya perawatan dibayar sesuai plan',
      kembali: 'Tidak ada', perhatikan: 'Masa tunggu dan risiko sendiri',
    },
    sumber: 'RIPLAY Umum No.0187/AZLI-BRAND/RE/1/VI/2026',
  },
  {
    slug: 'critical-plus',
    nama: 'Critical Plus',
    namaResmi: 'Asuransi Allianz Critical Plus',
    penerbit: 'PT Asuransi Allianz Life Indonesia',
    jenis: 'Asuransi penyakit kritis',
    prinsip: 'Konvensional',
    untuk: 'Penyakit kritis',
    janji: 'Fokus sembuh, cicilan dan dapur tetap jalan.',
    ringkas: 'Memberi uang tunai saat Anda didiagnosis penyakit kritis, sejak tahap awal. Jika masih hidup di akhir masa asuransi, premi dasar dikembalikan.',
    cocok: [
      'Penghasilan Anda menjadi sandaran keluarga dan akan terganggu bila sakit lama.',
      'Sudah punya asuransi kesehatan dan ingin pengganti penghasilan.',
      'Sanggup membayar premi penuh selama 5, 10, atau 15 tahun.',
    ],
    kurangCocok: [
      'Mencari santunan meninggal yang besar. Di sini nilainya 150% dari premi yang sudah dibayar.',
      'Mungkin berhenti di tengah jalan. Nilai tebusnya kecil.',
    ],
    manfaat: [
      { judul: 'Tahap awal: 25%', isi: 'Dibayarkan 25% Uang Pertanggungan, maksimal Rp1,5 miliar. Setelah itu premi dasar berikutnya dibebaskan sampai akhir masa bayar.' },
      { judul: 'Tahap lanjut: 100%', isi: 'Uang Pertanggungan penuh, dikurangi manfaat tahap awal yang sudah dibayar. Polis kemudian berakhir.' },
      { judul: 'Pasang ring jantung', isi: 'Angioplasti dibayar 25% Uang Pertanggungan, maksimal Rp250 juta dan hanya sekali.' },
      { judul: 'Booster 50%', isi: 'Uang Pertanggungan naik 50% mulai tahun kedua bila sejak awal memilih autodebit, polis elektronik, dan email, serta polis tidak pernah lapse.' },
      { judul: 'Premi kembali', isi: '100% premi dasar yang telah dibayar dikembalikan bila tertanggung hidup sampai akhir masa asuransi.' },
      { judul: 'Tanpa syarat bertahan hidup', isi: 'Tidak ada survival period, yaitu syarat harus hidup sekian hari setelah diagnosis.' },
    ],
    simulasi: 'kritis',
    biaya: [
      { nama: 'Premi', isi: 'Minimum Rp3 juta per tahun. Contoh di brosur: pria 35 tahun, tidak merokok, Uang Pertanggungan awal Rp1 miliar, Rp27.927.000 per tahun selama 15 tahun.' },
      { nama: 'Saat diperpanjang', isi: 'Setelah 20 tahun, premi dihitung ulang mengikuti usia dan tarif saat itu.' },
      { nama: 'Komisi', isi: 'Premi sudah termasuk komisi tenaga pemasar.' },
    ],
    pengecualian: [
      PREEXISTING,
      'Penyakit yang muncul atau menunjukkan gejala dalam 80 hari pertama.',
      'Penyakit bawaan sejak lahir.',
      'Penyakit terkait HIV/AIDS, kecuali yang tegas ditanggung dalam polis.',
      'Akibat luka yang disengaja, narkotika, atau alkohol.',
    ],
    tanya: [
      { t: 'Apa bedanya dengan asuransi kesehatan?', j: 'Asuransi kesehatan membayar rumah sakit. Critical Plus memberi uang tunai kepada Anda, bebas dipakai untuk cicilan, biaya hidup, atau perawatan di rumah.' },
      { t: 'Premi kembali 100%, berarti gratis?', j: 'Tidak. Nilai uang turun karena inflasi, dan dana Anda terikat 20 tahun. Anggap itu bonus bila sehat, bukan hasil investasi.' },
      { t: 'Apakah perlindungan pasti sampai usia 90?', j: 'Belum tentu. Perpanjangan berlaku per 20 tahun, usia saat diperpanjang paling tua 70, dan tidak boleh lewat 90 di akhir masa. Contohnya, masuk usia 35 berakhir di usia 75.' },
      { t: 'Kalau tagihan premi terlewat?', j: 'Ada masa tenggang 45 hari. Lewat dari itu polis bisa berakhir dan booster gugur.' },
    ],
    banding: {
      usia: '1 bulan sampai 60 tahun', masa: '20 tahun, bisa diperpanjang', bayar: '5, 10, atau 15 tahun',
      minimum: 'Rp3 juta per tahun', meninggal: '150% premi dasar yang dibayar', kritis: '25% tahap awal, 100% tahap lanjut',
      kembali: '100% premi dasar di akhir masa asuransi', perhatikan: 'Nilai tebus kecil bila berhenti dini',
    },
    sumber: 'Brosur No.0098/AZLI-BRAND/RE/1/III/2025',
  },
  {
    slug: 'smartlink-protection-life',
    nama: 'SmartLink Protection Life',
    namaResmi: 'SmartLink Protection Life',
    penerbit: 'PT Asuransi Allianz Life Indonesia',
    jenis: 'Asuransi jiwa dengan investasi (PAYDI)',
    prinsip: 'Konvensional',
    untuk: 'Keluarga bila Anda tiada',
    janji: 'Anak tetap sekolah, rumah tetap milik keluarga.',
    ringkas: 'Perlindungan jiwa sampai usia 100, digabung dengan investasi. Nilai investasinya bisa naik dan bisa turun.',
    cocok: [
      'Punya pasangan, anak, atau orang tua yang bergantung pada penghasilan Anda.',
      'Paham risiko investasi dan siap memantau nilainya.',
      'Berniat membayar jangka panjang, lebih dari sepuluh tahun.',
    ],
    kurangCocok: [
      'Mencari tabungan yang aman atau dana darurat.',
      'Hanya butuh perlindungan jiwa. Bandingkan dulu dengan asuransi jiwa murni.',
    ],
    manfaat: [
      { judul: 'Santunan meninggal', isi: '100% Uang Pertanggungan ditambah saldo Nilai Investasi bila ada.' },
      { judul: 'Santunan kecelakaan', isi: 'Tambahan Rp25 juta untuk meninggal atau cacat tetap karena kecelakaan, sampai usia 65.' },
      { judul: 'Bonus persistensi', isi: '15% dari premi dasar tahun pertama, diberikan di akhir tahun ke-10, 15, 20, 25, dan 30 bila syarat polis terpenuhi.' },
      { judul: 'Perlindungan tambahan', isi: 'Bisa ditambah penyakit kritis, cacat tetap, rawat inap, atau pembebasan premi. Setiap tambahan menambah biaya.' },
      { judul: 'Pilihan dana investasi', isi: 'Dari pasar uang yang lebih tenang sampai saham yang lebih bergejolak.' },
    ],
    simulasi: 'premi',
    biaya: [
      { nama: 'Premi dasar', isi: 'Minimum Rp500.000 per bulan atau Rp6 juta per tahun.' },
      { nama: 'Biaya akuisisi', isi: '40% premi dasar di tahun 1 sampai 3, 20% di tahun 4 sampai 6, lalu 0%. Top up dikenai 5%.' },
      { nama: 'Biaya asuransi', isi: 'Dipotong setiap bulan dan naik seiring usia.' },
      { nama: 'Biaya administrasi', isi: 'Rp10.000 per bulan dengan autodebit, polis elektronik, dan email. Selain itu Rp30.000.' },
      { nama: 'Pengelolaan dana', isi: '1,5% sampai 2% per tahun.' },
      { nama: 'Biaya penebusan', isi: '100% dari Nilai Investasi premi dasar di tahun 1 dan 2, 50% di tahun 3 dan 4, lalu 0%.' },
    ],
    pengecualian: [
      'Meninggal karena bunuh diri. Yang dibayar hanya Nilai Investasi bila ada.',
      'Meninggal karena tindak kejahatan atau hukuman mati.',
      'Untuk santunan kecelakaan: pekerjaan berisiko tinggi, olahraga berbahaya, dan pengaruh alkohol atau narkotika.',
    ],
    tanya: [
      { t: 'Apakah hasil investasinya dijamin?', j: 'Tidak. Nilai Investasi bisa lebih kecil dari premi yang dibayar. Kinerja masa lalu tidak mencerminkan kinerja masa datang.' },
      { t: 'Bolehkah berhenti membayar premi?', j: 'Cuti premi bisa diajukan setelah ulang tahun polis ke-2. Biaya tetap dipotong dari Nilai Investasi. Bila saldonya habis, polis berakhir.' },
      { t: 'Kenapa hasil di tahun awal kecil?', j: 'Karena sebagian premi menjadi biaya akuisisi selama enam tahun pertama, ditambah biaya asuransi bulanan. Lihat simulasinya di halaman ini.' },
      { t: 'Apa yang wajib saya baca?', j: 'RIPLAY Umum dan RIPLAY Personal. Keduanya wajib dibaca dan dipahami sebelum membeli produk asuransi yang dikaitkan dengan investasi.' },
    ],
    banding: {
      usia: '1 bulan sampai 70 tahun', masa: 'Sampai usia 100', bayar: 'Sampai usia 99',
      minimum: 'Rp500.000 per bulan', meninggal: '100% Uang Pertanggungan dan Nilai Investasi', kritis: 'Lewat asuransi tambahan',
      kembali: 'Nilai Investasi, tidak dijamin', perhatikan: 'Biaya besar di tahun awal dan risiko investasi',
    },
    sumber: 'RIPLAY Umum No.0147/AZLI-BRAND/RE/1/V/2026',
  },
  {
    slug: 'future-income',
    nama: 'Future Income',
    namaResmi: 'Asuransi Allianz Future Income',
    penerbit: 'PT Asuransi Allianz Life Indonesia',
    jenis: 'Asuransi jiwa dwiguna',
    prinsip: 'Konvensional',
    untuk: 'Dana masa depan',
    janji: 'Bayar lima tahun, terima uang tunai bertahun-tahun.',
    ringkas: 'Bayar premi lima tahun, lalu terima uang tunai setiap tahun dan jumlah besar di akhir. Nilainya sudah ditentukan sejak awal.',
    cocok: [
      'Ingin menyiapkan dana dengan jadwal dan jumlah yang jelas.',
      'Punya dana yang tidak akan dipakai selama 15 atau 20 tahun.',
      'Tidak nyaman dengan naik turunnya investasi.',
    ],
    kurangCocok: [
      'Butuh perlindungan jiwa yang besar. Uang Pertanggungannya kecil dibanding premi.',
      'Mengejar hasil tinggi. Jumlahnya tetap dan bisa tergerus inflasi.',
    ],
    manfaat: [
      { judul: 'Uang tunai setiap tahun', isi: '20% Uang Pertanggungan per tahun bila premi dibayar tahunan, mulai akhir tahun ke-5.' },
      { judul: 'Dana besar di akhir', isi: '500% Uang Pertanggungan untuk masa 15 tahun, atau 525% untuk masa 20 tahun.' },
      { judul: 'Tetap berlanjut untuk keluarga', isi: 'Bila tertanggung meninggal setelah masa bayar selesai, keluarga menerima Uang Pertanggungan, sisa uang tunai tahunan, dan dana akhir sesuai jadwal.' },
      { judul: 'Tanpa pemeriksaan kesehatan', isi: 'Berlaku bila premi dasar setahun tidak lebih dari Rp400 juta.' },
    ],
    simulasi: 'arus',
    biaya: [
      { nama: 'Premi', isi: 'Mulai Rp12 juta per tahun, dibayar selama lima tahun.' },
      { nama: 'Cara bayar', isi: 'Uang tunai tahunan turun menjadi 19% untuk semesteran, 18,5% kuartalan, dan 18% bulanan.' },
      { nama: 'Meterai', isi: 'Rp20.000.' },
      { nama: 'Komisi', isi: 'Premi sudah termasuk komisi tenaga pemasar.' },
    ],
    pengecualian: [
      'Meninggal karena bunuh diri dalam tahun pertama polis atau sejak pemulihan polis.',
      'Meninggal karena tindak kejahatan atau hukuman mati.',
      'Dalam keadaan di atas, yang dibayarkan hanya nilai tebus.',
    ],
    tanya: [
      { t: 'Bagaimana kalau meninggal saat premi belum lunas?', j: 'Manfaat tetap dibayar, tetapi dikalikan faktor sesuai jumlah premi yang sudah masuk. Contohnya 60% di tahun ketiga untuk pembayaran tahunan.' },
      { t: 'Bolehkah uangnya diambil lebih awal?', j: 'Bisa dengan menebus polis, tetapi nilainya dapat jauh di bawah premi yang dibayar. Minta tabel nilai tebus di RIPLAY Personal sebelum memutuskan.' },
      { t: 'Apakah ini seperti deposito?', j: 'Bukan. Ini produk asuransi, dananya terikat lama, dan tidak dijamin Lembaga Penjamin Simpanan.' },
    ],
    banding: {
      usia: '1 bulan sampai 70 tahun', masa: '15 atau 20 tahun', bayar: '5 tahun',
      minimum: 'Rp12 juta per tahun', meninggal: 'Uang Pertanggungan dan sisa manfaat', kritis: 'Tidak ada',
      kembali: 'Uang tunai tahunan dan dana akhir', perhatikan: 'Dana terikat lama, nilai tidak mengikuti inflasi',
    },
    sumber: 'RIPLAY Umum No.0163/AZLI-BRAND/RE/1/V/2026',
  },
  {
    slug: 'allisya-ci-hasanah',
    nama: 'AlliSya CI Hasanah',
    namaResmi: 'AlliSya CI Hasanah',
    penerbit: 'PT Asuransi Allianz Life Syariah Indonesia',
    jenis: 'Asuransi jiwa dan penyakit kritis',
    prinsip: 'Syariah',
    untuk: 'Perlindungan syariah',
    janji: 'Saling menolong, saling menjaga.',
    ringkas: 'Perlindungan penyakit kritis dan jiwa berdasarkan prinsip syariah. Peserta saling menolong lewat Dana Tabarru’.',
    cocok: [
      'Mengutamakan akad syariah dalam keuangan keluarga.',
      'Ingin perlindungan penyakit kritis dan jiwa dalam satu polis.',
      'Berminat mewakafkan sebagian santunan.',
    ],
    kurangCocok: [
      'Mungkin berhenti di tengah jalan. Nilai tebusnya kecil.',
      'Mencari tabungan atau hasil investasi.',
    ],
    manfaat: [
      { judul: 'Dua pilihan plan', isi: 'Plan Lite melindungi dari kanker, stroke, dan serangan jantung tahap lanjut. Plan Max mencakup 77 penyakit dan kondisi tahap lanjut.' },
      { judul: 'Santunan penuh', isi: 'Pada Plan Max, 100% Santunan Asuransi dibayar bila didiagnosis tahap lanjut atau meninggal dunia, dikurangi manfaat pilihan yang sudah dibayar.' },
      { judul: 'Pilihan tahap awal', isi: 'Hasanah Early CI membayar 25% atau 50% santunan, sampai dua kali untuk penyakit berbeda, dan membebaskan kontribusi dasar.' },
      { judul: 'Pilihan booster', isi: 'Hasanah Booster menambah santunan 50% sampai sekitar usia 60.' },
      { judul: 'Wakaf', isi: 'Sampai 45% santunan meninggal bisa diwakafkan, dengan persetujuan peserta dan penerima manfaat.' },
      { judul: 'Bagi surplus', isi: 'Bila Dana Tabarru’ surplus, 40% dibagikan kepada peserta yang memenuhi syarat, antara lain belum pernah klaim.' },
    ],
    simulasi: 'hasanah',
    biaya: [
      { nama: 'Kontribusi', isi: 'Minimum Rp300.000 per bulan. Contoh resmi: pria 30 tahun, Plan Max dengan tiga manfaat pilihan, santunan Rp500 juta, Rp19.285.000 per tahun selama 10 tahun.' },
      { nama: 'Ujrah', isi: 'Bagian kontribusi untuk pengelola. Besarnya berbeda menurut tahun, masa bayar, dan manfaat. Contohnya 70% di tahun pertama untuk manfaat utama, masa bayar 10 tahun, tanpa Hasanah Cash.' },
      { nama: 'Cara bayar', isi: 'Bayar bulanan totalnya 120% dari kontribusi tahunan.' },
      { nama: 'Saat diperpanjang', isi: 'Kontribusi dihitung ulang mengikuti usia dan tarif saat itu.' },
    ],
    pengecualian: [
      PREEXISTING,
      'Penyakit yang muncul atau menunjukkan gejala dalam 80 hari pertama.',
      'Penyakit bawaan sejak lahir.',
      'Penyakit terkait HIV/AIDS, kecuali yang tegas ditanggung dalam polis.',
      'Bunuh diri, tindak kejahatan, narkotika, atau alkohol.',
    ],
    tanya: [
      { t: 'Apa yang membuatnya syariah?', j: 'Peserta menghibahkan iuran ke Dana Tabarru’ untuk saling menolong. Perusahaan berperan sebagai pengelola dan menerima ujrah. Akadnya Tabarru’, Wakalah bil Ujrah, dan Tanahud.' },
      { t: 'Apa itu Hasanah Cash?', j: 'Manfaat pilihan berupa uang tunai dari Dana Tanahud yang bisa ditarik di tahun polis ke-20. Minta besarannya secara tertulis di RIPLAY Personal sebelum memilihnya.' },
      { t: 'Apakah perlindungan pasti sampai usia 90?', j: 'Tergantung usia masuk. Perpanjangan mengikuti paket 20 atau 30 tahun dan akhir masanya tidak boleh melewati usia 90.' },
      { t: 'Bagaimana kalau berhenti di tengah jalan?', j: 'Nilai tebus dihitung hanya dari sebagian iuran tabarru’, jadi jumlahnya kecil dibanding kontribusi yang sudah dibayar.' },
    ],
    banding: {
      usia: '1 bulan sampai 60 tahun', masa: '20 atau 30 tahun, bisa diperpanjang', bayar: '5, 10, atau 15 tahun',
      minimum: 'Rp300.000 per bulan', meninggal: '100% santunan pada Plan Max', kritis: '100% tahap lanjut, tahap awal opsional',
      kembali: 'Opsional lewat Hasanah Cash', perhatikan: 'Ujrah besar di tahun awal, nilai tebus kecil',
    },
    sumber: 'RIPLAY Umum No.0061/AZLI-BRAND/RE/1/V/2026',
  },
];

export const cariProduk = (slug: string | undefined) => produk.find((p) => p.slug === slug);
