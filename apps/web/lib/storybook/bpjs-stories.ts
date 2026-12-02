import { bpjsPuckConfig, type BpjsPuckProps } from "@/lib/puck/puck-config";

export interface StoryVariant {
  id: string;
  label: string;
  props: Record<string, unknown>;
}

export interface StoryFieldMeta {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "select" | "radio";
  options?: { label: string; value: string | number | boolean }[];
}

export interface StoryA11yCheck {
  label: string;
  standard: string;
}

export interface BpjsStoryEntry {
  id: keyof BpjsPuckProps;
  name: string;
  categoryKey: string;
  categoryTitle: string;
  isMobile: boolean;
  description: string;
  defaultProps: Record<string, unknown>;
  fields: StoryFieldMeta[];
  variants: StoryVariant[];
  tokens: string[];
  a11yChecks: StoryA11yCheck[];
  dos: string[];
  donts: string[];
}

const CUSTOM_DESCRIPTIONS: Partial<Record<keyof BpjsPuckProps, string>> = {
  MjknHeader:
    "Header Mobile JKN Personalisasi (DS 1.1) memuat logo resmi Mobile JKN, tombol Bantuan, avatar inisial, salam personal, cincin progres Poin Anda, serta bilah pencarian layanan.",
  MjknBanner:
    "Kartu InfoPadCard personalisasi dengan indikator 5 dots carousel untuk menampilkan status rujukan aktif, tunggakan iuran, atau pengingat jadwal kunjungan Faskes.",
  MjknMenuGrid:
    "Kartu Menu Pilihan Anda (3×2) berbingkai gradien #367EE4→#2BC161 lengkap dengan 6 ikon SVG resmi Figma, tombol Atur, dan ringkasan Aktivitas Anda terintegrasi.",
  MjknMediaSection:
    "Seksi Media dan Informasi 2 kolom menampilkan kartu edukasi JKN dan informasi Program REHAB dengan badge kategori resmi.",
  MjknHealthCard:
    "Kartu ringkasan aktivitas kesehatan harian peserta (Kalori, Langkah, dan Detak Jantung bpm).",
  MjknTicketCard:
    "Tiket Antrean Fasilitas Kesehatan dengan nomor antrean besar 36px, kode booking, sisa antrean, estimasi tunggu, dan tombol Check-in minimal 48dp.",
  MjknInvoiceCard:
    "Kartu status tagihan iuran peserta JKN (Skenario 5) mendukung status Menunggak dan Lunas dengan detail nominal serta tautan Program REHAB.",
  MjknBottomNav:
    "Bilah navigasi bawah 5 slot (Beranda, Layanan, FAB KIS Digital di tengah, Notifikasi, Profil) setara Scaffold.bottomNavigationBar Flutter.",
  Button:
    "Tombol aksi utama berbasis kelas BEM (.bpjs-button) dengan dukungan varian korporat BPJS Kesehatan, ukuran adaptif, dan fokus WCAG 2.1 AA.",
  Alert:
    "Komponen umpan balik sistem (Info, Sukses, Peringatan, Galat) yang mematuhi pedoman UX Writing EYD V dan peran ARIA alert.",
  StatCard:
    "Kartu indikator kinerja utama (KPI) untuk Dashboard eksekutif Kantor Pusat, Wilayah, dan Cabang BPJS Kesehatan.",
  Table:
    "Tabel data terstruktur dengan kolom responsif, badge status kepesertaan, dan tampilan monospace untuk nomor kartu/SEP.",
  TextField:
    "Bidang masukan formulir standar BPJS lengkap dengan label wajib, teks bantuan, dan status validasi galat aksesibel.",
  Stepper:
    "Indikator tahapan formulir bertahap (Wizard Form) yang memperjelas progres pendaftaran peserta maupun pengajuan klaim.",
};

const CUSTOM_VARIANTS: Partial<Record<keyof BpjsPuckProps, StoryVariant[]>> = {
  MjknHeader: [
    { id: "light", label: "Mode Terang (Default)", props: { contrastMode: "light" } },
    { id: "high-contrast", label: "Kontras Tinggi (WCAG AAA)", props: { contrastMode: "high-contrast" } },
    { id: "dark", label: "Mode Gelap", props: { contrastMode: "dark" } },
  ],
  MjknBanner: [
    {
      id: "rujukan",
      label: "Rujukan Aktif (Skenario 3)",
      props: {
        bannerType: "rujukanAktif",
        message: "Anda memiliki 1 rujukan aktif ke RSUP Dr. Cipto Mangunkusumo",
        actionText: "Daftar Antrean",
      },
    },
    {
      id: "tunggakan",
      label: "Tunggakan Iuran (Skenario 5)",
      props: {
        bannerType: "tunggakanIuran",
        message: "Iuran bulan ini belum dibayar. Segera bayar atau ajukan cicilan REHAB.",
        actionText: "Lihat Info Iuran",
      },
    },
    {
      id: "kunjungan",
      label: "Jadwal Kunjungan (Skenario 6)",
      props: {
        bannerType: "jadwalKunjungan",
        message: "Jadwal kontrol Poli Jantung Anda besok pukul 09.00 WIB",
        actionText: "Lihat Tiket",
      },
    },
  ],
  MjknMenuGrid: [
    { id: "default", label: "Beranda Lengkap (+ Aktivitas)", props: { showCustomizeBtn: true, showActivity: true } },
    { id: "menu-only", label: "Hanya Grid 6 Menu", props: { showCustomizeBtn: true, showActivity: false } },
  ],
  MjknTicketCard: [
    {
      id: "reguler",
      label: "Antrean Reguler (A-14)",
      props: { queueNumber: "A-14", poliName: "Poli Jantung", faskesName: "RSUP Dr. Cipto Mangunkusumo", waitEstimate: "~15 Menit" },
    },
    {
      id: "prioritas",
      label: "Prioritas Lansia (B-02)",
      props: { queueNumber: "B-02", poliName: "Poli Penyakit Dalam", faskesName: "RSUD Pasar Minggu", waitEstimate: "~5 Menit" },
    },
  ],
  MjknInvoiceCard: [
    { id: "menunggak", label: "Status Menunggak", props: { status: "menunggak", amount: "Rp 210.000", ctaLabel: "Bayar / REHAB" } },
    { id: "lunas", label: "Status Lunas", props: { status: "lunas", amount: "Rp 0", ctaLabel: "Lihat Riwayat" } },
  ],
  MjknBottomNav: [
    { id: "beranda", label: "Tab Aktif: Beranda", props: { activeTab: "1" } },
    { id: "layanan", label: "Tab Aktif: Layanan", props: { activeTab: "2" } },
    { id: "notifikasi", label: "Tab Aktif: Notifikasi", props: { activeTab: "3" } },
    { id: "profil", label: "Tab Aktif: Profil", props: { activeTab: "4" } },
  ],
  Button: [
    { id: "primary", label: "Primary (Hijau BPJS)", props: { label: "Simpan Data Peserta", variant: "primary", size: "normal" } },
    { id: "secondary", label: "Secondary (Biru Navy)", props: { label: "Cetak Kartu KIS", variant: "secondary", size: "normal" } },
    { id: "outline", label: "Outline Netral", props: { label: "Batalkan", variant: "outline", size: "normal" } },
    { id: "danger", label: "Danger (Tolak/Hapus)", props: { label: "Tolak Pengajuan", variant: "danger", size: "normal" } },
  ],
  Alert: [
    { id: "info", label: "Informasi", props: { variant: "info", title: "Pembaruan Data FKTP" } },
    { id: "success", label: "Sukses", props: { variant: "success", title: "Data Berhasil Disimpan" } },
    { id: "warning", label: "Peringatan", props: { variant: "warning", title: "Batas Pembayaran Tanggal 10" } },
    { id: "danger", label: "Galat", props: { variant: "danger", title: "Nomor NIK Tidak Valid" } },
  ],
  TextField: [
    { id: "normal", label: "Keadaan Normal", props: { hasError: false } },
    { id: "error", label: "Status Galat Validasi", props: { hasError: true, errorMessage: "Nomor Kartu JKN wajib terdiri dari 13 digit angka." } },
  ],
  Badge: [
    { id: "success", label: "Aktif (Success)", props: { text: "Peserta Aktif", variant: "success" } },
    { id: "warning", label: "Menunggu (Warning)", props: { text: "Menunggu Verifikasi", variant: "warning" } },
    { id: "danger", label: "Nonaktif (Danger)", props: { text: "Menunggak Iuran", variant: "danger" } },
    { id: "info", label: "Info (Biru)", props: { text: "FKRTL Rujukan", variant: "info" } },
  ],
};

function extractFields(rawFields: Record<string, unknown> | undefined): StoryFieldMeta[] {
  if (!rawFields) return [];
  const result: StoryFieldMeta[] = [];
  for (const [key, def] of Object.entries(rawFields)) {
    const field = def as {
      type?: string;
      label?: string;
      options?: { label: string; value: string | number | boolean }[];
    };
    if (!field || !field.type) continue;
    if (
      field.type === "text" ||
      field.type === "textarea" ||
      field.type === "number" ||
      field.type === "select" ||
      field.type === "radio"
    ) {
      result.push({
        key,
        label: field.label || key,
        type: field.type,
        options: field.options,
      });
    }
  }
  return result;
}

function buildAutoVariants(
  compId: keyof BpjsPuckProps,
  defaultProps: Record<string, unknown>,
  fields: StoryFieldMeta[]
): StoryVariant[] {
  const custom = CUSTOM_VARIANTS[compId];
  if (custom && custom.length > 0) {
    return custom.map((v) => ({
      id: v.id,
      label: v.label,
      props: { ...defaultProps, ...v.props },
    }));
  }

  const variantField = fields.find(
    (f) => (f.type === "select" || f.type === "radio") && f.options && f.options.length > 1
  );

  if (variantField && variantField.options) {
    return variantField.options.slice(0, 4).map((opt, idx) => ({
      id: `opt-${idx}`,
      label: `${variantField.label}: ${opt.label}`,
      props: { ...defaultProps, [variantField.key]: opt.value },
    }));
  }

  return [{ id: "default", label: "Default", props: { ...defaultProps } }];
}

function buildTokens(compId: string, isMobile: boolean): string[] {
  if (isMobile) {
    return [
      "MjknTokens.brandBlue (#0E64DF)",
      "MjknTokens.brandGreen (#009736)",
      "MjknTokens.surfaceBg (#F2F9FF)",
      "--mjkn-text-primary (#090A0A)",
      "--mjkn-border-neutral (#D6D6D6)",
      ".mjkn-native",
    ];
  }
  const slug = compId
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
  return [
    `.bpjs-${slug}`,
    "--bpjs-primary-500 (#009B4D)",
    "--bpjs-navy-900 (#003366)",
    "--bpjs-border-default (#CBD5E1)",
    "--bpjs-radius-md (12px)",
  ];
}

function buildA11yChecks(isMobile: boolean): StoryA11yCheck[] {
  if (isMobile) {
    return [
      { label: "Target sentuh tombol & ikon minimal 48×48dp (ramah lansia & motorik)", standard: "WCAG 2.1 Mobile" },
      { label: "Rasio kontras teks utama #090A0A di atas #FFFFFF >= 19:1 (AAA)", standard: "WCAG 1.4.3 / 1.4.6" },
      { label: "Mendukung skala teks besar (Large Font) tanpa memotong label penting", standard: "WCAG 1.4.4" },
      { label: "Terpetakan langsung ke widget Material 3 Flutter (.dart) siap pakai", standard: "DS 1.1 Flutter" },
    ];
  }
  return [
    { label: "Rasio kontras teks normal >= 4.5:1 dan teks besar/UI >= 3:1", standard: "WCAG 2.1 AA" },
    { label: "Dapat dioperasikan penuh via keyboard (Tab, Enter, Space, Escape)", standard: "WCAG 2.1.1" },
    { label: "Indikator fokus (:focus-visible) kontras tinggi terlihat jelas", standard: "WCAG 2.4.7" },
    { label: "Teks label & pesan mematuhi pedoman UX Writing EYD V & Glosarium JKN", standard: "PRD §6" },
  ];
}

let cachedCatalog: BpjsStoryEntry[] | null = null;

export function getBpjsStoryCatalog(): BpjsStoryEntry[] {
  if (cachedCatalog) return cachedCatalog;

  const entries: BpjsStoryEntry[] = [];
  const categories = bpjsPuckConfig.categories || {};
  const components = bpjsPuckConfig.components as Record<
    string,
    {
      label?: string;
      fields?: Record<string, unknown>;
      defaultProps?: Record<string, unknown>;
    }
  >;

  // Put MobPersona MJKN category first so mobile Flutter stories are immediately prominent
  const categoryEntries = Object.entries(categories).sort(([a], [b]) => {
    if (a.includes("mobpersona") || a.includes("mjkn")) return -1;
    if (b.includes("mobpersona") || b.includes("mjkn")) return 1;
    return 0;
  });

  const seen = new Set<string>();

  for (const [catKey, catVal] of categoryEntries) {
    const compList = (catVal.components || []) as (keyof BpjsPuckProps)[];
    for (const compId of compList) {
      if (seen.has(compId)) continue;
      const def = components[compId];
      if (!def) continue;
      seen.add(compId);

      const isMobile = String(compId).startsWith("Mjkn");
      const defaultProps = { ...(def.defaultProps || {}) };
      const fields = extractFields(def.fields);
      const variants = buildAutoVariants(compId, defaultProps, fields);

      entries.push({
        id: compId,
        name: def.label || String(compId),
        categoryKey: catKey,
        categoryTitle: catVal.title || catKey,
        isMobile,
        description:
          CUSTOM_DESCRIPTIONS[compId] ||
          `Komponen resmi ${isMobile ? "Mobile JKN Personalisasi (DS 1.1)" : "Design System Web BPJS Kesehatan (BEM)"} yang dapat dikustomisasi secara langsung melalui panel Controls.`,
        defaultProps,
        fields,
        variants,
        tokens: buildTokens(String(compId), isMobile),
        a11yChecks: buildA11yChecks(isMobile),
        dos: isMobile
          ? [
              "Gunakan pada bingkai Mobile 390px dengan jarak sentuh minimal 48dp.",
              "Gunakan token warna MjknTokens agar konsisten dengan Figma DS 1.1.",
              "Ekspor ke format Flutter Dart (.dart) untuk integrasi langsung ke proyek Mobile JKN.",
            ]
          : [
              "Gunakan kelas BEM ber-prefiks .bpjs-* agar tidak bentrok dengan gaya aplikasi eksisting.",
              "Gunakan kalimat lugas berorientasi aksi sesuai kaidah EYD V dan Glosarium JKN.",
              "Pastikan setiap input formulir selalu memiliki label dan pesan validasi yang jelas.",
            ],
        donts: isMobile
          ? [
              "Jangan menimpa grid 3 kolom Menu Pilihan Anda menjadi 1 kolom di layar 390px.",
              "Jangan menyembunyikan status teks (hanya warna) pada badge tunggakan atau antrean.",
            ]
          : [
              "Jangan mengubah warna primer hijau (#009B4D) atau biru korporat (#003366) di luar token resmi.",
              "Jangan menghapus garis fokus keyboard (:focus-visible) pada elemen interaktif.",
            ],
      });
    }
  }

  cachedCatalog = entries;
  return entries;
}
