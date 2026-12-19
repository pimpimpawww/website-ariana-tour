# Ariana Tour & Travel – Spec untuk Kiro

## Tujuan
Website landing page biro tour & travel dengan layout mengikuti `assets/referensi-ui.jpg`, brand mengikuti `assets/logo.jpeg`, semua tombol CTA terhubung ke WhatsApp.

## Brand
- Warna: navy `#0b2a6b`, biru `#0a4fb3`, emas `#c9992b` / `#f0cf75`, hitam `#000`
- Font: Montserrat (judul), Poppins (caption kartu)
- Tagline: *Every Journey, A Beautiful Story.* dan *Senyum Anda adalah Kebanggaan Kami*
- WhatsApp: 0856-8564-145 → `628568564145` (ubah di `CONFIG` pada `index.html`)

## Struktur halaman (urut dari atas)
1. **Hero** – navbar (Home, About, Promo, Rate Us + tombol Hubungi Kami), judul besar, 2 kolom deskripsi, penanda slide 01–05, 2 tombol CTA
2. **Trust bar** – 4 poin kepercayaan (sejak 2013, resmi, one stop, nego)
3. **Finder** – pill Location > Type > Destination > Choose Your Travel (kirim pilihan ke WhatsApp)
4. **Destinasi** – 3 kartu foto (Bromo, Bali, Rinjani)
5. **Paket Promo** – 6 kartu paket + tombol "Pesan via WhatsApp"
6. **Layanan** – 8 layanan sesuai company profile
7. **Travel and Enjoy** – teks besar + 2 thumbnail video
8. **About & Legalitas** – visi misi, akta, notaris
9. **Partner** – 10 instansi dari company profile
10. **Rate Us** – ajakan ulasan
11. **Footer** – contact person, alamat, tagline + tombol WhatsApp mengambang

## Yang perlu kamu isi (TODO)
| Item | Lokasi |
|---|---|
| Harga normal & promo tiap paket | array `PACKAGES` di `index.html` |
| Foto hero | `assets/hero1.jpg` … `hero5.jpg` |
| Foto destinasi | `assets/bromo.jpg`, `bali.jpg`, `rinjani.jpg` |
| Foto paket | `assets/pkg1.jpg` … `pkg6.jpg` |
| Foto section "Travel and Enjoy" | `assets/feature.jpg`, `video1.jpg`, `video2.jpg` |
| Link video dokumentasi | atribut `data-video` pada tombol `.vid` |
| Link ulasan Google Maps | `CONFIG.reviewUrl` |
| Email perusahaan | di company profile masih kosong ("--") |

Selama foto belum ada, tampil gradient warna sebagai pengganti.

## Prompt yang bisa ditempel ke Kiro
> Gunakan `index.html` sebagai basis. Pecah menjadi project terstruktur (React/Vite atau Next.js + Tailwind) tanpa mengubah tampilan: komponen Navbar, Hero, TrustBar, TravelFinder, DestinationCards, PromoPackages, Services, FeatureVideo, About, Partners, RateUs, Footer, WhatsAppFloat. Pindahkan data ke `src/data/*.ts`, nomor WhatsApp ke `.env`. Pertahankan teks copywriting, warna brand, dan perilaku semua tombol yang membuka `wa.me` dengan pesan otomatis. Pastikan responsif mobile-first dan skor Lighthouse > 90.

## Catatan konten
- Klaim "satu-satunya biro perjalanan wisata yang sah di Kabupaten Pemalang" ada di company profile, tapi di website saya tulis lebih aman ("Biro Wisata Resmi Pemalang"). Kalau mau memakai klaim aslinya, pastikan masih akurat.
- Belum ada testimoni pelanggan di data yang diberikan, jadi tidak saya buat-buat. Tambahkan testimoni asli nanti agar makin meyakinkan.
- Nama dan detail armada/PO di company profile tidak ditampilkan di halaman utama; bisa dijadikan halaman "Armada" berikutnya.
