export interface Destination {
  n: string;
  /** Nama file di public/assets (gradient dipakai selama foto belum ada). */
  img: string;
  g: string;
  dest: string;
}

/** Kartu destinasi (sesuai referensi: 3 kartu). */
export const DESTS: Destination[] = [
  {n:"Gunung Bromo, Jawa Timur", img:"bromo.jpg", g:"#6b4a3a,#c58a5a", dest:"Bromo & Jawa Timur"},
  {n:"Bali, Indonesia", img:"bali.jpg", g:"#1f5a8a,#e0a15a", dest:"Bali"},
  {n:"Semarang, Jawa Tengah", img:"semarang.jpg", g:"#1a4a6b,#2a7a9a", dest:"Semarang & Sekitarnya"}
];
