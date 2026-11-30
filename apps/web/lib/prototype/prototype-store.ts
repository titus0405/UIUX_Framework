// =============================================================================
// PROTOTYPE FLOW BUILDER — DATA TYPES, PRESETS & STORAGE
// =============================================================================

export type PrototypeDeviceMode = "mobile" | "desktop";

export type PrototypeTransition = "slide" | "fade" | "modal" | "instant";

export type PrototypeScreenTemplate =
  | "mjkn-onboarding"
  | "mjkn-login"
  | "mjkn-home"
  | "mjkn-referral"
  | "mjkn-create-queue"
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
  { id: "mjkn-onboarding", label: "MJKN — Onboarding", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-login", label: "MJKN — Masuk Akun", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-home", label: "MJKN — Beranda Personalisasi", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-referral", label: "MJKN — Rujukan Aktif", device: "mobile", category: "Mobile JKN" },
  { id: "mjkn-create-queue", label: "MJKN — Buat Antrean", device: "mobile", category: "Mobile JKN" },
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
  "mjkn-rujukan": {
    id: "mjkn-rujukan",
    name: "Alur Mobile JKN — Rujukan ke Tiket Antrean",
    device: "mobile",
    startScreenId: "scr-home",
    screens: [
      {
        id: "scr-home",
        name: "1. Beranda Personalisasi",
        template: "mjkn-home",
        description: "Beranda dengan banner Rujukan Aktif dan Menu Pilihan Anda.",
        hotspots: [
          {
            id: "hs-banner-rujukan",
            label: "Banner Rujukan Aktif →",
            x: 5,
            y: 30,
            w: 90,
            h: 12,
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
        name: "2. Rujukan Aktif",
        template: "mjkn-referral",
        description: "Detail surat rujukan FKRTL ke RS Fatmawati.",
        hotspots: [
          {
            id: "hs-ref-back",
            label: "← Kembali",
            x: 3,
            y: 2,
            w: 16,
            h: 7,
            targetScreenId: "__back__",
            transition: "slide",
          },
          {
            id: "hs-ref-create",
            label: "Tombol Buat Antrean →",
            x: 6,
            y: 87,
            w: 88,
            h: 9,
            targetScreenId: "scr-create",
            transition: "slide",
          },
        ],
      },
      {
        id: "scr-create",
        name: "3. Buat Antrean (1/2)",
        template: "mjkn-create-queue",
        description: "Form pilih faskes tujuan, poli, dan jadwal dokter.",
        hotspots: [
          {
            id: "hs-create-back",
            label: "← Kembali",
            x: 3,
            y: 2,
            w: 16,
            h: 7,
            targetScreenId: "__back__",
            transition: "slide",
          },
          {
            id: "hs-create-submit",
            label: "Konfirmasi Buat Antrean →",
            x: 6,
            y: 87,
            w: 88,
            h: 9,
            targetScreenId: "scr-ticket",
            transition: "fade",
          },
        ],
      },
      {
        id: "scr-ticket",
        name: "4. Tiket Antrean A-23",
        template: "mjkn-ticket",
        description: "Kartu nomor antrean A-23, estimasi waktu tunggu, dan check-in.",
        hotspots: [
          {
            id: "hs-ticket-home",
            label: "← Kembali ke Beranda",
            x: 3,
            y: 2,
            w: 18,
            h: 7,
            targetScreenId: "scr-home",
            transition: "fade",
          },
        ],
      },
      {
        id: "scr-invoice",
        name: "5. Info Iuran Keluarga",
        template: "mjkn-invoice",
        description: "Rincian status iuran peserta (Menunggak / Lunas).",
        hotspots: [
          {
            id: "hs-inv-back",
            label: "← Kembali",
            x: 3,
            y: 2,
            w: 16,
            h: 7,
            targetScreenId: "__back__",
            transition: "slide",
          },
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
