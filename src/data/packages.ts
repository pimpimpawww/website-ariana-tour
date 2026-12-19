export interface Pkg {
  badge: string;
  name: string;
  dur: string;
  dest: string;
  items: string[];
  old: string;
  price: string;
  img: string;
  g: string;
}

/** PAKET PROMO — ganti harga & detail di sini (TODO dari KIRO-SPEC.md). */
export const PACKAGES: Pkg[] = [
  {badge:"Best Seller", name:"Study Tour Jogja – Semarang", dur:"3 Hari 2 Malam", dest:"Jogja",
   items:["Bus pariwisata AC + BBM & tol","Hotel & makan sesuai paket","Tiket obyek wisata","Tour leader & P3K"], old:"Rp [harga normal]", price:"Rp [harga promo]/pax", img:"pkg1.jpg", g:"#2a4d8f,#6fa3e0"},
  {badge:"Promo Spesial", name:"Wisata Religi Wali Songo", dur:"3 Hari 2 Malam", dest:"Wali Songo",
   items:["Bus pariwisata nyaman","Penginapan & konsumsi","Pembimbing ziarah","Asuransi perjalanan"], old:"Rp [harga normal]", price:"Rp [harga promo]/pax", img:"pkg2.jpg", g:"#1c5b4a,#4fb08a"},
  {badge:"Favorit", name:"Paket Bali Dewata", dur:"4 Hari 3 Malam", dest:"Bali",
   items:["Transport Jawa–Bali PP","Hotel & sarapan","Wisata pantai, pura & oleh-oleh","Tour guide lokal"], old:"Rp [harga normal]", price:"Rp [harga promo]/pax", img:"pkg3.jpg", g:"#1f5a8a,#e0a15a"},
  {badge:"Petualangan", name:"Paket Lombok Rinjani View", dur:"4 Hari 3 Malam", dest:"Lombok",
   items:["Tiket & transport sesuai paket","Hotel & makan","Pantai & wisata utama","Pendamping berpengalaman"], old:"Rp [harga normal]", price:"Rp [harga promo]/pax", img:"pkg4.jpg", g:"#1f6b6b,#4aa0a0"},
  {badge:"Hemat", name:"Bromo Sunrise & Malang", dur:"3 Hari 2 Malam", dest:"Bromo & Jawa Timur",
   items:["Bus + jeep Bromo","Hotel & makan","Wisata Malang–Batu","Tour leader"], old:"Rp [harga normal]", price:"Rp [harga promo]/pax", img:"pkg5.jpg", g:"#6b4a3a,#c58a5a"},
  {badge:"Instansi / Rombongan", name:"Sewa Bus Pariwisata", dur:"Harian / Paket", dest:"Sewa Armada",
   items:["Big bus, medium, Elf & Hiace","Driver & kru berpengalaman","Armada terawat & ber-AC","Bisa request rute"], old:"", price:"Hubungi untuk penawaran", img:"pkg6.jpg", g:"#333,#777"}
];
