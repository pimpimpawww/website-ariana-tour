export interface Service {
  icon: string;
  title: string;
  desc: string;
}

/** 8 layanan sesuai company profile. */
export const SERVICES: Service[] = [
  ["🚌","Sewa Armada Wisata","Luxury big bus, medium, long Elf & Hiace untuk rombongan."],
  ["🗺️","Paket Wisata","Jawa, Bali & Lombok, dari liburan keluarga hingga gathering."],
  ["🎓","Study Tour & Kunjungan Industri","Aman, edukatif, dan terjadwal rapi untuk sekolah & kampus."],
  ["🕌","Wisata Religi Wali Songo","Ziarah nyaman bersama pendamping berpengalaman."],
  ["🎉","Paket Hari Besar & Khusus","Lebaran, libur panjang, dan paket sesuai kebutuhan."],
  ["🏕️","Paket Outbound","Team building seru untuk perusahaan & komunitas."],
  ["🎟️","Reservasi Tiket, Hotel & Restoran","Satu pintu, tanpa ribet urus sendiri."],
  ["🚗","Rental Mobil","Perorangan & instansi, harian maupun bulanan."]
].map(([icon, title, desc]) => ({ icon, title, desc }) as Service);
