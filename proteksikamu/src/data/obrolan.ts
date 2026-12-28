import type { Khawatir } from '../lib/kuis';
import { produkUntuk } from '../lib/kuis';
import type { Slug } from './produk';

export interface Pesan { dari: 'Kakak' | 'Mama' | 'proteksikamu' | 'aku'; isi: string; kartu?: Slug }

/** Cerita rekaan pembuka. Penjelasan asuransi selalu datang dari "proteksikamu", bukan dari tokoh keluarga. */
export const pembuka: Pesan[] = [
  { dari: 'Kakak', isi: 'Papa masuk RS. Kata dokter harus operasi' },
  { dari: 'Kakak', isi: 'Diminta deposit dulu. Tabungan kita cukup nggak ya?' },
  { dari: 'aku', isi: 'Bentar aku cek' },
  { dari: 'Mama', isi: 'Kamu dulu pernah urus asuransinya kan?' },
];

interface Tanya { t: string; j: string; kartu?: Slug }
export interface Topik { label: string; buka: string[]; slug: Slug; tanya: Tanya[] }

const syariah: Tanya = {
  t: 'Kalau maunya syariah?',
  j: 'Ada AlliSya CI Hasanah. Plan Max melindungi dari penyakit kritis tahap lanjut dan meninggal dunia, dengan akad tolong-menolong antar peserta.',
  kartu: 'allisya-ci-hasanah',
};

export const topik: Record<Khawatir, Topik> = {
  sakit: {
    label: 'Masuk rumah sakit',
    slug: produkUntuk.sakit,
    buka: [
      'Yang bikin kaget biasanya bukan cuma kamarnya. Ada dokter, obat, dan operasi.',
      'Asuransi kesehatan membayar tagihan itu sesuai plan. Di Plan Extra dan Premier, kamu menanggung sebagian di awal. Namanya risiko sendiri.',
    ],
    tanya: [
      { t: 'BPJS aja nggak cukup?', j: 'BPJS tetap wajib dan perlu. Asuransi ini melengkapi, misalnya untuk pilihan kamar, atau berobat di luar negeri lewat Plan Extra dan Premier.' },
      { t: 'Preminya berapa?', j: 'Tergantung umur dan plan. Contoh resminya: umur 30, Plan Premier, Rp18.828.000 setahun.' },
      { t: 'Apa yang nggak ditanggung?', j: 'Yang umumnya nggak ditanggung: penyakit yang sudah ada sebelum daftar, penyakit di 30 hari pertama, kehamilan, dan kosmetik. Beberapa penyakit khusus masa tunggunya lebih lama.' },
    ],
  },
  kritis: {
    label: 'Sakit berat, nggak bisa kerja',
    slug: produkUntuk.kritis,
    buka: [
      'Kalau sakit berat, gaji bisa berhenti. Cicilan dan belanja nggak ikut berhenti.',
      'Asuransi penyakit kritis memberi uang tunai kalau diagnosisnya memenuhi syarat polis. Bebas dipakai buat apa saja.',
    ],
    tanya: [
      { t: 'Bedanya sama asuransi kesehatan?', j: 'Asuransi kesehatan membayar rumah sakit. Yang ini memberi uang ke kamu, buat cicilan, biaya hidup, atau perawatan di rumah.' },
      { t: 'Kapan nggak dibayar?', j: 'Kalau penyakitnya sudah ada sebelum daftar, muncul atau bergejala di 80 hari pertama, atau nggak sesuai definisi di polis.' },
      syariah,
    ],
  },
  meninggal: {
    label: 'Keluarga kalau aku nggak ada',
    slug: produkUntuk.meninggal,
    buka: [
      'Nggak enak dibahas, tapi keluarga yang paling merasakan. Asuransi jiwa memberi mereka uang supaya sekolah dan cicilan bisa tetap jalan.',
      'SmartLink Protection Life menggabungkannya dengan investasi. Nilai investasinya bisa naik, bisa juga turun.',
    ],
    tanya: [
      { t: 'Investasinya dijamin?', j: 'Nggak. Nilainya bisa lebih kecil dari premi yang kamu bayar.' },
      { t: 'Potongannya berapa?', j: 'Biaya akuisisi 40% premi dasar di tahun 1 sampai 3, 20% di tahun 4 sampai 6, lalu 0%. Ada juga biaya asuransi bulanan yang naik seiring umur, dan biaya lain.' },
      syariah,
    ],
  },
  dana: {
    label: 'Nanti tua, duitnya dari mana',
    slug: produkUntuk.dana,
    buka: [
      'Salah satu caranya: bayar premi lima tahun, lalu terima uang tunai tiap tahun dan jumlah besar di akhir.',
      'Contoh resmi Future Income: bayar Rp20 juta per tahun selama lima tahun. Total yang diterima Rp140 juta sampai tahun ke-15.',
    ],
    tanya: [
      { t: 'Itu untung besar?', j: 'Jangan buru-buru. Itu nilai nominal, dan uangnya terikat 15 tahun. Inflasi membuat daya belinya turun.' },
      { t: 'Boleh diambil di tengah jalan?', j: 'Bisa, tapi nilainya dapat jauh di bawah premi yang sudah dibayar.' },
      { t: 'Sama kayak deposito?', j: 'Bukan. Ini asuransi, dananya terikat lama, dan nggak dijamin Lembaga Penjamin Simpanan.' },
    ],
  },
};
