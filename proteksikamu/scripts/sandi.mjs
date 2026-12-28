// Membuat isi ADMIN_SANDI dan ADMIN_RAHASIA. Kata sandinya diketik, tidak pernah ditulis ke berkas.
import { randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { acakSandi } from '../server/masuk.js';

const t = createInterface({ input: process.stdin, output: process.stdout });
const sandi = await t.question('Kata sandi admin (minimal 12 huruf): ');
t.close();
if (sandi.length < 12) { console.error('Terlalu pendek.'); process.exit(1); }
console.log(`\nADMIN_SANDI=${acakSandi(sandi)}\nADMIN_RAHASIA=${randomBytes(32).toString('hex')}`);
