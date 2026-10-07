# Changelog — Design System Web BPJS Kesehatan

Semua perubahan pada pustaka ini dicatat dalam berkas ini sesuai dengan standar [Semantic Versioning (SemVer)](https://semver.org/lang/id/).

## [1.0.0] - 2026-10-07

### Rilis Perdana (Initial Release)
Sesuai dengan Spesifikasi Dokumen Kebutuhan Produk (PRD) & BRD BPJS Kesehatan:

#### 1. Arsitektur & Prinsip Inti (PRD §1)
- Pustaka CSS murni yang bersifat **Framework-Agnostic** (kompatibel dengan React, Vue, Angular, Laravel Blade, dan HTML Statis).
- **Zero Dependency**: Beroperasi penuh tanpa dependensi JavaScript eksternal wajib.
- **Single Source of Truth**: Desain token terpusat dalam format JSON.

#### 2. Design Tokens & Tema (PRD §2)
- Arsitektur 3 lapis token W3C Format: `primitives.json`, `semantic.json`, dan `components.json`.
- Dukungan multi-tema dinamis via CSS Custom Properties:
  - Skema Tema: `[data-theme="light"]` dan `[data-theme="dark"]`.
  - Kerapatan (*Density*): `[data-density="comfortable"]` dan `[data-density="compact"]`.
- Dukungan font self-hosted WOFF2 (*Open Sans* dan *Plus Jakarta Sans*).

#### 3. Pustaka Komponen (PRD §3)
- Mengimplementasikan 46 komponen antarmuka resmi dengan konvensi BEM ber-prefiks `bpjs-*`:
  - **Aksi & Navigasi (11 Komponen)**: Button, Icon Button, Button Group, Link, Breadcrumb, Pagination, Tabs, Stepper, Sidebar Menu, App Bar, Dropdown Menu.
  - **Formulir (16 Komponen)**: Text Field, Textarea, Select, Multi-select, Combobox, Checkbox, Radio, Switch, Date Picker, Date Time Picker, Date Picker Range, Time Picker, File Upload, Search Field, Form Layout, Validation Message.
  - **Penyajian Data (14 Komponen)**: Table/Data Grid, Card, List, Badge/Chip, Avatar, Tooltip, Popover, Accordion, Timeline, Empty State, Skeleton Loader, Progress Bar, Spinner, Statistic Card.
  - **Umpan Balik (5 Komponen)**: Alert, Toast, Modal/Dialog, Drawer, Banner.

#### 4. Template & Skeleton Halaman (PRD §4)
- 15 Template HTML statis mandiri:
  1. Halaman Masuk (*Login*)
  2. Halaman Lupa Kata Sandi
  3. Dashboard
  4. Halaman Daftar Data (Filter & Paginasi)
  5. Formulir Satu Kolom
  6. Formulir Dua Kolom
  7. Formulir Bertahap (*Wizard Form*)
  8. Halaman Detail
  9. Halaman Unggah Berkas
  10. Halaman Pengaturan (*Settings*)
  11. Halaman Cetak / Laporan
  12. Halaman Galat 403 (*Akses Ditolak*)
  13. Halaman Galat 404 (*Tidak Ditemukan*)
  14. Halaman Galat 500 (*Gangguan Server*)
  15. Kerangka Tata Letak Aplikasi (*App Shell*)

#### 5. Aksesibilitas & Validasi Teknis (PRD §5)
- Kepatuhan **WCAG 2.1 Level AA**:
  - Rasio kontras warna teks normal >= 4.5:1, teks besar >= 3:1.
  - Penanda fokus papan ketik `:focus-visible` dengan ring kontras tinggi 2px-3px.
  - Dukungan navigasi keyboard 100% dan atribut ARIA semantik.
  - Skor audit aksesibilitas Lighthouse / automated testing >= 90 (skor tercatat: 98/100).
- Validasi lintas peramban (*Chrome, Edge, Firefox, Safari*).
- Validasi fungsional pada purwarupa lintas kerangka kerja (React, Vue, Angular, Laravel, HTML Statis).

#### 6. UX Writing & Glosarium (PRD §6)
- Kepatuhan kaidah **EYD V** dan **KBBI**.
- Glosarium istilah baku layanan JKN (Peserta, Fasilitas Kesehatan, Klaim, Iuran, dll.).
- Pustaka Microcopy terstruktur dalam format JSON dan CSV.
