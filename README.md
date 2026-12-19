# Ariana Tour & Travel — Landing Page

React + Vite + TypeScript + Tailwind (v4), dipecah dari `index.html` satu file menjadi komponen-komponen tanpa mengubah tampilan.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output ke dist/
npm run preview  # pratinjau hasil build
```

## Struktur

- `src/components/` — Navbar, Hero, TrustBar, TravelFinder, DestinationCards,
  PromoPackages, Services, FeatureVideo, About, Partners, RateUs, Footer, WhatsAppFloat
- `src/data/` — site.ts (CONFIG), slides.ts, destinations.ts, packages.ts,
  services.ts, partners.ts, finder.ts, feature.ts
- `src/lib/wa.ts` — helper `waLink`/`openWa` untuk tombol wa.me berpesan otomatis
- `src/index.css` — Tailwind + seluruh style asli dari `index.html` lama
- `public/assets/` — foto (logo, hero1–5, bromo/bali/rinjani, pkg1–6, feature, video1–2)

## Konfigurasi

Nomor WhatsApp, nomor tampilan di footer, dan link ulasan Google Maps diatur lewat `.env`:

```
VITE_WA_NUMBER=628568564145
VITE_PHONE_DISPLAY=0856-8564-145
VITE_REVIEW_URL=
```

Salin dari `.env.example`. Selama foto belum ada, tiap kartu menampilkan
gradient warna cadangan; cukup taruh file bernama sama di `public/assets/`.
Harga paket diisi di `src/data/packages.ts`.
