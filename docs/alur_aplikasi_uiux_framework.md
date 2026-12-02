# PANDUAN ALUR KERJA DAN ARSITEKTUR APLIKASI UIUX_FRAMEWORK
## DESIGN SYSTEM & FRAMEWORK UI/UX WEB BPJS KESEHATAN

---

## 1. Pendahuluan & Gambaran Umum Sistem

**UIUX_Framework** adalah ekosistem monorepo resmi penyedia antarmuka web standar korporat di lingkungan BPJS Kesehatan. Framework ini dibangun untuk mengatasi inkonsistensi visual, redundansi pekerjaan *front-end*, dan kesenjangan aksesibilitas pada ratusan portal web internal (Kantor Pusat, Kedeputian Wilayah, Kantor Cabang) serta aplikasi pemangku kepentingan eksternal (Fasilitas Kesehatan FKTP/FKRTL, Badan Usaha, dan Mitra Pelayanan JKN).

### Prinsip Utama UIUX_Framework:
1. **Framework-Agnostic & Zero Runtime Dependency:** Aset inti didistribusikan dalam format CSS murni (`bpjs.css`) dengan konvensi penamaan BEM (*Block Element Modifier*) ber-prefiks `bpjs-*`. Dapat disematkan secara bebas pada Next.js, React, Vue, Angular, Laravel Blade, Django, PHP native, hingga dokumen HTML statis tanpa membutuhkan runtime JS eksternal.
2. **Single Source of Truth (W3C Design Tokens):** Seluruh variabel visual (warna, tipografi, elevasi, spasi, radius) didefinisikan dalam format terpusat JSON berbasis W3C Design Tokens yang dikompilasi secara otomatis menjadi CSS Custom Properties (`--bpjs-*`).
3. **Aksesibilitas Terintegrasi (WCAG 2.1 Level AA):** Kontras warna baku ≥ 4.5:1, navigasi papan ketik penuh, penanda fokus visual yang jelas, dan kepatuhan semantik atribut ARIA.
4. **Keseragaman Bahasa & UX Writing Baku:** Standar penulisan antarmuka mematuhi **EYD V** dan **KBBI** dengan kamus istilah resmi JKN dan pustaka *microcopy* terstruktur (JSON & CSV).
5. **Visual Page Builder & Live Sandbox:** Editor visual berbasis komponen (*WYSIWYG Drag-and-Drop*) terintegrasi yang memungkinkan desainer dan pengembang menyusun prototipe halaman web resmi tanpa menulis kode dari nol.

---

## 2. Arsitektur Monorepo & Ekosistem Modul

Proyek ini dikelola menggunakan **pnpm workspace** dan **Turborepo** yang terbagi menjadi aplikasi (*apps*), pustaka inti (*design-system*), paket utilitas (*packages*), dan skrip otomatisasi (*scripts*):

```mermaid
graph TD
    subgraph UIUX_Framework["Ekosistem Monorepo UIUX_Framework"]
        subgraph DS["design-system/ (Pustaka Inti)"]
            Tokens["tokens/ (W3C Tokens JSON)"]
            SCSS["src/ (SCSS Modules)"]
            DistCSS["dist/bpjs.css (Standalone CSS)"]
            Assets["assets/ (WOFF2 Fonts & Logos)"]
        end

        subgraph AppsWeb["apps/web/ (Portal Web & Ekosistem Studio Next.js 15)"]
            Landing["/[locale] (Landing Page & Dokumentasi)"]
            Catalog["/[locale]/catalog (Katalog 46 Komponen BEM)"]
            Builder["/[locale]/builder (BPJS Visual Studio: Block, Kanvas Bebas & MobPersona)"]
            AiGen["/[locale]/ai-generator + /api/ai-ui (AI UI Generator)"]
            Proto["/[locale]/prototype (Prototype Flow Builder 6 Skenario MJKN)"]
            MjknIcons["public/mjkn-icons/ (27 Ikon SVG Resmi Figma DS 1.1)"]
            TemplatesHTML["public/bpjs-templates/ (15 Template HTML)"]
            StaticDocs["public/docs/index.html (Dokumentasi Statis)"]
            MicrocopyJSON["public/microcopy.json (Pustaka Copywriting)"]
        end

        subgraph Packages["packages/ (Paket Pendukung)"]
            RegCore["registry-core/ (Skema Registri Komponen)"]
            RegUI["registry/ (Koleksi Primitif Komponen)"]
            Targets["targets/ (Target Ekspor Framework)"]
        end

        subgraph Scripts["scripts/ (Otomatisasi)"]
            SyncScript["scripts/sync.ts (Sinkronisasi Registri)"]
            BuildReg["scripts/build-registry.ts (Kompilasi Registri)"]
        end
    end

    Tokens -->|Style Dictionary| DistCSS
    SCSS -->|PostCSS / Sass Build| DistCSS
    DistCSS -->|Disematkan ke| AppsWeb
    DistCSS -->|Disematkan ke| TemplatesHTML
    DistCSS -->|Disematkan ke| StaticDocs
    RegCore --> RegUI
    SyncScript --> Packages
    BuildReg --> AppsWeb
```

### Struktur Direktori dan Tanggung Jawab:

| Direktori | Peran & Tanggung Jawab |
| :--- | :--- |
| `design-system/tokens/` | Definisi *primitive*, *semantic*, dan *component tokens* dalam format JSON W3C. |
| `design-system/src/` | Sumber SCSS komponen (tombol, formulir, navigasi, tabel, modal, dsb.) dengan metodologi BEM. |
| `design-system/dist/` | Hasil kompilasi akhir CSS (`bpjs.css` dan `bpjs.min.css`) yang siap dikonsumsi publik/CDN. |
| `apps/web/` | Portal web utama berbasis Next.js 15 (App Router, Tailwind CSS v4, TypeScript, Puck, Kanvas Bebas, AI UI Generator, dan Prototype Flow Builder). |
| `apps/web/app/api/ai-ui/` | Endpoint API multi-provider untuk **BPJS AI UI Generator** (OpenRouter, AI Lokal Ollama/LM Studio, Gemini/OpenAI, dan BPJS Smart Engine). |
| `apps/web/public/mjkn-icons/` | 27 ikon SVG warna penuh resmi Figma `mjkn-assets-bundle` + logo Mobile JKN untuk komponen MJKN DS 1.1. |
| `apps/web/public/bpjs-templates/` | 15 Berkas HTML mandiri yang mengimplementasikan kerangka halaman baku PRD §4. |
| `apps/web/public/docs/` | Situs dokumentasi statis mandiri (memenuhi PRD §5.4). |
| `apps/web/lib/puck/` | Konfigurasi 46 komponen BEM + 8 komponen MJKN DS 1.1, 15 template web + 6 template MJKN, utilitas Kanvas Bebas (`freeform-utils.ts`), dan **Code Generator** 5 format (`code-generator.ts`). |
| `apps/web/components/ai/` & `prototype/` | Studio **AI UI Generator** (Mode Terang + Modal Pengaturan Provider AI) dan **Prototype Flow Builder** (Mode Terang + Hub & 6 Skenario MJKN Figma). |
| `packages/` | Core registry dan transformasi komponen lintas framework. |
| `scripts/` | Skrip pembangun registri dan sinkronisasi metadata komponen. |
| `docs/` | Dokumentasi formal proyek (BRD, PRD, Arsitektur Sistem, Relasi DB & API). |

---

## 3. Alur Kompilasi & Distribusi Design System (Pipeline Token-to-CSS)

Alur bagaimana perubahan desain visual dari desainer/Figma diterjemahkan menjadi kode CSS siap pakai:

```mermaid
sequenceDiagram
    autonumber
    actor Desainer as Tim UI/UX (Figma)
    participant Tokens as W3C Tokens (JSON)
    participant Engine as Style Dictionary & SCSS Compiler
    participant Dist as Distribusi CSS (dist/bpjs.css)
    participant CDN as CDN & NPM Internal BPJS
    actor Developer as Pengembang Web (Aplikasi Mitra)

    Desainer->>Tokens: Perbarui Token Desain (Warna, Spasi, Font, Radius)
    Tokens->>Engine: Baca Token 3 Lapis (Primitive -> Semantic -> Component)
    Engine->>Engine: Kompilasi Variabel CSS (--bpjs-*) & Rule BEM (.bpjs-*)
    Engine->>Engine: Minifikasi & Validasi WCAG Contrast Auto-Check
    Engine->>Dist: Hasilkan berkas dist/bpjs.css & dist/bpjs.min.css
    Dist->>CDN: Publikasi ke CDN Internal: cdn.bpjs-kesehatan.go.id
    Dist->>CDN: Publikasi Paket NPM: @bpjs/design-system v1.0.0
    Developer->>CDN: Import via CDN Link atau npm install
    CDN-->>Developer: CSS Framework-Agnostic Terpanggil di Aplikasi Klien
```

### Arsitektur 3 Lapis Token:
1. **Primitive Tokens (`tokens/primitives.json`):**
   - Nilai mentah independen konteks: `color.green.500 = #009b4d`, `color.blue.900 = #003366`, `spacing.4 = 16px`.
2. **Semantic Tokens (`tokens/semantics.json`):**
   - Nilai fungsional bermakna: `color.primary = {color.green.500}`, `color.surface.header = {color.blue.900}`, `feedback.danger = #dc2626`.
3. **Component Tokens (`tokens/components.json`):**
   - Nilai spesifik elemen: `button.primary.bg = {color.primary}`, `card.border.radius = 16px`, `appbar.height = 64px`.

---

## 4. Alur Integrasi oleh Pengembang Aplikasi (*Developer Workflow*)

Pengembang di lingkungan BPJS Kesehatan memiliki beberapa cara mengintegrasikan UIUX_Framework ke aplikasi mereka:

```mermaid
flowchart TD
    Choice{Tipe Teknologi Aplikasi Klien}

    Choice -- "Aplikasi Statis / PHP / Laravel Blade" --> OptionA[Opsi 1: CDN / Standar CSS Tunggal]
    Choice -- "React / Next.js / Vue / Angular" --> OptionB[Opsi 2: Paket NPM Internal]
    Choice -- "Desain Cepat / Purwarupa Baru" --> OptionC[Opsi 3: Visual Page Builder & Skeleton]

    OptionA --> StepA1["Sematkan tag link rel=stylesheet href=.../bpjs.css"]
    StepA1 --> StepA2["Gunakan kelas BEM: .bpjs-button, .bpjs-input, dll."]
    StepA2 --> FinishA[Selesai - Tanpa Node.js / Tanpa Bundler]

    OptionB --> StepB1["pnpm add @bpjs/design-system"]
    StepB1 --> StepB2["import '@bpjs/design-system/dist/bpjs.css' di root"]
    StepB2 --> StepB3["Gunakan markup JSX/Template dengan kelas BEM"]
    StepB3 --> FinishB[Selesai - Mendukung SSR & CSR]

    OptionC --> StepC1["Buka http://localhost:3000/builder"]
    StepC1 --> StepC2["Pilih salah satu dari 15 Template Skeleton"]
    StepC2 --> StepC3["Drag & drop komponen, sesuaikan teks & properti"]
    StepC3 --> StepC4["Ekspor struktur JSON atau salin markup BEM"]
    StepC4 --> FinishC[Selesai - Purwarupa Siap Pakai]
```

---

## 5. Alur Pengguna & Fitur Aplikasi Web Portal (`apps/web`)

Aplikasi portal web `apps/web` merupakan gerbang utama dokumentasi, demonstrasi interaktif, dan alat perancang.

```mermaid
flowchart LR
    User([Pengguna / Pengembang]) --> Navbar["Navbar Terkelompok (Design System, Studio & Tools, Panduan)"]
    Navbar --> PageLanding["Beranda /[locale]"]
    Navbar --> PageCatalog["Katalog Komponen /catalog"]
    Navbar --> PageBuilder["BPJS Visual Studio /builder (Block | Kanvas Bebas | MobPersona)"]
    Navbar --> PageAI["AI UI Generator /ai-generator"]
    Navbar --> PageProto["Prototype Flow Builder /prototype"]
    Navbar --> PageDocs["Situs Dokumentasi Statis /docs"]

    PageCatalog --> LiveInspector["Inspeksi BEM & Contoh Kode"]
    PageBuilder --> CodeGen["Code Generator 5 Format & Pratinjau HTML 1:1"]
    PageAI --> ApiAI["POST /api/ai-ui (OpenRouter / Lokal / Gemini / Smart)"]
    PageProto --> PlayMode["Mode Play Multi-Layar (Hub + 6 Skenario MJKN)"]
```

### 5.1. Alur Halaman Beranda (*Landing Page*)
- **URL**: `http://localhost:3000/` atau `http://localhost:3000/id` (dan `/en` untuk bahasa Inggris).
- **Struktur Halaman**:
  1. **Bilah Navigasi Terpadu (*BpjsNavbar*):** Logo BPJS, wordmark korporat, tautan ke 6 seksi utama, tombol `BPJS Studio ⚡`, dan tombol `Situs Docs ↗`.
  2. **Hero Section:** Judul utama, ringkasan fitur framework-agnostic, lencana standar BRD & PRD, dan tombol aksi cepat.
  3. **Seksi 15 Template Halaman Resmi:** Galeri interaktif dengan filter kategori (*Autentikasi*, *Dashboard & Data*, *Formulir*, *Sistem & Pengaturan*, *Galat*), tombol buka pratinjau, dan tombol buka tab baru.
  4. **Seksi Pustaka Komponen BEM:** Tinjauan 4 kategori komponen resmi (Aksi & Navigasi, Formulir, Penyajian Data, Umpan Balik).
  5. **Seksi Visual Page Builder:** Ringkasan kapabilitas editor drag-and-drop dengan tombol langsung membuka studio layar penuh.
  6. **Seksi Dokumentasi Statis Mandiri:** Pembaca embed dokumentasi statis PRD §5.4.
  7. **Seksi Design Tokens & W3C:** Tinjauan visual token warna, tipografi, dan elevasi.
  8. **Seksi Aksesibilitas WCAG 2.1 AA:** Indikator kepatuhan kontras, panduan navigasi keyboard, dan semantik ARIA.
  9. **Seksi UX Writing & Microcopy:** Glosarium istilah baku JKN dan tombol unduh `microcopy.json` serta `microcopy.csv`.

---

### 5.2. Alur BPJS Visual Studio (*Visual Page Builder* pada `/builder`)

Merupakan implementasi WYSIWYG Editor menggunakan basis `@measured/puck` yang dikustomisasi penuh dengan kelas BEM BPJS Kesehatan.

```mermaid
flowchart TD
    OpenStudio[Buka URL http://localhost:3000/builder] --> CheckStorage{Ada layout tersimpan di LocalStorage?}
    CheckStorage -- Ya --> RestoreLayout[Muat Tata Letak Terakhir Pengguna]
    CheckStorage -- Tidak --> LoadDefault[Muat Default: 3. Dashboard Utama JKN]

    RestoreLayout --> RenderStudio[Render Bilah Header Studio & Puck Workspace]
    LoadDefault --> RenderStudio

    RenderStudio --> UserInteractions{Aktivitas Pengguna}

    UserInteractions -- "Ganti Template (Dropdown Bilah Atas)" --> SelectTemplate[Pilih dari 15 Template Skeleton Resmi]
    SelectTemplate --> SwapTree[Ganti Pohon Data Kanvas ke Template Baru]
    SwapTree --> ShowToast[Tampilkan Toast Notifikasi Sukses]
    ShowToast --> RenderStudio

    UserInteractions -- "Drag Komponen dari Panel Kiri" --> DropComponent[Tarik 1 dari 46 Komponen BEM ke Kanvas]
    DropComponent --> InstantPreview[Pratinjau Langsung via bpjs.css]
    InstantPreview --> AutoSave[Simpan Otomatis ke LocalStorage]

    UserInteractions -- "Klik Komponen di Kanvas" --> OpenInspector[Buka Panel Inspektor Properti di Kanan]
    OpenInspector --> EditProps[Ubah Varian, Ukuran, Label, Placeholder, Error State]
    EditProps --> InstantPreview

    UserInteractions -- "Klik Ekspor JSON" --> OpenExportModal[Buka Modal Ekspor JSON]
    OpenExportModal --> CopyJSON[Salin JSON ke Clipboard]

    UserInteractions -- "Klik Unduh" --> DownloadFile[Unduh Berkas bpjs-studio-layout.json]

    UserInteractions -- "Klik Reset" --> ResetCanvas[Konfirmasi Dialog & Reset ke Template Default]
```

#### Komponen yang Tersedia pada Visual Studio:
- **Tata Letak & Kontainer:** `Container`, `Grid2Col`, `SectionHeading`, `Divider`.
- **Aksi & Navigasi (11 Komponen):** `Button`, `IconButton`, `ButtonGroup`, `Link`, `Breadcrumb`, `Pagination`, `Tabs`, `Stepper`, `SidebarMenu`, `AppBar`, `DropdownMenu`.
- **Formulir & Masukan (16 Komponen):** `TextField`, `Textarea`, `Select`, `MultiSelect`, `Combobox`, `Checkbox`, `RadioGroup`, `Switch`, `DatePicker`, `DateTimePicker`, `DatePickerRange`, `TimePicker`, `FileUpload`, `SearchField`, `FormLayout`, `ValidationMessage`.
- **Penyajian Data (14 Komponen):** `Table`, `StatCard`, `Card`, `List`, `Badge`, `Avatar`, `Tooltip`, `Popover`, `Accordion`, `Timeline`, `EmptyState`, `SkeletonLoader`, `ProgressBar`, `Spinner`.
- **Umpan Balik & Notifikasi (5 Komponen):** `Alert`, `Toast`, `ModalDialog`, `Drawer`, `Banner`.
- **MobPersona • MJKN DS 1.1 (8 Komponen):** `MjknHeader`, `MjknBanner`, `MjknMenuGrid` (terintegrasi *Aktivitas Anda*), `MjknMediaSection`, `MjknHealthCard`, `MjknTicketCard`, `MjknInvoiceCard`, `MjknBottomNav`.

#### 3 Mode Ruang Kerja Terpadu di `/builder`:
1. **Mode Block (Puck Drag & Drop):** 15 Template Web BPJS + **6 Template MJKN Personalisasi** (otomatis menampilkan bingkai ponsel Mobile `390px` saat memilih template/komponen MJKN) + Kanvas Kosong.
2. **Mode Kanvas Bebas (*Freeform Canvas* — Mode Terang):** Drag koordinat `X`/`Y`, resize 8 arah, **Snap 8px**, manajemen *Layers* (`z-index`), **Sinkron dari Puck**, serta preset **Desktop (`1120px`) & Mobile (`390px`)** dengan *Auto-Reflow* + proteksi `.mjkn-native`.
3. **Mode MobPersona (`/builder?mode=mobpersona`):** Simulator interaktif **6 Skenario × 4 Persona** lengkap dengan tombol 1-klik **"Edit di Kanvas Bebas (390px)"** dan **Code Generator 5 Format** (*HTML5+CSS*, *React/Next.js TSX*, *Vue 3 SFC*, *Laravel Blade*, *JSON*) dengan **Pratinjau HTML 1:1**.

#### 15 Template Skeleton yang Tersedia pada Menu Dropdown Studio:
1. `1. Halaman Masuk (Login)`
2. `2. Halaman Lupa Kata Sandi`
3. `3. Dashboard Utama JKN`
4. `4. Daftar Data (Filter & Paginasi)`
5. `5. Formulir Satu Kolom`
6. `6. Formulir Dua Kolom`
7. `7. Formulir Bertahap (Wizard Form)`
8. `8. Detail Data Peserta`
9. `9. Unggah Berkas & Dokumen`
10. `10. Pengaturan Aplikasi (Settings)`
11. `11. Cetak & Rekapitulasi Laporan`
12. `12. Galat 403 (Akses Ditolak)`
13. `13. Galat 404 (Halaman Tidak Ditemukan)`
14. `14. Galat 500 (Gangguan Server)`
15. `15. Kerangka Aplikasi (App Shell)`
*(Plus: `⬜ Kanvas Kosong (Mulai dari Nol)`)*

---

### 5.3. Alur Situs Dokumentasi Statis Mandiri (`/docs/index.html`)

Sesuai **PRD §5.4**, sistem menyediakan dokumentasi yang dapat dibuka secara offline/mandiri tanpa server Next.js:
- Berkas fisik: `apps/web/public/docs/index.html` dan `design-system/docs/index.html`.
- Berisi panduan instalasi, aturan *Do & Don't*, contoh markup HTML copy-paste untuk ke-46 komponen, dan token warna korporat.
- Dapat dibuka langsung via peramban web (*Double Click*) maupun via tombol **"Situs Docs ↗"** pada navbar portal.

---

### 5.4. Alur Manajemen Kebahasaan (*UX Writing*) & Pustaka Microcopy

Sesuai **PRD §6**, sistem menyediakan pustaka teks baku antarmuka:
- Sumber terstruktur: `apps/web/public/microcopy.json` dan `apps/web/public/microcopy.csv`.
- Membagi microcopy ke dalam 4 kategori:
  1. **Aksi:** Tombol dengan kalimat lugas berorientasi aksi (contoh: *"Simpan Data Peserta"*, bukan *"Save"*).
  2. **Validasi Formulir:** Pesan kesalahan yang jelas dengan petunjuk spesifik (contoh: *"Nomor NIK harus terdiri dari 16 digit angka yang sah."*).
  3. **Umpan Balik:** Pemberitahuan yang afirmatif dan menenangkan (contoh: *"Data peserta berhasil disimpan ke dalam sistem JKN."*).
  4. **Halaman Galat:** Penjelasan transparan dan bersahabat (contoh: *"Sedang terjadi gangguan pada peladen BPJS Kesehatan. Tim teknis sedang menangani."*).

---

### 5.5. Alur BPJS AI UI Generator (`/ai-generator` & `/api/ai-ui`)

- **Antarmuka Mode Terang (*Light Mode*):** Menyediakan panel prompt bahasa Indonesia/Inggris, kartu ringkas **Model AI Aktif**, pratinjau langsung (*Desktop / Tablet / Mobile*), tab **Kode Sumber** 5 format, riwayat generasi, serta tombol **"Edit di BPJS Studio"**.
- **Modal Pengaturan Provider AI (`⚙️ Pengaturan AI`):** Pengguna dapat memilih mode `auto`, **OpenRouter** (`openrouter/free` dengan fallback otomatis), **AI Lokal** (*Ollama* `:11434` / *LM Studio* `:1234`), **Gemini / OpenAI**, atau **BPJS Smart Engine** (instan tanpa API key). Pengaturan tersimpan otomatis di `localStorage` dan disinkronkan ke modal AI di `/builder`.

---

### 5.6. Alur Prototype Flow Builder (`/prototype`)

- **Antarmuka Mode Terang (*Light Mode*):** Terdiri dari bilah header studio, **Bilah Skenario Cepat MJKN**, sidebar kiri **Daftar Layar & Koneksi Alur**, panggung kanvas dot-grid terang (bingkai Mobile `375×812` & Desktop), serta panel kanan **Inspektor Layar & Hotspot**.
- **Hub + 6 Skenario MJKN Resmi Figma:** Menyediakan preset **★ Hub Semua 6 Skenario (Figma)** mulai dari layar `Scenario Selection` serta 6 preset skenario terpisah (*Onboarding*, *Atur Menu Pilihanmu*, *Rujukan → Tiket*, *Antrean Multi-Peserta*, *Info Iuran*, *Pengingat Kunjungan*) dan preset Web BPJS, lengkap dengan **Mode Play** (*Kembali*, *Mulai Ulang*, *Hint Hotspot*) serta **Ekspor / Impor JSON**.

---

## 6. Alur Pengujian Aksesibilitas & Jaminan Kualitas (*Quality Assurance*)

Untuk memastikan seluruh komponen memenuhi **WCAG 2.1 Level AA**:

```mermaid
flowchart TD
    BuildComponent[Kompilasi Komponen Baru] --> ContrastCheck{Uji Rasio Kontras Warna >= 4.5:1}
    ContrastCheck -- Gagal --> AdjustColor[Sesuaikan Nilai Token Warna]
    AdjustColor --> ContrastCheck
    ContrastCheck -- Lolos --> KeyboardNavCheck{Uji Navigasi Keyboard Penuh Tab/Enter/Esc/Arrows}
    KeyboardNavCheck -- Gagal --> FixFocusRing[Tambahkan Outline Fokus BEM :focus-visible]
    FixFocusRing --> KeyboardNavCheck
    KeyboardNavCheck -- Lolos --> AriaCheck{Uji Atribut ARIA & Semantik HTML5}
    AriaCheck -- Gagal --> AddAria[Lengkapi role, aria-label, aria-live, aria-expanded]
    AddAria --> AriaCheck
    AriaCheck -- Lolos --> AutomatedAudit[Audit Otomatis Lighthouse / Axe-Core]
    AutomatedAudit --> VerifyScore{Skor Aksesibilitas >= 90?}
    VerifyScore -- Ya --> PassRelease[Lolos Jaminan Kualitas & Siap Rilis]
    VerifyScore -- Tidak --> ReviewIssues[Tinjau Laporan & Perbaiki Isu]
    ReviewIssues --> AutomatedAudit
```

---

## 7. Skrip Otomasi, Perintah CLI, dan Alur Kerja Tim (*Development Workflows*)

### Perintah Utama Pengembang:

```bash
# 1. Menjalankan server pengembangan lokal (Next.js & Sinkronisasi Registri)
pnpm dev

# 2. Melakukan sinkronisasi metadata registri komponen
pnpm run registry:sync

# 3. Mengompilasi seluruh paket monorepo & Next.js production build
pnpm run build

# 4. Pengecekan tipe TypeScript pada seluruh paket
pnpm run typecheck

# 5. Menjalankan rangkaian pengujian unit (Vitest)
pnpm run test
```

### Konvensi Berkontribusi (*Contribution Guidelines*):
1. **Aturan Penamaan Kelas BEM:**
   - Semua kelas CSS wajib ber-prefiks `bpjs-`.
   - Pola: `.bpjs-block__element--modifier`.
   - Contoh: `.bpjs-button`, `.bpjs-button--primary`, `.bpjs-card__header`, `.bpjs-table__caption`.
2. **Tidak Menggunakan Inline Styles untuk Gaya Komponen Baku:**
   - Seluruh style harus bersumber dari `bpjs.css` atau token CSS.
3. **Penyimpanan Kode:**
   - Seluruh perubahan diverifikasi melalui *pull request* dengan tinjauan kode (*code review*) dan pengujian bebas galat TypeScript (`tsc --noEmit`).

---

*Dokumen Alur Kerja Aplikasi UIUX_Framework — Versi 1.1.0 (Desember 2026).*
