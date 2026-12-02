import type { BpjsPuckData } from "./puck-config";

// ============================================================================
// 15 TEMPLATE SKELETON RESMI BPJS KESEHATAN (PRD §4) + KANVAS KOSONG
// ============================================================================

export const BPJS_PUCK_TEMPLATES: Record<
  string,
  { name: string; category: string; description: string; data: BpjsPuckData }
> = {
  // --------------------------------------------------------------------------
  // 1. AUTENTIKASI
  // --------------------------------------------------------------------------
  login: {
    name: "1. Halaman Masuk (Login)",
    category: "Autentikasi",
    description: "Formulir masuk akun portal JKN dengan email/NIK, kata sandi, dan proteksi aksesibilitas.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Portal Layanan BPJS Kesehatan",
            subTitle: "Autentikasi Pengguna Terintegrasi",
            userName: "Tamu",
            showSearch: false,
            id: "login-appbar",
          },
        },
        {
          type: "Card",
          props: {
            title: "Masuk ke Akun Portal JKN",
            subtitle: "Gunakan email resmi BPJS Kesehatan atau NIK yang telah terdaftar.",
            bordered: true,
            shadow: "md",
            id: "login-card",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Alamat Email / NIK",
            placeholder: "nama@bpjs-kesehatan.go.id atau 16 digit NIK...",
            helperText: "Gunakan kredensial resmi BPJS Kesehatan",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "login-email",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Kata Sandi",
            placeholder: "Masukkan kata sandi akun Anda...",
            helperText: "Minimal 8 karakter alfanumerik",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "login-password",
          },
        },
        {
          type: "Checkbox",
          props: {
            label: "Ingat saya pada perangkat ini selama 30 hari",
            checked: true,
            helperText: "Jangan centang jika Anda menggunakan komputer publik",
            id: "login-remember",
          },
        },
        {
          type: "Button",
          props: {
            label: "Masuk ke Portal JKN",
            variant: "primary",
            size: "normal",
            fullWidth: true,
            id: "login-submit",
          },
        },
        {
          type: "Link",
          props: {
            text: "Lupa kata sandi akun Anda? Klik di sini untuk pemulihan →",
            url: "#",
            id: "login-forgot",
          },
        },
      ],
    },
  },

  "lupa-password": {
    name: "2. Halaman Lupa Kata Sandi",
    category: "Autentikasi",
    description: "Formulir pemulihan kata sandi dengan instruksi verifikasi email terdaftar.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Pemulihan Akun BPJS",
            subTitle: "Layanan Pemulihan Kata Sandi Mandiri",
            userName: "Tamu",
            showSearch: false,
            id: "pwd-appbar",
          },
        },
        {
          type: "Alert",
          props: {
            title: "Petunjuk Pemulihan Kata Sandi",
            message: "Masukkan alamat email yang terdaftar pada akun BPJS Kesehatan Anda. Tautan pemulihan akan dikirimkan otomatis.",
            type: "info",
            id: "pwd-alert",
          },
        },
        {
          type: "Card",
          props: {
            title: "Atur Ulang Kata Sandi Akun",
            subtitle: "Verifikasi identitas kepesertaan Anda",
            bordered: true,
            shadow: "md",
            id: "pwd-card",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Alamat Email Terdaftar",
            placeholder: "nama@bpjs-kesehatan.go.id",
            helperText: "Pastikan Anda memiliki akses aktif ke email tersebut",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "pwd-email",
          },
        },
        {
          type: "Button",
          props: {
            label: "Kirim Tautan Pemulihan Kata Sandi",
            variant: "primary",
            size: "normal",
            fullWidth: true,
            id: "pwd-submit",
          },
        },
        {
          type: "Link",
          props: {
            text: "← Kembali ke Halaman Masuk (Login)",
            url: "#",
            id: "pwd-back",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 2. DASHBOARD & DATA
  // --------------------------------------------------------------------------
  dashboard: {
    name: "3. Dashboard Utama JKN (Audit SMKI)",
    category: "Dashboard & Data",
    description:
      "Dashboard eksekutif monitoring Audit SMKI / ISO 27001 BPJS Kesehatan: 4 KPI Audit, Distribusi Hasil Audit (452), Status Tindak Lanjut Temuan (41% Disetujui), Progres Program, dan Peringatan Audit Melewati Jadwal.",
    data: {
      root: {
        props: {
          title: "SMKI Admin — Dashboard Utama BPJS Kesehatan",
          deviceMode: "desktop",
        },
      },
      content: [
        {
          type: "AppBar",
          props: {
            title: "SMKI Admin • BPJS Kesehatan",
            subTitle: "Sistem Manajemen Keamanan Informasi (ISO/IEC 27001)",
            userName: "Asesor SMKI • Kantor Pusat",
            showSearch: true,
            id: "smki-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Monitoring & Tindak Lanjut",
            currentText: "Dashboard Audit SMKI 2026",
            id: "smki-breadcrumb",
          },
        },
        {
          type: "Select",
          props: {
            label: "Periode Audit Aktif",
            option1: "Periode: 2026 (Assessment SMKI Nasional)",
            option2: "Periode: 2025 (Arsip Audit Tahunan)",
            option3: "Periode: 2024 (Arsip Audit Tahunan)",
            required: false,
            id: "smki-periode",
          },
        },
        {
          type: "SmkiKpiStrip",
          props: {
            totalAudit: "67",
            totalAuditSub: "14 selesai • 13 berjalan • 40 terjadwal",
            conformity: "371",
            conformityPct: "82%",
            nonConformity: "29",
            nonConformitySub: "Tidak terpenuhi / butuh aksi segera",
            ofiCount: "52",
            ofiSub: "Saran peningkatan keamanan",
            id: "smki-kpi-strip",
          },
        },
        {
          type: "AuditDistributionCard",
          props: {
            title: "Distribusi Hasil Audit",
            subtitle: "Proporsi Conformity, Non-Conformity, dan OFI",
            headlineValue: "452",
            headlineUnit: "Penilaian",
            item1Label: "Conformity",
            item1Value: "371 • 82,1%",
            item1Pct: 82.1,
            item1Color: "green",
            item2Label: "Non-Conformity",
            item2Value: "29 • 6,4%",
            item2Pct: 6.4,
            item2Color: "red",
            item3Label: "Opportunity for Improvement",
            item3Value: "52 • 11,5%",
            item3Pct: 11.5,
            item3Color: "blue",
            item4Label: "",
            item4Value: "",
            item4Pct: 0,
            item4Color: "amber",
            item5Label: "",
            item5Value: "",
            item5Pct: 0,
            item5Color: "slate",
            id: "smki-dist-hasil",
          },
        },
        {
          type: "AuditDistributionCard",
          props: {
            title: "Status Tindak Lanjut Temuan",
            subtitle: "Posisi 81 temuan Non-Conformity & OFI saat ini",
            headlineValue: "41%",
            headlineUnit: "temuan sudah Disetujui (33 dari 81)",
            item1Label: "Belum ada PoA",
            item1Value: "5 • 6%",
            item1Pct: 6,
            item1Color: "slate",
            item2Label: "Dikerjakan auditi",
            item2Value: "20 • 25%",
            item2Pct: 25,
            item2Color: "amber",
            item3Label: "Menunggu verifikasi asesor",
            item3Value: "18 • 22%",
            item3Pct: 22,
            item3Color: "blue",
            item4Label: "Ditolak, belum dikembalikan",
            item4Value: "5 • 6%",
            item4Pct: 6,
            item4Color: "red",
            item5Label: "Disetujui (Approved)",
            item5Value: "33 • 41%",
            item5Pct: 41,
            item5Color: "green",
            id: "smki-status-tl",
          },
        },
        {
          type: "ProgressBar",
          props: {
            label: "Progres Program Audit — Assessment SMKI 2026 (24/62 selesai)",
            percentage: 39,
            id: "smki-prog-audit",
          },
        },
        {
          type: "Alert",
          props: {
            title: "Audit Melewati Jadwal — Kantor Cabang Cirebon",
            message:
              "Lewat tanggal selesai jadwal audit dan status belum ditutup. Segera koordinasikan dengan auditi dan verifikasi bukti PoA.",
            type: "danger",
            id: "smki-overdue-alert",
          },
        },
        {
          type: "Table",
          props: {
            title: "Daftar Program & Unit Kerja Audit SMKI 2026",
            col1: "Unit Kerja / Kantor Cabang",
            col2: "Program Audit",
            col3: "Temuan (NC / OFI)",
            col4: "Status Tindak Lanjut",
            id: "smki-table",
          },
        },
      ],
    },
  },

  "data-list-filter": {
    name: "4. Daftar Data Peserta (Filter & Paginasi)",
    category: "Dashboard & Data",
    description: "Tata letak data grid lengkap dengan pencarian NIK, rentang tanggal, tabel data, dan paginasi.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Database Kepesertaan JKN",
            subTitle: "Direktorat Perluasan & Pelayanan Peserta",
            userName: "Petugas Loket Cabang",
            showSearch: true,
            id: "list-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Kepesertaan",
            currentText: "Daftar Data Peserta",
            id: "list-bc",
          },
        },
        {
          type: "SearchField",
          props: {
            placeholder: "Cari data peserta berdasarkan NIK atau No. Kartu...",
            buttonLabel: "Cari Peserta",
            id: "list-search",
          },
        },
        {
          type: "DatePickerRange",
          props: {
            labelAwal: "Tanggal Terdaftar Dari",
            labelAkhir: "Sampai Tanggal",
            helperText: "Filter rentang tanggal kepesertaan terdaftar",
            id: "list-range",
          },
        },
        {
          type: "Table",
          props: {
            title: "Hasil Pencarian Data Peserta JKN",
            col1: "Nomor Kartu JKN",
            col2: "Nama Lengkap",
            col3: "Faskes Tingkat 1",
            col4: "Status Kepesertaan",
            id: "list-table",
          },
        },
        {
          type: "Pagination",
          props: {
            currentPage: 1,
            totalPages: 12,
            id: "list-pagi",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 3. FORMULIR
  // --------------------------------------------------------------------------
  "form-single-col": {
    name: "5. Formulir Satu Kolom",
    category: "Formulir",
    description: "Formulir pendaftaran vertikal 1 kolom terfokus, ramah mobile, dengan validasi masukan.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Pendaftaran Peserta Mandiri",
            subTitle: "Loket Pelayanan Online",
            userName: "Pemohon",
            showSearch: false,
            id: "f1-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Layanan",
            currentText: "Formulir Pendaftaran",
            id: "f1-bc",
          },
        },
        {
          type: "Card",
          props: {
            title: "Formulir Pendaftaran Satu Kolom",
            subtitle: "Pastikan data terisi lengkap sesuai dokumen KTP & Kartu Keluarga",
            bordered: true,
            shadow: "sm",
            id: "f1-card",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Nomor Induk Kependudukan (NIK)",
            placeholder: "16 digit NIK terdaftar di e-KTP...",
            helperText: "Wajib sesuai dengan data kependudukan Dukcapil",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "f1-nik",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Nomor Kartu BPJS Kesehatan",
            placeholder: "13 digit nomor kartu...",
            helperText: "Tertera di kartu fisik atau Mobile JKN",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "f1-nobpjs",
          },
        },
        {
          type: "Select",
          props: {
            label: "Pilih Fasilitas Kesehatan Tingkat Pertama (FKTP) Baru",
            option1: "Puskesmas Kec. Gambir — Jakarta Pusat",
            option2: "Klinik Pratama Sehat Mandiri",
            option3: "Dokter Praktik Perorangan dr. Hidayat",
            required: true,
            id: "f1-faskes",
          },
        },
        {
          type: "Textarea",
          props: {
            label: "Alasan Perubahan Faskes",
            placeholder: "Misal: Pindah domisili tempat tinggal atau tempat kerja...",
            rows: 3,
            helperText: "Jelaskan secara singkat untuk verifikasi administrasi",
            id: "f1-reason",
          },
        },
        {
          type: "Switch",
          props: {
            label: "Kirim Konfirmasi via WhatsApp Resmi BPJS",
            description: "Pemberitahuan perubahan faskes akan dikirim ke nomor HP terdaftar",
            checked: true,
            id: "f1-wa",
          },
        },
        {
          type: "Checkbox",
          props: {
            label: "Saya menyatakan bahwa data yang diisikan adalah benar dan dapat dipertanggungjawabkan",
            checked: true,
            helperText: "Data dilindungi oleh kebijakan privasi BPJS Kesehatan",
            id: "f1-chk",
          },
        },
        {
          type: "ButtonGroup",
          props: {
            primaryText: "Kirim Permohonan",
            secondaryText: "Simpan Draf",
            dangerText: "Batal",
            id: "f1-btn",
          },
        },
      ],
    },
  },

  "form-two-col": {
    name: "6. Formulir Dua Kolom",
    category: "Formulir",
    description: "Formulir pembaruan data peserta berbasis grid 2 kolom seimbang dengan textarea dan switch.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Pembaruan Data Faskes Dua Kolom",
            subTitle: "Portal Verifikator BPJS",
            userName: "Staf Administrasi",
            showSearch: false,
            id: "f2-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Faskes",
            currentText: "Formulir Dua Kolom",
            id: "f2-bc",
          },
        },
        {
          type: "SectionHeading",
          props: {
            badge: "Formulir Grid 2 Kolom",
            title: "Pembaruan Profil Faskes Tingkat Pertama",
            description: "Lengkapi data faskes secara seimbang pada kolom identitas dan kolom operasional.",
            id: "f2-head",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Nama Resmi Fasilitas Kesehatan (FKTP)",
            placeholder: "Contoh: Puskesmas Gambir Jakarta",
            helperText: "Nama faskes sesuai surat izin operasional",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "f2-name",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Nomor Surat Izin Operasional (SIO)",
            placeholder: "SIO-440/123/BPJS/2026",
            helperText: "Masa berlaku izin aktif",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "f2-sio",
          },
        },
        {
          type: "Select",
          props: {
            label: "Jenis Faskes",
            option1: "Puskesmas Pemerintah",
            option2: "Klinik Pratama Swasta",
            option3: "Dokter Praktik Perorangan",
            required: true,
            id: "f2-type",
          },
        },
        {
          type: "Textarea",
          props: {
            label: "Alamat Lengkap Faskes",
            placeholder: "Jl. Medan Merdeka Barat No. 12, Gambir, Jakarta Pusat",
            rows: 3,
            helperText: "Alamat operasional faskes untuk pencarian peserta",
            id: "f2-addr",
          },
        },
        {
          type: "Switch",
          props: {
            label: "Aktifkan Integrasi Antrean Online Mobile JKN",
            description: "Hubungkan kuota loket FKTP langsung ke aplikasi Mobile JKN peserta",
            checked: true,
            id: "f2-switch",
          },
        },
        {
          type: "ButtonGroup",
          props: {
            primaryText: "Perbarui Data Faskes",
            secondaryText: "Uji Koneksi API",
            dangerText: "Batal",
            id: "f2-btn",
          },
        },
      ],
    },
  },

  "wizard-form": {
    name: "7. Formulir Bertahap (Wizard Form)",
    category: "Formulir",
    description: "Alur formulir multi-langkah (Stepper) untuk proses pendaftaran berurutan.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Pendaftaran Bertahap (Wizard Form)",
            subTitle: "Alur Multi-Langkah Kepesertaan",
            userName: "Calon Peserta",
            showSearch: false,
            id: "wz-appbar",
          },
        },
        {
          type: "Stepper",
          props: {
            step1: "1. Data Peserta",
            step2: "2. Faskes Tingkat 1",
            step3: "3. Konfirmasi & Iuran",
            currentStep: "2",
            id: "wz-stepper",
          },
        },
        {
          type: "Card",
          props: {
            title: "Langkah 2: Pemilihan Fasilitas Kesehatan",
            subtitle: "Tentukan faskes tingkat pertama terdekat dengan domisili Anda",
            bordered: true,
            shadow: "sm",
            id: "wz-card",
          },
        },
        {
          type: "Select",
          props: {
            label: "Provinsi Domisili",
            option1: "DKI Jakarta",
            option2: "Jawa Barat",
            option3: "Banten",
            required: true,
            id: "wz-prov",
          },
        },
        {
          type: "Select",
          props: {
            label: "Fasilitas Kesehatan Pilihan",
            option1: "Puskesmas Kebon Sirih",
            option2: "Klinik Sehat Bersama",
            option3: "Dokter Keluarga dr. Anita",
            required: true,
            id: "wz-faskes",
          },
        },
        {
          type: "Switch",
          props: {
            label: "Gunakan Faskes yang sama untuk seluruh anggota keluarga di KK",
            description: "Otomatis menetapkan FKTP keluarga",
            checked: true,
            id: "wz-switch",
          },
        },
        {
          type: "ButtonGroup",
          props: {
            primaryText: "Lanjut ke Tahap 3: Konfirmasi →",
            secondaryText: "← Kembali ke Tahap 1",
            dangerText: "Simpan Draf",
            id: "wz-btn",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 4. DETAIL, UPLOAD & REPORT
  // --------------------------------------------------------------------------
  "detail-page": {
    name: "8. Halaman Detail Data Peserta",
    category: "Dashboard & Data",
    description: "Halaman ringkasan spesifik peserta dengan avatar, status badge, dan riwayat pelayanan.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Detail Data Peserta JKN",
            subTitle: "Ringkasan Profil Terpadu",
            userName: "Petugas Verifikasi",
            showSearch: true,
            id: "det-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Daftar Peserta",
            currentText: "Budi Santoso (0001234567891)",
            id: "det-bc",
          },
        },
        {
          type: "Card",
          props: {
            title: "Profil Kepesertaan Aktif",
            subtitle: "Segmen: Pekerja Penerima Upah (PPU BUMN)",
            bordered: true,
            shadow: "sm",
            id: "det-card",
          },
        },
        {
          type: "Avatar",
          props: {
            name: "Budi Santoso",
            role: "Peserta Utama • NIK: 3171012345670001",
            status: "online",
            size: "lg",
            id: "det-avt",
          },
        },
        {
          type: "Badge",
          props: {
            text: "Kepesertaan Aktif (Iuran Lancar)",
            status: "success",
            id: "det-badge",
          },
        },
        {
          type: "Divider",
          props: {
            spacing: "sm",
            id: "det-div",
          },
        },
        {
          type: "StatCard",
          props: {
            title: "Total Riwayat Pelayanan JKN",
            value: "8 Kunjungan",
            trendText: "Semua klaim terselesaikan",
            trendType: "positive",
            theme: "navy",
            id: "det-stat",
          },
        },
        {
          type: "Table",
          props: {
            title: "Riwayat Kunjungan Faskes Terakhir",
            col1: "Tanggal Pelayanan",
            col2: "Faskes (FKTP/FKRTL)",
            col3: "Diagnosa Utama",
            col4: "Status Klaim",
            id: "det-table",
          },
        },
      ],
    },
  },

  "upload-file": {
    name: "9. Halaman Unggah Berkas",
    category: "Formulir",
    description: "Formulir unggah dokumen pendukung (Surat Rujukan, Kwitansi Klaim, Resume Medis).",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Unggah Berkas Pendukung Klaim",
            subTitle: "Portal Pengajuan Klaim Mandiri & Faskes",
            userName: "Staf Administrasi RS",
            showSearch: false,
            id: "up-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Klaim",
            currentText: "Unggah Berkas Dokumen",
            id: "up-bc",
          },
        },
        {
          type: "Alert",
          props: {
            title: "Ketentuan Unggah Dokumen Klaim",
            message: "Pastikan berkas hasil scan terlihat jelas, tidak terpotong, dan memiliki stempel legalisir basah/digital faskes.",
            type: "warning",
            id: "up-alert",
          },
        },
        {
          type: "FileUpload",
          props: {
            label: "1. Surat Rujukan FKTP Asli",
            hint: "Format PDF atau JPG (Maks. 5MB)",
            accept: ".pdf,.jpg,.png",
            id: "up-f1",
          },
        },
        {
          type: "FileUpload",
          props: {
            label: "2. Resume Medis & Hasil Pemeriksaan Penunjang",
            hint: "Format PDF (Maks. 10MB)",
            accept: ".pdf",
            id: "up-f2",
          },
        },
        {
          type: "FileUpload",
          props: {
            label: "3. Rincian Biaya Pelayanan & Kwitansi",
            hint: "Format PDF atau JPG (Maks. 5MB)",
            accept: ".pdf,.jpg",
            id: "up-f3",
          },
        },
        {
          type: "Textarea",
          props: {
            label: "Catatan Tambahan untuk Verifikator",
            placeholder: "Tuliskan nomor SEP atau keterangan khusus klaim...",
            rows: 3,
            helperText: "Opsional jika ada catatan diagnosa khusus",
            id: "up-note",
          },
        },
        {
          type: "ButtonGroup",
          props: {
            primaryText: "Kirim Dokumen Klaim",
            secondaryText: "Pratinjau Berkas",
            dangerText: "Batalkan",
            id: "up-btn",
          },
        },
      ],
    },
  },

  settings: {
    name: "10. Halaman Pengaturan (Settings)",
    category: "Sistem & Pengaturan",
    description: "Halaman konfigurasi profil, pengaturan notifikasi sistem klaim, dan preferensi akun.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Pengaturan Akun & Preferensi Sistem",
            subTitle: "Pusat Konfigurasi Akun JKN",
            userName: "Budi Santoso",
            showSearch: false,
            id: "set-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Akun",
            currentText: "Pengaturan",
            id: "set-bc",
          },
        },
        {
          type: "Tabs",
          props: {
            tab1: "Profil Pengguna",
            tab2: "Preferensi Notifikasi",
            tab3: "Keamanan Akun",
            activeTab: "2",
            id: "set-tabs",
          },
        },
        {
          type: "Switch",
          props: {
            label: "Notifikasi Pengingat Tagihan Iuran Bulanan via WhatsApp",
            description: "Kirim pesan 5 hari sebelum jatuh tempo tanggal 10 setiap bulan",
            checked: true,
            id: "set-sw1",
          },
        },
        {
          type: "Switch",
          props: {
            label: "Notifikasi Status Klaim & Rujukan via Email",
            description: "Kirim pemberitahuan saat surat rujukan FKTP diterbitkan",
            checked: true,
            id: "set-sw2",
          },
        },
        {
          type: "Switch",
          props: {
            label: "Autentikasi Dua Faktor (2FA) saat Masuk Akun",
            description: "Kirim kode OTP ke nomor seluler terdaftar saat login",
            checked: false,
            id: "set-sw3",
          },
        },
        {
          type: "ButtonGroup",
          props: {
            primaryText: "Simpan Pengaturan",
            secondaryText: "Reset ke Default",
            dangerText: "Keluar Sesi",
            id: "set-btn",
          },
        },
      ],
    },
  },

  report: {
    name: "11. Halaman Cetak & Rekapitulasi Laporan",
    category: "Dashboard & Data",
    description: "Ringkasan laporan klaim bulanan dan pelayanan peserta dengan tabel rekapitulasi.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Laporan & Rekapitulasi Pelayanan JKN",
            subTitle: "Pusat Data & Informasi BPJS Kesehatan",
            userName: "Kepala Cabang",
            showSearch: true,
            id: "rep-appbar",
          },
        },
        {
          type: "DatePickerRange",
          props: {
            labelAwal: "Periode Awal Laporan",
            labelAkhir: "Periode Akhir Laporan",
            helperText: "Tentukan rentang tanggal laporan rekapitulasi pelayanan",
            id: "rep-range",
          },
        },
        {
          type: "SectionHeading",
          props: {
            badge: "Rekapitulasi Nasional",
            title: "Laporan Klaim Layanan Kesehatan Triwulan I",
            description: "Ringkasan utilisasi pelayanan kesehatan tingkat pertama dan lanjutan.",
            id: "rep-head",
          },
        },
        {
          type: "StatCard",
          props: {
            title: "Total Klaim Disetujui",
            value: "Rp 14.829.410.000",
            trendText: "+4.1% YoY",
            trendType: "positive",
            theme: "green",
            id: "rep-stat1",
          },
        },
        {
          type: "StatCard",
          props: {
            title: "Tingkat Kepuasan Peserta",
            value: "92.8%",
            trendText: "Sangat Puas (Skor CSI)",
            trendType: "positive",
            theme: "blue",
            id: "rep-stat2",
          },
        },
        {
          type: "Table",
          props: {
            title: "Rekapitulasi Pengajuan Berdasarkan Kantor Cabang",
            col1: "Kode Cabang",
            col2: "Nama Kantor Cabang",
            col3: "Total Berkas",
            col4: "Status Realisasi",
            id: "rep-table",
          },
        },
        {
          type: "ButtonGroup",
          props: {
            primaryText: "🖨️ Cetak Dokumen Laporan",
            secondaryText: "Unduh Berkas Excel (.xlsx)",
            dangerText: "Kembali",
            id: "rep-btn",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 5. GALAT (ERROR)
  // --------------------------------------------------------------------------
  "error-403": {
    name: "12. Halaman Galat 403 (Akses Ditolak)",
    category: "Galat (Error)",
    description: "Halaman penolakan izin hak akses dengan pesan jelas mematuhi EYD V dan panduan tindak lanjut.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Portal BPJS Kesehatan",
            subTitle: "Akses Dibatasi",
            userName: "Tamu",
            showSearch: false,
            id: "e403-appbar",
          },
        },
        {
          type: "EmptyState",
          props: {
            title: "403 — Akses Ditolak (Forbidden)",
            description: "Anda tidak memiliki izin hak akses untuk melihat halaman ini. Silakan hubungi administrator BPJS Kesehatan cabang Anda.",
            actionText: "Kembali ke Beranda Utama",
            id: "e403-empty",
          },
        },
        {
          type: "Alert",
          props: {
            title: "Butuh Bantuan Akses?",
            message: "Jika Anda merupakan petugas resmi BPJS, pastikan akun SSO Anda telah diberikan peran (role) yang sesuai oleh admin cabang.",
            type: "warning",
            id: "e403-alert",
          },
        },
      ],
    },
  },

  "error-404": {
    name: "13. Halaman Galat 404 (Tidak Ditemukan)",
    category: "Galat (Error)",
    description: "Halaman not-found standar aplikasi JKN saat tautan tidak tersedia atau telah dipindahkan.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Portal BPJS Kesehatan",
            subTitle: "Halaman Tidak Ditemukan",
            userName: "Tamu",
            showSearch: false,
            id: "e404-appbar",
          },
        },
        {
          type: "EmptyState",
          props: {
            title: "404 — Halaman Tidak Ditemukan",
            description: "Tautan yang Anda tuju tidak tersedia, telah dipindahkan, atau alamat URL yang Anda masukkan salah.",
            actionText: "Kembali ke Beranda",
            id: "e404-empty",
          },
        },
        {
          type: "Link",
          props: {
            text: "Lihat Panduan Peta Situs Resmi BPJS Kesehatan →",
            url: "#",
            id: "e404-link",
          },
        },
      ],
    },
  },

  "error-500": {
    name: "14. Halaman Galat 500 (Gangguan Server)",
    category: "Galat (Error)",
    description: "Halaman kesalahan internal server dengan penjelasan sopan dan kontak BPJS Care Center 165.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Portal BPJS Kesehatan",
            subTitle: "Gangguan Sistem",
            userName: "Tamu",
            showSearch: false,
            id: "e500-appbar",
          },
        },
        {
          type: "EmptyState",
          props: {
            title: "500 — Terjadi Gangguan pada Server",
            description: "Mohon maaf, sistem sedang mengalami kendala teknis sementara. Tim pengembang BPJS Kesehatan sedang melakukan penanganan.",
            actionText: "Coba Muat Ulang Halaman",
            id: "e500-empty",
          },
        },
        {
          type: "Alert",
          props: {
            title: "Layanan BPJS Care Center 165",
            message: "Jika kendala berlanjut, hubungi layanan pelanggan BPJS Care Center 165 yang siap melayani 24 jam setiap hari.",
            type: "info",
            id: "e500-alert",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 6. SISTEM & PENGATURAN / APP SHELL
  // --------------------------------------------------------------------------
  "app-shell": {
    name: "15. Kerangka Aplikasi (App Shell)",
    category: "Sistem & Pengaturan",
    description: "Pondasi arsitektur tata letak: App Bar atas, navigasi samping, dan kontainer konten dinamis.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "Aplikasi Terpadu BPJS Kesehatan",
            subTitle: "Sistem Administrasi Korporat",
            userName: "Administrator Cabang",
            showSearch: true,
            id: "sh-appbar",
          },
        },
        {
          type: "SidebarMenu",
          props: {
            brandTitle: "Modul Navigasi Utama",
            item1: "Dashboard Eksekutif",
            item2: "Daftar Kepesertaan",
            item3: "Pelayanan Faskes",
            item4: "Laporan & Audit",
            activeItem: "1",
            id: "sh-side",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Modul Utama",
            currentText: "Kerangka Aplikasi",
            id: "sh-bc",
          },
        },
        {
          type: "StatCard",
          props: {
            title: "Pengguna Aktif Bersamaan",
            value: "1.420 Petugas",
            trendText: "Server Responsif 12ms",
            trendType: "positive",
            theme: "green",
            id: "sh-stat",
          },
        },
        {
          type: "Table",
          props: {
            title: "Antrean Verifikasi Data Terbaru",
            col1: "Nomor Tiket",
            col2: "Pemohon",
            col3: "Layanan",
            col4: "Status",
            id: "sh-table",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 7. MOBPERSONA • MJKN PERSONALISASI (6 SKENARIO — 1:1 MOBPERSONA BERANDA)
  // --------------------------------------------------------------------------
  "mjkn-skenario-1": {
    name: "MJKN 1: Onboarding & Masuk Akun",
    category: "MobPersona (MJKN)",
    description: "Layar Mobile JKN personalisasi Skenario 1: Beranda awal & masuk akun NIK.",
    data: {
      root: { props: { deviceMode: "mobile" } },
      content: [
        {
          type: "MjknHeader",
          props: {
            greeting: "Selamat pagi",
            userName: "Bpk. Slamet",
            badgeText: "1.240 poin",
            contrast: "light",
            largeFont: false,
            id: "mjkn-t1-hdr",
          },
        },
        {
          type: "TextField",
          props: {
            label: "NIK / Nomor Kartu JKN",
            placeholder: "Masukkan 16 digit NIK atau 13 digit No. JKN...",
            helperText: "Data dilindungi enkripsi BPJS Kesehatan",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "mjkn-t1-nik",
          },
        },
        {
          type: "Button",
          props: {
            label: "Masuk ke Mobile JKN",
            variant: "primary",
            size: "normal",
            fullWidth: true,
            id: "mjkn-t1-btn",
          },
        },
        {
          type: "MjknMediaSection",
          props: {
            sectionTitle: "Media dan Informasi",
            actionLink: "Pilih Skenario",
            badge1: "Edukasi JKN",
            title1: "Cek Skrining Riwayat Kesehatan Tahunan",
            badge2: "Program REHAB",
            title2: "Cicilan Tunggakan Iuran Lebih Ringan",
            id: "mjkn-t1-media",
          },
        },
        {
          type: "MjknBottomNav",
          props: {
            tab1: "Beranda",
            tab2: "Layanan",
            tab3: "Notifikasi",
            tab4: "Profil",
            activeTab: "1",
            id: "mjkn-t1-nav",
          },
        },
      ],
    },
  },

  "mjkn-skenario-2": {
    name: "MJKN 2: Atur Menu Pilihan (3–6)",
    category: "MobPersona (MJKN)",
    description: "Layar Beranda Mobile JKN Skenario 2 identik dengan MobPersona: Header, Menu Pilihan Anda (6 menu) + Aktivitas Anda, Media dan Informasi, AppBottomMenu.",
    data: {
      root: { props: { deviceMode: "mobile" } },
      content: [
        {
          type: "MjknHeader",
          props: {
            greeting: "Selamat pagi",
            userName: "Rina Kartika",
            badgeText: "1.480 poin",
            contrast: "light",
            largeFont: false,
            id: "mjkn-t2-hdr",
          },
        },
        {
          type: "MjknMenuGrid",
          props: {
            sectionTitle: "Menu Pilihan Anda",
            item1: "Antrean Faskes",
            item2: "Info Riwayat Pelayanan",
            item3: "Info Iuran",
            item4: "Ubah Data",
            item5: "Tambah Peserta",
            item6: "Info Peserta",
            showCustomizeBtn: true,
            showActivity: true,
            calories: "365 kkal",
            steps: "7.850",
            heartRate: "72",
            largeFont: false,
            id: "mjkn-t2-grid",
          },
        },
        {
          type: "MjknMediaSection",
          props: {
            sectionTitle: "Media dan Informasi",
            actionLink: "Pilih Skenario",
            badge1: "Edukasi JKN",
            title1: "Cek Skrining Riwayat Kesehatan Tahunan",
            badge2: "Program REHAB",
            title2: "Cicilan Tunggakan Iuran Lebih Ringan",
            id: "mjkn-t2-media",
          },
        },
        {
          type: "MjknBottomNav",
          props: {
            tab1: "Beranda",
            tab2: "Layanan",
            tab3: "Notifikasi",
            tab4: "Profil",
            activeTab: "1",
            id: "mjkn-t2-nav",
          },
        },
      ],
    },
  },

  "mjkn-skenario-3": {
    name: "MJKN 3: Rujukan Aktif → Antrean",
    category: "MobPersona (MJKN)",
    description: "Layar Beranda Mobile JKN Skenario 3 identik dengan MobPersona: InfoPadCard Rujukan Aktif, Menu Pilihan Anda + Aktivitas Anda, Media dan Informasi, AppBottomMenu.",
    data: {
      root: { props: { deviceMode: "mobile" } },
      content: [
        {
          type: "MjknHeader",
          props: {
            greeting: "Selamat pagi",
            userName: "Bpk. Slamet",
            badgeText: "1.240 poin",
            contrast: "light",
            largeFont: false,
            id: "mjkn-t3-hdr",
          },
        },
        {
          type: "MjknBanner",
          props: {
            bannerType: "rujukanAktif",
            badgeLabel: "Rujukan Aktif",
            title: "Anda memiliki rujukan aktif",
            subtitle: "Poli Jantung — RSUP Dr. Cipto Mangunkusumo",
            ctaLabel: "Buat antrean sekarang",
            id: "mjkn-t3-ban",
          },
        },
        {
          type: "MjknMenuGrid",
          props: {
            sectionTitle: "Menu Pilihan Anda",
            item1: "Antrean Faskes",
            item2: "Info Riwayat Pelayanan",
            item3: "Info Iuran",
            item4: "Ubah Data",
            item5: "Tambah Peserta",
            item6: "Info Peserta",
            showCustomizeBtn: true,
            showActivity: true,
            calories: "240 kkal",
            steps: "3.240",
            heartRate: "76",
            largeFont: false,
            id: "mjkn-t3-grid",
          },
        },
        {
          type: "MjknMediaSection",
          props: {
            sectionTitle: "Media dan Informasi",
            actionLink: "Pilih Skenario",
            badge1: "Edukasi JKN",
            title1: "Cek Skrining Riwayat Kesehatan Tahunan",
            badge2: "Program REHAB",
            title2: "Cicilan Tunggakan Iuran Lebih Ringan",
            id: "mjkn-t3-media",
          },
        },
        {
          type: "MjknBottomNav",
          props: {
            tab1: "Beranda",
            tab2: "Layanan",
            tab3: "Notifikasi",
            tab4: "Profil",
            activeTab: "1",
            id: "mjkn-t3-nav",
          },
        },
      ],
    },
  },

  "mjkn-skenario-4": {
    name: "MJKN 4: Antrean Aktif Multi-Peserta",
    category: "MobPersona (MJKN)",
    description: "Layar Beranda Mobile JKN Skenario 4 identik dengan MobPersona: InfoPadCard Antrean Aktif, Menu Pilihan Anda + Aktivitas Anda, Media dan Informasi, AppBottomMenu.",
    data: {
      root: { props: { deviceMode: "mobile" } },
      content: [
        {
          type: "MjknHeader",
          props: {
            greeting: "Selamat pagi",
            userName: "Ibu Dewi",
            badgeText: "980 poin",
            contrast: "light",
            largeFont: false,
            id: "mjkn-t4-hdr",
          },
        },
        {
          type: "MjknBanner",
          props: {
            bannerType: "antreanAktif",
            badgeLabel: "Antrean Aktif",
            title: "Anda memiliki antrean aktif",
            subtitle: "Pantau antrean keluarga dalam satu layar",
            ctaLabel: "Lihat antrean",
            id: "mjkn-t4-ban",
          },
        },
        {
          type: "MjknMenuGrid",
          props: {
            sectionTitle: "Menu Pilihan Anda",
            item1: "Antrean Faskes",
            item2: "Info Riwayat Pelayanan",
            item3: "Info Iuran",
            item4: "Ubah Data",
            item5: "Tambah Peserta",
            item6: "Info Peserta",
            showCustomizeBtn: true,
            showActivity: true,
            calories: "260 kkal",
            steps: "5.210",
            heartRate: "78",
            largeFont: false,
            id: "mjkn-t4-grid",
          },
        },
        {
          type: "MjknMediaSection",
          props: {
            sectionTitle: "Media dan Informasi",
            actionLink: "Pilih Skenario",
            badge1: "Edukasi JKN",
            title1: "Cek Skrining Riwayat Kesehatan Tahunan",
            badge2: "Program REHAB",
            title2: "Cicilan Tunggakan Iuran Lebih Ringan",
            id: "mjkn-t4-media",
          },
        },
        {
          type: "MjknBottomNav",
          props: {
            tab1: "Beranda",
            tab2: "Layanan",
            tab3: "Notifikasi",
            tab4: "Profil",
            activeTab: "1",
            id: "mjkn-t4-nav",
          },
        },
      ],
    },
  },

  "mjkn-skenario-5": {
    name: "MJKN 5: Tunggakan & Info Iuran",
    category: "MobPersona (MJKN)",
    description: "Layar Beranda Mobile JKN Skenario 5 identik dengan MobPersona: InfoPadCard Tunggakan Iuran, Menu Pilihan Anda + Aktivitas Anda, Media dan Informasi, AppBottomMenu.",
    data: {
      root: { props: { deviceMode: "mobile" } },
      content: [
        {
          type: "MjknHeader",
          props: {
            greeting: "Selamat pagi",
            userName: "Hendra",
            badgeText: "640 poin",
            contrast: "light",
            largeFont: false,
            id: "mjkn-t5-hdr",
          },
        },
        {
          type: "MjknBanner",
          props: {
            bannerType: "tunggakanIuran",
            badgeLabel: "Tunggakan Iuran",
            title: "Anda memiliki tunggakan iuran",
            subtitle: "Segera bayar atau gunakan Program REHAB",
            ctaLabel: "Bayar sekarang",
            id: "mjkn-t5-ban",
          },
        },
        {
          type: "MjknMenuGrid",
          props: {
            sectionTitle: "Menu Pilihan Anda",
            item1: "Antrean Faskes",
            item2: "Info Riwayat Pelayanan",
            item3: "Info Iuran",
            item4: "Ubah Data",
            item5: "Tambah Peserta",
            item6: "Info Peserta",
            showCustomizeBtn: true,
            showActivity: true,
            calories: "290 kkal",
            steps: "4.620",
            heartRate: "75",
            largeFont: false,
            id: "mjkn-t5-grid",
          },
        },
        {
          type: "MjknMediaSection",
          props: {
            sectionTitle: "Media dan Informasi",
            actionLink: "Pilih Skenario",
            badge1: "Edukasi JKN",
            title1: "Cek Skrining Riwayat Kesehatan Tahunan",
            badge2: "Program REHAB",
            title2: "Cicilan Tunggakan Iuran Lebih Ringan",
            id: "mjkn-t5-media",
          },
        },
        {
          type: "MjknBottomNav",
          props: {
            tab1: "Beranda",
            tab2: "Layanan",
            tab3: "Notifikasi",
            tab4: "Profil",
            activeTab: "1",
            id: "mjkn-t5-nav",
          },
        },
      ],
    },
  },

  "mjkn-skenario-6": {
    name: "MJKN 6: Pengingat Jadwal Kunjungan",
    category: "MobPersona (MJKN)",
    description: "Layar Beranda Mobile JKN Skenario 6 identik dengan MobPersona: InfoPadCard Jadwal Kunjungan, Menu Pilihan Anda + Aktivitas Anda, Media dan Informasi, AppBottomMenu.",
    data: {
      root: { props: { deviceMode: "mobile" } },
      content: [
        {
          type: "MjknHeader",
          props: {
            greeting: "Selamat pagi",
            userName: "Ibu Sri",
            badgeText: "1.620 poin",
            contrast: "light",
            largeFont: false,
            id: "mjkn-t6-hdr",
          },
        },
        {
          type: "MjknBanner",
          props: {
            bannerType: "jadwalKunjungan",
            badgeLabel: "Jadwal Kunjungan",
            title: "Jadwal kunjungan Anda segera tiba",
            subtitle: "Poli Penyakit Dalam • RSUD Tarakan",
            ctaLabel: "Lihat jadwal",
            id: "mjkn-t6-ban",
          },
        },
        {
          type: "MjknMenuGrid",
          props: {
            sectionTitle: "Menu Pilihan Anda",
            item1: "Antrean Faskes",
            item2: "Info Riwayat Pelayanan",
            item3: "Info Iuran",
            item4: "Ubah Data",
            item5: "Tambah Peserta",
            item6: "Info Peserta",
            showCustomizeBtn: true,
            showActivity: true,
            calories: "240 kkal",
            steps: "4.890",
            heartRate: "74",
            largeFont: false,
            id: "mjkn-t6-grid",
          },
        },
        {
          type: "MjknMediaSection",
          props: {
            sectionTitle: "Media dan Informasi",
            actionLink: "Pilih Skenario",
            badge1: "Edukasi JKN",
            title1: "Cek Skrining Riwayat Kesehatan Tahunan",
            badge2: "Program REHAB",
            title2: "Cicilan Tunggakan Iuran Lebih Ringan",
            id: "mjkn-t6-media",
          },
        },
        {
          type: "MjknBottomNav",
          props: {
            tab1: "Beranda",
            tab2: "Layanan",
            tab3: "Notifikasi",
            tab4: "Profil",
            activeTab: "1",
            id: "mjkn-t6-nav",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 7B. @bpjs/design-system v1.1 SAAS PAGES (6 TEMPLATE RESMI)
  // --------------------------------------------------------------------------
  "saas-app-shell": {
    name: "SaaS 1: App Shell (Sidebar & Metric)",
    category: "SaaS Pages (@bpjs/ds)",
    description:
      "Kerangka aplikasi SaaS resmi @bpjs/design-system dengan AppBar, Breadcrumb, Segmented Control, 2 Metric Cards, dan Bar Chart + Tabel WCAG.",
    data: {
      root: { props: { title: "SaaS App Shell — @bpjs/design-system", deviceMode: "desktop" } },
      content: [
        {
          type: "AppBar",
          props: {
            title: "BPJS Enterprise SaaS Portal",
            subTitle: "@bpjs/design-system v1.1 • App Shell",
            userName: "Admin Operasional",
            showSearch: true,
            id: "saas-as-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "SaaS Workspace",
            currentText: "Ringkasan Operasional",
            id: "saas-as-bc",
          },
        },
        {
          type: "BpjsSegmented",
          props: { item1: "Harian", item2: "Bulanan", item3: "Tahunan", active: "2", id: "saas-as-seg" },
        },
        {
          type: "BpjsMetric",
          props: {
            title: "Total Peserta Aktif",
            value: "1.240",
            subValue: "/ 1.500",
            footer: "Diperbarui hari ini pukul 08:00 WIB",
            accent: "blue",
            id: "saas-as-m1",
          },
        },
        {
          type: "BpjsMetric",
          props: {
            title: "Klaim Terverifikasi",
            value: "98,4%",
            subValue: "SLA < 15 hari",
            footer: "Target kepatuhan nasional >= 95%",
            accent: "green",
            id: "saas-as-m2",
          },
        },
        {
          type: "BpjsBarChart",
          props: {
            title: "Capaian Verifikasi Klaim Triwulan",
            subtitle: "Persentase penyelesaian tepat waktu per regional",
            bar1Label: "Wilayah I",
            bar1Value: 88,
            bar2Label: "Wilayah II",
            bar2Value: 74,
            bar3Label: "Wilayah III",
            bar3Value: 94,
            bar4Label: "Wilayah IV",
            bar4Value: 62,
            showAccessibleTable: true,
            id: "saas-as-chart",
          },
        },
      ],
    },
  },

  "saas-data-grid": {
    name: "SaaS 2: Data Grid & Filter Pills",
    category: "SaaS Pages (@bpjs/ds)",
    description:
      "Halaman Data Grid resmi @bpjs/design-system dengan pencarian, Filter Pills, tabel kepesertaan, dan Snackbar notifikasi.",
    data: {
      root: { props: { title: "SaaS Data Grid — @bpjs/design-system", deviceMode: "desktop" } },
      content: [
        {
          type: "AppBar",
          props: {
            title: "Manajemen Data Peserta JKN",
            subTitle: "@bpjs/design-system • Data Grid",
            userName: "Petugas Kepesertaan",
            showSearch: true,
            id: "saas-dg-appbar",
          },
        },
        {
          type: "BpjsPills",
          props: {
            pill1: "Semua (1.240)",
            pill2: "Aktif (1.120)",
            pill3: "Menunggak (85)",
            pill4: "Verifikasi (35)",
            active: "1",
            id: "saas-dg-pills",
          },
        },
        {
          type: "Table",
          props: {
            title: "Daftar Peserta & Status Iuran Terkini",
            col1: "Nomor Kartu JKN",
            col2: "Nama Peserta",
            col3: "FKTP Terdaftar",
            col4: "Status",
            id: "saas-dg-table",
          },
        },
        {
          type: "Pagination",
          props: { currentPage: 1, totalPages: 12, id: "saas-dg-pag" },
        },
        {
          type: "BpjsSnackbar",
          props: {
            message: "Filter data berhasil diterapkan pada 1.240 baris peserta.",
            actionLabel: "Reset",
            variant: "info",
            id: "saas-dg-snack",
          },
        },
      ],
    },
  },

  "saas-details": {
    name: "SaaS 3: Detail Peserta (Description List)",
    category: "SaaS Pages (@bpjs/ds)",
    description:
      "Halaman detail rekam peserta bergaya @bpjs/design-system dengan Metric Card, Description List, dan konfirmasi Bottom Sheet.",
    data: {
      root: { props: { title: "SaaS Details — @bpjs/design-system", deviceMode: "desktop" } },
      content: [
        {
          type: "AppBar",
          props: {
            title: "Detail Kepesertaan JKN",
            subTitle: "@bpjs/design-system • Details Page",
            userName: "Verifikator Cabang",
            showSearch: false,
            id: "saas-dt-appbar",
          },
        },
        {
          type: "Breadcrumb",
          props: {
            homeText: "Beranda",
            sectionText: "Data Peserta",
            currentText: "0001234567890",
            id: "saas-dt-bc",
          },
        },
        {
          type: "BpjsMetric",
          props: {
            title: "Kunjungan Faskes Tahun Ini",
            value: "6",
            subValue: "kali kunjungan",
            footer: "Terakhir: Poli Jantung — RSUP Dr. Cipto Mangunkusumo",
            accent: "green",
            id: "saas-dt-m1",
          },
        },
        {
          type: "BpjsDescriptionList",
          props: {
            title: "Informasi Detail Kepesertaan JKN",
            row1Label: "Nomor Kartu JKN",
            row1Value: "0001234567890",
            row2Label: "Segmen Peserta",
            row2Value: "Pekerja Penerima Upah (PPU)",
            row3Label: "FKTP Terdaftar",
            row3Value: "Klinik Pratama Harapan Sehat — Cirebon",
            row4Label: "Status Kepesertaan",
            row4Value: "Aktif • Kelas I",
            id: "saas-dt-dl",
          },
        },
        {
          type: "BpjsBottomSheet",
          props: {
            title: "Konfirmasi Perubahan Faskes",
            description: "Perubahan FKTP berlaku mulai tanggal 1 bulan berikutnya.",
            bodyText: "Pastikan fasilitas kesehatan tingkat pertama yang dipilih berada dekat dengan domisili Anda.",
            primaryCta: "Simpan Perubahan",
            secondaryCta: "Batal",
            id: "saas-dt-bs",
          },
        },
      ],
    },
  },

  "saas-form": {
    name: "SaaS 4: Formulir Modern (Radio Card & OTP)",
    category: "SaaS Pages (@bpjs/ds)",
    description:
      "Formulir layanan JKN berbasis @bpjs/design-system dengan Radio Card pembayaran, TextField, OTP Code Input, dan Snackbar sukses.",
    data: {
      root: { props: { title: "SaaS Form — @bpjs/design-system", deviceMode: "desktop" } },
      content: [
        {
          type: "AppBar",
          props: {
            title: "Formulir Perubahan Metode Iuran",
            subTitle: "@bpjs/design-system • Composed Form",
            userName: "Peserta JKN",
            showSearch: false,
            id: "saas-fm-appbar",
          },
        },
        {
          type: "BpjsRadioCard",
          props: {
            groupTitle: "Pilih Metode Pembayaran Iuran JKN",
            opt1Title: "Autodebit Bank / Virtual Account",
            opt1Desc: "Pembayaran otomatis setiap tanggal 5 bulan berjalan tanpa biaya tambahan.",
            opt2Title: "Program Cicilan REHAB",
            opt2Desc: "Rencana pembayaran bertahap bagi peserta PBPU dengan tunggakan > 3 bulan.",
            selected: "1",
            id: "saas-fm-rc",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Nomor Rekening / Virtual Account",
            placeholder: "Masukkan nomor rekening bank aktif...",
            helperText: "Mendukung Bank Mandiri, BRI, BNI, BTN, dan BCA",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "saas-fm-rek",
          },
        },
        {
          type: "BpjsCodeInput",
          props: {
            label: "Konfirmasi Kode OTP (6 Digit)",
            helperText: "Masukkan kode verifikasi yang dikirim ke nomor ponsel Anda.",
            sampleCode: "482910",
            state: "success",
            id: "saas-fm-otp",
          },
        },
        {
          type: "Button",
          props: {
            label: "Simpan Perubahan Metode Bayar",
            variant: "primary",
            size: "normal",
            fullWidth: false,
            id: "saas-fm-btn",
          },
        },
      ],
    },
  },

  "saas-login": {
    name: "SaaS 5: Login Modern (@bpjs/ds)",
    category: "SaaS Pages (@bpjs/ds)",
    description:
      "Halaman masuk akun bergaya @bpjs/design-system dengan input kredensial, verifikasi OTP opsional, dan tombol aksi primer.",
    data: {
      root: { props: { title: "SaaS Login — @bpjs/design-system", deviceMode: "desktop" } },
      content: [
        {
          type: "SectionHeading",
          props: {
            badge: "@bpjs/design-system • Autentikasi",
            title: "Masuk ke Portal Layanan BPJS Kesehatan",
            description: "Gunakan alamat email korporat atau 16 digit NIK yang terdaftar.",
            id: "saas-lg-head",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Email / NIK",
            placeholder: "nama@bpjs-kesehatan.go.id",
            helperText: "Pastikan huruf besar/kecil sesuai",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "saas-lg-email",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Kata Sandi",
            placeholder: "Masukkan kata sandi...",
            helperText: "Minimal 8 karakter",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "saas-lg-pass",
          },
        },
        {
          type: "Button",
          props: {
            label: "Masuk Sekarang",
            variant: "primary",
            size: "large",
            fullWidth: true,
            id: "saas-lg-submit",
          },
        },
      ],
    },
  },

  "saas-signup": {
    name: "SaaS 6: Daftar Akun (Password Meter & OTP)",
    category: "SaaS Pages (@bpjs/ds)",
    description:
      "Halaman pendaftaran akun baru @bpjs/design-system lengkap dengan Password Meter 4 segmen dan OTP Code Input.",
    data: {
      root: { props: { title: "SaaS Sign Up — @bpjs/design-system", deviceMode: "desktop" } },
      content: [
        {
          type: "SectionHeading",
          props: {
            badge: "@bpjs/design-system • Registrasi",
            title: "Buat Akun Portal BPJS Kesehatan",
            description: "Lengkapi data identitas dan kata sandi kuat untuk mengaktifkan akun Anda.",
            id: "saas-su-head",
          },
        },
        {
          type: "TextField",
          props: {
            label: "Nomor Induk Kependudukan (NIK)",
            placeholder: "16 digit angka sesuai e-KTP",
            helperText: "Terverifikasi otomatis ke Dukcapil",
            required: true,
            hasError: false,
            errorMessage: "",
            id: "saas-su-nik",
          },
        },
        {
          type: "BpjsPasswordMeter",
          props: {
            label: "Kekuatan Kata Sandi",
            strength: "strong",
            hint: "Kata sandi kuat: memenuhi kombinasi huruf besar, kecil, angka, dan simbol.",
            id: "saas-su-pm",
          },
        },
        {
          type: "BpjsCodeInput",
          props: {
            label: "Verifikasi OTP Pendaftaran",
            helperText: "Masukkan 6 digit kode aktivasi dari SMS.",
            sampleCode: "5192",
            state: "normal",
            id: "saas-su-otp",
          },
        },
        {
          type: "Button",
          props: {
            label: "Daftar & Aktifkan Akun",
            variant: "primary",
            size: "large",
            fullWidth: true,
            id: "saas-su-btn",
          },
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 8. KANVAS KOSONG (BLANK CANVAS)
  // --------------------------------------------------------------------------
  blank: {
    name: "Kanvas Kosong (Mulai dari Nol)",
    category: "Umum",
    description: "Kanvas kosong bersih siap disusun bebas dengan 46 komponen drag-and-drop BPJS Kesehatan.",
    data: {
      root: {},
      content: [
        {
          type: "AppBar",
          props: {
            title: "BPJS Design System Canvas",
            subTitle: "Ruang Desain Kosong",
            userName: "Desainer UI/UX",
            showSearch: false,
            id: "appbar-blank",
          },
        },
        {
          type: "EmptyState",
          props: {
            title: "Kanvas Masih Kosong",
            description: "Tarik komponen dari panel samping kiri (Tata Letak, Formulir, Aksi, Data, Umpan Balik) dan letakkan di sini untuk mulai mendesain.",
            actionText: "Pelajari Panduan BPJS Editor",
            id: "empty-starter",
          },
        },
      ],
    },
  },
};
