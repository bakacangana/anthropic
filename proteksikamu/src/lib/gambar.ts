const L = 1080, T = 1920, TINTA = '#20124d';

function baris(c: CanvasRenderingContext2D, teks: string, lebar: number) {
  const hasil: string[] = [];
  let kini = '';
  for (const k of teks.split(' ')) {
    if (kini && c.measureText(`${kini} ${k}`).width > lebar) { hasil.push(kini); kini = k; } else kini = kini ? `${kini} ${k}` : k;
  }
  return [...hasil, kini];
}

/** Kartu ukuran Story. Dibuat di perangkat pengunjung, tidak dikirim ke mana pun. */
export async function kartuSkor(skor: number, dari: number, komentar: string): Promise<File> {
  await Promise.all([document.fonts.load('80px "Bagel Fat One"'), document.fonts.load('700 48px "Figtree Variable"')]);
  const k = document.createElement('canvas');
  k.width = L; k.height = T;
  const c = k.getContext('2d')!;
  const tulis = (teks: string, x: number, y: number, ukuran: number, font: string, lebar: number) => {
    c.font = `${font.startsWith('Fig') ? '700 ' : ''}${ukuran}px "${font}"`;
    c.fillStyle = TINTA;
    baris(c, teks, lebar).forEach((b, i) => c.fillText(b, x, y + i * ukuran * 1.08));
  };
  c.fillStyle = '#c8b5ff'; c.fillRect(0, 0, L, T);
  tulis('Tebak mitos asuransi, skorku', 90, 330, 116, 'Bagel Fat One', 900);
  c.save();
  c.translate(L / 2, 1080); c.rotate(-0.04);
  c.beginPath(); c.roundRect(-430, -330, 860, 660, [90, 90, 90, 24]);
  c.fillStyle = '#ffe14d'; c.fill(); c.lineWidth = 12; c.strokeStyle = TINTA; c.stroke();
  c.textAlign = 'center';
  tulis(`${skor}/${dari}`, 0, 60, 330, 'Bagel Fat One', 900);
  tulis(komentar, 0, 200, 52, 'Figtree Variable', 740);
  c.restore();
  tulis('Kamu bisa berapa?', 90, 1610, 84, 'Bagel Fat One', 900);
  tulis('proteksikamu.id/mitos', 90, 1710, 52, 'Figtree Variable', 900);
  const isi = await new Promise<Blob | null>((ok) => k.toBlob(ok, 'image/png'));
  if (!isi) throw new Error('kanvas kosong');
  return new File([isi], 'mitos-asuransi.png', { type: 'image/png' });
}
