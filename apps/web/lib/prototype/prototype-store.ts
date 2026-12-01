// =============================================================================
// PROTOTYPE FLOW BUILDER — DATA TYPES, PRESETS & STORAGE
// =============================================================================

export type PrototypeDeviceMode = "mobile" | "desktop";

export type PrototypeTransition = "slide" | "fade" | "modal" | "instant";

export type PrototypeScreenTemplate =
  | "mjkn-scenario-select"
  | "mjkn-onboarding"
  | "mjkn-welcome"
  | "mjkn-login"
  | "mjkn-home"
  | "mjkn-home-antrean"
  | "mjkn-home-iuran"
  | "mjkn-home-jadwal"
  | "mjkn-menu-sheet"
  | "mjkn-referral"
  | "mjkn-create-queue"
  | "mjkn-loading"
  | "mjkn-select-queue"
  | "mjkn-visit-reminder"
  | "mjkn-ticket"
  | "mjkn-invoice"
  | "web-login"
  | "web-dashboard"
  | "web-data-list-filter"
  | "web-detail-page"
  | "web-form-two-col"
  | "web-settings"
  | "web-error-404";

export interface PrototypeHotspot {
  id: string;
  label: string;
  /** Percentage coordinates (0-100) relative to screen container */
  x: number;
  y: number;
  w: number;
  h: number;
  targetScreenId: string; // screen id or "__back__"
  transition: PrototypeTransition;
}

export interface PrototypeScreen {
  id: string;
  name: string;
  template: PrototypeScreenTemplate;
  description: string;
  hotspots: PrototypeHotspot[];
}

export interface PrototypeProject {
  id: string;
  name: string;
  device: PrototypeDeviceMode;
  startScreenId: string;
  screens: PrototypeScreen[];
}

export const SCREEN_TEMPLATE_CATALOG: {
  id: PrototypeScreenTemplate;
  label: string;
  device: PrototypeDeviceMode;
  category: string;
  webFile?: string;
}[] = [
  { id: "mjkn-scenario-select", label: "MJKN — Pemilih Skenario (1–6)", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-onboarding", label: "MJKN — Onboarding", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-welcome", label: "MJKN — Selamat Datang Kembali", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-login", label: "MJKN — Masuk Akun", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-home", label: "MJKN — Beranda (Rujukan Aktif)", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-home-antrean", label: "MJKN — Beranda (Antrean Aktif)", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-home-iuran", label: "MJKN — Beranda (Tunggakan Iuran)", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-home-jadwal", label: "MJKN — Beranda (Jadwal Kunjungan)", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-menu-sheet", label: "MJKN — Sheet Atur Menu Pilihanmu", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-referral", label: "MJKN — Rujukan Aktif", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-create-queue", label: "MJKN — Buat Antrean (1/2)", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-loading", label: "MJKN — Loading Memproses", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-select-queue", label: "MJKN — Sheet Pilih Peserta", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-visit-reminder", label: "MJKN — Sheet Pengingat Kunjungan", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-ticket", label: "MJKN — Tiket Antrean", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-invoice", label: "MJKN — Info Iuran", device: "mobile", category: "Mobile JKN" },
  { id: "web-login", label: "Web — Login Portal BPJS", device: "desktop", category: "Web BPJS", webFile: "login" },
  { id: "web-dashboard", label: "Web — Dashboard JKN", device: "desktop", category: "Web BPJS", webFile: "dashboard" },
  { id: "web-data-list-filter", label: "Web — Daftar Data & Filter", device: "desktop", category: "Web BPJS", webFile: "data-list-filter" },
  { id: "web-detail-page", label: "Web — Detail Peserta", device: "desktop", category: "Web BPJS", webFile: "detail-page" },
  { id: "web-form-two-col", label: "Web — Formulir 2 Kolom", device: "desktop", category: "Web BPJS", webFile: "form-two-col" },
  { id: "web-settings", label: "Web — Pengaturan", device: "desktop", category: "Web BPJS", webFile: "settings" },
  { id: "web-error-404", label: "Web — Halaman 404", device: "desktop", category: "Web BPJS", webFile: "error-404" },
];

export const PROTOTYPE_PRESETS: Record<string, PrototypeProject> = {
  "mjkn-all-scenarios": {
    id: "mjkn-all-scenarios",
    name: "MJKN — Hub Semua 6 Skenario (Figma)",
    device: "mobile",
    startScreenId: "hub-select",
    screens: [
      {
        id: "hub-select",
        name: "0. Pilih Skenario (1–6)",
        template: "mjkn-scenario-select",
        description: "Layar pemilih Skenario 1–6 persis Figma Scenario-Selection.png.",
        hotspots: [
          { id: "hub-s1", label: "Skenario 1 →", x: 18, y: 31, w: 64, h: 7, targetScreenId: "hub-onboard", transition: "slide" },
          { id: "hub-s2", label: "Skenario 2 →", x: 18, y: 40, w: 64, h: 7, targetScreenId: "hub-menu", transition: "modal" },
          { id: "hub-s3", label: "Skenario 3 →", x: 18, y: 49, w: 64, h: 7, targetScreenId: "hub-home-rujukan", transition: "slide" },
          { id: "hub-s4", label: "Skenario 4 →", x: 18, y: 58, w: 64, h: 7, targetScreenId: "hub-home-antrean", transition: "slide" },
          { id: "hub-s5", label: "Skenario 5 →", x: 18, y: 67, w: 64, h: 7, targetScreenId: "hub-home-iuran", transition: "slide" },
          { id: "hub-s6", label: "Skenario 6 →", x: 18, y: 76, w: 64, h: 7, targetScreenId: "hub-home-jadwal", transition: "slide" },
        ],
      },
      {
        id: "hub-onboard",
        name: "S1. Onboarding → Welcome",
        template: "mjkn-onboarding",
        description: "Skenario 1: Onboarding Mobile JKN → Selamat Datang → Login → Beranda.",
        hotspots: [
          { id: "hub-s1-next", label: "Selanjutnya →", x: 6, y: 88, w: 88, h: 8, targetScreenId: "hub-welcome", transition: "slide" },
        ],
      },
      {
        id: "hub-welcome",
        name: "S1. Selamat Datang Kembali",
        template: "mjkn-welcome",
        description: "Pilihan masuk dengan akun atau biometrik.",
        hotspots: [
          { id: "hub-s1-acc", label: "Masuk dengan akun →", x: 6, y: 61, w: 88, h: 8, targetScreenId: "hub-login", transition: "slide" },
          { id: "hub-s1-bio", label: "Biometrik → Beranda", x: 6, y: 73, w: 88, h: 8, targetScreenId: "hub-home-rujukan", transition: "fade" },
        ],
      },
      {
        id: "hub-login",
        name: "S1. Masuk Akun (NIK)",
        template: "mjkn-login",
        description: "Formulir masuk akun NIK & Captcha.",
        hotspots: [
          { id: "hub-s1-submit", label: "Masuk → Beranda", x: 6, y: 63, w: 88, h: 8, targetScreenId: "hub-home-rujukan", transition: "fade" },
        ],
      },
      {
        id: "hub-menu",
        name: "S2. Atur Menu Pilihanmu",
        template: "mjkn-menu-sheet",
        description: "Skenario 2: Personalisasi 3–6 layanan favorit di Beranda.",
        hotspots: [
          { id: "hub-s2-save", label: "Simpan → Beranda", x: 6, y: 89, w: 88, h: 8, targetScreenId: "hub-home-rujukan", transition: "fade" },
        ],
      },
      {
        id: "hub-home-rujukan",
        name: "S3. Beranda (Rujukan Aktif)",
        template: "mjkn-home",
        description: "Skenario 3: Banner Rujukan Aktif → Rujukan → Buat Antrean → Tiket.",
        hotspots: [
          { id: "hub-s3-ban", label: "Buat antrean sekarang →", x: 4, y: 27, w: 88, h: 10, targetScreenId: "hub-ref", transition: "slide" },
          { id: "hub-s3-atur", label: "Atur Menu →", x: 68, y: 44, w: 26, h: 6, targetScreenId: "hub-menu", transition: "modal" },
          { id: "hub-s3-hub", label: "← Pilih Skenario", x: 68, y: 2, w: 28, h: 6, targetScreenId: "hub-select", transition: "fade" },
        ],
      },
      {
        id: "hub-ref",
        name: "S3. Rujukan Faskes",
        template: "mjkn-referral",
        description: "Detail rujukan FKRTL RSUD Kemayoran.",
        hotspots: [
          { id: "hub-s3-back", label: "← Kembali", x: 2, y: 1, w: 16, h: 7, targetScreenId: "__back__", transition: "slide" },
          { id: "hub-s3-go", label: "Buat antrean →", x: 8, y: 69, w: 84, h: 8, targetScreenId: "hub-create", transition: "slide" },
        ],
      },
      {
        id: "hub-create",
        name: "S3. Buat Antrean (1/2)",
        template: "mjkn-create-queue",
        description: "Form pilih faskes, jadwal kunjungan, poli & keluhan.",
        hotspots: [
          { id: "hub-s3-c-back", label: "← Kembali", x: 2, y: 1, w: 16, h: 7, targetScreenId: "__back__", transition: "slide" },
          { id: "hub-s3-c-sub", label: "Buat antrean →", x: 6, y: 89, w: 88, h: 8, targetScreenId: "hub-loading", transition: "fade" },
        ],
      },
      {
        id: "hub-loading",
        name: "S3. Memproses Antrean",
        template: "mjkn-loading",
        description: "Layar transisi loading sebelum Tiket Antrean tampil.",
        hotspots: [
          { id: "hub-s3-ld-next", label: "Lihat Tiket A-25 →", x: 18, y: 42, w: 64, h: 24, targetScreenId: "hub-ticket", transition: "fade" },
        ],
      },
      {
        id: "hub-home-antrean",
        name: "S4. Beranda (Antrean Aktif)",
        template: "mjkn-home-antrean",
        description: "Skenario 4: Banner Antrean Aktif → Pilih Peserta Keluarga → Tiket.",
        hotspots: [
          { id: "hub-s4-ban", label: "Lihat antrean →", x: 4, y: 27, w: 88, h: 10, targetScreenId: "hub-select-q", transition: "modal" },
          { id: "hub-s4-hub", label: "← Pilih Skenario", x: 68, y: 2, w: 28, h: 6, targetScreenId: "hub-select", transition: "fade" },
        ],
      },
      {
        id: "hub-select-q",
        name: "S4. Sheet Pilih Peserta",
        template: "mjkn-select-queue",
        description: "Bottom sheet pilih anggota keluarga (Budiarto / Karlina / Andrian).",
        hotspots: [
          { id: "hub-s4-apply", label: "Terapkan → Tiket", x: 6, y: 89, w: 88, h: 8, targetScreenId: "hub-ticket", transition: "slide" },
        ],
      },
      {
        id: "hub-home-iuran",
        name: "S5. Beranda (Tunggakan Iuran)",
        template: "mjkn-home-iuran",
        description: "Skenario 5: Banner Tunggakan Iuran → Info Iuran Keluarga.",
        hotspots: [
          { id: "hub-s5-ban", label: "Bayar sekarang →", x: 4, y: 27, w: 88, h: 10, targetScreenId: "hub-invoice", transition: "slide" },
          { id: "hub-s5-hub", label: "← Pilih Skenario", x: 68, y: 2, w: 28, h: 6, targetScreenId: "hub-select", transition: "fade" },
        ],
      },
      {
        id: "hub-invoice",
        name: "S5. Info Iuran Keluarga",
        template: "mjkn-invoice",
        description: "Ringkasan Total Tagihan + Detail Peserta ber-watermark.",
        hotspots: [
          { id: "hub-s5-back", label: "← Kembali", x: 2, y: 1, w: 16, h: 7, targetScreenId: "__back__", transition: "slide" },
        ],
      },
      {
        id: "hub-home-jadwal",
        name: "S6. Beranda (Jadwal Kunjungan)",
        template: "mjkn-home-jadwal",
        description: "Skenario 6: Banner Jadwal Kunjungan → Pengingat → Tiket Antrean.",
        hotspots: [
          { id: "hub-s6-ban", label: "Lihat jadwal →", x: 4, y: 27, w: 88, h: 10, targetScreenId: "hub-reminder", transition: "modal" },
          { id: "hub-s6-hub", label: "← Pilih Skenario", x: 68, y: 2, w: 28, h: 6, targetScreenId: "hub-select", transition: "fade" },
        ],
      },
      {
        id: "hub-reminder",
        name: "S6. Pengingat Kunjungan",
        template: "mjkn-visit-reminder",
        description: "Bottom sheet Pengingat Jadwal Kunjungan (Klinik Medika Meruya).",
        hotspots: [
          { id: "hub-s6-tkt", label: "Cek tiket antrean →", x: 6, y: 89, w: 88, h: 8, targetScreenId: "hub-ticket", transition: "slide" },
        ],
      },
      {
        id: "hub-ticket",
        name: "Tiket Antrean A-25",
        template: "mjkn-ticket",
        description: "Kartu Tiket Antrean ber-perforasi & stepper vertikal status.",
        hotspots: [
          { id: "hub-tkt-home", label: "← Pilih Skenario", x: 2, y: 1, w: 22, h: 7, targetScreenId: "hub-select", transition: "fade" },
        ],
      },
    ],
  },

  "mjkn-skenario-1": {
    id: "mjkn-skenario-1",
    name: "Skenario 1: Onboarding → Welcome → Login → Beranda",
    device: "mobile",
    startScreenId: "s1-onboard",
    screens: [
      {
        id: "s1-onboard",
        name: "1. Onboarding",
        template: "mjkn-onboarding",
        description: "Pengenalan fitur Mobile JKN Personalisasi.",
        hotspots: [
          { id: "s1-h1", label: "Selanjutnya →", x: 6, y: 88, w: 88, h: 8, targetScreenId: "s1-welcome", transition: "slide" },
        ],
      },
      {
        id: "s1-welcome",
        name: "2. Selamat Datang Kembali",
        template: "mjkn-welcome",
        description: "Pilih metode masuk akun atau biometrik.",
        hotspots: [
          { id: "s1-h2", label: "Masuk dengan akun →", x: 6, y: 61, w: 88, h: 8, targetScreenId: "s1-login", transition: "slide" },
          { id: "s1-h2b", label: "Masuk Biometrik →", x: 6, y: 73, w: 88, h: 8, targetScreenId: "s1-home", transition: "fade" },
        ],
      },
      {
        id: "s1-login",
        name: "3. Masuk Akun (NIK & Captcha)",
        template: "mjkn-login",
        description: "Input NIK, kata sandi, dan verifikasi Captcha.",
        hotspots: [
          { id: "s1-h3", label: "Masuk → Beranda", x: 6, y: 63, w: 88, h: 8, targetScreenId: "s1-home", transition: "fade" },
        ],
      },
      {
        id: "s1-home",
        name: "4. Beranda Personalisasi",
        template: "mjkn-home",
        description: "Beranda utama setelah berhasil masuk akun.",
        hotspots: [
          { id: "s1-h4", label: "↺ Ulangi Skenario 1", x: 68, y: 2, w: 28, h: 6, targetScreenId: "s1-onboard", transition: "fade" },
        ],
      },
    ],
  },

  "mjkn-skenario-2": {
    id: "mjkn-skenario-2",
    name: "Skenario 2: Beranda → Atur Menu Pilihanmu (3–6)",
    device: "mobile",
    startScreenId: "s2-home",
    screens: [
      {
        id: "s2-home",
        name: "1. Beranda Personalisasi",
        template: "mjkn-home",
        description: "Ketuk tombol 'Atur' pada kartu Menu Pilihan Anda.",
        hotspots: [
          { id: "s2-h1", label: "Atur Menu →", x: 68, y: 44, w: 26, h: 6, targetScreenId: "s2-sheet", transition: "modal" },
        ],
      },
      {
        id: "s2-sheet",
        name: "2. Sheet Atur Menu Pilihanmu",
        template: "mjkn-menu-sheet",
        description: "Pilih minimal 3 dan maksimal 6 layanan favorit lalu klik Simpan.",
        hotspots: [
          { id: "s2-h2", label: "Simpan → Beranda", x: 6, y: 89, w: 88, h: 8, targetScreenId: "s2-home", transition: "fade" },
        ],
      },
    ],
  },

  "mjkn-rujukan": {
    id: "mjkn-rujukan",
    name: "Skenario 3: Rujukan Aktif → Buat Antrean → Tiket",
    device: "mobile",
    startScreenId: "scr-home",
    screens: [
      {
        id: "scr-home",
        name: "1. Beranda (Rujukan Aktif)",
        template: "mjkn-home",
        description: "Beranda dengan banner Rujukan Aktif dan Menu Pilihan Anda.",
        hotspots: [
          {
            id: "hs-banner-rujukan",
            label: "Banner Rujukan Aktif →",
            x: 4,
            y: 27,
            w: 88,
            h: 10,
            targetScreenId: "scr-referral",
            transition: "slide",
          },
          {
            id: "hs-menu-iuran",
            label: "Menu Info Iuran →",
            x: 66,
            y: 52,
            w: 28,
            h: 13,
            targetScreenId: "scr-invoice",
            transition: "slide",
          },
        ],
      },
      {
        id: "scr-referral",
        name: "2. Rujukan Fasilitas Kesehatan",
        template: "mjkn-referral",
        description: "Detail surat rujukan FKRTL ke RSUD Kemayoran.",
        hotspots: [
          {
            id: "hs-ref-back",
            label: "← Kembali",
            x: 2,
            y: 1,
            w: 16,
            h: 7,
            targetScreenId: "__back__",
            transition: "slide",
          },
          {
            id: "hs-ref-create",
            label: "Buat antrean →",
            x: 8,
            y: 69,
            w: 84,
            h: 8,
            targetScreenId: "scr-create",
            transition: "slide",
          },
        ],
      },
      {
        id: "scr-create",
        name: "3. Buat Antrean (1/2)",
        template: "mjkn-create-queue",
        description: "Form pilih faskes tujuan, jadwal, poli, dan keluhan.",
        hotspots: [
          {
            id: "hs-create-back",
            label: "← Kembali",
            x: 2,
            y: 1,
            w: 16,
            h: 7,
            targetScreenId: "__back__",
            transition: "slide",
          },
          {
            id: "hs-create-submit",
            label: "Konfirmasi Buat Antrean →",
            x: 6,
            y: 89,
            w: 88,
            h: 8,
            targetScreenId: "scr-loading",
            transition: "fade",
          },
        ],
      },
      {
        id: "scr-loading",
        name: "4. Memproses Antrean",
        template: "mjkn-loading",
        description: "Status pemrosesan antrean sebelum tiket diterbitkan.",
        hotspots: [
          {
            id: "hs-load-ticket",
            label: "Buka Tiket A-25 →",
            x: 18,
            y: 42,
            w: 64,
            h: 24,
            targetScreenId: "scr-ticket",
            transition: "fade",
          },
        ],
      },
      {
        id: "scr-ticket",
        name: "5. Tiket Antrean A-25",
        template: "mjkn-ticket",
        description: "Kartu nomor antrean A-25 ber-perforasi & stepper status.",
        hotspots: [
          {
            id: "hs-ticket-home",
            label: "← Kembali ke Beranda",
            x: 2,
            y: 1,
            w: 18,
            h: 7,
            targetScreenId: "scr-home",
            transition: "fade",
          },
        ],
      },
      {
        id: "scr-invoice",
        name: "6. Info Iuran Keluarga",
        template: "mjkn-invoice",
        description: "Ringkasan Total Tagihan & Detail Peserta (Sudah/Belum bayar).",
        hotspots: [
          {
            id: "hs-inv-back",
            label: "← Kembali",
            x: 2,
            y: 1,
            w: 16,
            h: 7,
            targetScreenId: "__back__",
            transition: "slide",
          },
        ],
      },
    ],
  },

  "mjkn-skenario-4": {
    id: "mjkn-skenario-4",
    name: "Skenario 4: Antrean Aktif Multi-Peserta → Tiket",
    device: "mobile",
    startScreenId: "s4-home",
    screens: [
      {
        id: "s4-home",
        name: "1. Beranda (Antrean Aktif)",
        template: "mjkn-home-antrean",
        description: "Ketuk banner 'Anda memiliki antrean aktif'.",
        hotspots: [
          { id: "s4-h1", label: "Lihat antrean →", x: 4, y: 27, w: 88, h: 10, targetScreenId: "s4-select", transition: "modal" },
        ],
      },
      {
        id: "s4-select",
        name: "2. Sheet Pilih Peserta",
        template: "mjkn-select-queue",
        description: "Pilih peserta keluarga yang ingin dilihat tiket antreannya.",
        hotspots: [
          { id: "s4-h2", label: "Terapkan → Tiket", x: 6, y: 89, w: 88, h: 8, targetScreenId: "s4-ticket", transition: "slide" },
        ],
      },
      {
        id: "s4-ticket",
        name: "3. Tiket Antrean A-25",
        template: "mjkn-ticket",
        description: "Kartu Tiket Antrean peserta terpilih.",
        hotspots: [
          { id: "s4-h3", label: "← Kembali ke Beranda", x: 2, y: 1, w: 18, h: 7, targetScreenId: "s4-home", transition: "fade" },
        ],
      },
    ],
  },

  "mjkn-skenario-5": {
    id: "mjkn-skenario-5",
    name: "Skenario 5: Tunggakan Iuran → Info Iuran Keluarga",
    device: "mobile",
    startScreenId: "s5-home",
    screens: [
      {
        id: "s5-home",
        name: "1. Beranda (Tunggakan Iuran)",
        template: "mjkn-home-iuran",
        description: "Ketuk banner 'Anda memiliki tunggakan iuran' atau menu Info Iuran.",
        hotspots: [
          { id: "s5-h1", label: "Bayar sekarang →", x: 4, y: 27, w: 88, h: 10, targetScreenId: "s5-invoice", transition: "slide" },
          { id: "s5-h2", label: "Menu Info Iuran →", x: 66, y: 52, w: 28, h: 13, targetScreenId: "s5-invoice", transition: "slide" },
        ],
      },
      {
        id: "s5-invoice",
        name: "2. Info Iuran Keluarga",
        template: "mjkn-invoice",
        description: "Total tagihan keluarga + rincian status Sudah/Belum bayar tiap peserta.",
        hotspots: [
          { id: "s5-h3", label: "← Kembali ke Beranda", x: 2, y: 1, w: 18, h: 7, targetScreenId: "s5-home", transition: "slide" },
        ],
      },
    ],
  },

  "mjkn-skenario-6": {
    id: "mjkn-skenario-6",
    name: "Skenario 6: Pengingat Jadwal Kunjungan → Tiket",
    device: "mobile",
    startScreenId: "s6-home",
    screens: [
      {
        id: "s6-home",
        name: "1. Beranda (Jadwal Kunjungan)",
        template: "mjkn-home-jadwal",
        description: "Ketuk banner 'Jadwal kunjungan Anda segera tiba'.",
        hotspots: [
          { id: "s6-h1", label: "Lihat jadwal →", x: 4, y: 27, w: 88, h: 10, targetScreenId: "s6-reminder", transition: "modal" },
        ],
      },
      {
        id: "s6-reminder",
        name: "2. Sheet Pengingat Kunjungan",
        template: "mjkn-visit-reminder",
        description: "Detail jadwal kunjungan faskes (Klinik Medika Meruya).",
        hotspots: [
          { id: "s6-h2", label: "Cek tiket antrean →", x: 6, y: 89, w: 88, h: 8, targetScreenId: "s6-ticket", transition: "slide" },
        ],
      },
      {
        id: "s6-ticket",
        name: "3. Tiket Antrean A-25",
        template: "mjkn-ticket",
        description: "Kartu Tiket Antrean & status ruang tunggu.",
        hotspots: [
          { id: "s6-h3", label: "← Kembali ke Beranda", x: 2, y: 1, w: 18, h: 7, targetScreenId: "s6-home", transition: "fade" },
        ],
      },
    ],
  },

  "web-portal-flow": {
    id: "web-portal-flow",
    name: "Alur Web Portal BPJS — Login → Dashboard → Detail",
    device: "desktop",
    startScreenId: "web-1",
    screens: [
      {
        id: "web-1",
        name: "1. Halaman Login",
        template: "web-login",
        description: "Autentikasi portal aplikasi web BPJS Kesehatan.",
        hotspots: [
          {
            id: "hs-web-login",
            label: "Masuk ke Dashboard →",
            x: 34,
            y: 62,
            w: 32,
            h: 11,
            targetScreenId: "web-2",
            transition: "fade",
          },
        ],
      },
      {
        id: "web-2",
        name: "2. Dashboard Utama",
        template: "web-dashboard",
        description: "Ringkasan KPI kepesertaan dan akses cepat data peserta.",
        hotspots: [
          {
            id: "hs-web-list",
            label: "Buka Daftar Peserta →",
            x: 4,
            y: 24,
            w: 22,
            h: 10,
            targetScreenId: "web-3",
            transition: "slide",
          },
          {
            id: "hs-web-settings",
            label: "Pengaturan →",
            x: 4,
            y: 38,
            w: 22,
            h: 10,
            targetScreenId: "web-4",
            transition: "slide",
          },
        ],
      },
      {
        id: "web-3",
        name: "3. Daftar Peserta & Filter",
        template: "web-data-list-filter",
        description: "Tabel pencarian data peserta JKN dengan filter status.",
        hotspots: [
          {
            id: "hs-web-detail",
            label: "Lihat Detail Peserta →",
            x: 68,
            y: 48,
            w: 24,
            h: 12,
            targetScreenId: "web-5",
            transition: "slide",
          },
          {
            id: "hs-web-back-dash",
            label: "← Kembali ke Dashboard",
            x: 4,
            y: 4,
            w: 22,
            h: 9,
            targetScreenId: "web-2",
            transition: "fade",
          },
        ],
      },
      {
        id: "web-5",
        name: "4. Detail Data Peserta",
        template: "web-detail-page",
        description: "Profil lengkap kepesertaan, faskes, dan riwayat klaim.",
        hotspots: [
          {
            id: "hs-web-detail-back",
            label: "← Kembali",
            x: 4,
            y: 4,
            w: 18,
            h: 9,
            targetScreenId: "__back__",
            transition: "slide",
          },
        ],
      },
      {
        id: "web-4",
        name: "5. Pengaturan Aplikasi",
        template: "web-settings",
        description: "Konfigurasi akun, notifikasi, dan keamanan sistem.",
        hotspots: [
          {
            id: "hs-web-set-back",
            label: "← Kembali ke Dashboard",
            x: 4,
            y: 4,
            w: 22,
            h: 9,
            targetScreenId: "web-2",
            transition: "fade",
          },
        ],
      },
    ],
  },
};

const STORAGE_KEY = "bpjs-prototype-flow-builder-v1";

export function loadPrototypeProject(): PrototypeProject {
  if (typeof window === "undefined") return PROTOTYPE_PRESETS["mjkn-rujukan"];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return PROTOTYPE_PRESETS["mjkn-rujukan"];
    const parsed = JSON.parse(raw) as PrototypeProject;
    if (parsed?.screens?.length > 0 && parsed.startScreenId) {
      return parsed;
    }
  } catch {
    // fallback to preset
  }
  return PROTOTYPE_PRESETS["mjkn-rujukan"];
}

export function savePrototypeProject(project: PrototypeProject): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
  } catch {
    // ignore quota errors
  }
}
