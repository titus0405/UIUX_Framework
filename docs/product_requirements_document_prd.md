# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## DESIGN SYSTEM & UI/UX WEB BPJS KESEHATAN

---

### 1. Ringkasan Produk & Prinsip Arsitektur

*Design System Web BPJS Kesehatan* adalah pustaka antarmuka pengguna berbasis CSS yang bersifat *framework-agnostic*, dirancang berdasar pada pedoman identitas korporat BPJS Kesehatan, mematuhi standar aksesibilitas WCAG 2.1 AA, dan terintegrasi penuh dari berkas desain Figma hingga pustaka kode.

#### Prinsip Utama:
* **Framework-Agnostic:** Tidak bergantung pada *runtime* JS atau *framework* tertentu (dapat dipakai di React, Angular, Vue, Laravel, HTML statis, dll.).
* **Single Source of Truth:** *Design token* disimpan dalam JSON terpusat yang mengompilasi variabel CSS/Sass.
* **Zero Dependency:** Menggunakan CSS standar ter-minifikasi tanpa *dependency* JS eksternal wajib.

---

### 2. Spesifikasi Desain & Design Tokens

#### 2.1. Arsitektur Design Token
* **Format Sumber:** JSON berbasis W3C Design Tokens Format.
* **Proses Kompilasi:** Otomatis (menggunakan Style Dictionary) menjadi CSS *custom properties*, variabel Sass/SCSS, dan berkas JSON/JS.
* **Struktur Berlapis:**
  1. *Primitive Tokens* (contoh: warna dasar, skala ukuran).
  2. *Semantic Tokens* (contoh: `color-primary`, `color-danger`, `spacing-md`).
  3. *Component Tokens* (contoh: `button-bg-color`, `card-border-radius`).

#### 2.2. Tema & Tipografi
* **Mekanisme Tema:** Diimplementasikan via CSS *custom properties* pada selektor `:root` dan atribut `data-*` (dapat berganti tema tanpa kompilasi ulang).
* **Skema Tema:** Mode Terang (*Light Mode*) & Mode Gelap (*Dark Mode*).
* **Kerapatan Tampilan (*Density*):** *Comfortable* & *Compact*.
* **Font:** *Self-hosted* berkas huruf dalam format **WOFF2**.

---

### 3. Spesifikasi Pustaka Komponen (Minimal 40 Komponen)

Aset CSS wajib mencakup minimal **40 komponen antarmuka** yang terbagi dalam kategori berikut:

| Kategori Komponen | Daftar Komponen Wajib |
| :--- | :--- |
| **Aksi & Navigasi** | *Button*, *Icon Button*, *Button Group*, *Link*, *Breadcrumb*, *Pagination*, *Tabs*, *Stepper*, Menu Samping (*Sidebar Menu*), *App Bar*, *Dropdown Menu*. |
| **Formulir (*Forms*)** | *Text Field*, *Textarea*, *Select*, *Multi-select*, *Combobox*, *Checkbox*, *Radio*, *Switch*, *Date Picker*, *Date Time Picker*, *Date Picker Range*, *Time Picker*, *File Upload*, *Search Field*, Tata Letak Formulir, Pesan Validasi. |
| **Penyajikan Data** | *Table/Data Grid*, *Card*, *List*, *Badge/Chip*, *Avatar*, *Tooltip*, *Popover*, *Accordion*, *Timeline*, *Empty State*, *Skeleton Loader*, *Progress Bar*, *Spinner*, *Statistic Card*. |
| **Umpan Balik (*Feedback*)** | *Alert*, *Toast*, *Modal/Dialog*, *Drawer*, *Banner*. |

---

### 4. Spesifikasi Template / Skeleton Halaman (Minimal 12 Template)

Disediakan minimal **12 kerangka tata letak/template situs web** bertema BPJS Kesehatan yang dilengkapi markup HTML statis:

1. Halaman Masuk (*Login*)
2. Halaman Lupa Kata Sandi
3. *Dashboard*
4. Halaman Daftar Data (dilengkapi penyaring/filter & paginasi)
5. Formulir Satu Kolom
6. Formulir Dua Kolom
7. Formulir Bertahap (*Wizard Form*)
8. Halaman Detail
9. Halaman Unggah Berkas
10. Halaman Pengaturan (*Settings*)
11. Halaman Cetak / Laporan
12. Halaman Kosong & Halaman Galat (*Error Pages*: 403, 404, 500)
13. Kerangka Tata Letak Aplikasi (*App Shell*)

---

### 5. Kebutuhan Teknis & Non-Fungsional

#### 5.1. Arsitektur CSS & Performa
* **Bahasa Sumber:** Sass / PostCSS.
* **Konvensi Penamaan:** BEM (*Block Element Modifier*) ber-prefiks khusus untuk mencegah benturan gaya dengan CSS aplikasi eksisting.
* **Tata Letak:** CSS Grid dan Flexbox dengan pendekatan *Mobile-First*.
* **Partial Import:** Mengizinkan pemuatan CSS secara parsial per komponen.
* **Dukungan Peramban (*Browser Support*):** 2 versi terakhir dari Google Chrome, Microsoft Edge, Mozilla Firefox, dan Safari.

#### 5.2. Aksesibilitas (WCAG 2.1 Level AA)
* **Rasio Kontras:** Minimal **4,5:1** untuk teks normal; minimal **3:1** untuk teks besar dan komponen UI.
* **Navigasi:** Pengoperasian penuh via papan ketik (*keyboard navigation*) dan penanda fokus (*focus indicator*) yang terlihat jelas.
* **Pengujian Otomatis:** Skor kelayakan aksesibilitas pada perangkat bantu otomatis minimal **90**.

#### 5.3. Validasi Kerangka Kerja (*Framework Validation*)
Pustaka CSS wajib divalidasi melalui purwarupa fungsional pada minimal **3 (tiga) lingkungan berbeda**:
1. *Framework Front-End* berbasis komponen 1 (misal: React).
2. *Framework Front-End* berbasis komponen 2 (misal: Angular / Vue).
3. Halaman HTML Statis / *Server-Side Rendered*.

#### 5.4. Distribusi Kode & Registri
* **Paket Distribusi:** Dipublikasikan sebagai paket `npm` pada *registry* internal BPJS Kesehatan dan berkas CSS tunggal via CDN internal.
* **Pengelolaan Versi:** Menggunakan *Semantic Versioning* (SemVer) dilengkapi *Changelog* terperinci.
* **Situs Dokumentasi Statis:** Di-host di lingkungan internal BPJS Kesehatan (Storybook / VitePress / Docusaurus) memuat contoh kode, panduan instalasi, aturan *Do & Don't*, dan contoh markup HTML.

---

### 6. Spesifikasi UX Writing & Konten

* **Pedoman Kebahasaan:** Mematuhi kaidah **EYD V** dan **KBBI**.
* **Suara & Nada (*Voice & Tone*):** Menyesuaikan karakteristik penulisan layanan BPJS Kesehatan.
* **Glosarium:** Menyediakan daftar istilah baku layanan JKN dan antarmuka, serta daftar istilah yang tidak disarankan beserta padanannya.
* **Pustaka Microcopy (*Content Library*):**
  * Terintegrasi pada berkas Figma dan situs dokumentasi.
  * Disediakan dalam format terstruktur (**JSON / CSV**).
  * Mencakup *microcopy* per komponen dan pesan validasi/galat.

---

### 7. Spesifikasi Modul Platform Studio & Fitur Interaktif (`apps/web`)

Selain pustaka CSS BEM dan situs dokumentasi utama, platform web *BPJS Design System & UI/UX Framework* dibangun menggunakan **TypeScript (`^5.9`)**, **Next.js (`^15`, App Router)**, **React (`^19`)**, **Tailwind CSS (`^4`)**, **@measured/puck (`^0.20`)**, **Node.js `>= 20`**, dan **pnpm (`12.9.1`)**, serta menyediakan rangkaian modul studio interaktif yang dapat diakses melalui bilah navigasi utama (*Navbar* terkelompok: **Design System**, **Studio & Tools**, **Panduan & Referensi**):

#### 7.1. BPJS Visual Studio (`/builder`) — Ruang Kerja Terpadu Bergaya Codex/Figma (Kanvas Bebas, Block & MobPersona)
* **Shell Studio Modern (*Codex / Figma Layout*):** Dilengkapi **Left Navy Icon Rail** vertikal untuk pintasan cepat lintas studio (`Kanvas Bebas`, `Block`, `MobPersona`, `AI UI`, `Generate Kode/Flutter`, `Prototype`, `Storybook`, `Reset`) dan **Top Bar Mode Terang** putih bersih.
* **Mode Kanvas Bebas (*Freeform Canvas* — Default):**
  * **Palet Kiri 2-Tab (`Layouts` | `Pages`):** Menampilkan kartu komponen **wireframe visual 2 kolom** ber-kategori lipat (*MobPersona MJKN DS 1.1*, *Aksi & Navigasi*, *Formulir*, *Penyajian Data*, *Umpan Balik*) serta daftar cepat seluruh 21 template halaman (`Pages`).
  * **Kanvas Tengah Interaktif:** Dilengkapi **tab nama halaman** di atas artboard, readout **`{width} PX / {zoom} %`**, **smart spacing guide (`{y} PX`)** garis putus-putus ungu, lencana tipe komponen kuning, 8 handle resize persegi, **floating blue action bar** (`+ Duplikat`, `🗑 Hapus`, `🔒 Kunci`, `⚙ Props`) di bawah elemen terpilih, **Snap 8px**, **Sinkron Puck**, serta **Auto-Reflow Desktop (`1120px`) & Mobile (`390px`)** (`.bpjs-ff-mobile` + `.mjkn-native`).
  * **Inspektor Kanan 3-Tab (`Design` | `Props` | `Layers`):** Menyediakan 6 tombol **Align**, grid input **Size** (`X`, `Y`, `W`, `H`), accordion **Auto Layout & Z-Order**, accordion **Spacing & Artboard**, editor **Properti Komponen** dinamis, serta manajemen **Layers**.
* **Mode Block (*Puck Drag & Drop Builder*):** Penyusunan halaman berbasis komponen resmi BPJS BEM + **10 komponen `@bpjs/design-system v1.1`** (`BpjsMetric`, `BpjsBarChart`, `BpjsCodeInput`, `BpjsPasswordMeter`, `BpjsRadioCard`, `BpjsSegmented`, `BpjsPills`, `BpjsSnackbar`, `BpjsBottomSheet`, `BpjsDescriptionList`) + **2 komponen Audit SMKI (`SmkiKpiStrip`, `AuditDistributionCard`)** + **8 komponen MobPersona MJKN (DS 1.1)** dengan **15 template web (Template 3: Dashboard Utama JKN Audit SMKI)** + **6 template SaaS Pages `@bpjs/design-system`** + **6 template MJKN Personalisasi** + kanvas kosong, edit properti langsung, simpan lokal (`localStorage`), dan ekspor JSON.
* **Auto-Adaptif Mobile `390px` untuk Pilihan MJKN:** Memilih template **MJKN 1–6**, menyeret/menambah komponen `Mjkn*` di Mode Block maupun Mode Kanvas Bebas, melakukan **Sinkron dari Puck**, atau mengekspor kode MJKN secara otomatis menyesuaikan bingkai tampilan menjadi **Mobile `390px`** (zoom `100%` + `.bpjs-ff-mobile`), dan kembali ke Desktop saat memilih template web non-MJKN.
* **Mode MobPersona Terintegrasi (`/builder?mode=mobpersona`):**
  * Menyatukan simulator interaktif **MJKN Personalisasi** (6 skenario, 4 persona, Font Besar, Mode Kontras Light/High-Contrast/Dark) langsung di dalam header **BPJS Visual Studio**.
  * Dilengkapi tombol 1-klik **"Generate Flutter (.dart)"** (otomatis menghasilkan kode widget Flutter Material 3 dari layar Persona + Skenario aktif) serta **"Edit di Kanvas Bebas (390px)"** untuk mengonversi layar aktif ke Mode Kanvas Bebas Mobile `390px`.

#### 7.2. Code Generator Multi-Framework (6 Format + Auto-Flutter Mobile) & Pratinjau HTML 1:1
* Terintegrasi di `/builder` (Mode Block, Kanvas Bebas, dan MobPersona), `/mobpersona`, serta `/ai-generator`.
* Mendukung **6 format keluaran siap pakai**: **Flutter (Dart / `.dart`)**, **HTML5 + CSS mandiri**, **React / Next.js (TSX)**, **Vue 3 (SFC)**, **Laravel Blade**, dan **JSON Layout**.
* **Auto-Flutter untuk MobPersona & Mobile (`390px`):** Saat berada di Mode MobPersona, memilih Template MJKN 1–6 / komponen `Mjkn*`, atau bekerja di viewport Mobile `390px`, tombol header berubah menjadi **Generate Flutter** dan otomatis membuka modal Code Generator langsung pada tab **Flutter Dart (`.dart`)** dalam **Split View (Kode Dart + Pratinjau Ponsel Flutter)** lengkap dengan `MjknTokens`, 8 widget MJKN DS 1.1, serta `Scaffold` + `BottomAppBar` + FAB KIS Digital.
* **Pratinjau Khusus Flutter Mobile (Android Material 3 & iOS Cupertino):** Khusus untuk MobPersona / Flutter, tab pratinjau otomatis berubah menjadi **Pratinjau Flutter** dengan bingkai ponsel realistis `390×844` di atas latar dot-grid terang (status bar `9:41`, switch bezel **Android** vs **iOS**, serta `BottomAppBar` + FAB KIS Digital menempel tetap di bagian bawah layar), sedangkan desain web desktop tetap menyediakan **Pratinjau HTML (`iframe`)** 1:1 dengan stylesheet BEM tertanam, ditambah tombol **Salin Kode** dan **Unduh Berkas**.

#### 7.3. BPJS AI UI Generator (`/ai-generator` & Modal di `/builder`)
* **Prompt-to-UI:** Menghasilkan tata letak komponen BPJS BEM secara otomatis dari deskripsi teks bahasa Indonesia/Inggris, lengkap dengan *Live Preview* (Desktop/Tablet/Mobile), ekspor kode 5 format, riwayat generasi, dan tombol **Edit di BPJS Studio**.
* **Multi-Provider AI (`/api/ai-ui`):** Mendukung **OpenRouter** (default `openrouter/free` dengan fallback otomatis pada error kuota/model), **AI Lokal** (*Ollama* `:11434` / *LM Studio* `:1234` OpenAI-compatible), **Gemini / OpenAI** via `.env.local`, serta **BPJS Smart Engine** (deterministik instan tanpa API key).
* **Modal Pengaturan Model AI Tersendiri & Mode Terang:** Seluruh antarmuka `/ai-generator` (header, sidebar prompt, area pratinjau/kode, serta modal **⚙️ Pengaturan AI**) menggunakan **Mode Terang Kontras Tinggi (*Light Mode*)**; pengaturan provider, model, base URL, dan API key tersimpan otomatis di `localStorage` browser dan ikut disinkronkan ke fitur AI Generator di `/builder`.

#### 7.4. Prototype Flow Builder (`/prototype`)
* Editor alur interaktif multi-layar dengan **Antarmuka Mode Terang Kontras Tinggi (*Light Mode*)** (header, bilah skenario cepat, daftar layar, latar kanvas dot-grid terang, toolbar panggung, bingkai desktop terang, dan panel Inspektor) yang selaras dengan BPJS Visual Studio dan AI UI Generator.
* Mendukung pembuatan *hotspot* klik antar layar, koneksi alur navigasi, dan **Mode Play** untuk simulasi prototipe langsung di browser.
* Dilengkapi **7 preset skenario MJKN Personalisasi resmi Figma** (**Hub Semua 6 Skenario** mulai dari layar `Scenario Selection` + **Skenario 1–6** terpisah dengan hotspot siap klik, plus preset Web BPJS) beserta 16 template layar Mobile JKN (termasuk *Welcome*, *Atur Menu Pilihanmu*, *Pilih Peserta*, *Pengingat Kunjungan*, *Loading*, *Info Iuran*, dan *Tiket Antrean*).

#### 7.5. Simulator MobPersona — MJKN Personalisasi (`/builder?mode=mobpersona` & `/mobpersona`)
* Simulator interaktif berbasis Design System 1.1 untuk **6 skenario personalisasi Mobile JKN** dan **4 profil persona peserta**, dilengkapi audit kontras/aksesibilitas WCAG, navigasi interaktif, serta integrasi langsung ke **Kanvas Bebas Mobile `390px`** di dalam **BPJS Visual Studio** (rute `/mobpersona` tetap tersedia untuk kompatibilitas tautan langsung).

#### 7.6. BPJS Storybook Workbench (`/storybook`)
* *Component workbench* terpadu bergaya Storybook dalam **Mode Terang Kontras Tinggi (*Light Mode*)** dengan **2 Katalog Terintegrasi**:
  1. **Katalog Resmi `@bpjs/design-system` (66 Komponen • 311 Stories • 359 Design Tokens):** Mirror lokal & offline dari `bpjsds.netlify.app` (`public/bpjsds/`), dirender dalam `iframe` terisolasi lengkap dengan **Light / Dark theme (`data-theme="dark"`)**, switcher viewport (`Full / 768px / 390px`), *lightweight JS shim* untuk interaksi `<dialog>`/Tabs/Sidebar, tab **HTML BEM Resmi** (salin & unduh `.html`), daftar **Kelas `.bpjs-*`**, dan **Browser 359 Design Tokens (`--bpjs-*`)** ber-color swatch live.
  2. **Katalog Studio Controls (70 Komponen):** Otomatis membaca seluruh komponen BPJS BEM, 10 komponen `@bpjs/design-system v1.1`, 2 komponen Audit SMKI, dan 8 komponen MobPersona MJKN DS 1.1 dari `puck-config.tsx` dengan mode **`Canvas` vs `Docs (Autodocs)`**, **Grid 8px**, **Measure/Outline**, **Zoom**, **Live Controls**, **Code 6 Format (*Auto-Flutter Dart*)**, **Accessibility (WCAG 2.1 AA)**, dan tombol **Buka di Studio (`/builder`)**.

---

### 8. Riwayat Pembaruan PRD & Aplikasi (*Changelog*)

| Tanggal | Ringkasan Perubahan Aplikasi | Modul / Berkas Terkait |
| :--- | :--- | :--- |
| **2026-11-29** | Penyelarasan simulator **MobPersona (MJKN Personalisasi)** ke 6 skenario resmi & Design System 1.1 serta perbaikan aksesibilitas WCAG. | `/mobpersona`, `mjkn-personalisasi-screen.tsx`, `mob-persona-data.ts` |
| **2026-11-30** | Penambahan **Code Generator Multi-Framework**, **Prototype Flow Builder** (`/prototype`), **AI UI Generator** (`/ai-generator` + OpenRouter & AI Lokal + simpan pengaturan `localStorage`), dan perapihan menu header (**Navbar** terkelompok). | `code-generator.ts`, `/prototype`, `/ai-generator`, `/api/ai-ui`, `bpjs-navbar.tsx` |
| **2026-11-30** | Penambahan **Mode Kanvas Bebas** di `/builder` (drag `X`/`Y`, resize 8 arah, Snap 8px, Layers, Sinkron dari Puck, ekspor kode berkoordinat). | `freeform-canvas-editor.tsx`, `freeform-utils.ts`, `puck-studio-editor.tsx` |
| **2026-11-30** | Penambahan **Auto-Reflow & Tipografi Adaptif Mode Mobile (`390px`)** pada Kanvas Bebas serta penyelarasan **Pratinjau HTML Code Generator 1:1** (stylesheet tertanam, dukungan `.bpjs-ff-mobile`, dan modal pratinjau `max-w-6xl`). | `freeform-utils.ts`, `globals.css`, `code-generator.ts`, `code-generator-modal.tsx` |
| **2026-12-01** | Pemisahan konfigurasi **Provider Model AI** di `/ai-generator` ke dalam **Modal Pengaturan AI (`⚙️ Pengaturan AI`)** tersendiri di header serta penyederhanaan sidebar menjadi kartu ringkas **Model AI Aktif**. | `ai-ui-generator-studio.tsx` |
| **2026-12-01** | Penyatuan **MobPersona (MJKN Personalisasi)** ke dalam **BPJS Visual Studio (`/builder`)** dengan 3 mode terpadu (`Block` / `Kanvas Bebas` / `MobPersona`), **7 komponen MJKN DS 1.1**, **6 template MJKN Mobile 390px**, tombol 1-klik **"Edit di Kanvas Bebas (390px)"**, serta dukungan **Generate Kode 1:1** untuk komponen MJKN. | `puck-config.tsx`, `initial-data.ts`, `freeform-utils.ts`, `code-generator.ts`, `puck-studio-editor.tsx`, `freeform-canvas-editor.tsx`, `bpjs-mob-persona.tsx`, `bpjs-navbar.tsx` |
| **2026-12-01** | Penyesuaian otomatis tampilan **Mobile `390px`** di `/builder` setiap kali memilih template **MJKN 1–6** atau menambahkan komponen `Mjkn*` (baik pada Mode Block dengan bingkai ponsel `390px`, Mode Kanvas Bebas dengan zoom `100%` & auto-reflow, Sinkron dari Puck, maupun Pratinjau HTML Code Generator). | `puck-config.tsx`, `initial-data.ts`, `freeform-utils.ts`, `freeform-canvas-editor.tsx`, `puck-studio-editor.tsx`, `code-generator.ts` |
| **2026-12-01** | Penyelarasan visual & susunan menu 1:1 komponen `Mjkn*` (8 komponen termasuk `MjknMediaSection`) serta template **MJKN 1–6** di `/builder` agar sama persis dengan Beranda simulator **MobPersona**: gradien `#F2F9FF→#FFFFFF`, bingkai ponsel Dynamic Island + tombol samping, proteksi kelas `.mjkn-native` di `globals.css` agar grid 3 kolom *Menu Pilihan Anda* (urutan 6 menu resmi + *Aktivitas Anda* terintegrasi), 2 kolom *Media dan Informasi*, dan *AppBottomMenu* 5 slot dengan FAB KIS Digital tidak tertimpa aturan stack 1 kolom `.bpjs-ff-mobile`. | `globals.css`, `puck-config.tsx`, `initial-data.ts`, `freeform-canvas-editor.tsx`, `freeform-utils.ts`, `bpjs-mob-persona.tsx`, `puck-studio-editor.tsx`, `code-generator.ts` |
| **2026-12-01** | Pengubahan tampilan antarmuka **Mode Kanvas Bebas** di `/builder` ke **Mode Terang Kontras Tinggi (Light Mode)** untuk panel palet komponen, toolbar, latar artboard, dan panel Inspector (termasuk dukungan field `radio`), serta default kontras terang saat membuka layar MobPersona di Kanvas Bebas. | `freeform-canvas-editor.tsx`, `freeform-utils.ts` |
| **2026-12-01** | Integrasi aset resmi **Figma `mjkn-assets-bundle`** ke aplikasi web: penyalinan **27 ikon SVG warna penuh resmi** (terpetakan semantik ke `public/mjkn-icons/` + logo `mobile-jkn-logo.svg`, mengabaikan `icon-11.svg` 0 byte), sinkronisasi 20 color tokens + typography tokens Figma DS 1.1 ke `globals.css`, serta peningkatan visual 1:1 sesuai referensi PNG Figma untuk **Beranda** (cincin progres `Poin Anda`, *peek carousel* InfoPadCard 5 dots, ikon SVG resmi Menu Pilihan Anda, `Detak Jantung`), **Rujukan**, **Buat Antrean**, **Info Iuran** (ringkasan total tagihan, banner tanggal 10, kartu detail ber-watermark & border merah), **Tiket Antrean** (perforasi tiket + stepper vertikal status), dan Bottom Sheet **Atur Menu Pilihanmu** (lencana minus merah, pencarian, & filter kategori) di MobPersona, `/builder`, `/prototype`, dan Code Generator. | `public/mjkn-icons/*`, `globals.css`, `mjkn-personalisasi-screen.tsx`, `puck-config.tsx`, `prototype-screen-canvas.tsx`, `code-generator.ts` |
| **2026-12-01** | Penambahan lengkap **6 Skenario MJKN Personalisasi** + **Hub Semua 6 Skenario (`Scenario Selection` Figma)** beserta layar *Welcome*, *Atur Menu Pilihanmu*, *Pilih Peserta*, *Pengingat Jadwal Kunjungan*, *Loading*, dan varian Beranda per skenario di **Prototype Flow Builder (`/prototype`)** lengkap dengan hotspot interaktif siap dijalankan di Mode Play. | `prototype-store.ts`, `prototype-screen-canvas.tsx`, `prototype-flow-builder.tsx` |
| **2026-12-01** | Pengubahan tampilan antarmuka **BPJS AI UI Generator (`/ai-generator` & `/en/ai-generator`)** beserta Modal Pengaturan Provider Model AI ke **Mode Terang Kontras Tinggi (*Light Mode*)** agar selaras dengan BPJS Visual Studio. | `ai-ui-generator-studio.tsx` |
| **2026-12-01** | Pengubahan tampilan antarmuka **Prototype Flow Builder (`/prototype` & `/en/prototype`)** (header, bilah skenario cepat, daftar layar, panggung kanvas dot-grid terang, bingkai desktop terang, dan panel Inspektor) ke **Mode Terang Kontras Tinggi (*Light Mode*)**. | `prototype-flow-builder.tsx` |
| **2026-12-01** | Sinkronisasi menyeluruh seluruh dokumentasi teknis & produk (`README.md`, arsitektur teknologi & bahasa pemrograman, alur aplikasi, spesifikasi API `/api/ai-ui` + `localStorage`, serta ringkasan *tech stack* pada PRD) agar 100% seragam dengan kondisi aplikasi terkini. | `README.md`, `docs/teknologi_bahasa_dan_core_uiux_framework.md`, `docs/alur_aplikasi_uiux_framework.md`, `docs/alur_sistem_database_dan_api.md`, `docs/product_requirements_document_prd.md` |
| **2026-12-02** | Penambahan target **Flutter (Dart / `.dart`)** pada Code Generator Multi-Framework (6 format) dengan **Deteksi Otomatis Auto-Flutter** khusus **MobPersona / Mobile `390px` / komponen `Mjkn*`** di `/builder` & `/mobpersona`: tombol header otomatis berubah menjadi **Generate Flutter**, tombol 1-klik **"Generate Flutter (.dart)"** di Simulator MobPersona, serta pemetaan lengkap `MjknTokens`, 8 widget MJKN DS 1.1, `BottomAppBar` + FAB KIS Digital, dan komponen BPJS umum ke Flutter Material 3. | `code-generator.ts`, `code-generator-modal.tsx`, `puck-studio-editor.tsx`, `bpjs-mob-persona.tsx` |
| **2026-12-02** | Penambahan **Pratinjau Khusus Flutter Mobile** pada modal Code Generator untuk MobPersona / Mobile `390px`: mode otomatis **Split (Dart + HP)** & **Pratinjau Flutter**, bingkai smartphone realistis dengan switch **Android (Material 3)** vs **iOS (Cupertino)** di atas latar dot-grid terang, serta aturan CSS khusus agar `BottomAppBar` + FAB KIS Digital menempel tetap (*docked*) di bagian bawah layar ponsel. | `code-generator-modal.tsx` |
| **2026-12-02** | Implementasi **BPJS Storybook Workbench (`/id/storybook` & `/en/storybook`)** terpadu bergaya Storybook dalam Mode Terang: membaca otomatis 58 komponen BPJS BEM & MobPersona MJKN DS 1.1 dari `puck-config.tsx`, mode **Canvas & Docs (Autodocs)**, Viewport `Full / Tablet / Mobile 390px` (Android/iOS), Grid 8px, Measure/Outline, Zoom, **Live Controls**, **Code 6 Format (Auto-Flutter Dart)**, **Accessibility (WCAG 2.1 AA)**, **Tokens & CSS**, tombol **Buka di Studio**, logo resmi BPJS (`/BPJS_Kesehatan.svg`) pada menu & header Storybook serta **AI UI Generator (`/ai-generator`)**, dan tautan pada Navbar **Studio & Tools**. | `bpjs-stories.ts`, `bpjs-storybook-workbench.tsx`, `app/[locale]/storybook/page.tsx`, `ai-ui-generator-studio.tsx`, `bpjs-navbar.tsx` |
| **2026-12-02** | Pembaruan total tampilan **BPJS Visual Studio (`/builder`) & Mode Kanvas Bebas** mengikuti gaya desain modern (*Codex / Figma*): penambahan **Left Navy Icon Rail** pintasan studio, **Top White Studio Bar**, palet kiri 2-tab (`Layouts` kartu wireframe visual 2 kolom & `Pages` 21 template), kanvas tengah dengan tab nama halaman, **smart spacing guide (`PX`)**, lencana tipe elemen, 8 handle resize persegi, **floating blue mini action bar** (`+`, `🗑`, `🔒`, `⚙`), serta **Inspektor Kanan 3-Tab (`Design` | `Props` | `Layers`)** dan modal AI Mode Terang. | `puck-studio-editor.tsx`, `freeform-canvas-editor.tsx` |
| **2026-12-02** | Pembaruan **Template 3: Dashboard Utama JKN (`dashboard`)** menggunakan tata letak **Dashboard Audit SMKI (ISO 27001)** beserta 2 komponen baru patuh WCAG 2.1 AA (**`SmkiKpiStrip`** 4 KPI Audit & **`AuditDistributionCard`** *stacked progress bar* + rincian drill-down untuk *Distribusi Hasil Audit 452 Penilaian* dan *Status Tindak Lanjut Temuan 41% Disetujui*) di BPJS Visual Studio (`/builder`), Kanvas Bebas, Code Generator, dan Storybook Workbench (`/storybook`). | `puck-config.tsx`, `initial-data.ts`, `freeform-utils.ts`, `code-generator.ts`, `puck-studio-editor.tsx`, `freeform-canvas-editor.tsx` |
| **2026-12-02** | Integrasi menyeluruh **Tahap 1 + 2 + 3** paket resmi **`@bpjs/design-system` (`bpjsds-components`)** tanpa menimpa CSS lama: (1) Mirror lokal 66 komponen / **311 story HTML** + toggle **Light/Dark (`data-theme`)** + *interactive shim* + **Browser 359 Design Tokens (`--bpjs-*`)** di **BPJS Storybook Workbench (`/storybook`)**; (2) Penambahan **10 komponen baru `@bpjs/design-system v1.1`** (`BpjsMetric`, `BpjsBarChart`, `BpjsCodeInput`, `BpjsPasswordMeter`, `BpjsRadioCard`, `BpjsSegmented`, `BpjsPills`, `BpjsSnackbar`, `BpjsBottomSheet`, `BpjsDescriptionList`) & **6 SaaS Page Templates** (`App Shell`, `Data Grid`, `Details`, `Form`, `Login`, `Sign Up`) di **BPJS Visual Studio (`/builder`)**, Kanvas Bebas, dan Code Generator 6 format. | `public/bpjsds/*`, `bpjsds-official-browser.tsx`, `bpjs-storybook-workbench.tsx`, `puck-config.tsx`, `initial-data.ts`, `freeform-utils.ts`, `freeform-canvas-editor.tsx`, `puck-studio-editor.tsx`, `code-generator.ts` |
| **2026-12-02** | Perbaikan presisi tata letak **Pratinjau Flutter Mobile** saat dibuka dari **Kanvas Bebas**: menormalkan `.bpjs-freeform-canvas` menjadi *vertical flex layout* terpusat (`width: 100%`, urutan vertikal berdasarkan `y`) dan menyelaraskan lebar bingkai ponsel *Full Preview* ke layar bersih tepat **`390px`** (`w-[418px]`) agar tombol `Bantuan`, `Poin Anda`, `Menu Pilihan Anda`, dan `⚙ Atur` selalu simetris sempurna tanpa terpotong. | `code-generator-modal.tsx`, `code-generator.ts` |
| **2026-12-02** | Penempelan otomatis (*docking*) **`MjknBottomNav`** tepat di dasar layar ponsel (`x=0`, lebar penuh `390px`, `y = canvasHeight - 68`, sudut bawah `rounded-b-[32px]`) dengan bingkai ponsel `box-content` presisi `390px` pada **Kanvas Bebas Mobile `390px`** via `finalizeFreeformMobileLayout` (termasuk normalisasi otomatis data `localStorage` lama) untuk menghilangkan ruang kosong di bawah bilah navigasi bawah pada template MJKN 1–6, Auto-Rapikan, Sinkron Puck, dan ekspor dari MobPersona. | `freeform-utils.ts`, `freeform-canvas-editor.tsx`, `puck-studio-editor.tsx` |
| **2026-12-02** | Persistensi & sinkronisasi otomatis **`selectedTemplateKey`** (`bpjs-puck-template-key-v1` + `inferTemplateKeyFromStorage`) pada **BPJS Visual Studio (`/builder`)** agar dropdown template, tab artboard, dan isi kanvas selalu selaras dengan sesi terakhir saat halaman dimuat ulang. | `puck-studio-editor.tsx` |
| **2026-12-02** | Sinkronisasi template statis **`3. Dashboard Utama JKN (Audit SMKI)`** pada **Visual Page Builder & Live Sandbox** (`/`) serta galeri `/templates` (`dashboard.html` & `templates-data.ts`) agar identik dengan **Dashboard Audit SMKI (ISO 27001)** di BPJS Visual Studio (`/builder`). | `dashboard.html`, `templates-data.ts` |
| **2026-12-02** | Pembersihan seluruh label/badge referensi internal **`PRD §...` / `BRD §...` / simbol `§`** dari seluruh antarmuka pengguna (Page Builder, Visual Studio `/builder`, Katalog Komponen, Galeri Template, Navbar, Situs Dokumentasi Statis `/docs/index.html`, UX Writing, Aksesibilitas, dan halaman portal) agar tampilan bersih dan ramah pengguna tanpa mengubah struktur data teknis. | `enhanced-page-builder.tsx`, `preview-component.tsx`, `template-gallery.tsx`, `puck-config.tsx`, `bpjs-*.tsx`, `page.tsx`, `docs/page.tsx`, `framework-agnostic/page.tsx`, `public/docs/index.html` |
| **2026-12-02** | Adopsi 5 praktik terbaik **Atlassian Design System**: (1) Halaman **UX Patterns & Do / Don't** (`/patterns`) berisi 5 pola interaksi BPJS dengan pratinjau interaktif, Do & Don't visual, keyboard & kode HTML; (2) Halaman **Get Started Berbasis Peran** (`/get-started`) untuk Desainer, Developer Web, & Developer Mobile Flutter + skala spasi 8px; (3) **Global Command Search (`⌘K` / `Ctrl+K`)** di Navbar lintas halaman, pattern, komponen, template & token; (4) Tab **`Usage (Do & Don't)` & Pintasan Keyboard** seragam di Storybook Workbench (`@bpjs/ds` & Studio Controls); (5) 3 komponen enterprise baru di `/builder`: **`BpjsLozenge`**, **`BpjsInlineEdit`**, dan **`BpjsStack`** (grid 8px). | `bpjs-patterns-data.ts`, `bpjs-patterns-workbench.tsx`, `patterns/page.tsx`, `bpjs-get-started.tsx`, `get-started/page.tsx`, `bpjs-command-search.tsx`, `bpjs-navbar.tsx`, `storybook-usage-guide.ts`, `bpjs-storybook-workbench.tsx`, `bpjsds-official-browser.tsx`, `puck-config.tsx`, `freeform-utils.ts`, `freeform-canvas-editor.tsx`, `code-generator.ts` |
| **2026-12-02** | Penambahan **Welcome Motion "Gotong Royong Bloom" (Konsep A)** dari vektor `icon.svg` pada Simulator HP **MobPersona** (`MjknWelcomeSplash`, durasi 4 detik agar sapaan terbaca nyaman), otomatis diputar saat simulator dibuka dengan koreografi inti panah hijau + 4 figur luar berurutan, dukungan tema Terang/Kontras AAA/Gelap, font `+130%`, `prefers-reduced-motion`, tombol **Lewati**, serta tombol **▶ Welcome** untuk putar ulang. | `mjkn-welcome-splash.tsx`, `bpjs-mob-persona.tsx`, `globals.css` |
| **2026-12-02** | Implementasi **Opsi 3 — Generate Kode 6-Format untuk Welcome Motion (`MjknWelcomeSplash`)**: pendaftaran komponen resmi `MjknWelcomeSplash` di Visual Studio (`/builder`) & Storybook (`/storybook`), generator penuh Flutter Dart (`StatefulWidget` + `AnimationController` + `Interval` stagger + `disableAnimationsOf`) serta HTML5/CSS `@keyframes`/React TSX/Vue 3/Laravel Blade/JSON, dan tombol **`</> Kode Welcome`** langsung di Simulator MobPersona (Split View kode + pratinjau animasi HP). | `mjkn-welcome-splash.tsx`, `puck-config.tsx`, `freeform-utils.ts`, `freeform-canvas-editor.tsx`, `code-generator.ts`, `bpjs-mob-persona.tsx` |
| **2026-12-03** | Sinkronisasi 2 arah halaman Figma **`5. Personalisasi MJKN` (`1:4`)** dengan Simulator **MobPersona** via `figma-mcp-rust`: (Arah 2) perbaikan 3 typo copy (`memiliki`, `Pelayanan`, `Kesehatan`) & badge jumlah (`21`) langsung pada kanvas Figma; (Arah 1) ekspansi **21 layanan lengkap + deskripsi dalam 4 kategori** (*Kesehatan 7, Kepesertaan 3, Iuran & Pembayaran 4, Lainnya 7*) di *Atur Menu Pilihanmu*, layar interaktif **`Izin Akses`** (`permissions`), seksi **`Terbaru di Berita dan Artikel`** (4 berita) + tombol **`Kembali ke atas`**, dan toggle **`Mode Tamu / Pra-Login`** pada Beranda. | `mjkn-personalisasi-screen.tsx`, `bpjs-mob-persona.tsx`, Figma `1:4` |
| **2026-12-03** | Menonaktifkan auto-checklist pada **`Skala Font Ekstra Besar (+130%)`** di Simulator MobPersona (`simLargeFont` default `false` & tidak otomatis tercentang saat berganti persona) agar hanya aktif jika dicentang manual oleh pengguna. | `bpjs-mob-persona.tsx`, `mob-persona-data.ts` |
| **2026-12-03** | Mempromosikan **5 komponen blok Figma `Personalisasi MJKN` (`1:4`)** menjadi komponen resmi standalone di Visual Studio (`/builder`, total 14 komponen MobPersona MJKN), Storybook (`/storybook`), serta 6-format Code Generator termasuk **Flutter Dart (`.dart`)**: `MjknPermissionCard` (Izin Akses `1:3893`), `MjknOnboardingSlide` (Onboarding 4 langkah & Skala Tulisan), `MjknAuthWelcome` (Selamat Datang Kembali & Biometrik `1:6800`), `MjknMenuCustomizer` (Atur Menu Pilihanmu 6 slot & 21 layanan `6:6199`), dan `MjknNewsFeed` (Terbaru di Berita dan Artikel + Kembali ke atas `1:8225`). | `puck-config.tsx`, `freeform-utils.ts`, `freeform-canvas-editor.tsx`, `code-generator.ts` |
| **2026-12-03** | Melengkapi **100% atom & organisme tersisa** dari 27 layer Figma `Personalisasi MJKN` (`1:4`) menjadi komponen resmi standalone di Visual Studio (`/builder`, total **24 komponen MobPersona MJKN**), Storybook (`/storybook`), serta 6-format & **Flutter Dart (`.dart`)** Code Generator: **4 Atom** (`MjknCaptchaField`, `MjknSecurityWatermark`, `MjknDateChoiceTile`, `MjknSymptomChips`) dan **6 Organisme Layar** (`MjknLoginForm` `1:7473`, `MjknReferralCard` `10:22747`, `MjknQueueBookingForm` `22:15680`, `MjknMultiQueueSheet` `22:10246`, `MjknVisitReminderSheet` `25:19339`, dan `MjknFamilyBillingCard` `22:17893`). | `puck-config.tsx`, `freeform-utils.ts`, `freeform-canvas-editor.tsx`, `code-generator.ts` |
