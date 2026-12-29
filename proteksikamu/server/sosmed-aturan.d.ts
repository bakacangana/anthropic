export type KunciSosmed = 'instagram' | 'tiktok' | 'facebook' | 'youtube' | 'threads' | 'linkedin' | 'x';
export type DaftarSosmed = Partial<Record<KunciSosmed, string>>;
export const SOSMED: { kunci: KunciSosmed; nama: string; situs: string[]; awalan: string }[];
export function rapikan(kunci: KunciSosmed, isi: unknown): { url?: string | null; galat?: string };
export function rapikanSemua(isi: unknown): { sosmed: DaftarSosmed; galat: DaftarSosmed };
