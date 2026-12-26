export interface Partner {
  name: string;
  trip: string;
}

/** Semua instansi yang pernah bekerja sama dengan Ariana Tour. */
export const PARTNERS: Partner[] = [
  // Data lama
  ["SMK Texmaco Pemalang",              "Jogjakarta"],
  ["TK & KB Al Irsyad Al Islamiyah",    "Semarang"],
  ["SPS Melati",                        "Kuningan"],
  ["SD Negeri 7 Mulyoharjo",            "Kuningan"],
  ["Jamaah Al Amanah",                  "Semarang"],
  ["Jamaah Al Hidayah",                 "Wali Jatim"],
  ["Puskesmas Mulyoharjo",              "Jogjakarta"],
  ["Muslimat NU Kab. Pemalang",         "Bali"],
  ["SD Negeri 6 Pelutan",               "Bogor"],
  ["SD Negeri 12 Pelutan",              "Kuningan"],
  // Tambahan baru
  ["Sirie Developer",                   "Purwokerto"],
  ["Bumdesma Petarukan",                "Jogjakarta"],
  ["Study Tiru Peningkatan Kapasitas Kader Kec. Petarukan", "Purwokerto"],
  ["MT Miftahul Huda Banjardawa",       "Bukit Sekipan"],
  ["MT Khoirunnisa",                    "Bandung"],
  ["Kelurahan Petarukan",               "Outbond & Paintball Moga"],
  ["Kader Gizi & Kesehatan Kec. Petarukan", "Gucci"],
  ["Alumni TK ABA",                     "Lembang, Bandung"],
].map(([name, trip]) => ({ name, trip }) as Partner);
