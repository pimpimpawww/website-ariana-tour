export interface Partner {
  name: string;
  trip: string;
}

/** 10 instansi dari company profile. */
export const PARTNERS: Partner[] = [
  ["SMK Texmaco Pemalang","Jogjakarta"],["TK & KB Al Irsyad Al Islamiyah","Semarang"],["SPS Melati","Kuningan"],
  ["SD Negeri 7 Mulyoharjo","Kuningan"],["Jamaah Al Amanah","Semarang"],["Jamaah Al Hidayah","Wali Jatim"],
  ["Puskesmas Mulyoharjo","Jogjakarta"],["Muslimat NU Kab. Pemalang","Bali"],["SD Negeri 6 Pelutan","Bogor"],["SD Negeri 12 Pelutan","Kuningan"]
].map(([name, trip]) => ({ name, trip }) as Partner);
