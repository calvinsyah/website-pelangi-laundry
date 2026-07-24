# Pelangi Laundry Company Profile

Website company profile B2B bilingual untuk CV. Pelangi Sepuluh Bersaudara. Dibangun dengan Option A dari PRD: Vite, React, TypeScript, Tailwind CSS, dan React Router.

## Stack

- Vite 7
- React 19 + TypeScript
- Tailwind CSS v4
- React Router
- Lucide Icons
- Cloudflare Pages static hosting

## Development

Gunakan Node.js 22.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sebelum menjalankan aplikasi, isi nilai lokal di `.env.local`. Semua variable `VITE_*` akan menjadi bagian dari bundle frontend sehingga jangan masukkan secret/private key.

## Environment Variables

| Variable                      | Contoh                       | Keterangan                                 |
| ----------------------------- | ---------------------------- | ------------------------------------------ |
| `VITE_SITE_URL`               | `https://pelangilaundry.dev` | Domain produksi tanpa trailing slash       |
| `VITE_WHATSAPP_NUMBER`        | `6281234567890`              | Nomor WA, hanya angka dan kode negara      |
| `VITE_BUSINESS_PHONE_DISPLAY` | `+62 812-3456-7890`          | Format nomor yang tampil di website        |
| `VITE_ACTIVE_CLIENTS`         | `40`                         | Jumlah klien aktif yang sudah diverifikasi |
| `VITE_SHOW_MOCKUP_NOTICE`     | `false`                      | Gunakan `false` untuk produksi             |

## Deploy ke Cloudflare Pages

1. Push repository ini ke GitHub.
2. Buka Cloudflare Dashboard.
3. Pilih **Workers & Pages** lalu **Create application**.
4. Pilih **Pages** dan hubungkan repository GitHub.
5. Gunakan konfigurasi build berikut:

| Cloudflare setting     | Nilai           |
| ---------------------- | --------------- |
| Framework preset       | `Vite`          |
| Production branch      | `main`          |
| Build command          | `npm run build` |
| Build output directory | `dist`          |
| Root directory         | `/` atau kosong |
| Node version           | `22`            |

6. Tambahkan seluruh variable dari bagian Environment Variables ke **Settings > Environment variables**.
7. Jalankan deploy pertama.
8. Tambahkan domain `.dev` melalui **Custom domains**.
9. Pastikan nilai `VITE_SITE_URL` sama dengan custom domain, lalu jalankan deploy ulang.

File `public/_redirects` memastikan route bilingual dapat dibuka langsung atau di-refresh tanpa 404. File `public/_headers` menambahkan security headers dan mencegah URL preview `pages.dev` terindeks Google.

## Domain dan SEO

Konfigurasi awal menggunakan `https://pelangilaundry.dev`. Jika domain final berbeda, perbarui tiga lokasi berikut sebelum produksi:

- `VITE_SITE_URL` di Cloudflare Pages
- URL di `public/robots.txt`
- Semua URL di `public/sitemap.xml`

Title, description, canonical, Open Graph, dan hreflang ID/EN diperbarui otomatis berdasarkan route melalui `src/hooks/useSeo.ts`.

## Checklist Sebelum Produksi

- Ganti nomor WhatsApp placeholder melalui environment variable.
- Ganti jumlah klien aktif dengan angka terverifikasi.
- Ganti daftar dan logo klien placeholder.
- Ganti foto stock dengan foto operasional resmi.
- Verifikasi email, nomor telepon, dan jam operasional.
- Pastikan klaim kapasitas, SOP, Diversey, serta legalitas sudah disetujui perusahaan.
- Pastikan domain pada sitemap dan robots benar.
- Uji semua tombol WhatsApp pada versi ID dan EN.
- Uji refresh langsung pada seluruh route.

## Build Check

```bash
npm run build
```

Cloudflare Pages akan menghasilkan Preview Deployment untuk branch dan pull request, serta Production Deployment saat branch `main` diperbarui.
