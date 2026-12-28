import { expect, it } from 'vitest';
import { agen } from './agen';
import { nomorWa } from '../lib/whatsapp';

it('identitas agen sudah lengkap untuk ditayangkan', () => {
  expect(agen.nama, 'nama agen').not.toBe('');
  expect(agen.lisensi, 'nomor lisensi').not.toBe('');
  expect(nomorWa(agen.whatsapp), 'nomor WhatsApp').not.toBeNull();
});
