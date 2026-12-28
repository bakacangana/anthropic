export function nomorWa(tulisan: string): string | null {
  const digit = tulisan.replace(/\D/g, '');
  const lokal = digit.replace(/^(62|0)/, '');
  return /^8\d{8,11}$/.test(lokal) ? `62${lokal}` : null;
}

export function tautanWa(nomor: string, pesan: string): string | null {
  const n = nomorWa(nomor);
  return n && `https://wa.me/${n}?text=${encodeURIComponent(pesan)}`;
}
