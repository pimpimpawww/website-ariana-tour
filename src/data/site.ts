/**
 * Konfigurasi situs. Nomor WhatsApp & tautan ulasan diambil dari .env
 * (VITE_WA_NUMBER, VITE_PHONE_DISPLAY, VITE_REVIEW_URL).
 */
export const CONFIG = {
  waNumber: import.meta.env.VITE_WA_NUMBER || "628568564145",
  phoneDisplay: import.meta.env.VITE_PHONE_DISPLAY || "0856-8564-145",
  reviewUrl: import.meta.env.VITE_REVIEW_URL || "",
};

export const waMessages = {
  consult:
    "Halo Ariana Tour, saya ingin konsultasi paket wisata.",
  askPackage:
    "Halo Ariana Tour, saya ingin tanya paket wisata.",
  requestItinerary:
    "Halo Ariana Tour, saya ingin request itinerary.",
  review:
    "Halo Ariana Tour, saya ingin memberi ulasan/masukan.",
};
