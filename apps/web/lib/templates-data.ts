export interface TemplateItem {
  id: string;
  name: string;
  title: string;
  category: "Autentikasi" | "Dashboard & Data" | "Formulir" | "Sistem & Pengaturan" | "Galat (Error)";
  description: string;
  source: string;
  tags: string[];
  accent: string;
  previewUrl: string;
  prdSection: string;
}

export const BPJS_TEMPLATES_DATA: TemplateItem[] = [
  {
    id: "login",
    name: "login",
    title: "1. Halaman Masuk (Login)",
    category: "Autentikasi",
    description:
      "Formulir autentikasi masuk portal JKN dengan input Email BPJS, Kata Sandi, proteksi aksesibilitas ARIA, dan tautan pemulihan sandi.",
    source: "bpjs-design-system",
    tags: ["Login", "Autentikasi", "JKN", "WCAG AA", "Single Form"],
    accent: "from-emerald-500 to-teal-600",
    previewUrl: "/bpjs-templates/login.html",
    prdSection: "PRD §4.1",
  },
  {
    id: "lupa-password",
    name: "lupa-password",
    title: "2. Halaman Lupa Kata Sandi",
    category: "Autentikasi",
    description:
      "Formulir pemulihan kata sandi akun JKN dengan instruksi verifikasi email, tombol submit responsif, dan tautan kembali ke login.",
    source: "bpjs-design-system",
    tags: ["Recovery", "Password", "Email Token", "Security"],
    accent: "from-teal-500 to-cyan-600",
    previewUrl: "/bpjs-templates/lupa-password.html",
    prdSection: "PRD §4.2",
  },
  {
    id: "dashboard",
    name: "dashboard",
    title: "3. Dashboard Utama JKN (Audit SMKI)",
    category: "Dashboard & Data",
    description:
      "Dashboard eksekutif monitoring Audit SMKI / ISO 27001 BPJS Kesehatan: 4 KPI Audit (Total Audit 67, Conformity 82%, NC 29, OFI 52), Distribusi Hasil Audit (452), Status Tindak Lanjut Temuan (41% Disetujui), Progres Program, Peringatan Jadwal, dan Tabel Unit Kerja.",
    source: "bpjs-design-system",
    tags: ["Dashboard", "Audit SMKI", "ISO 27001", "KPI", "Distribusi Temuan", "WCAG AA"],
    accent: "from-blue-600 to-teal-600",
    previewUrl: "/bpjs-templates/dashboard.html",
    prdSection: "PRD §4.3",
  },
  {
    id: "data-list-filter",
    name: "data-list-filter",
    title: "4. Daftar Data Peserta (Filter & Paginasi)",
    category: "Dashboard & Data",
    description:
      "Tata letak data grid lengkap dengan App Bar, sidebar menu navigasi, filter pencarian NIK, status badge aktif/tertunda, dan pagination.",
    source: "bpjs-design-system",
    tags: ["Data Grid", "Tabel", "Filter", "Sidebar", "Paginasi", "WCAG AA"],
    accent: "from-teal-600 to-emerald-600",
    previewUrl: "/bpjs-templates/data-list-filter.html",
    prdSection: "PRD §4.4",
  },
  {
    id: "form-single-col",
    name: "form-single-col",
    title: "5. Formulir Satu Kolom",
    category: "Formulir",
    description:
      "Tata letak formulir pendaftaran 1 kolom vertikal yang terfokus, ramah layar mobile, dengan label eksplisit dan validasi masukan.",
    source: "bpjs-design-system",
    tags: ["Formulir", "Single Column", "Pendaftaran", "Mobile First"],
    accent: "from-emerald-500 to-cyan-600",
    previewUrl: "/bpjs-templates/form-single-col.html",
    prdSection: "PRD §4.5",
  },
  {
    id: "form-two-col",
    name: "form-two-col",
    title: "6. Formulir Dua Kolom",
    category: "Formulir",
    description:
      "Formulir pembaruan data peserta berbasis CSS Grid 2 kolom seimbang dengan area textarea alamat dan tombol simpan aksi korporat.",
    source: "bpjs-design-system",
    tags: ["Formulir", "CSS Grid", "2 Kolom", "Pembaruan Data"],
    accent: "from-cyan-600 to-blue-600",
    previewUrl: "/bpjs-templates/form-two-col.html",
    prdSection: "PRD §4.6",
  },
  {
    id: "wizard-form",
    name: "wizard-form",
    title: "7. Formulir Bertahap (Wizard Form)",
    category: "Formulir",
    description:
      "Alur formulir multi-langkah (Stepper) untuk proses pendaftaran atau verifikasi berurutan dengan indikator kemajuan tahapan.",
    source: "bpjs-design-system",
    tags: ["Wizard", "Stepper", "Multi-Step", "Pendaftaran"],
    accent: "from-indigo-600 to-teal-500",
    previewUrl: "/bpjs-templates/wizard-form.html",
    prdSection: "PRD §4.7",
  },
  {
    id: "detail-page",
    name: "detail-page",
    title: "8. Halaman Detail Data Peserta",
    category: "Dashboard & Data",
    description:
      "Halaman ringkasan spesifik peserta dengan kartu informasi kepesertaan JKN, riwayat fasilitas kesehatan (FKTP), dan status aktif.",
    source: "bpjs-design-system",
    tags: ["Detail", "Card", "Profil JKN", "FKTP"],
    accent: "from-blue-500 to-emerald-500",
    previewUrl: "/bpjs-templates/detail-page.html",
    prdSection: "PRD §4.8",
  },
  {
    id: "upload-file",
    name: "upload-file",
    title: "9. Halaman Unggah Berkas",
    category: "Formulir",
    description:
      "Formulir unggah dokumen pendukung (Surat Rujukan, Kwitansi Klaim, Resume Medis) dengan input file terstandarisasi BEM.",
    source: "bpjs-design-system",
    tags: ["Upload", "Dokumen", "Klaim", "File Picker"],
    accent: "from-emerald-600 to-teal-700",
    previewUrl: "/bpjs-templates/upload-file.html",
    prdSection: "PRD §4.9",
  },
  {
    id: "settings",
    name: "settings",
    title: "10. Halaman Pengaturan (Settings)",
    category: "Sistem & Pengaturan",
    description:
      "Halaman konfigurasi profil pengguna, pengaturan notifikasi sistem klaim, preferensi keamanan akun, dan opsi faskes.",
    source: "bpjs-design-system",
    tags: ["Settings", "Pengaturan", "Profil", "Keamanan"],
    accent: "from-slate-600 to-teal-600",
    previewUrl: "/bpjs-templates/settings.html",
    prdSection: "PRD §4.10",
  },
  {
    id: "report",
    name: "report",
    title: "11. Halaman Cetak & Rekapitulasi Laporan",
    category: "Dashboard & Data",
    description:
      "Tata letak ringkasan laporan klaim bulanan dan pelayanan peserta dengan styling tabel cetak dan lencana status keberhasilan.",
    source: "bpjs-design-system",
    tags: ["Report", "Laporan", "Rekapitulasi", "Print Friendly"],
    accent: "from-teal-600 to-blue-700",
    previewUrl: "/bpjs-templates/report.html",
    prdSection: "PRD §4.11",
  },
  {
    id: "error-403",
    name: "error-403",
    title: "12. Halaman Galat 403 (Akses Ditolak)",
    category: "Galat (Error)",
    description:
      "Halaman penolakan izin hak akses dengan pesan jelas mematuhi EYD V, panduan tindak lanjut, dan tombol kembali ke beranda.",
    source: "bpjs-design-system",
    tags: ["403", "Forbidden", "Hak Akses", "Keamanan"],
    accent: "from-rose-600 to-orange-600",
    previewUrl: "/bpjs-templates/error-403.html",
    prdSection: "PRD §4.12",
  },
  {
    id: "error-404",
    name: "error-404",
    title: "13. Halaman Galat 404 (Tidak Ditemukan)",
    category: "Galat (Error)",
    description:
      "Halaman not-found standar aplikasi JKN saat tautan tidak tersedia atau telah dipindahkan ke direktori baru.",
    source: "bpjs-design-system",
    tags: ["404", "Not Found", "Galat", "Navigasi"],
    accent: "from-amber-600 to-rose-600",
    previewUrl: "/bpjs-templates/error-404.html",
    prdSection: "PRD §4.12",
  },
  {
    id: "error-500",
    name: "error-500",
    title: "14. Halaman Galat 500 (Gangguan Server)",
    category: "Galat (Error)",
    description:
      "Halaman kesalahan internal server dengan penjelasan sopan, kontak BPJS Care Center 165, dan tombol coba kembali.",
    source: "bpjs-design-system",
    tags: ["500", "Server Error", "Care Center 165", "Fallback"],
    accent: "from-red-600 to-rose-700",
    previewUrl: "/bpjs-templates/error-500.html",
    prdSection: "PRD §4.12",
  },
  {
    id: "app-shell",
    name: "app-shell",
    title: "15. Kerangka Aplikasi (App Shell)",
    category: "Sistem & Pengaturan",
    description:
      "Pondasi arsitektur tata letak aplikasi web korporat BPJS Kesehatan: App Bar atas, navigasi samping tetap, dan kontainer konten dinamis.",
    source: "bpjs-design-system",
    tags: ["App Shell", "Layout", "Arsitektur", "Header", "Sidebar"],
    accent: "from-blue-700 to-teal-600",
    previewUrl: "/bpjs-templates/app-shell.html",
    prdSection: "PRD §4.13",
  },
];

// Alias for backwards compatibility
export const TEMPLATES_DATA = BPJS_TEMPLATES_DATA;
