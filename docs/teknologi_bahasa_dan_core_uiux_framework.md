# DOKUMEN ARSITEKTUR TEKNOLOGI, BAHASA PEMROGRAMAN, DAN CORE FRAMEWORK
## APLIKASI UIUX_FRAMEWORK — BPJS KESEHATAN

---

## 1. Ringkasan Eksekutif & Latar Belakang Pembuatan

Aplikasi **UIUX_Framework** (`@bpjs/design-system` dan `@uif/web`) adalah platform antarmuka web terintegrasi yang dirancang khusus untuk memenuhi kebutuhan standarisasi visual, efisiensi pengembangan perangkat lunak, dan kepatuhan aksesibilitas di seluruh ekosistem digital BPJS Kesehatan.

### Latar Belakang Permasalahan (Berdasar BRD & PRD):
1. **Inkonsistensi Visual Antaraplikasi:** BPJS Kesehatan mengoperasikan ratusan aplikasi berbasis web yang dibangun dalam rentang waktu berbeda oleh puluhan tim pengembang (internal maupun vendor pihak ketiga). Hal ini menyebabkan identitas visual korporat belum terwujud secara konsisten.
2. **Redundansi Pekerjaan *Front-End*:** Setiap inisiatif pengembangan aplikasi baru cenderung membangun komponen dasar (tombol, formulir, tabel, paginasi, navigasi) dari nol, memicu pemborosan waktu dan biaya.
3. **Kesenjangan Aksesibilitas Web:** Standar baku aksesibilitas bagi penyandang disabilitas (tunanetra, buta warna, gangguan motorik) belum diterapkan secara seragam.
4. **Kesenjangan Desain ke Kode:** Desain yang dirancang di Figma sering kali berhenti sebagai berkas gambar (*mockup*) tanpa aset kode terstandardisasi yang siap pakai.

Aplikasi **UIUX_Framework** hadir sebagai solusi terpadu dengan menyediakan **aset CSS framework-agnostic**, **pustaka 46 komponen BEM**, **15 template skeleton halaman resmi**, **portal dokumentasi interaktif**, dan **Visual Page Builder (BPJS Studio)** berbasis drag-and-drop.

---

## 2. Daftar Lengkap Teknologi yang Digunakan (*Technology Stack*)

Seluruh teknologi yang dipilih dalam aplikasi ini dievaluasi secara ketat berdasarkan kriteria keandalan, skalabilitas korporat, performa beban tinggi (*high performance*), serta kemudahan pemeliharaan jangka panjang (*long-term maintainability*):

```mermaid
graph TD
    subgraph CoreEngine["1. Mesin Inti & Runtime"]
        NodeJS["Node.js >= 20 LTS (v24 Support)"]
        PNPM["pnpm v12 (Strict Workspace)"]
        Turbo["Turborepo (Pipeline Caching & Orchestration)"]
    end

    subgraph WebPortal["2. Aplikasi Web Portal (apps/web)"]
        NextJS["Next.js 15 (App Router & SSR/SSG)"]
        React["React 19 & React DOM"]
        Puck["@measured/puck v0.20.2 (WYSIWYG Visual Builder)"]
        Lucide["Lucide React v0.500 (SVG Vector Icons)"]
        Tailwind["Tailwind CSS v4 & @tailwindcss/postcss"]
    end

    subgraph DesignSystem["3. Pustaka Design System (design-system/)"]
        W3CTokens["W3C Design Tokens (JSON Schema)"]
        BEMCSS["BEM CSS Architecture (.bpjs-*)"]
        CustomProps["CSS Custom Properties (--bpjs-*)"]
        PostCSS["PostCSS & Native CSS Compiler"]
        Fonts["Self-Hosted WOFF2 Fonts (Open Sans & Plus Jakarta Sans)"]
    end

    subgraph Tooling["4. Pengujian & Kualitas Kode"]
        TS["TypeScript 5.9 (Strict Type Checking)"]
        Vitest["Vitest v3 (Unit Testing)"]
        WCAG["Axe-Core & Lighthouse (WCAG 2.1 AA Audit)"]
    end

    CoreEngine --> WebPortal
    CoreEngine --> DesignSystem
    DesignSystem --> WebPortal
    Tooling --> WebPortal
    Tooling --> DesignSystem
```

### Rincian Spesifikasi Teknologi:

| Kategori Teknologi | Perangkat Lunak / Pustaka | Versi | Peran & Justifikasi Teknis |
| :--- | :--- | :---: | :--- |
| **Package Manager** | `pnpm` | `12.9.1` | Menggunakan *symlink content-addressable storage*, menjamin isolasi dependensi ketat antar-paket monorepo, serta instalasi super cepat. |
| **Monorepo Engine** | `Turborepo` | `Latest` | Mengatur pipeline kompilasi (`build`, `dev`, `lint`, `typecheck`), *remote caching*, dan eksekusi tugas paralel antar-workspace. |
| **Web Framework** | `Next.js` | `15.0.0` | Menangani perutean berbasis file (*App Router*), Server-Side Rendering (SSR), Static Site Generation (SSG), optimasi gambar, dan API endpoint lokal. |
| **UI Library** | `React` & `React DOM` | `19.0.0` | Menangani reaktivitas komponen antarmuka, Hooks API modern, serta rendering kanvas visual studio. |
| **Visual Page Builder** | `@measured/puck` | `0.20.2` | Engine editor visual drag-and-drop mandiri; menghasilkan representasi pohon data JSON (*AST-like hierarchy*) tanpa ketergantungan database eksternal. |
| **CSS Utility Framework** | `Tailwind CSS` | `4.0.0` | Digunakan pada portal pengembang `apps/web` untuk mempercepat tata letak halaman dokumentasi dengan kompilasi instan via PostCSS. |
| **Design System Styling** | `Vanilla CSS3 + BEM` | Standar W3C | Berkas mandiri `dist/bpjs.css` dibangun tanpa ketergantungan runtime pihak ketiga; murni kelas BEM ber-prefiks `bpjs-*`. |
| **Design Token Spec** | `W3C Design Tokens` | Standar Komunitas | Spesifikasi JSON terpusat untuk warna, tipografi, radius, dan bayangan yang dapat diekspor lintas platform (Web, Android, iOS). |
| **Icon System** | `Lucide React` | `0.500.0` | Koleksi ikon vektor SVG seragam dengan garis 2px yang ringan, tree-shakeable, dan dapat disesuaikan ukurannya secara dinamis. |
| **Kompilasi TypeScript** | `tsx` & `tsc` | `4.20.0` / `5.9.2` | Menjalankan skrip build TypeScript secara *on-the-fly* serta memvalidasi kepatuhan tipe data statis. |
| **Pengujian Unit** | `Vitest` | `3.2.4` | Framework pengujian unit berbasis Vite dengan eksekusi cepat dan integrasi TypeScript native. |
| **Tipografi Korporat** | `WOFF2 Font Engine` | Modern Web | Menggunakan berkas font mandiri (*self-hosted*) *Open Sans* dan *Plus Jakarta Sans* untuk menghindari ketergantungan koneksi Google Fonts di jaringan intranet BPJS. |

---

## 3. Bahasa Pemrograman & Format Data yang Digunakan

Aplikasi UIUX_Framework mengadopsi standar bahasa web modern dengan pengetikan ketat (*strict typing*):

### 3.1. TypeScript (Versi 5.9+)
TypeScript adalah bahasa pemrograman utama yang digunakan pada seluruh kode logika, komponen portal, dan definisi builder.
* **Fitur yang Dimanfaatkan:**
  - *Strict Type Checking (`strict: true`):* Mencegah potensi galat *runtime* akibat nilai `null` atau `undefined`.
  - *Generic Constraints:* Digunakan pada konfigurasi Puck Editor (`Config<BpjsPuckProps>`) untuk memastikan setiap komponen kanvas memiliki skema properti yang valid.
  - *Discriminated Unions:* Memvalidasi varian tombol (`primary | secondary | outline | danger`), tipe notifikasi (`info | success | warning | danger`), dan kategori template.
  - *Type Inference:* Mempercepat penulisan kode tanpa redundansi deklarasi tipe.

### 3.2. JavaScript (ECMAScript 2023+ / ESM)
Digunakan pada skrip automasi dan pembangunan bundel:
* **Fitur yang Dimanfaatkan:**
  - Sintaks modul resmi `import` / `export` (ES Modules native).
  - Skrip kompilasi `build.js` yang mengekstrak, meminifikasi, dan mendistribusikan `bpjs.min.css`.
  - Operasi asinkron (*Async/Await*, *Promises*, *Fetch API*).

### 3.3. CSS3 Murni (Modern CSS & BEM Architecture)
Merupakan hasil akhir (*output core*) dari pustaka `@bpjs/design-system`:
* **Fitur yang Dimanfaatkan:**
  - **CSS Custom Properties (Variabel CSS):** `--bpjs-primary-500`, `--bpjs-space-4`, `--bpjs-radius-md`.
  - **CSS Grid & Flexbox:** Pondasi tata letak responsif untuk grid 2 kolom, tabel data, formulir bertahap, dan kartu ringkasan.
  - **Pseudo-classes Aksesibilitas:** `:focus-visible` untuk menghadirkan garis fokus kontras tinggi tanpa mengganggu interaksi mouse biasa.
  - **Media Queries Kepatuhan:** `@media (prefers-reduced-motion: reduce)` untuk mematikan animasi bagi pengguna yang sensitif terhadap gerakan.

### 3.4. Semantic HTML5 & WAI-ARIA 1.2
Digunakan pada struktur seluruh 15 template skeleton dan markup komponen:
* **Elemen Semantik Baku:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`.
* **Atribut Aksesibilitas ARIA:** `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-expanded`, `aria-current="page"`, `aria-live="polite"`, dan `role="status"`.

### 3.5. JSON (JavaScript Object Notation) & JSONB
* **Penggunaan:**
  - Penyimpanan berkas **W3C Design Tokens** (`tokens/`).
  - Pustaka copywriting **Microcopy JKN** (`public/microcopy.json`).
  - Struktur pohon data kanvas **Visual Page Builder** (Puck AST Schema).

---

## 4. Inti dan Fondasi (*Core Architecture*) Pembuatan UIUX_Framework

Pilar inti (*core pillars*) yang membedakan UIUX_Framework dengan framework front-end konvensional lainnya:

```mermaid
flowchart LR
    Pillar1["1. Framework-Agnostic Core<br/>(CSS Mandiri Tanpa Runtime JS)"] --- CoreEngine(("CORE ARSITEKTUR<br/>UIUX_FRAMEWORK"))
    Pillar2["2. W3C Design Tokens<br/>(Hierarki 3 Lapis Terpusat)"] --- CoreEngine
    Pillar3["3. Pustaka 46 Komponen BEM<br/>(Prefiks Eksklusif .bpjs-*)"] --- CoreEngine
    Pillar4["4. 15 Template Skeleton Resmi<br/>(Standar Siap Pakai PRD §4)"] --- CoreEngine
    Pillar5["5. BPJS Visual Studio<br/>(Puck WYSIWYG Drag & Drop)"] --- CoreEngine
    Pillar6["6. Standar Aksesibilitas WCAG 2.1 AA<br/>(Inklusif & Ramah Disabilitas)"] --- CoreEngine
    Pillar7["7. Kebahasaan EYD V & Microcopy<br/>(Standar Teks Korporat JKN)"] --- CoreEngine
```

---

### Pilar 1: *Framework-Agnostic & Zero Runtime Dependency*
* **Tantangan Industri:** Banyak perusahaan mengadopsi pustaka komponen yang terikat erat (*tightly-coupled*) dengan framework tertentu (misalnya Material UI khusus React atau Vuetify khusus Vue). Ketika ada aplikasi yang menggunakan Laravel Blade, PHP, atau Angular, pustaka tersebut tidak dapat dipakai.
* **Solusi Core UIUX_Framework:**
  - Seluruh estetika, interaksi visual, status validasi, dan layout dienkapsulasi ke dalam **satu berkas CSS murni** (`bpjs.css`).
  - Tidak ada kode JavaScript pihak ketiga yang diwajibkan untuk rendering komponen dasar.
  - Kompatibel 100% pada:
    1. **HTML Murni & Server-Side Rendering (SSR):** PHP native, Laravel Blade, ASP.NET, Django, Spring Boot.
    2. **Modern SPA / Jamstack:** React, Next.js, Vue, Nuxt, Angular, Svelte, SolidJS.

---

### Pilar 2: *Single Source of Truth via W3C Design Tokens*
Variabel desain tidak ditulis secara acak pada berkas CSS, melainkan dipelihara dalam struktur 3 lapis token JSON standar W3C:
1. **Primitive Tokens:** Menyimpan nilai palet dasar (contoh: `#009b4d` untuk hijau BPJS, `#003366` untuk biru korporat, `8px` untuk satuan spasi dasar).
2. **Semantic Tokens:** Memberikan makna fungsional pada nilai primitif (contoh: `color.primary = color.green.500`, `feedback.error = color.red.600`).
3. **Component Tokens:** Menerapkan token semantik ke komponen spesifik (contoh: `button.primary.bg = color.primary`, `input.border.focus = color.primary`).
* **Kompilasi Otomatis:** Saat nilai token diubah, skrip pembangun otomatis memperbarui CSS Custom Properties (`--bpjs-*`) sehingga seluruh aplikasi yang merujuk variabel tersebut langsung terbarui secara konsisten.

---

### Pilar 3: Metodologi BEM Ber-prefiks Eksklusif (`.bpjs-*`)
Untuk mencegah benturan gaya (*CSS specificity clash*) saat dipasang ke aplikasi lama (*legacy systems*), framework menerapkan konvensi penamaan **BEM (Block Element Modifier)** yang ketat:
* **Pola:** `.bpjs-[blok]__[elemen]--[pemodifikasi]`
* **Contoh Penerapan:**
  ```html
  <!-- Blok Utama: Tombol -->
  <button class="bpjs-button bpjs-button--primary bpjs-button--large">
    Simpan Data
  </button>

  <!-- Blok Kompleks: Kartu -->
  <article class="bpjs-card bpjs-card--elevated">
    <header class="bpjs-card__header">
      <h3 class="bpjs-card__title">Informasi Peserta</h3>
    </header>
    <div class="bpjs-card__body">
      <!-- Elemen Masukan di dalam Kartu -->
      <div class="bpjs-form-field">
        <label class="bpjs-label">Nomor Kartu JKN</label>
        <input class="bpjs-input bpjs-input--error" type="text" />
        <span class="bpjs-validation-message bpjs-validation-message--error">
          Nomor Kartu JKN harus terdiri dari 13 digit angka.
        </span>
      </div>
    </div>
  </article>
  ```

---

### Pilar 4: 46 Komponen Resmi Terklasifikasi
Seluruh 46 komponen yang disyaratkan pada PRD §3 diimplementasikan secara komprehensif:

| Kategori (PRD §3) | Jumlah | Daftar Komponen Resmi |
| :--- | :---: | :--- |
| **1. Aksi & Navigasi** | 11 | `Button`, `IconButton`, `ButtonGroup`, `Link`, `Breadcrumb`, `Pagination`, `Tabs`, `Stepper`, `SidebarMenu`, `AppBar`, `DropdownMenu`. |
| **2. Formulir & Masukan** | 16 | `TextField`, `Textarea`, `Select`, `MultiSelect`, `Combobox`, `Checkbox`, `RadioGroup`, `Switch`, `DatePicker`, `DateTimePicker`, `DatePickerRange`, `TimePicker`, `FileUpload`, `SearchField`, `FormLayout`, `ValidationMessage`. |
| **3. Penyajian Data** | 14 | `Table`, `StatCard`, `Card`, `List`, `Badge`, `Avatar`, `Tooltip`, `Popover`, `Accordion`, `Timeline`, `EmptyState`, `SkeletonLoader`, `ProgressBar`, `Spinner`. |
| **4. Umpan Balik & Notifikasi** | 5 | `Alert`, `Toast`, `ModalDialog`, `Drawer`, `Banner`. |
| **Tata Letak & Kontainer** | 4 | `Container`, `Grid2Col`, `SectionHeading`, `Divider`. |

---

### Pilar 5: BPJS Visual Studio (*Visual Page Builder Engine*)
Aplikasi menyematkan editor visual interaktif pada URL `/builder`:
* **Teknologi Dasar:** Integrasi `@measured/puck` dengan konfigurasi kustom `bpjsPuckConfig` dan `BPJS_PUCK_TEMPLATES`.
* **Arsitektur Rendering Tanpa Iframe (`iframe: { enabled: false }`):**
  - Komponen kanvas dirender langsung pada DOM utama aplikasi.
  - Menghilangkan *style synchronization delay* dan memungkinkan transisi instan tanpa jeda muat antar-halaman.
* **Siklus Data Pohon (*AST Data Lifecycle*):**
  1. Pengguna memilih template (misalnya *Template 3: Dashboard Utama* atau *Template 7: Wizard Form*).
  2. State data kanvas (`Data<BpjsPuckProps>`) dimuat dari `initial-data.ts`.
  3. Perubahan drag-and-drop dan pengeditan properti langsung memperbarui state React.
  4. State kanvas otomatis disinkronkan ke `localStorage` browser (`bpjs-puck-studio-data-v1`).
  5. Pengguna dapat mengekspor seluruh arsitektur halaman menjadi berkas JSON (`bpjs-studio-layout.json`) untuk disimpan ke basis data atau dibagikan ke anggota tim lain.

---

### Pilar 6: Aksesibilitas Baku (WCAG 2.1 Level AA)
Kepatuhan aksesibilitas bukan merupakan fitur tambahan (*afterthought*), melainkan pondasi dari setiap baris kode CSS:
* **Kontras Warna Teruji:**
  - Teks normal memiliki kontras minimal **4.5:1** terhadap latar belakang.
  - Teks besar dan komponen UI memiliki kontras minimal **3:1**.
* **Navigasi Papan Ketik Penuh (*Keyboard Accessibility*):**
  - Seluruh komponen interaktif (tombol, dropdown, accordion, tab) dapat dioperasikan menggunakan tombol `Tab`, `Enter`, `Space`, dan tombol panah arah.
  - Garis batas fokus (`:focus-visible`) dirancang jelas dengan warna hijau korporat dan offset 2px.
* **Dukungan Pembaca Layar (*Screen Reader Support*):**
  - Penggunaan teks sembunyi khusus pembaca layar via kelas `.bpjs-sr-only`.
  - Atribut ARIA tersemat dinamis untuk mengumumkan pembaruan status sistem (`aria-live="polite"`).

---

### Pilar 7: Pedoman Penulisan Antarmuka (*UX Writing*) & Glosarium JKN
Sesuai PRD §6, aplikasi menyertakan pustaka copywriting terstruktur:
* **Standar Tata Bahasa:** Mengacu pada **Pedoman Umum Ejaan Bahasa Indonesia (EYD V)** dan **Kamus Besar Bahasa Indonesia (KBBI)**.
* **Format Distribusi:** Disediakan dalam format `microcopy.json` dan `microcopy.csv` di folder `apps/web/public/`.
* **Karakteristik Nada (*Voice & Tone*):**
  - **Lugas & Berorientasi Aksi:** *"Simpan Data Peserta"*, bukan *"Submit"* atau *"Save"*.
  - **Informatif & Tidak Menyalahkan Pengguna:** *"Terjadi kendala pada sistem. Silakan coba kembali dalam beberapa saat."*, bukan *"Error 500: Server Down"*.

---

## 5. Matriks Perbandingan UIUX_Framework dengan Pustaka Lain

| Aspek Evaluasi | UIUX_Framework BPJS | Bootstrap / Tailwind Standar | Material UI / Ant Design |
| :--- | :--- | :--- | :--- |
| **Keterikatan Framework** | **100% Framework-Agnostic** (Bisa di React, Vue, PHP, HTML) | Membutuhkan setup build atau utility custom | Terikat khusus ke React/Vue |
| **Identitas Korporat** | **100% Khusus BPJS Kesehatan** (Warna resmi, logo, tipografi) | Desain generik, harus dikustomisasi manual | Desain Google / Ant Group |
| **Aksesibilitas WCAG** | **Terverifikasi WCAG 2.1 Level AA** | Tergantung kepatuhan pengembang | Umumnya baik, namun perlu penyesuaian kontras |
| **Template Skeleton** | **15 Template Resmi Standar JKN** | Tidak ada template spesifik layanan kesehatan | Template dashboard umum |
| **Visual Page Builder** | **Terintegrasi (BPJS Studio / Puck)** | Tidak ada editor visual bawaan | Tidak ada |
| **Standar Bahasa** | **EYD V & Kamus Istilah JKN** | Bahasa Inggris | Bahasa Inggris |

---

## 6. Kesimpulan & Nilai Tambah

Aplikasi **UIUX_Framework** bukan sekadar kumpulan kode CSS, melainkan **fondasi rekayasa perangkat lunak terintegrasi** yang memberikan manfaat strategis:
1. **Kecepatan Pengembangan (*Time-to-Market*):** Tim pengembang dapat memangkas waktu pembuatan antarmuka hingga **60%** menggunakan 15 template skeleton dan 46 komponen siap pakai.
2. **Keseragaman Citra Korporat:** Seluruh aplikasi web yang terhubung dengan layanan BPJS Kesehatan memiliki tampilan yang serasi, profesional, dan mencerminkan kredibilitas institusi publik.
3. **Inklusivitas Layanan:** Memastikan seluruh rakyat Indonesia, termasuk penyandang disabilitas, dapat mengakses layanan digital JKN secara mudah dan bermartabat.

---

*Dokumen Spesifikasi Teknologi, Bahasa Pemrograman, dan Core UIUX_Framework — Versi 1.0.0 (Tahun 2026).*
