export interface FeatureVideoItem {
  /** Nama file thumbnail di public/assets. */
  img: string;
  g: string;
  /** TODO: isi link YouTube embed saat dokumentasi siap. */
  video: string;
  label: string;
}

export const FEATURE = {
  titleParts: ["Travel and", "Enjoy the", "Beauty of", "Nature"],
  desc: "Dari pantai Bali yang memesona hingga kawah Bromo yang megah, kami rancang setiap perjalanan agar nyaman dari titik jemput hingga kembali pulang. Anda tinggal menikmati — urusan teknis kami yang tangani.",
  bg: "feature.jpg",
  videos: [
    {img:"video1.jpg", g:"#0b2a6b,#0d7f8f", video:"", label:"Putar video 1"},
    {img:"video2.jpg", g:"#0d7f8f,#0b2a6b", video:"", label:"Putar video 2"},
  ] as FeatureVideoItem[],
};
