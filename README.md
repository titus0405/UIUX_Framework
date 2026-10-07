# Design System & UI/UX Web BPJS Kesehatan

Pustaka antarmuka standar korporat untuk aplikasi web di lingkungan BPJS Kesehatan (Kantor Pusat, Kedeputian Wilayah, Kantor Cabang, Fasilitas Kesehatan, dan Badan Usaha) sesuai spesifikasi BRD & PRD.

---

## 🌟 Fitur Utama

- **Framework-Agnostic & Zero Dependency**: Murni CSS/SCSS dengan konvensi BEM ber-prefiks `bpjs-*`, dapat digunakan langsung di Next.js, React, Vue, Angular, Laravel, PHP, maupun file HTML statis tanpa runtime pihak ketiga.
- **15 Template Skeleton Halaman**: Meliputi Dashboard Analitik, Login, Lupa Kata Sandi, Registrasi Faskes, Tabel Filter & Pencarian, Detail Pasien, Wizard Form, Halaman Error (403, 404, 500), dan Kerangka Aplikasi (App Shell).
- **46+ Komponen Antarmuka**: Form, tombol, modal, dropdown, pagination, alert, badge, data table, toast, accordions, dan tabs.
- **Design Tokens W3C Standar**: Arsitektur 3 lapis token JSON (*primitives* → *semantics* → *components*) yang dikompilasi ke CSS custom properties (`--bpjs-*`).
- **Aksesibilitas WCAG 2.1 Level AA**: Kontras rasio warna ≥ 4.5:1, dukungan penuh navigasi keyboard, semantik ARIA, dan indikator fokus visual (Skor Lighthouse 98/100).
- **Standar UX Writing & Glosarium JKN**: Berbasis EYD V dan KBBI dengan kamus istilah baku dan microcopy terstruktur dalam format JSON & CSV.
- **Portal Dokumentasi Pengembang**: Situs statis mandiri interaktif (`/docs/index.html`) setara Storybook/Docusaurus yang memuat aturan *Do & Don't*, contoh kode, dan panduan instalasi.

---

## 📁 Struktur Direktori Monorepo

```bash
UIUX_Framework/
├── apps/
│   └── web/                   # Web Portal Next.js & Interactive Page Builder
│       ├── app/               # Next.js App Router (Halaman Utama)
│       ├── components/        # Komponen UI Portal & Katalog
│       └── public/
│           ├── docs/          # Situs Dokumentasi Statis Mandiri (PRD §5.4)
│           ├── bpjs-templates/# 15 Template Skeleton HTML Mandiri
│           ├── bpjs.css       # Berkas CSS Standar Mandiri
│           ├── microcopy.json # Pustaka Microcopy UX Writing JKN
│           └── microcopy.csv  # Pustaka CSV Glosarium Istilah JKN
├── design-system/             # Pustaka Inti Design System BPJS
│   ├── tokens/                # W3C Design Tokens JSON
│   ├── src/                   # Berkas Sumber SCSS & Template
│   ├── dist/                  # Berkas Hasil Build CSS (bpjs.css, bpjs.min.css)
│   └── assets/                # Aset Font WOFF2 & Brand Logo
├── packages/                  # Paket Pembantu Monorepo
├── scripts/                   # Skrip Otomasi & Sinkronisasi
└── docs/                      # Dokumentasi & Aset Grafis Resmi
```

---

## 🚀 Memulai (Quick Start)

### 1. Penggunaan Berkas Tunggal via CDN / HTML Statis

Sematkan berkas CSS dan Font resmi BPJS langsung pada berkas HTML Anda:

```html
<!-- Font Resmi BPJS Kesehatan (Open Sans) -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap">

<!-- CSS Standar Design System BPJS Kesehatan -->
<link rel="stylesheet" href="https://cdn.bpjs-kesehatan.go.id/design-system/v1.0.0/dist/bpjs.css">
```

### 2. Penggunaan Paket npm

Konfigurasi registry internal BPJS Kesehatan pada `.npmrc`:

```ini
@bpjs:registry=https://npm.bpjs-kesehatan.go.id/
```

Pasang dependensi:

```bash
npm install @bpjs/design-system
# atau
pnpm add @bpjs/design-system
```

Import ke dalam proyek:

```javascript
import "@bpjs/design-system/dist/bpjs.css";
```

---

## 💻 Menjalankan Portal Secara Lokal

1. Pasang dependensi monorepo:
   ```bash
   pnpm install
   ```

2. Jalankan server pengembangan:
   ```bash
   pnpm dev
   ```

3. Buka peramban di:
   - Portal Utama: `http://localhost:3000`
   - Situs Dokumentasi Statis: `http://localhost:3000/docs/index.html`

---

## 📄 Hak Cipta & Lisensi

Hak Cipta © 2026 BPJS Kesehatan. Seluruh hak cipta dilindungi undang-undang.
