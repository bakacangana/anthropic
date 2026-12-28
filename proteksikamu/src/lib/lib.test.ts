import { describe, expect, it } from 'vitest';
import { arusFutureIncome, bagiTagihan, biayaAkuisisi, rupiah, rupiahRingkas } from './simulasi';
import { rekomendasi, pesanKuis, type Jawaban } from './kuis';
import { nomorWa, tautanWa } from './whatsapp';
import { cariProduk, produk } from '../data/produk';
import { sisaSetelah, tagihan } from '../data/tagihan';
import { mitos } from '../data/mitos';
import { hitungKeluarga, lamaBertahan } from './hitung';
import { topik } from '../data/obrolan';


describe('Future Income', () => {
  it('cocok dengan contoh RIPLAY 15 tahun', () => {
    const a = arusFutureIncome(15, 20_000_000);
    expect(a.tahun).toHaveLength(15);
    expect(a.totalBayar).toBe(100_000_000);
    expect(a.totalTerima).toBe(140_000_000);
    expect(a.tahun[4]).toEqual({ ke: 5, bayar: 20_000_000, terima: 4_000_000 });
    expect(a.tahun[14].terima).toBe(100_000_000);
  });
  it('cocok dengan contoh RIPLAY 20 tahun', () => {
    const a = arusFutureIncome(20, 20_000_000);
    expect(a.totalTerima).toBe(165_000_000);
    expect(a.tahun[19].terima).toBe(105_000_000);
  });
});

describe('biaya akuisisi SmartLink', () => {
  it('mengikuti tabel RIPLAY', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 20].map(biayaAkuisisi)).toEqual([40, 40, 40, 20, 20, 20, 0, 0]);
  });
});

describe('risiko sendiri Preferred Medical', () => {
  it('cocok dengan skenario 1 RIPLAY', () => {
    expect(bagiTagihan(100_000_000, 1, 'preferred')).toEqual({ anda: 6_000_000, allianz: 94_000_000 });
    expect(bagiTagihan(100_000_000, 1, 'asia')).toEqual({ anda: 12_000_000, allianz: 88_000_000 });
    expect(bagiTagihan(100_000_000, 1, 'sg')).toEqual({ anda: 25_000_000, allianz: 75_000_000 });
  });
  it('tidak menagih melebihi biaya', () => {
    expect(bagiTagihan(5_000_000, 2, 'sg')).toEqual({ anda: 5_000_000, allianz: 0 });
  });
});

describe('rupiah', () => {
  it('memformat gaya Indonesia', () => {
    expect(rupiah(19_285_000)).toBe('Rp19.285.000');
    expect(rupiahRingkas(187_500_000)).toBe('Rp187,5 juta');
    expect(rupiahRingkas(1_125_000_000)).toBe('Rp1,125 miliar');
    expect(rupiahRingkas(0)).toBe('Rp0');
  });
});

describe('kuis', () => {
  const dasar: Jawaban = { khawatir: 'kritis', prinsip: 'bebas', kesehatan: 'punya', tanggungan: 'tidak', lama: 'panjang' };
  it('mendahulukan kekhawatiran utama', () => {
    expect(rekomendasi(dasar).utama).toBe('critical-plus');
    expect(rekomendasi({ ...dasar, khawatir: 'sakit' }).utama).toBe('preferred-medical');
    expect(rekomendasi({ ...dasar, khawatir: 'meninggal' }).utama).toBe('smartlink-protection-life');
    expect(rekomendasi({ ...dasar, khawatir: 'dana' }).utama).toBe('future-income');
  });
  it('mengarahkan pilihan syariah ke Hasanah', () => {
    expect(rekomendasi({ ...dasar, prinsip: 'syariah' }).utama).toBe('allisya-ci-hasanah');
    expect(rekomendasi({ ...dasar, prinsip: 'syariah', khawatir: 'meninggal' }).utama).toBe('allisya-ci-hasanah');
  });
  it('tidak menawarkan produk konvensional kepada yang wajib syariah', () => {
    for (const khawatir of ['sakit', 'dana'] as const) {
      const h = rekomendasi({ ...dasar, prinsip: 'syariah', khawatir, kesehatan: 'belum' });
      expect(h.utama).toBeNull();
      expect(h.pendamping).toBeNull();
      expect(h.catatan.join(' ')).toMatch(/syariah/i);
    }
  });
  it('mengingatkan asuransi kesehatan bila belum punya', () => {
    expect(rekomendasi({ ...dasar, kesehatan: 'belum' }).pendamping).toBe('preferred-medical');
    expect(rekomendasi({ ...dasar, khawatir: 'sakit', kesehatan: 'belum' }).pendamping).not.toBe('preferred-medical');
  });
  it('memperingatkan bila dana hanya siap jangka pendek', () => {
    expect(rekomendasi({ ...dasar, lama: 'pendek' }).catatan.join(' ')).toMatch(/jangka panjang/);
  });
  it('menulis pesan yang bisa langsung dikirim', () => {
    const p = pesanKuis(dasar);
    expect(p).toContain('penyakit kritis');
    expect(p).toContain('Critical Plus');
  });
});

describe('WhatsApp', () => {
  it('menerima berbagai cara menulis nomor', () => {
    for (const n of ['081234567890', '+62 812-3456-7890', '6281234567890', '81234567890'])
      expect(nomorWa(n)).toBe('6281234567890');
  });
  it('menolak nomor kosong atau terlalu pendek', () => {
    expect(nomorWa('')).toBeNull();
    expect(nomorWa('0812')).toBeNull();
    expect(tautanWa('', 'halo')).toBeNull();
  });
  it('mengodekan pesan', () => {
    expect(tautanWa('081234567890', 'Halo & salam')).toBe('https://wa.me/6281234567890?text=Halo%20%26%20salam');
  });
});

describe('data produk', () => {
  it('punya lima produk lengkap dan tidak menayangkan yang belum terkonfirmasi', () => {
    expect(produk).toHaveLength(5);
    for (const p of produk) {
      expect(p.manfaat.length).toBeGreaterThan(2);
      expect(p.biaya.length).toBeGreaterThan(1);
      expect(p.pengecualian.length).toBeGreaterThan(2);
      expect(p.tanya.length).toBeGreaterThan(2);
    }
    const hasanah = JSON.stringify(produk.find((p) => p.slug === 'allisya-ci-hasanah'));
    expect(hasanah).not.toMatch(/Hasanah Cash[^.]*\d+%/);
  });
});

describe('obrolan', () => {
  it('setiap topik mengarah ke produk yang ada dan jujur soal batasannya', () => {
    for (const t of Object.values(topik)) {
      expect(cariProduk(t.slug)).toBeDefined();
      expect(t.tanya).toHaveLength(3);
      expect(t.tanya.map((x) => x.j).join(' ')).toMatch(/nggak|Bukan/i);
    }
  });
  it('angka contoh sama dengan perhitungan', () => {
    expect(topik.dana.buka.join(' ')).toContain(rupiahRingkas(arusFutureIncome(15, 20_000_000).totalTerima));
  });
});

it('tagihan contoh menghabiskan tabungan tepat sampai nol', () => {
  expect(sisaSetelah(0)).toBe(50_000_000);
  expect(sisaSetelah(1)).toBe(25_000_000);
  expect(sisaSetelah(tagihan.length)).toBe(0);
});

describe('hitung keluarga', () => {
  const dasar = { pengeluaran: 8e6, tabungan: 50e6, asuransi: 0, cicilan: 100e6, tahun: 5 };
  it('menghitung lama bertahan dan kekurangan', () => {
    expect(hitungKeluarga(dasar)).toEqual({ butuh: 580e6, punya: 50e6, bulan: 6, kurang: 530e6 });
  });
  it('kekurangan tidak pernah minus', () => expect(hitungKeluarga({ ...dasar, asuransi: 3e9 }).kurang).toBe(0));
  it('menulis lama dengan wajar', () => expect([0, 6, 12, 29].map(lamaBertahan)).toEqual(['Kurang dari sebulan', '6 bulan', '1 tahun', '2 tahun 5 bulan']));
});
it('kartu mitos berisi campuran yang adil', () => {
  expect(mitos).toHaveLength(8);
  expect(mitos.filter((m) => m.fakta).length).toBeGreaterThanOrEqual(3);
});
