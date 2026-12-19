export interface Slide {
  /** Judul hero, boleh mengandung <br> seperti di versi asli. */
  t: string;
  l: string;
  r: string;
  img: string;
}

/** Slide hero (01–05). Taruh foto di public/assets/hero1.jpg dst. */
export const SLIDES: Slide[] = [
  {t:"Wonderful<br>Indonesia", l:"Dari Sabang sampai Merauke, Indonesia menyimpan ribuan cerita. Ariana Tour menemani langkah Anda menjelajahinya dengan aman dan nyaman.", r:"Paket wisata Jawa, Bali & Lombok, lengkap dengan armada, hotel, tiket obyek wisata, dan tour leader berpengalaman.", img:"hero1.jpg"},
  {t:"Pesona<br>Bali", l:"Pulau Dewata dengan pantai, sawah terasering, dan budaya yang memikat — liburan impian bersama keluarga.", r:"Paket Bali fleksibel untuk keluarga, rombongan, dan instansi.", img:"hero2.jpg"},
  {t:"Gunung<br>Bromo", l:"Saksikan sunrise di atas lautan awan Bromo, salah satu panorama paling ikonik di Jawa Timur.", r:"Termasuk jeep, pendamping, dan itinerary yang dirancang efisien.", img:"hero3.jpg"},
  {t:"Eksotis<br>Lombok", l:"Rinjani, Gili, dan pantai berpasir putih. Lombok menunggu untuk Anda jelajahi.", r:"Cocok untuk liburan santai maupun petualangan.", img:"hero4.jpg"},
  {t:"Wisata<br>Religi", l:"Ziarah Wali Songo yang khusyuk, nyaman, dan terjadwal rapi bersama pendamping yang berpengalaman.", r:"Populer untuk jamaah, majelis taklim, dan keluarga besar.", img:"hero5.jpg"}
];
