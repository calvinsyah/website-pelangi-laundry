# Product Requirements Document (PRD)
# Website Company Profile — Pelangi Laundry (CV. Pelangi Sepuluh Bersaudara)

| Info | Detail |
|---|---|
| Versi Dokumen | 1.0 |
| Tanggal | 17 Juli 2026 |
| Disusun untuk | CV. Pelangi Sepuluh Bersaudara (Pelangi Laundry) |
| Jenis Produk | Website Company Profile (Marketing Site) |
| Framework | Next.js |
| CTA Utama | WhatsApp Click-to-Chat |

---

## 1. Ringkasan Eksekutif

Pelangi Laundry adalah penyedia jasa laundry profesional yang melayani segmen B2B: rumah sakit (linen infeksius & non-infeksius), hotel, spa, dan restoran. Saat ini profil perusahaan hanya tersedia dalam bentuk PDF/company profile statis. Dibutuhkan sebuah **website company profile** yang:

1. Menampilkan kredibilitas perusahaan (legalitas, pengalaman, kerja sama dengan hotel besar seperti Life Group).
2. Mengomunikasikan layanan secara jelas ke calon klien institusi (rumah sakit, hotel, dsb).
3. Mengarahkan setiap calon klien untuk **langsung menghubungi via WhatsApp** — sebagai satu-satunya jalur konversi utama, tanpa friksi form yang panjang.
4. Membawa kesan visual **bersih, wangi (segar), dan profesional** — merefleksikan sifat inti bisnis laundry itu sendiri.

---

## 2. Tujuan Bisnis & Success Metrics

| Tujuan | Metrik Keberhasilan (KPI) |
|---|---|
| Meningkatkan jumlah leads B2B | Jumlah klik tombol WhatsApp / bulan |
| Membangun kepercayaan (trust) | Waktu tinggal (time on page) di halaman Legalitas & Kerjasama |
| Mempermudah proses onboarding klien baru | Penurunan pertanyaan repetitif (linen infeksius, jadwal, dsb) karena sudah terjawab di web |
| Visibilitas di pencarian lokal | Ranking untuk kata kunci seperti "jasa laundry rumah sakit Surabaya", "laundry hotel Surabaya" |

---

## 3. Target Pengguna (Personas)

1. **Manajer Housekeeping / Purchasing Hotel** — mencari vendor laundry linen yang higienis, terjadwal, dan sudah punya rekam jejak dengan hotel lain.
2. **Bagian Sanitasi/Logistik Rumah Sakit** — butuh kepastian standar penanganan linen infeksius, legalitas usaha, dan SOP kebersihan.
3. **Pemilik Restoran/Spa** — mencari solusi laundry rutin dengan harga kompetitif dan proses simpel.

Ketiga persona ini punya kebutuhan sama di ujung funnel: **ingin cepat menghubungi tim sales via chat**, bukan mengisi form panjang.

---

## 4. Ruang Lingkup (Scope)

### 4.1 Termasuk (In-Scope v1)
- Website multi-halaman (bukan single page murni) menggunakan Next.js App Router
- Konten berbasis company profile yang dilampirkan
- Floating WhatsApp CTA button (sticky, di semua halaman)
- CTA WhatsApp kontekstual di tiap section penting
- Galeri visual peralatan & aktivitas
- Trust badge legalitas (bukan menampilkan dokumen mentah — lihat catatan privasi di §11)
- Logo mitra kerja sama (Life Hotels Group, dll — dengan izin)
- SEO dasar (metadata, sitemap, robots.txt, schema LocalBusiness)
- Fully responsive (mobile-first, karena mayoritas trafik B2B tetap sering dari HP)

### 4.2 Tidak Termasuk (Out-of-Scope v1)
- Sistem booking/order online otomatis
- Portal tracking status cucian untuk klien
- CMS penuh (headless CMS) — direkomendasikan sebagai fase 2
- Multi-bahasa (EN) — disiapkan strukturnya, tapi konten EN menyusul fase 2
- Live chat widget selain WhatsApp

---

## 5. Struktur Situs (Sitemap)

```
/                    → Home (Hero, ringkasan, layanan singkat, trust bar, CTA)
/tentang-kami        → Tentang Kami, Visi & Misi, Struktur Organisasi, Legalitas
/layanan             → Layanan Kami (Linen Infeksius/Non-Infeksius), Manajemen Linen,
                        Kelebihan Kami, SOP (ringkasan)
/galeri              → Visualisasi Peralatan, Aktivitas & Lokasi
/kerjasama           → Mitra kerja sama (hotel/klien)
/kontak              → Form kontak ringan + alamat + peta + CTA WhatsApp besar

Komponen global      → Navbar sticky, Footer, Floating WhatsApp Button (semua halaman)
```

> **Rekomendasi:** gunakan struktur multi-halaman (bukan satu halaman panjang) agar setiap topik punya URL sendiri untuk kebutuhan SEO (mis. halaman `/layanan` bisa ranking untuk "jasa laundry linen rumah sakit").

---

## 6. Spesifikasi Konten per Halaman

### 6.1 Home (`/`)
- **Hero section**: Headline + sub-headline + 2 CTA (Primer: "Chat via WhatsApp", Sekunder: "Lihat Layanan")
  - Contoh headline: *"Mitra Laundry Profesional untuk Rumah Sakit, Hotel & Restoran Anda"*
  - Sub-headline: *"Higienis, terjadwal, dan dipercaya oleh Life Hotels Group — sejak berdiri di Surabaya."*
- **Trust bar**: logo mitra kerja sama + badge "Berizin Resmi (NIB & NPWP Terverifikasi)"
- **3 Pilar Layanan** (card): Linen Infeksius, Linen Non-Infeksius, Manajemen Linen
- **Kelebihan Kami** (4 poin dari company profile: fasilitas & peralatan berkualitas, karyawan berpengalaman, teknologi terkini + APD + Diversey chemical, jadwal pencucian terjadwal)
- **Preview galeri peralatan** (3–4 foto)
- **CTA akhir** sebelum footer: "Diskusikan kebutuhan laundry institusi Anda sekarang"

### 6.2 Tentang Kami (`/tentang-kami`)
- Narasi "Tentang Kami" (dari PDF, ditulis ulang agar ringkas & enak dibaca web)
- **Visi**: Menjadi pilihan utama dalam layanan laundry dengan memberikan kemudahan dan menghasilkan SDM yang handal melalui manajemen modern
- **Misi**: Jasa laundry profesional, penuh perhatian, tulus, ramah, berorientasi kepuasan pelanggan
- **Struktur Organisasi** (opsional ditampilkan ringkas: Pimpinan → Keuangan & Supervisi → Tim Produksi & Transportasi) — tampilkan sebagai infografik sederhana, bukan foto dokumen
- **Legalitas** — tampilkan sebagai **badge/ikon**, bukan scan dokumen asli (NIB, NPWP, SK Kemenkumham, PM-K3L, SPPL) — lihat §11 soal privasi data

### 6.3 Layanan Kami (`/layanan`)
- **Linen Infeksius**: standar kebersihan & keamanan tinggi, penghilangan kontaminan/patogen
- **Linen Non-Infeksius**: efisien, berkualitas tinggi, mendukung operasional hotel/spa/restoran
- **Manajemen Linen**: air terfiltrasi, pemisahan berdasarkan jenis/warna/vendor, minimalisir risiko tertukar/hilang
- **SOP Pelangi Laundry**: ringkasan alur kerja (terima → sortir → cuci → keringkan → setrika/lipat → kemas → antar) — *catatan: detail SOP lengkap tidak tersedia di file company profile yang dilampirkan, perlu konfirmasi ke klien untuk konten lengkap bagian ini*
- **Kelebihan Kami**: 4 poin (fasilitas, SDM, teknologi & APD, jadwal terjadwal)

### 6.4 Galeri (`/galeri`)
- Visualisasi Peralatan (mesin cuci industrial, extractor, dryer, tandon filtrasi air)
- Aktivitas & Lokasi (proses pelipatan, pencucian, armada, workshop)
- Gunakan grid galeri dengan lightbox on-click

### 6.5 Kerjasama (`/kerjasama`)
- Logo mitra (Life Styles Hotel, The Life Hotels) + narasi kepercayaan & komitmen pelayanan
- Placeholder untuk menambah logo mitra baru ke depannya

### 6.6 Kontak (`/kontak`)
- Alamat: Jl. Kertajaya II no. 8, Surabaya
- Nomor WhatsApp: 0812-3488-664 (tombol besar "Chat Sekarang")
- Email: bersaudarapelangi@gmail.com
- Peta lokasi (Google Maps embed)
- Form kontak ringan (Nama, Institusi, Kebutuhan, Nomor WA) — submit akan **mengarahkan ke WhatsApp dengan pesan ter-prefill**, bukan mengirim email (menghindari kebutuhan backend di v1)

---

## 7. Sistem Desain — "AquaFresh Clean" (Template Kustom)

Tema visual dirancang untuk membangkitkan tiga kesan sekaligus: **bersih (clean), wangi/segar (fresh), profesional (trustworthy)** — direpresentasikan lewat palet biru-tosca yang tenang, banyak white space, dan motif garis gelombang halus (terinspirasi dari elemen "wave" pada logo asli Pelangi, disederhanakan jadi motif air/kesegaran satu warna).

### 7.1 Palet Warna

| Token | Hex | Penggunaan |
|---|---|---|
| `--color-primary` (Deep Teal) | `#0B4F6C` | Navbar, heading utama, tombol sekunder |
| `--color-accent` (Fresh Mint) | `#4ECDC4` | Aksen, ikon, hover state, garis dekoratif |
| `--color-surface-tint` | `#EEF9F8` | Background alternatif antar-section |
| `--color-bg` | `#FFFFFF` | Background utama |
| `--color-text` | `#1F2A37` | Teks utama (bukan hitam pekat, lebih lembut) |
| `--color-text-muted` | `#6B7280` | Teks sekunder/caption |
| `--color-border` | `#E4EEF0` | Divider, border card |
| `--color-whatsapp` | `#25D366` | **Khusus tombol CTA WhatsApp saja** |

### 7.2 Tipografi
- **Heading**: `Plus Jakarta Sans` (SemiBold/Bold) — modern, geometris, terasa profesional tapi tidak kaku
- **Body**: `Inter` (Regular/Medium) — keterbacaan tinggi di semua ukuran layar
- Skala: H1 40–56px / H2 32px / H3 22–24px / Body 16–18px, line-height 1.6, letter-spacing sedikit longgar pada heading

### 7.3 Komponen UI
- **Tombol Primer**: solid `--color-whatsapp`, ikon WhatsApp, rounded-full, shadow lembut — dipakai khusus untuk CTA chat
- **Tombol Sekunder**: outline `--color-primary`, rounded-lg
- **Card**: rounded-2xl, shadow tipis, hover lift halus (translate-y kecil + shadow membesar)
- **Floating WA Button**: fixed bottom-right, seluruh halaman, dengan micro-animation pulse halus agar terlihat tanpa mengganggu
- **Navbar**: sticky, transparan di atas hero lalu solid putih saat scroll
- **Motif dekoratif**: garis gelombang tipis (SVG, 1 warna `--color-accent` dengan opacity rendah) di sudut section — merefleksikan air/kesegaran, dipakai secukupnya agar tetap minimalis
- **Ikon**: line-icon rounded (bukan solid/filled) agar terasa ringan dan bersih

### 7.4 Prinsip Layout
- Grid 12 kolom, max-width konten 1200px
- White space generous antar-section (min. 96–120px padding vertikal desktop)
- Foto asli klien ditampilkan dengan rounded corner + overlay gradient tipis biru-tosca di bagian bawah untuk konsistensi mood
- Hindari dekorasi berlebihan — 1 elemen wave per section maksimal

### 7.5 Motion & Animasi (Micro-interactions)

Animasi digunakan **secukupnya dan fungsional** — untuk memandu perhatian ke CTA dan membuat transisi terasa halus/"bersih", bukan sekadar hiasan yang mengganggu.

**Prinsip:**
- Halus & singkat — tidak ada animasi yang menahan pengguna menunggu
- Hanya pakai properti `transform` & `opacity` (murah secara performa, tidak memicu reflow)
- Konsisten arah: elemen masuk dari bawah + fade, elemen keluar sebaliknya
- Hormati preferensi pengguna: semua animasi non-esensial dimatikan otomatis bila `prefers-reduced-motion: reduce` aktif

**Skala durasi & easing:**

| Jenis | Durasi | Easing | Contoh |
|---|---|---|---|
| Micro (hover/tap) | 150–200ms | `ease-out` | Hover tombol, hover card |
| Reveal (masuk viewport) | 400–600ms | `ease-out`, dengan stagger 60–100ms antar-elemen | Fade-up saat scroll |
| Ambient (menarik perhatian) | 2–3s, infinite, sangat halus | `ease-in-out` | Pulse ring floating WA button |
| Transisi halaman | 200–300ms | `ease-in-out` | Fade antar-route (opsional) |

**Inventaris animasi per elemen:**

| Elemen | Animasi | Trigger |
|---|---|---|
| Navbar | Transparan → solid putih + border bawah muncul | Saat scroll melewati hero |
| Hero (headline, sub-headline, tombol) | Fade + slide-up, staggered berurutan | Saat halaman selesai load |
| Section-section berikutnya | Fade + slide-up | Saat elemen masuk viewport (scroll reveal, sekali saja) |
| Card layanan/kelebihan | Lift halus (translateY -4px) + border berubah ke warna aksen | Hover (desktop) |
| Tombol CTA WhatsApp (inline) | Scale 1.03 | Hover/tap |
| Floating WA Button | Ring pulse memudar berulang, sangat halus, untuk menarik perhatian tanpa norak | Ambient (looping), berhenti sejenak saat sudah pernah diklik dalam sesi yang sama |
| Logo mitra kerja sama | Grayscale → warna asli | Hover |
| Galeri foto | Fade + scale-in saat modal lightbox dibuka | Klik gambar |

**Implementasi teknis:**
- **Framer Motion** untuk komponen React yang butuh scroll-reveal (`whileInView`) dan stagger (`variants`) — dipakai di Hero dan tiap section
- **CSS transition murni** untuk interaksi sederhana (hover card, hover tombol, hover logo) — hindari overhead JS untuk hal yang bisa dilakukan CSS
- Tambahkan media query `@media (prefers-reduced-motion: reduce)` secara global untuk menonaktifkan animasi ambient/scroll-reveal (ganti dengan tampil langsung tanpa animasi)
- Floating WA button: gunakan `IntersectionObserver`/state sederhana agar ring pulse otomatis berhenti setelah interaksi pertama, supaya tidak mengganggu di sesi kunjungan yang lama

---

## 8. Requirement Fungsional

| # | Fitur | Deskripsi |
|---|---|---|
| F1 | Floating WhatsApp Button | Selalu tampil, deep link `wa.me/62812xxxxxxx` dengan pesan pre-filled berbeda sesuai halaman (contoh: dari halaman Layanan → "Halo, saya ingin tanya soal layanan linen infeksius") |
| F2 | CTA Inline | Tombol WhatsApp kontekstual di akhir tiap section penting (Hero, Layanan, Kontak) |
| F3 | Galeri dengan Lightbox | Klik gambar → preview besar, swipe/next-prev |
| F4 | Form Kontak Ringan | Data diri singkat → generate link WA otomatis (tanpa backend/database di v1) |
| F5 | Logo Mitra | Ditampilkan sebagai strip logo, grayscale → warna saat hover |
| F6 | Trust Badge Legalitas | Ikon "Legal & Terdaftar" dengan tooltip/modal ringkas (bukan file scan asli) |
| F7 | Responsive Navigation | Hamburger menu di mobile, sticky navbar desktop |
| F8 | SEO Metadata | Title, description, OG image berbeda per halaman |
| F9 | Analytics | Tracking klik tombol WhatsApp sebagai conversion event (GA4) |
| F10 | Motion/Animasi | Scroll-reveal, hover micro-interaction, dan pulse pada floating WA button sesuai §7.5, otomatis nonaktif jika `prefers-reduced-motion: reduce` |

---

## 9. Requirement Teknis

| Layer | Pilihan | Catatan |
|---|---|---|
| Framework | **Next.js 14+ (App Router)**, TypeScript | Sesuai permintaan |
| Styling | Tailwind CSS | Selaras dengan sistem desain di §7 (semua token warna sbg CSS variable/Tailwind theme extend) |
| Font | `next/font` — Plus Jakarta Sans & Inter | Self-hosted untuk performa |
| Animasi | Framer Motion (subtle: fade-in, slide-up saat scroll) | Jangan berlebihan agar tetap "minimalis" |
| Gambar | `next/image`, format WebP/AVIF | Wajib untuk foto peralatan/aktivitas beresolusi besar |
| Deployment | Vercel | Auto-deploy dari Git |
| Konten v1 | Local data (JSON/MD di dalam repo) | Cukup untuk company profile statis |
| Konten v2 (opsional) | Headless CMS (mis. Sanity) | Jika klien ingin update konten sendiri tanpa developer |
| Formulir kontak | Client-side redirect ke WhatsApp (tanpa backend) | Hindari kompleksitas server di v1 |
| Peta | Google Maps Embed | Untuk halaman Kontak |

---

## 10. Requirement Non-Fungsional

- **Performa**: Target Lighthouse ≥ 90 untuk Performance, Accessibility, Best Practices, SEO
- **Aksesibilitas**: kontras warna sesuai WCAG AA, semua gambar punya alt text, navigasi bisa diakses keyboard
- **SEO**: schema markup `LocalBusiness`, sitemap.xml & robots.txt otomatis, target keyword lokal (Surabaya + jenis institusi)
- **Kompatibilitas Browser**: 2 versi terbaru Chrome, Firefox, Safari, Edge; Safari & Chrome mobile
- **Keamanan**: HTTPS wajib, validasi input form, tidak menyimpan data sensitif di client

---

## 11. Catatan Privasi & Kepatuhan Penting

Company profile PDF yang dilampirkan berisi **scan dokumen legal asli** (NIB, NPWP, Akta Notaris, SK Kemenkumham) yang memuat data pribadi (nama, tanda tangan, alamat penanggung jawab, QR code resmi).

> **Rekomendasi kuat**: pada website publik, jangan unggah scan dokumen tersebut secara utuh. Cukup tampilkan sebagai **badge kepercayaan** ("Legalitas Lengkap & Terverifikasi") dengan opsi klien meminta salinan resmi via WhatsApp bila calon klien institusi memintanya untuk keperluan tender/kontrak. Ini melindungi data pribadi pemilik usaha sekaligus tetap membangun trust.

---

## 12. Aset yang Dibutuhkan dari Klien

- [ ] Logo vector (SVG/AI) resolusi tinggi
- [ ] Foto asli resolusi tinggi (peralatan, aktivitas, lokasi) — idealnya di-retouch ringan agar konsisten look-nya
- [ ] Konfirmasi izin publikasi logo mitra (Life Styles Hotel / The Life Hotels)
- [ ] Nomor WhatsApp Business resmi untuk CTA
- [ ] Konten lengkap bagian **SOP Pelangi Laundry** (tidak tersedia utuh di file yang dilampirkan)
- [ ] Domain yang akan dipakai + preferensi hosting/anggaran

---

## 13. Milestone Indikatif

| Fase | Output |
|---|---|
| 1. Discovery & Konten | Finalisasi copywriting, aset foto, struktur navigasi disetujui |
| 2. UI Design (Figma) | Mockup high-fidelity berbasis sistem desain §7 |
| 3. Development | Implementasi Next.js sesuai §9 |
| 4. Pengisian Konten & QA | Populate konten real, testing responsive & cross-browser |
| 5. Launch | Deploy ke domain produksi, submit sitemap ke Google Search Console |

---

## 14. Pertanyaan Terbuka (Perlu Konfirmasi Klien)

1. Nomor WhatsApp resmi mana yang dipakai untuk semua CTA?
2. Apakah domain sudah tersedia, atau perlu dibantu pendaftaran?
3. Apakah konten SOP lengkap bisa dilengkapi untuk halaman Layanan?
4. Apakah dibutuhkan versi Bahasa Inggris untuk fase berikutnya?
5. Apakah ingin kemampuan update konten sendiri (butuh CMS) atau cukup statis dan diupdate developer?
