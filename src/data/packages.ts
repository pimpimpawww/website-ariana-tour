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

export const PACKAGES: Pkg[] = [
  {
    badge: "Best Seller",
    name: "Study Tour Jogja – Semarang",
    dur: "By Request",
    dest: "Jogja",
    items: [
      "Bus pariwisata AC + BBM & tol",
      "Saloka & Heha Sky View",
      "KRL Palur Maguwo & Museum Seno Budoyo",
      "Malioboro, Wisata Bakpia & Lava Tour Merapi",
      "Hotel, makan & tour leader",
      "Destinasi bisa request",
    ],
    old: "",
    price: "Hubungi untuk penawaran",
    img: "pkg1.jpg",
    g: "#2a4d8f,#6fa3e0",
  },
  {
    badge: "Promo Spesial",
    name: "Wisata Religi Wali Songo",
    dur: "3 Hari 2 Malam",
    dest: "Wali Songo",
    items: [
      "Bus pariwisata nyaman",
      "Penginapan & konsumsi",
      "Pembimbing ziarah berpengalaman",
      "Asuransi perjalanan",
    ],
    old: "",
    price: "Hubungi untuk penawaran",
    img: "pkg2.jpg",
    g: "#1c5b4a,#4fb08a",
  },
  {
    badge: "Favorit",
    name: "Paket Bali Dewata",
    dur: "5 Hari 4 Malam",
    dest: "Bali",
    items: [
      "Transport Jawa–Bali PP",
      "Hotel & sarapan",
      "Wisata pantai, pura & oleh-oleh",
      "Tour guide lokal",
    ],
    old: "",
    price: "Mulai Rp 1.900.000/pax",
    img: "pkg3.jpg",
    g: "#1f5a8a,#e0a15a",
  },
  {
    badge: "Hemat",
    name: "Bromo Sunrise",
    dur: "Day Trip (tanpa menginap)",
    dest: "Bromo & Jawa Timur",
    items: [
      "Transport PP dari Pemalang",
      "Jeep Bromo & tiket masuk",
      "Tour leader & P3K",
      "Cocok untuk rombongan",
    ],
    old: "",
    price: "Mulai Rp 950.000/pax",
    img: "pkg5.jpg",
    g: "#6b4a3a,#c58a5a",
  },
  {
    badge: "Hidden Gem",
    name: "Karimun Jawa Standar",
    dur: "By Request",
    dest: "Karimun Jawa",
    items: [
      "Bus pariwisata + Kapal Bahari Ekspress PP",
      "Homestay 1 kamar 2 orang",
      "Makan sesuai program",
      "Snorkeling, P3K & asuransi",
      "Pemandu lokal HPI Karimun Jawa",
    ],
    old: "",
    price: "Mulai Rp 1.600.000/pax",
    img: "pkg4.jpg",
    g: "#0a6b8f,#1ab8e0",
  },
  {
    badge: "Premium",
    name: "Karimun Jawa Premium ✈",
    dur: "By Request",
    dest: "Karimun Jawa",
    items: [
      "Penerbangan PK VVH dari Semarang PP",
      "Transport airport & tour darat/laut",
      "Hotel, makan 6x & BBQ fish",
      "Snorkeling, boat & guide profesional",
      "Dokumentasi video, foto & drone",
      "Aqua, P3K & free tiket masuk",
    ],
    old: "",
    price: "Hubungi untuk penawaran",
    img: "pkg6.jpg",
    g: "#0a3d6b,#0a9fb3",
  },
  {
    badge: "Sejuk & Indah",
    name: "Dieng Plateau",
    dur: "2 Hari 1 Malam",
    dest: "Dieng",
    items: [
      "Transport PP dari Pemalang",
      "Hotel/homestay & makan",
      "Kawah Sikidang, Telaga Warna & Candi Arjuna",
      "Tour leader & P3K",
    ],
    old: "",
    price: "Mulai Rp 1.000.000/pax",
    img: "pkg7.jpg",
    g: "#2a6b3a,#5ab08a",
  },
  {
    badge: "Instansi / Rombongan",
    name: "Sewa Bus Pariwisata",
    dur: "Harian / Paket",
    dest: "Sewa Armada",
    items: [
      "Big bus, medium, Elf & Hiace",
      "Driver & kru berpengalaman",
      "Armada terawat & ber-AC",
      "Bisa request rute",
    ],
    old: "",
    price: "Hubungi untuk penawaran",
    img: "pkg8.jpg",
    g: "#333,#666",
  },
];
