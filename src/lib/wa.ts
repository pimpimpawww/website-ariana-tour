import { CONFIG } from "../data/site";

/** Susun link wa.me dengan pesan terenkode. */
export const waLink = (msg: string): string =>
  `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(msg)}`;

/** Buka WhatsApp di tab baru dengan pesan otomatis. */
export const openWa = (msg: string): void => {
  window.open(waLink(msg), "_blank", "noopener");
};

/** Nama file gambar pakai root /assets karena file ada di public/assets. */
export const asset = (path: string): string => `/assets/${path}`;
