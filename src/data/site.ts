/**
 * Konfigurasi situs.
 * Nomor WA & tautan ulasan diambil dari .env — tidak perlu ubah file ini,
 * cukup edit .env lalu restart dev server.
 */
export const CONFIG = {
  waNumber:     import.meta.env.VITE_WA_NUMBER     || "628568564145",
  phoneDisplay: import.meta.env.VITE_PHONE_DISPLAY || "0856-8564-145",
  reviewUrl:    import.meta.env.VITE_REVIEW_URL    || "",
};

/** Dua area WA — isi nomor di .env */
export const WA_AREAS = [
  {
    label:   "Admin 1",
    number:  import.meta.env.VITE_WA_SOLO    || "6285111218874",
    display: import.meta.env.VITE_WA_SOLO_DISPLAY || "0851-1121-8874",
  },
  {
    label:   "Admin 2",
    number:  import.meta.env.VITE_WA_PEKALONGAN    || "628156720578",
    display: import.meta.env.VITE_WA_PEKALONGAN_DISPLAY || "0815-6720-578",
  },
];

export const waMessages = {
  consult:          "Halo Ariana Tour, saya ingin konsultasi paket wisata.",
  askPackage:       "Halo Ariana Tour, saya ingin tanya paket wisata.",
  requestItinerary: "Halo Ariana Tour, saya ingin request itinerary.",
  review:           "Halo Ariana Tour, saya ingin memberi ulasan/masukan.",
};
