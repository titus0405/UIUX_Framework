# Design System & UI/UX Web BPJS Kesehatan

Pustaka antarmuka standar korporat untuk aplikasi web di lingkungan BPJS Kesehatan (Kantor Pusat, Kedeputian Wilayah, Kantor Cabang, Fasilitas Kesehatan, dan Badan Usaha) sesuai spesifikasi BRD & PRD.

---

## 🌟 Fitur Utama

- **Framework-Agnostic & Zero Dependency**: Murni CSS/SCSS dengan konvensi BEM ber-prefiks `bpjs-*`, dapat digunakan langsung di Next.js, React, Vue, Angular, Laravel, PHP, maupun file HTML statis tanpa runtime pihak ketiga.
- **15 Template Skeleton Web + 6 Template MJKN Personalisasi**: Meliputi Dashboard Analitik, Login, Lupa Kata Sandi, Registrasi Faskes, Tabel Filter & Pencarian, Detail Pasien, Wizard Form, Halaman Error (403, 404, 500), App Shell, serta 6 skenario Mobile JKN Personalisasi (DS 1.1) dengan bingkai adaptif Mobile `390px`.
- **46+ Komponen BEM Web + 8 Komponen MJKN DS 1.1**: Komponen web standar BPJS beserta komponen Mobile JKN (`MjknHeader`, `MjknBanner`, `MjknMenuGrid`, `MjknMediaSection`, `MjknHealthCard`, `MjknTicketCard`, `MjknInvoiceCard`, `MjknBottomNav`) yang dilengkapi **27 ikon SVG warna penuh resmi Figma** (`public/mjkn-icons/`) dan 20 token warna/tipografi DS 1.1.
- **BPJS Visual Studio Terpadu (`/builder`)**: Ruang kerja 3 mode — **Block (Puck Drag & Drop)**, **Kanvas Bebas (Freeform Light Mode, Snap 8px, Auto-Reflow Mobile 390px)**, dan **MobPersona (Simulator 6 Skenario × 4 Persona)** dengan tombol 1-klik *"Edit di Kanvas Bebas (390px)"*.
- **Code Generator Multi-Framework (6 Format + Auto-Flutter) & Pratinjau HTML 1:1**: Ekspor hasil desain ke **Flutter (Dart / `.dart`)** *(otomatis terpilih saat berada di Mode MobPersona / Mobile `390px` / komponen `Mjkn*`)*, **HTML5 + CSS mandiri**, **React / Next.js (TSX)**, **Vue 3 (SFC)**, **Laravel Blade**, dan **JSON Layout** lengkap dengan pratinjau `iframe` 1:1.
- **BPJS AI UI Generator (`/ai-generator` & `/api/ai-ui`)**: Antarmuka Mode Terang (*Light Mode*) dengan Prompt-to-UI multi-provider (**OpenRouter**, **AI Lokal Ollama/LM Studio**, **Gemini / OpenAI**, dan **BPJS Smart Engine**) serta **Modal Pengaturan Provider AI** tersimpan otomatis di `localStorage`.
- **Prototype Flow Builder (`/prototype`)**: Editor alur interaktif multi-layar Mode Terang dengan hotspot klik, **Mode Play**, serta **Hub Semua 6 Skenario + 6 Preset Skenario MJKN Figma** dan 16 template layar.
- **BPJS Storybook Workbench (`/storybook`)**: *Component workbench* terpadu Mode Terang berisi **2 katalog**: (1) **66 Komponen / 311 Story Resmi `@bpjs/design-system`** (`public/bpjsds/`) lengkap dengan toggle Light/Dark (`data-theme`), HTML BEM asli, kelas `.bpjs-*`, dan **Browser 359 Design Tokens**; serta (2) **70 Komponen Studio & MobPersona** dengan **Live Controls**, **Docs (Autodocs)**, **Code 6 Format (Auto-Flutter Dart)**, **Android/iOS Mobile 390px**, dan **Audit WCAG 2.1 AA**.
- **Design Tokens W3C, WCAG 2.1 Level AA & UX Writing JKN**: Arsitektur 3 lapis token JSON (`--bpjs-*`), kontras warna ≥ 4.5:1, navigasi keyboard & ARIA, glosarium EYD V/KBBI (`microcopy.json` & `microcopy.csv`), serta situs dokumentasi statis mandiri (`/docs/index.html`).

---

## 🛠️ Tumpukan Teknologi (*Tech Stack*)

| Lapisan | Teknologi & Versi | Peran |
| :--- | :--- | :--- |
| **Bahasa Utama** | **TypeScript `^5.9`**, **CSS3 (BEM + Tailwind v4)**, **HTML5 / JSX** | Logika aplikasi web, API route, komponen UI, styling, dan skrip build |
| **Framework Web** | **Next.js `^15`** (App Router) & **React `^19`** | Routing multi-bahasa (`/id`, `/en`), antarmuka studio interaktif, dan API `/api/ai-ui` |
| **Visual Editor** | **@measured/puck `^0.20`** & **Freeform Canvas Engine** | Penyusunan blok drag-and-drop dan editor koordinat bebas |
| **Styling & Ikon** | **Tailwind CSS `^4`**, **BPJS BEM CSS (`bpjs.css`)**, **Lucide React**, **27 SVG Figma MJKN** | Gaya portal pengembang, pustaka CSS mandiri, dan ikonografi resmi |
| **Runtime & Tooling** | **Node.js `>= 20`**, **pnpm `12.9.1`**, **tsx**, **Vitest `^3.2`** | Monorepo workspace, eksekusi skrip TypeScript, dan pengujian unit |

---

## 📁 Struktur Direktori Monorepo

```bash
UIUX_Framework/
├── apps/
│   └── web/                      # Web Portal Next.js 15 & Ekosistem Studio Interaktif
│       ├── app/
│       │   ├── [locale]/         # Halaman multi-bahasa (/builder, /ai-generator, /prototype, /mobpersona, /catalog)
│       │   ├── api/ai-ui/        # Endpoint API Multi-Provider AI UI Generator
│       │   └── globals.css       # Token Tailwind v4, token MJKN DS 1.1 & aturan .bpjs-ff-mobile
│       ├── components/
│       │   ├── bpjs/             # Navbar terkelompok, katalog, simulator MobPersona & MJKN DS 1.1
│       │   ├── puck/             # BPJS Visual Studio (Puck, Kanvas Bebas, Code Generator Modal)
│       │   ├── ai/               # BPJS AI UI Generator Studio & Modal Pengaturan Provider AI
│       │   └── prototype/        # Prototype Flow Builder & 16 Template Layar Interaktif
│       ├── lib/                  # Konfigurasi Puck, Freeform, Code Generator & Prototype Store
│       └── public/
│           ├── mjkn-icons/       # 27 Ikon SVG warna penuh resmi Figma + logo Mobile JKN
│           ├── docs/             # Situs Dokumentasi Statis Mandiri (PRD §5.4)
│           ├── bpjs-templates/   # 15 Template Skeleton HTML Mandiri
│           ├── bpjs.css          # Berkas CSS Standar Mandiri
│           ├── microcopy.json    # Pustaka Microcopy UX Writing JKN
│           └── microcopy.csv     # Pustaka CSV Glosarium Istilah JKN
├── design-system/                # Pustaka Inti Design System BPJS
│   ├── tokens/                   # W3C Design Tokens JSON
│   ├── src/                      # Berkas Sumber SCSS & Template
│   ├── dist/                     # Berkas Hasil Build CSS (bpjs.css, bpjs.min.css)
│   └── assets/                   # Aset Font WOFF2 & Brand Logo
├── packages/                     # Paket Pembantu Monorepo (registry-core, registry, targets)
├── scripts/                      # Skrip Otomasi & Sinkronisasi TypeScript
└── docs/                         # Dokumentasi Resmi (PRD, BRD, Arsitektur Teknologi, Alur & API)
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
   - BPJS Visual Studio (Block, Kanvas Bebas & MobPersona): `http://localhost:3000/id/builder`
   - BPJS AI UI Generator: `http://localhost:3000/id/ai-generator`
   - Prototype Flow Builder (Hub & 6 Skenario MJKN): `http://localhost:3000/id/prototype`
   - BPJS Storybook Workbench (58 Komponen + Live Controls): `http://localhost:3000/id/storybook`
   - Simulator MobPersona Langsung: `http://localhost:3000/id/mobpersona`
   - Situs Dokumentasi Statis: `http://localhost:3000/docs/index.html`

---

## 📚 Dokumentasi Teknis & Produk

- **PRD & Changelog Lengkap:** `docs/product_requirements_document_prd.md`
- **Arsitektur Teknologi & Bahasa Pemrograman:** `docs/teknologi_bahasa_dan_core_uiux_framework.md`
- **Panduan Alur Aplikasi & Modul Studio:** `docs/alur_aplikasi_uiux_framework.md`
- **Arsitektur Sistem, Relasi DB & Spesifikasi API:** `docs/alur_sistem_database_dan_api.md`
- **Panduan Integrasi 5 Stack Framework-Agnostic:** `docs/panduan_integrasi_5_stack_framework_agnostic.md`

---

## 📄 Hak Cipta & Lisensi

Hak Cipta © 2026 BPJS Kesehatan. Seluruh hak cipta dilindungi undang-undang.
