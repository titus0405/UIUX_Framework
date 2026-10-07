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