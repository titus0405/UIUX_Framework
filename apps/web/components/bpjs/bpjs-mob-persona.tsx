"use client";

import { useState, useEffect } from "react";
import {
  Smartphone,
  Users,
  Layers,
  HeartHandshake,
  Activity,
  Check,
  Copy,
  X,
  Sparkles,
  ShieldCheck,
  Eye,
  Zap,
  Search,
  Filter,
  ArrowRight,
  ChevronRight,
  Info,
  CheckCircle2,
  AlertCircle,
  MapPin,
  BatteryMedium,
  Wifi,
  Sliders,
  Contrast,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { MedicalAppScreen } from "./medical-app-screen";

// =============================================================================
// DATA TYPES FOR MOBPERSONA (ARSITEKTUR MOBILE UX BPJS KESEHATAN)
// =============================================================================

export interface MobPersona {
  id: string;
  name: string;
  role: string;
  category: "lansia" | "urban" | "klinis" | "mandiri";
  categoryLabel: string;
  age: number;
  location: string;
  occupation: string;
  membershipType: string;
  healthProfile: string;
  quote: string;
  avatarColor: string;
  initials: string;

  // Mobile Context (Hardware, Network, OS, Ergonomics)
  device: {
    model: string;
    os: string;
    screenSize: string;
    connectivity: string;
    fontScale: string;
    usagePosture: string;
  };

  // Empathy Map Quadrants (OpenUX Kit Pillar 06)
  empathy: {
    says: string;
    thinks: string;
    does: string;
    feels: string;
  };

  // Pains & Gains (OpenUX Kit Pillar 06 & 07)
  painPoints: string[];
  gainPoints: string[];

  // UX & UI Implications for BPJS Design System
  designRequirements: string[];
}

// 4 Core Personas for BPJS Healthcare Mobile Ecosystem
export const MOB_PERSONAS: MobPersona[] = [
  {
    id: "slamet",
    name: "Pak Slamet Raharjo",
    role: "Pasien Kronis Lansia (High Accessibility)",
    category: "lansia",
    categoryLabel: "Lansia & Aksesibilitas Tinggi",
    age: 62,
    location: "Sleman, D.I. Yogyakarta (Sub-urban)",
    occupation: "Pensiunan PNS Guru",
    membershipType: "Bukan Pekerja (BP) — Penerima Pensiun (Standar KRIS / Kelas 1)",
    healthProfile: "Hipertensi & Diabetes Melitus Tipe 2 (Peserta Aktif Prolanis & PRB di FKTP)",
    quote: "Saya sering bingung kalau tulisannya terlalu kecil dan tombolnya mepet-mepet. Saya takut salah pencet nomor antrean.",
    avatarColor: "from-amber-600 to-amber-800",
    initials: "SR",
    device: {
      model: "Samsung Galaxy A14",
      os: "Android 13 (One UI Core)",
      screenSize: '6.6" FHD+ (392 x 872 px)',
      connectivity: "3G / 4G Terbatas di FKTP Puskesmas",
      fontScale: "Extra Large (+130% System Font)",
      usagePosture: "Dua Tangan dengan Kacamata Baca (+2.50)",
    },
    empathy: {
      says: "Saya butuh tahu kapan nomor Antrean Online saya dipanggil tanpa harus berdiri lama di depan loket FKTP.",
      thinks: "Apakah surat Rujukan Berjenjang FKTP saya masih berlaku sampai akhir bulan ini? Jangan sampai ditolak rumah sakit (FKRTL).",
      does: "Membawa fotokopi KIS fisik, datang 1 jam sebelum poli buka, dan meminta bantuan petugas sekuriti faskes.",
      feels: "Cemas jika nomor antrean terlewat saat ke toilet, namun sangat bersyukur saat dokter memeriksa dengan ramah.",
    },
    painPoints: [
      "Label form dan teks antrean berukuran kecil (< 14px) sulit dibaca tanpa zoom.",
      "Target sentuh tombol navigasi yang berdekatan rentan salah ketuk (*fat-finger problem*).",
      "Sesi login otomatis keluar (*timeout*) terlalu cepat saat membaca syarat rujukan berjenjang.",
    ],
    gainPoints: [
      "Ukuran font dinamis (*Dynamic Type*) membesar otomatis sesuai preferensi sistem ponsel.",
      "Notifikasi suara dan haptic saat antrean tersisa 3 orang lagi.",
      "Fitur Fast-Track khusus Lansia / Prolanis & Program Rujuk Balik (PRB) langsung di halaman awal aplikasi.",
    ],
    designRequirements: [
      "Target sentuh tombol minimal 56 x 56 dp (melebihi standar WCAG 48x48dp).",
      "Rasio kontras teks minimal 7.0:1 (WCAG AAA) pada semua informasi rujukan dan SEP kritis.",
      "Gunakan kombinasi Ikon + Label Teks eksplisit (hindari ikon telanjang tanpa teks).",
    ],
  },
  {
    id: "rina",
    name: "Rina Wulandari",
    role: "Ibu Muda & Pekerja Urban (Mobile-First)",
    category: "urban",
    categoryLabel: "Pekerja Urban & Mobile-First",
    age: 28,
    location: "Jakarta Selatan (Metropolitan)",
    occupation: "Senior Product Designer di Startup FinTech",
    membershipType: "Pekerja Penerima Upah (PPU) Swasta (Standar KRIS / Kelas 1)",
    healthProfile: "Sehat, Ibu 1 Balita (Rutin Imunisasi & Pemantauan Tumbuh Kembang di FKTP)",
    quote: "Saya butuh daftar Antrean Online FKTP untuk imunisasi anak dalam kurang dari 2 menit sebelum rapat kantor dimulai.",
    avatarColor: "from-emerald-600 to-teal-800",
    initials: "RW",
    device: {
      model: "Apple iPhone 14 Pro",
      os: "iOS 17.4",
      screenSize: '6.1" OLED (393 x 852 px, Dynamic Island)',
      connectivity: "5G High Speed / Wi-Fi Kantor",
      fontScale: "Default 100% (SF Pro)",
      usagePosture: "Satu Tangan (One-Handed Thumb Reachability)",
    },
    empathy: {
      says: "Kenapa harus antre dari subuh di FKTP kalau tiket Antrean Online bisa diambil dari rumah?",
      thinks: "Jangan sampai server Antrean Online crash di jam 07.00 pagi saat kuota poli FKTP dibuka.",
      does: "Ambil tiket Antrean Online jam 07.01 WIB, isi Skrining Riwayat Kesehatan (SRK), lalu cek jadwal dokter anak.",
      feels: "Sangat tidak sabar dengan loading lambat, namun antusias jika aplikasi terasa modern dan seamless.",
    },
    painPoints: [
      "Tombol aksi penting diletakkan di sudut kiri atas layar yang sulit dijangkau satu tangan (*Thumb Stretch*).",
      "Formulir mutasi data anggota keluarga (bayi baru lahir) yang berbelit dan meminta unggah berkas PDF besar di ponsel.",
      "Status antrean tidak *real-time* sehingga harus manual *swipe-to-refresh* berkali-kali.",
    ],
    gainPoints: [
      "Bottom Sheet Navigation yang menempatkan tombol konfirmasi di zona jangkauan jempol bawah.",
      "Integrasi Kartu Indonesia Sehat (KIS) Digital langsung ke Apple Wallet / Google Wallet.",
      "Live Activity & Push Notification yang menampilkan hitungan mundur sisa antrean secara *real-time*.",
    ],
    designRequirements: [
      "Terapkan Thumb Zone Ergonomics: Area interaksi primer berada di 40% bagian bawah layar.",
      "Alur formulir bertahap (*multi-step wizard*) dengan penyimpanan draf lokal (*offline persistence*).",
      "Dukungan *Dark Mode* adaptif sesuai tema sistem operasi.",
    ],
  },
  {
    id: "farhan",
    name: "dr. Farhan Malik",
    role: "Dokter FKTP Companion (Clinical Operator)",
    category: "klinis",
    categoryLabel: "Operator Klinis FKTP",
    age: 34,
    location: "Bandung, Jawa Barat (Urban)",
    occupation: "Dokter Umum di Klinik Pratama Rawat Inap (FKTP)",
    membershipType: "Tenaga Medis Mitra FKTP BPJS Kesehatan",
    healthProfile: "Sehat, Jam Kerja Shift Panjang & Mobilitas Tinggi",
    quote: "Saya butuh melihat riwayat pelayanan I-Care JKN, obat PRB, dan alergi pasien dalam hitungan detik di sela-sela memeriksa puluhan antrean.",
    avatarColor: "from-blue-600 to-indigo-900",
    initials: "FM",
    device: {
      model: "Apple iPad Mini 6 / Samsung Galaxy S23",
      os: "iPadOS 17 / Android 14",
      screenSize: '8.3" / 6.1" (Resolusi Tinggi)',
      connectivity: "Wi-Fi Terdedikasi Klinik / Bridging SIMKLINIK",
      fontScale: "Normal Compact 100%",
      usagePosture: "Satu Tangan Memegang Device, Satu Tangan Menginput Data Pasien",
    },
    empathy: {
      says: "Bridging System antara aplikasi klinik dan layanan P-Care BPJS Kesehatan harus instan, tidak boleh ada jeda verifikasi.",
      thinks: "Pasien ini sudah ambil obat kronis PRB apa saja di faskes sebelumnya? Riwayat pelayanan di I-Care JKN harus transparan.",
      does: "Memindai QR KIS Digital pasien, memvalidasi Status Kepesertaan & rujukan di P-Care, serta menginput kode diagnosis ICD-10.",
      feels: "Fokus tinggi, cepat lelah mata jika tampilan terlalu silau, butuh antarmuka yang sangat padat informasi (*dense data*).",
    },
    painPoints: [
      "Antarmuka yang terlalu banyak animasi lambat memperlambat alur pemeriksaan RJTP/RITP di poli.",
      "Kegagalan bridging koneksi P-Care & Antrean Online FKTP (maupun rujukan VClaim ke FKRTL) tanpa pesan kesalahan (*error message*) yang jelas.",
      "Tabel daftar pasien yang terpotong saat layar diputar ke mode lanskap (*landscape orientation*).",
    ],
    gainPoints: [
      "Pemindai QR KIS Digital/NIK kamera instan dengan respons < 500ms.",
      "Indikator status bridging P-Care, I-Care JKN, & Antrean Online dengan penanda latensi milidetik yang tampak jelas.",
      "Mode tampilan kompak (*Data Dense View*) dengan tabel riwayat rujukan dan kode diagnosis ICD-10 yang dapat disaring seketika.",
    ],
    designRequirements: [
      "Sediakan mode kerapatan data *Compact Density* untuk layar tablet dan ponsel besar.",
      "Pilihan tema gelap (*Dark Mode*) berkontras tinggi untuk mengurangi kelelahan mata operator medis.",
      "Terapkan penanganan status *Offline Mode* dengan antrean sinkronisasi lokal saat koneksi faskes drop.",
    ],
  },
  {
    id: "budi",
    name: "Budi Santoso",
    role: "Peserta PBPU / Mandiri (Financial & Status Minded)",
    category: "mandiri",
    categoryLabel: "Peserta PBPU (Mandiri)",
    age: 45,
    location: "Surabaya, Jawa Timur",
    occupation: "Pedagang Toko Kelontong / Wiraswasta",
    membershipType: "Pekerja Bukan Penerima Upah (PBPU) — Standar KRIS / Kelas 3 (4 Anggota Keluarga)",
    healthProfile: "Sehat, Mengutamakan Jaminan Kesehatan Preventif untuk Keluarga",
    quote: "Saya mau kepastian KIS sekeluarga selalu aktif tanpa tunggakan iuran, dan paham bedanya tunggakan bulanan dengan denda pelayanan rawat inap.",
    avatarColor: "from-cyan-700 to-blue-800",
    initials: "BS",
    device: {
      model: "Xiaomi Redmi Note 12",
      os: "MIUI 14 (Android 12)",
      screenSize: '6.67" AMOLED (393 x 873 px)',
      connectivity: "4G Hemat Kuota",
      fontScale: "Default 100%",
      usagePosture: "Satu Tangan di sela melayani pembeli",
    },
    empathy: {
      says: "Berapa total Iuran Jaminan Kesehatan untuk 4 anggota keluarga saya sebelum jatuh tempo tanggal 10 bulan ini?",
      thinks: "Kalau lewat tanggal 10 apakah status langsung nonaktif sementara? Bagaimana cara ikut Program REHAB jika ada tunggakan, dan kapan aturan Denda Pelayanan RITL 45 hari berlaku?",
      does: "Mengecek Status Kepesertaan tiap tanggal 1 awal bulan, membayar iuran via Virtual Account (VA)/autodebet, dan mengunduh bukti bayar.",
      feels: "Khawatir status nonaktif sementara saat kondisi darurat, sangat lega jika ada tanda hijau besar 'STATUS KEPESERTAAN: AKTIF'.",
    },
    painPoints: [
      "Informasi tagihan iuran dan simulasi Program REHAB tersembunyi di sub-menu tingkat 3 yang sulit dicari.",
      "Bahasa regulasi yang rumit dan sering membuat peserta salah paham antara Tunggakan Iuran bulanan vs Denda Pelayanan (RITL 45 hari).",
      "Ukuran unduhan aset aplikasi terlalu berat yang menghabiskan kuota internet prabayar.",
    ],
    gainPoints: [
      "Kartu Status Kepesertaan 'AKTIF' dengan badge hijau besar langsung di beranda atas.",
      "Kalkulator iuran keluarga transparan, simulasi cicilan Program REHAB, dan tombol instan salin nomor Virtual Account (VA).",
      "Ukuran aset CSS dan gambar yang sangat ringan (*low-bandwidth optimized*).",
    ],
    designRequirements: [
      "Informasi status keaktifan harus memiliki visual hierarki tertinggi (*Hero Status Card*).",
      "Tombol 'Salin Nomor Pembayaran' dengan umpan balik visual instan (*Toast Confirmation*).",
      "Gunakan mikro-kopi ramah orang awam sesuai Panduan UX Writing BPJS Kesehatan.",
    ],
  },
];

// 10 Pilar Fondasi MobPersona BPJS Kesehatan
export const OPEN_UX_PILLARS = [
  {
    num: "01",
    folder: "01-thumbnail-track",
    name: "Cover & Version Tracking",
    desc: "Standarisasi cover dokumen Figma, status sprint, changelog, dan target rilis versi aplikasi mobile BPJS.",
    deliverable: "Cover template, tag status rilis (v1.0.0, Beta, Production), identitas pemilik modul.",
  },
  {
    num: "02",
    folder: "02-feature-list",
    name: "Feature List & Scoping",
    desc: "Matriks prioritas fitur mobile (P0 Wajib, P1 Penting, P2 Nice-to-have) untuk Mobile JKN & Faskes Companion.",
    deliverable: "Tabel cakupan 18 modul mobile, dependensi API bridging, estimasi bobot UX.",
  },
  {
    num: "03",
    folder: "03-branding",
    name: "Branding & Mobile Tokens",
    desc: "Palet warna korporat BPJS (#009b4d, #003366, #0078c8, #f59e0b) dan skala tipografi Open Sans & Plus Jakarta Sans.",
    deliverable: "Color tokens, typography scale mobile (Display, Title, Body, Caption), border radius.",
  },
  {
    num: "04",
    folder: "04-design-system",
    name: "Mobile Design System",
    desc: "Fondasi grid 8pt/4pt, safe-area insets (notch & dynamic island), elevation, dan ukuran target sentuh minimum 48x48dp.",
    deliverable: "Komponen mobile baku (App Bar, Bottom Nav, FAB, Card, Input, Bottom Sheet, Chip).",
  },
  {
    num: "05",
    folder: "05-iconography",
    name: "Mobile Iconography",
    desc: "Ikon mobile berbasis SVG dengan grid 24x24dp dan stroke 2px konsisten untuk layanan kesehatan dan administrasi.",
    deliverable: "Pustaka 60+ ikon SVG resmi (KIS, Poli, Faskes, Rujukan, I-Care, Antrean, Jadwal Dokter).",
  },
  {
    num: "06",
    folder: "06-user-empathy-mapping",
    name: "User Empathy Mapping",
    desc: "Pemetaan visual empat kuadran (Says, Thinks, Does, Feels) serta Pains & Gains dari peserta BPJS di faskes.",
    deliverable: "Matriks empati peserta lansia, pekerja urban, operator medis, dan peserta mandiri.",
  },
  {
    num: "07",
    folder: "07-user-personas",
    name: "MobPersona Archetypes",
    desc: "Profil persona berbasis riset lapangan nyata yang mewakili keragaman demografi dan literasi teknologi peserta JKN.",
    deliverable: "4 arketipe MobPersona terperinci dengan spesifikasi perangkat dan kebutuhan desain.",
  },
  {
    num: "08",
    folder: "08-user-flow-diagram",
    name: "Mobile User Flow Diagrams",
    desc: "Alur perjalanan pengguna (User Journey) dari pembukaan aplikasi, pengambilan antrean, hingga verifikasi poli faskes.",
    deliverable: "Diagram logika alir layar, percabangan keputusan status rujukan, penanganan galat jaringan.",
  },
  {
    num: "09",
    folder: "09-designs",
    name: "UX Wireframes & UI Screens",
    desc: "Rancangan antarmuka mobile dari sketsa low-fidelity hingga prototipe interaktif high-fidelity siap uji pengguna.",
    deliverable: "Mockup 35+ layar mobile responsif (iOS & Android) berbasis token CSS baku BPJS.",
  },
  {
    num: "10",
    folder: "10-store-branding",
    name: "Store Branding & Guidelines",
    desc: "Standarisasi aset visual Google Play Store & Apple App Store untuk peluncuran resmi aplikasi ekosistem BPJS.",
    deliverable: "App icon (512x512 adaptive), feature graphic (1024x500), tangkapan layar promosi dengan narasi manfaat.",
  },
];

function lerp(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function lerpColor(c1: [number, number, number], c2: [number, number, number], t: number): string {
  const r = lerp(c1[0], c2[0], t);
  const g = lerp(c1[1], c2[1], t);
  const b = lerp(c1[2], c2[2], t);
  return `rgb(${r}, ${g}, ${b})`;
}

// =============================================================================
export interface BpjsMobPersonaProps {
  defaultOpen?: boolean;
  standalone?: boolean;
}

export function BpjsMobPersona({
  defaultOpen = false,
  standalone = false,
}: BpjsMobPersonaProps = {}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [activeTab, setActiveTab] = useState<
    "medical-ui" | "personas" | "simulator" | "pillars" | "empathy" | "accessibility"
  >("medical-ui");
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("slamet");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Simulator & Medical App Controls
  const [simLargeFont, setSimLargeFont] = useState(false);
  const [contrastLevel, setContrastLevel] = useState<number>(100);
  const [simActiveScreen, setSimActiveScreen] = useState<"home" | "schedule" | "report" | "profile">("home");
  const [medicalViewMode, setMedicalViewMode] = useState<"phone" | "expanded">("phone");
  const [medicalActiveScreen, setMedicalActiveScreen] = useState<"home" | "schedule" | "report" | "profile">("home");

  // Dynamic phone bezel styling smoothly interpolating 100% (terang) -> 150% (gelap)
  const contrastDarkRatio = Math.max(0, Math.min(1, (contrastLevel - 100) / 50));
  const phoneScreenBg = lerpColor([248, 250, 252], [3, 7, 18], contrastDarkRatio);
  const phoneStatusBarColor =
    contrastDarkRatio < 0.45
      ? lerpColor([30, 41, 59], [0, 0, 0], contrastDarkRatio / 0.45)
      : lerpColor([226, 232, 240], [255, 255, 255], (contrastDarkRatio - 0.45) / 0.55);
  const phoneHomeBarBg = lerpColor([255, 255, 255], [15, 23, 42], contrastDarkRatio);
  const phoneHomePillColor =
    contrastDarkRatio < 0.45 ? "rgba(100, 116, 139, 0.4)" : "rgba(255, 255, 255, 0.4)";

  // Auto-open if defaultOpen is true or path is /mobpersona
  useEffect(() => {
    if (typeof window !== "undefined") {
      const isMobPersonaPath = window.location.pathname.includes("mobpersona");
      if (isMobPersonaPath || defaultOpen) {
        setIsOpen(true);
      }
    }
  }, [defaultOpen]);

  // Listen for programmatic event to open modal
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-bpjs-mobpersona-modal", handleOpen);
    return () => window.removeEventListener("open-bpjs-mobpersona-modal", handleOpen);
  }, []);

  // Intercept any click to '#mobpersona' so it opens this modal
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (target && target.getAttribute("href") === "#mobpersona") {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  // Keyboard Escape listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Selected persona object
  const currentPersona = MOB_PERSONAS.find((p) => p.id === selectedPersonaId) || MOB_PERSONAS[0];

  // Auto-sync simulator settings when persona changes
  useEffect(() => {
    if (selectedPersonaId === "slamet") {
      setSimLargeFont(true);
      setContrastLevel(135); // Preset Lansia: kontras optimal dalam rentang aman 100-150%
    } else {
      setSimLargeFont(false);
      setContrastLevel(100); // Standar normal
    }
  }, [selectedPersonaId]);

  // Filtered personas
  const filteredPersonas = MOB_PERSONAS.filter((p) => {
    const matchCategory = filterCategory === "all" || p.category === filterCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.device.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.occupation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleCopyPersona = (persona: MobPersona) => {
    navigator.clipboard.writeText(JSON.stringify(persona, null, 2));
    setCopiedId(persona.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <>
      {/* =======================================================================
          SECTION ON HOMEPAGE: MobPersona Spotlight Card
          ======================================================================= */}
      <section
        id="mobpersona"
        className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24"
        aria-label="MobPersona OpenUX Kit"
      >
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#003366] via-[#004080] to-[#002244] text-white p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,51,102,0.2)] border border-blue-400/20">
          {/* Background Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#009b4d]/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/15 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-300">
                <Sparkles size={14} className="text-[#009b4d]" />
                <span>Pembaruan: Integrasi UIUX Mobile JKN Persona & OpenUX Kit</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                UIUX Mobile JKN Persona — Desain Layanan Mobile JKN
              </h2>

              <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                Kerangka kerja antarmuka mobile berpusat pada pengguna yang mengadaptasi <strong className="text-emerald-300 font-bold">UIUX Mobile JKN Persona</strong> ke dalam ekosistem BPJS Kesehatan. Menghadirkan 4 layar faskes (Beranda 4 Layanan Medis, Jadwal Kalender Timeline Dokter, Laporan Vitals EKG 96 bpm, dan Kartu Kepesertaan JKN) yang terintegrasi dengan 4 arketipe persona dan standar WCAG 2.1 AA.
              </p>

              {/* Quick Metadata Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold flex items-center gap-1.5">
                  <Sparkles size={13} /> UIUX Mobile JKN Persona
                </span>
                <span className="px-3 py-1 rounded-lg bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-bold flex items-center gap-1.5">
                  <CheckCircle2 size={13} /> 4 Core MobPersonas
                </span>
                <span className="px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold flex items-center gap-1.5">
                  <ShieldCheck size={13} /> WCAG Mobile (48x48dp)
                </span>
              </div>
            </div>

            {/* Launch CTA Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("medical-ui");
                  setIsOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#009b4d] to-[#00803f] hover:brightness-110 text-white font-extrabold text-sm shadow-[0_10px_25px_rgba(0,155,77,0.4)] transition-all cursor-pointer group hover:scale-[1.02]"
              >
                <Sparkles size={18} />
                <span>Buka UIUX Mobile JKN Persona</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("personas");
                  setIsOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-all cursor-pointer"
              >
                <Users size={15} />
                <span>Arketipe Persona & Simulator</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          FULL-SCREEN INTERACTIVE MODAL DIALOG: MOBPERSONA EXPLORER
          ======================================================================= */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobpersona-dialog-title"
        >
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity cursor-pointer"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Modal Card Dialog Container */}
          <div className="relative w-full max-w-6xl max-h-[92vh] bg-white rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,51,102,0.35)] border border-slate-200 flex flex-col overflow-hidden z-10 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#003366] via-[#004080] to-[#003366] text-white border-b border-blue-900/30 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-emerald-300">
                  <Smartphone size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2
                      id="mobpersona-dialog-title"
                      className="text-lg sm:text-xl font-extrabold tracking-tight"
                    >
                      Mobile JKN UX Kit BPJS Kesehatan
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#009b4d] text-white text-[10px] font-black uppercase tracking-wider">
                      Resmi
                    </span>
                  </div>
                  <p className="text-xs text-blue-200/90 font-medium line-clamp-1">
                    Arsitektur Desain Mobile Berpusat pada Pengguna • Terintegrasi 100% Desain Baku BPJS Kesehatan
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/15 transition cursor-pointer"
                  aria-label="Tutup Dialog MobPersona"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Navigation Tabs Bar */}
            <div className="flex items-center justify-between px-6 py-2.5 bg-slate-50 border-b border-slate-200 shrink-0 overflow-x-auto gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveTab("medical-ui")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeTab === "medical-ui"
                    ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                    }`}
                >
                  <Sparkles size={14} className="text-emerald-300" />
                  <span>UIUX Mobile JKN Persona</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("personas")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeTab === "personas"
                    ? "bg-[#003366] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                    }`}
                >
                  <Users size={14} />
                  <span>4 Core MobPersonas</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("simulator")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeTab === "simulator"
                    ? "bg-[#003366] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                    }`}
                >
                  <Smartphone size={14} />
                  <span>Simulator Layar Smartphone</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("empathy")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeTab === "empathy"
                    ? "bg-[#003366] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                    }`}
                >
                  <HeartHandshake size={14} />
                  <span>Peta Empati Matriks</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("pillars")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeTab === "pillars"
                    ? "bg-[#003366] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                    }`}
                >
                  <Layers size={14} />
                  <span>10-Pilar OpenUX Kit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("accessibility")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeTab === "accessibility"
                    ? "bg-[#003366] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                    }`}
                >
                  <ShieldCheck size={14} />
                  <span>WCAG Mobile (48x48dp)</span>
                </button>
              </div>

              <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span className="w-2 h-2 rounded-full bg-[#009b4d]" />
                <span>Standar Baku Mobile JKN</span>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100/60 space-y-6">
              {/* TAB 0: UIUX MOBILE JKN PERSONA */}
              {activeTab === "medical-ui" && (
                <div className="space-y-6">
                  {/* Hero Showcase Header */}
                  <div className="p-6 rounded-3xl bg-gradient-to-r from-[#003366] via-[#004080] to-[#002244] text-white border border-blue-400/20 shadow-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-[#009b4d]/20 blur-[80px] pointer-events-none rounded-full" />
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-bold border border-white/20">
                          <Sparkles size={13} />
                          <span>Modul Desain Native Mobile JKN</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                          UIUX Mobile JKN Persona — Desain Layanan Mobile JKN
                        </h3>
                        <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                          Implementasi antarmuka digital Mobile JKN berpusat pada pengguna ke dalam ekosistem sistem desain web BPJS Kesehatan. Menghubungkan 4 layar utama (Beranda, Jadwal Kalender, Laporan Medis EKG, dan Profil Akun) dengan 4 arketipe persona pengguna dan kepatuhan WCAG 2.1 AA.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-bold flex items-center gap-1">
                            ✓ Beranda: 4 Layanan Medis
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-blue-500/20 border border-blue-400/30 text-blue-200 font-bold flex items-center gap-1">
                            ✓ Jadwal: Kalender & Timeline
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/30 text-rose-200 font-bold flex items-center gap-1">
                            ✓ Laporan: EKG 96 bpm & Vitals
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-200 font-bold flex items-center gap-1">
                            ✓ Akun: Status Aktif JKN
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setMedicalViewMode(medicalViewMode === "phone" ? "expanded" : "phone");
                          }}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#009b4d] hover:bg-[#00803f] text-white text-xs font-extrabold shadow-sm transition cursor-pointer"
                        >
                          {medicalViewMode === "phone" ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
                          <span>{medicalViewMode === "phone" ? "Tampilan Luas (Expanded)" : "Tampilan HP (Phone Mode)"}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Toolbar for Medical UI */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    {/* Persona Selector for Medical Context */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Users size={13} /> Pasien Aktif:
                      </span>
                      {MOB_PERSONAS.map((p) => {
                        const isSelected = p.id === selectedPersonaId;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setSelectedPersonaId(p.id)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${isSelected
                              ? "bg-[#003366] text-white shadow-xs"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                              }`}
                          >
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: isSelected ? "#009b4d" : "#94a3b8" }} />
                            <span>{p.name.split(" ")[0]}</span>
                            <span className="text-[10px] opacity-75">({p.categoryLabel.split(" ")[0]})</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Screen Navigation Quick Switcher */}
                    <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                      {[
                        { id: "home", label: "🏠 Beranda" },
                        { id: "schedule", label: "📅 Jadwal" },
                        { id: "report", label: "📊 Laporan" },
                        { id: "profile", label: "👤 Akun" },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMedicalActiveScreen(item.id as any)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${medicalActiveScreen === item.id
                            ? "bg-white text-[#003366] shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                            }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Body Presentation: Phone Mode vs Expanded Mode */}
                  {medicalViewMode === "phone" ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left: Component Breakdown & Features Description */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3.5">
                          <h4 className="font-extrabold text-[#003366] text-sm flex items-center gap-2">
                            <Activity size={16} className="text-[#009b4d]" />
                            <span>Komponen Utama Layanan Mobile JKN</span>
                          </h4>

                          <div className="space-y-2.5 text-xs">
                            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 space-y-1">
                              <span className="font-bold text-[#003366] block">1. Beranda (HomeView):</span>
                              <p className="text-slate-600">
                                Profil pasien aktif, pencarian instan faskes, 4 layanan (Dokter, Resep/Prolanis, Tes Lab, Vaksinasi JKN), serta banner layanan prioritas dan janji temu mendatang.
                              </p>
                            </div>

                            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                              <span className="font-bold text-[#00803f] block">2. Jadwal (ScheduleView):</span>
                              <p className="text-slate-600">
                                Kalender horizontal 7 hari interaktif, pemisah waktu garis putus-putus (*dashed line timeline*), dan kartu dokter dengan foto, spesialisasi, dan nomor antrean.
                              </p>
                            </div>

                            <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100 space-y-1">
                              <span className="font-bold text-sky-800 block">3. Laporan Medis (ReportView):</span>
                              <p className="text-slate-600">
                                Kartu pemantauan denyut jantung (*Heart Rate 96 bpm*) dengan gelombang EKG animasi, indikator golongan darah & berat badan, serta unduhan berkas lab.
                              </p>
                            </div>

                            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100 space-y-1">
                              <span className="font-bold text-amber-800 block">4. Akun & Profil (ProfileView):</span>
                              <p className="text-slate-600">
                                Kartu kepesertaan digital JKN aktif, faskes rujukan primer, pengaturan aksesibilitas, dan akses langsung ke Call Center BPJS 165.
                              </p>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span className="text-slate-500">Pasien Terpilih:</span>
                            <span className="font-bold text-[#003366]">{currentPersona.name}</span>
                          </div>
                        </div>

                        {/* Accessibility Controls Box */}
                        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                          <span className="text-xs font-bold text-slate-700 block">
                            Preferensi Aksesibilitas:
                          </span>
                          <div className="space-y-2.5 text-xs">
                            <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                              <span className="text-[11px] font-semibold text-slate-700">
                                🔍 Font Ekstra Besar (+130%)
                              </span>
                              <input
                                type="checkbox"
                                checked={simLargeFont}
                                onChange={(e) => setSimLargeFont(e.target.checked)}
                                className="rounded text-[#009b4d] accent-[#009b4d] w-4 h-4 cursor-pointer"
                              />
                            </label>

                            {/* Volume Bar Kontras Tinggi (Maks 150%) */}
                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                  <Contrast size={14} className={contrastLevel >= 125 ? "text-[#003366]" : "text-slate-500"} />
                                  <span className="text-[11px] font-bold text-slate-700">Volume Kontras Layar:</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold font-mono transition-colors ${
                                    contrastLevel >= 140
                                      ? "bg-[#003366] text-white"
                                      : contrastLevel >= 120
                                      ? "bg-[#009b4d] text-white"
                                      : "bg-slate-200 text-slate-700"
                                  }`}>
                                    {contrastLevel === 100
                                      ? "100% (Terang)"
                                      : contrastLevel === 150
                                      ? "150% (Gelap)"
                                      : `${contrastLevel}%`}
                                  </span>
                                  {contrastLevel !== 100 && (
                                    <button
                                      type="button"
                                      onClick={() => setContrastLevel(100)}
                                      className="text-[9px] px-1 py-0.5 rounded bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold transition cursor-pointer"
                                      title="Reset ke 100% terang normal"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </div>
                              </div>

                              {/* Interactive Volume Slider */}
                              <div className="space-y-1">
                                <input
                                  type="range"
                                  min="100"
                                  max="150"
                                  step="1"
                                  value={contrastLevel}
                                  onChange={(e) => setContrastLevel(Number(e.target.value))}
                                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#009b4d] transition-all"
                                  aria-label="Volume Bar Kontras Layar"
                                />
                                <div className="flex justify-between text-[9px] text-slate-400 font-medium">
                                  <button
                                    type="button"
                                    onClick={() => setContrastLevel(100)}
                                    className={`hover:text-[#003366] transition cursor-pointer ${contrastLevel === 100 ? "text-[#009b4d] font-bold" : ""}`}
                                  >
                                    100% (Terang)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setContrastLevel(125)}
                                    className={`hover:text-[#003366] transition cursor-pointer ${contrastLevel === 125 ? "text-[#003366] font-bold" : ""}`}
                                  >
                                    125% (Sedang)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setContrastLevel(150)}
                                    className={`hover:text-[#003366] transition cursor-pointer ${contrastLevel === 150 ? "text-[#009b4d] font-bold" : ""}`}
                                  >
                                    150% (Gelap)
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Interactive Phone Bezel Frame with MedicalAppScreen */}
                      <div className="lg:col-span-7 flex justify-center">
                        <div className="relative w-[340px] h-[690px] bg-slate-900 rounded-[50px] p-3.5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.5)] border-4 border-slate-800">
                          {/* Hardware buttons */}
                          <div className="absolute -left-5 top-28 w-1 h-12 bg-slate-700 rounded-l-md" />
                          <div className="absolute -left-5 top-44 w-1 h-12 bg-slate-700 rounded-l-md" />
                          <div className="absolute -right-5 top-32 w-1 h-16 bg-slate-700 rounded-r-md" />

                          {/* Screen Container */}
                          <div
                            className="w-full h-full rounded-[42px] overflow-hidden flex flex-col relative transition-colors duration-150"
                            style={{ backgroundColor: phoneScreenBg }}
                          >
                            {/* Dynamic Island */}
                            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-900 rounded-full z-40 flex items-center justify-center">
                              <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
                              <div className="w-2 h-2 rounded-full bg-emerald-900/40" />
                            </div>

                            {/* Status Bar */}
                            <div
                              className="pt-2 px-6 pb-1.5 flex items-center justify-between text-[10px] font-bold z-30 shrink-0 bg-transparent transition-colors duration-150"
                              style={{ color: phoneStatusBarColor }}
                            >
                              <span>09:41</span>
                              <div className="flex items-center gap-1">
                                <Wifi size={11} />
                                <span>5G</span>
                                <BatteryMedium size={13} />
                              </div>
                            </div>

                            {/* Actual Medical App Screen */}
                            <div className="flex-1 overflow-hidden relative">
                              <MedicalAppScreen
                                currentPersona={currentPersona}
                                largeFont={simLargeFont}
                                contrastLevel={contrastLevel}
                                initialScreen={medicalActiveScreen}
                                onScreenChange={setMedicalActiveScreen}
                                embeddedMode={true}
                              />
                            </div>

                            {/* Home Indicator bar */}
                            <div
                              className="py-1 flex justify-center shrink-0 transition-colors duration-150"
                              style={{ backgroundColor: phoneHomeBarBg }}
                            >
                              <div
                                className="w-24 h-1 rounded-full transition-colors duration-150"
                                style={{ backgroundColor: phoneHomePillColor }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Expanded Dashboard Mode */
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
                        <div className="flex items-center justify-between border-b pb-3">
                          <h4 className="font-extrabold text-sm text-[#003366] flex items-center gap-2">
                            <span>📱 Layar 1 & 2: Beranda & Jadwal Janji Temu</span>
                          </h4>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-[#009b4d] font-bold border border-emerald-200">
                            Home & Schedule View
                          </span>
                        </div>
                        <div
                          className="h-[620px] rounded-2xl overflow-hidden border border-slate-200 transition-colors duration-150"
                          style={{ backgroundColor: phoneScreenBg }}
                        >
                          <MedicalAppScreen
                            currentPersona={currentPersona}
                            largeFont={simLargeFont}
                            contrastLevel={contrastLevel}
                            initialScreen="home"
                            embeddedMode={false}
                          />
                        </div>
                      </div>

                      <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
                        <div className="flex items-center justify-between border-b pb-3">
                          <h4 className="font-extrabold text-sm text-[#003366] flex items-center gap-2">
                            <span>📊 Layar 3 & 4: Laporan Vitals & Akun Peserta</span>
                          </h4>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-[#003366] font-bold border border-blue-200">
                            Report & Account View
                          </span>
                        </div>
                        <div
                          className="h-[620px] rounded-2xl overflow-hidden border border-slate-200 transition-colors duration-150"
                          style={{ backgroundColor: phoneScreenBg }}
                        >
                          <MedicalAppScreen
                            currentPersona={currentPersona}
                            largeFont={simLargeFont}
                            contrastLevel={contrastLevel}
                            initialScreen="report"
                            embeddedMode={false}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 1: 4 CORE MOBPERSONAS */}
              {activeTab === "personas" && (
                <div className="space-y-6">
                  {/* Filter & Search Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Filter size={13} /> Filter:
                      </span>
                      {[
                        { id: "all", label: "Semua Kategori" },
                        { id: "lansia", label: "Lansia & Aksesibilitas" },
                        { id: "urban", label: "Pekerja Urban" },
                        { id: "klinis", label: "Operator Klinis" },
                        { id: "mandiri", label: "Mandiri PBPU" },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFilterCategory(item.id)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${filterCategory === item.id
                            ? "bg-[#009b4d] text-white shadow-xs"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="search"
                        placeholder="Cari persona, perangkat..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#009b4d] bg-slate-50"
                      />
                    </div>
                  </div>

                  {/* Persona Selector Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredPersonas.map((persona) => {
                      const isSelected = persona.id === selectedPersonaId;
                      return (
                        <button
                          key={persona.id}
                          type="button"
                          onClick={() => setSelectedPersonaId(persona.id)}
                          className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between h-full relative ${isSelected
                            ? "bg-white border-[#009b4d] ring-2 ring-[#009b4d]/20 shadow-md"
                            : "bg-white hover:bg-slate-50 border-slate-200 shadow-xs"
                            }`}
                        >
                          {isSelected && (
                            <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-[#009b4d]" />
                          )}

                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${persona.avatarColor} text-white font-extrabold flex items-center justify-center text-sm shadow-xs`}
                              >
                                {persona.initials}
                              </div>
                              <div>
                                <h3 className="font-extrabold text-slate-900 text-sm">
                                  {persona.name}
                                </h3>
                                <p className="text-[11px] text-slate-500 font-medium">
                                  {persona.age} th • {persona.occupation}
                                </p>
                              </div>
                            </div>

                            <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold border border-slate-200">
                              {persona.categoryLabel}
                            </span>

                            <p className="text-xs text-slate-600 line-clamp-2 italic">
                              "{persona.quote}"
                            </p>
                          </div>

                          <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                            <span className="font-mono text-[10px]">{persona.device.model}</span>
                            <span className="text-[#009b4d] font-bold">
                              {isSelected ? "Aktif" : "Pilih"} →
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Detailed Selected Persona Profile Inspector */}
                  <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-6">
                    {/* Header Banner */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${currentPersona.avatarColor} text-white font-black text-2xl flex items-center justify-center shadow-md`}
                        >
                          {currentPersona.initials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-xl font-extrabold text-[#003366]">
                              {currentPersona.name}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-xs font-bold">
                              {currentPersona.role}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {currentPersona.age} Tahun • {currentPersona.occupation} • {currentPersona.location}
                          </p>
                          <p className="text-xs font-semibold text-slate-700 mt-1">
                            Status: <span className="text-[#003366]">{currentPersona.membershipType}</span> • Profil:{" "}
                            <span className="text-slate-600">{currentPersona.healthProfile}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyPersona(currentPersona)}
                          className="px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                        >
                          {copiedId === currentPersona.id ? <Check size={13} className="text-[#009b4d]" /> : <Copy size={13} />}
                          <span>{copiedId === currentPersona.id ? "JSON Tersalin!" : "Salin Data Persona"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setActiveTab("simulator")}
                          className="px-3.5 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                        >
                          <Smartphone size={13} />
                          <span>Uji di Simulator HP</span>
                        </button>
                      </div>
                    </div>

                    {/* Persona Quote Block */}
                    <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-blue-50/50 border border-emerald-100 text-sm font-medium text-slate-800 italic flex items-start gap-3">
                      <span className="text-2xl text-[#009b4d] font-serif leading-none">“</span>
                      <p className="flex-1">{currentPersona.quote}</p>
                    </div>

                    {/* 3-Column Detailed Information */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Column 1: Mobile Device & Network Context */}
                      <div className="space-y-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                          <Smartphone size={14} className="text-[#003366]" />
                          <span>Karakteristik Perangkat (Hardware)</span>
                        </h4>

                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between py-1 border-b border-slate-200">
                            <span className="text-slate-500">Model Ponsel:</span>
                            <span className="font-bold text-slate-800">{currentPersona.device.model}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-200">
                            <span className="text-slate-500">Sistem Operasi:</span>
                            <span className="font-semibold text-slate-800">{currentPersona.device.os}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-200">
                            <span className="text-slate-500">Dimensi Layar:</span>
                            <span className="font-semibold text-slate-800">{currentPersona.device.screenSize}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-200">
                            <span className="text-slate-500">Skala Font HP:</span>
                            <span className="font-bold text-[#009b4d]">{currentPersona.device.fontScale}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-200">
                            <span className="text-slate-500">Kondisi Jaringan:</span>
                            <span className="font-semibold text-slate-800">{currentPersona.device.connectivity}</span>
                          </div>
                          <div className="flex justify-between py-1">
                            <span className="text-slate-500">Postur Penggunaan:</span>
                            <span className="font-semibold text-slate-800">{currentPersona.device.usagePosture}</span>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Pains & Gains */}
                      <div className="space-y-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                          <Activity size={14} className="text-[#0078c8]" />
                          <span>Hambatan & Manfaat (Pains & Gains)</span>
                        </h4>

                        <div className="space-y-3">
                          <div>
                            <span className="text-[11px] font-bold text-red-600 block mb-1">
                              ⚠️ Hambatan Utama (Pains):
                            </span>
                            <ul className="space-y-1 text-xs text-slate-700">
                              {currentPersona.painPoints.map((pain, idx) => (
                                <li key={idx} className="flex items-start gap-1.5">
                                  <span className="text-red-500 font-bold">•</span>
                                  <span>{pain}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-2 border-t border-slate-200">
                            <span className="text-[11px] font-bold text-[#009b4d] block mb-1">
                              ✅ Manfaat yang Diharapkan (Gains):
                            </span>
                            <ul className="space-y-1 text-xs text-slate-700">
                              {currentPersona.gainPoints.map((gain, idx) => (
                                <li key={idx} className="flex items-start gap-1.5">
                                  <span className="text-[#009b4d] font-bold">✓</span>
                                  <span>{gain}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Column 3: Implikasi Desain BPJS */}
                      <div className="space-y-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                          <ShieldCheck size={14} className="text-[#009b4d]" />
                          <span>Implikasi Desain BPJS Kesehatan</span>
                        </h4>

                        <div className="space-y-2">
                          {currentPersona.designRequirements.map((req, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 flex items-start gap-2 shadow-xs"
                            >
                              <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#009b4d] font-bold flex items-center justify-center shrink-0 text-[10px]">
                                {idx + 1}
                              </span>
                              <span>{req}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Empathy Map Snapshot */}
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                        <HeartHandshake size={14} className="text-[#009b4d]" />
                        <span>Peta Empati 4-Kuadran ({currentPersona.name})</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs space-y-1">
                          <span className="font-extrabold text-[#003366] block">💬 SAYS (Mengatakan):</span>
                          <p className="text-slate-700 leading-relaxed italic">"{currentPersona.empathy.says}"</p>
                        </div>
                        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs space-y-1">
                          <span className="font-extrabold text-[#00803f] block">🧠 THINKS (Memikirkan):</span>
                          <p className="text-slate-700 leading-relaxed italic">"{currentPersona.empathy.thinks}"</p>
                        </div>
                        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100 text-xs space-y-1">
                          <span className="font-extrabold text-amber-800 block">🏃 DOES (Melakukan):</span>
                          <p className="text-slate-700 leading-relaxed">{currentPersona.empathy.does}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-100 text-xs space-y-1">
                          <span className="font-extrabold text-purple-800 block">❤️ FEELS (Merasakan):</span>
                          <p className="text-slate-700 leading-relaxed">{currentPersona.empathy.feels}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: INTERACTIVE SMARTPHONE SIMULATOR */}
              {activeTab === "simulator" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Simulator Controls & Persona Switcher */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
                      <h3 className="font-extrabold text-[#003366] text-base flex items-center gap-2">
                        <Sliders size={16} className="text-[#009b4d]" />
                        <span>Kontrol Interaktif Simulator HP</span>
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        Uji adaptasi antarmuka Mobile JKN BPJS Kesehatan saat digunakan oleh berbagai profil pengguna dan preferensi aksesibilitas perangkat.
                      </p>

                      {/* Persona Select */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">Pilih Subjek Persona:</label>
                        <select
                          value={selectedPersonaId}
                          onChange={(e) => setSelectedPersonaId(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white focus:outline-none focus:border-[#009b4d]"
                        >
                          {MOB_PERSONAS.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} ({p.role})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Screen Navigation within Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">Layar Aplikasi Medical JKN:</label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {[
                            { id: "home", label: "🏠 Beranda" },
                            { id: "schedule", label: "📅 Jadwal" },
                            { id: "report", label: "📊 Laporan" },
                            { id: "profile", label: "👤 Akun" },
                          ].map((tab) => (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setSimActiveScreen(tab.id as any)}
                              className={`py-2 px-1 text-center rounded-xl text-xs font-bold transition cursor-pointer ${simActiveScreen === tab.id
                                ? "bg-[#009b4d] text-white shadow-xs"
                                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Accessibility Toggles */}
                      <div className="pt-3 border-t border-slate-200 space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                          Fitur Aksesibilitas Sistem:
                        </span>

                        <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                          <span className="text-xs font-semibold text-slate-700">
                            🔍 Skala Font Ekstra Besar (+130%)
                          </span>
                          <input
                            type="checkbox"
                            checked={simLargeFont}
                            onChange={(e) => setSimLargeFont(e.target.checked)}
                            className="w-4 h-4 text-[#009b4d] rounded accent-[#009b4d]"
                          />
                        </label>

                        {/* Volume Bar Kontras Tinggi (Maks 150%) */}
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <Contrast size={14} className={contrastLevel >= 125 ? "text-[#003366]" : "text-slate-500"} />
                              <span className="text-xs font-bold text-slate-700">Volume Kontras Layar:</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold font-mono transition-colors ${
                                contrastLevel >= 140
                                  ? "bg-[#003366] text-white"
                                  : contrastLevel >= 120
                                  ? "bg-[#009b4d] text-white"
                                  : "bg-slate-200 text-slate-700"
                              }`}>
                                {contrastLevel === 100
                                  ? "100% (Terang)"
                                  : contrastLevel === 150
                                  ? "150% (Gelap)"
                                  : `${contrastLevel}%`}
                              </span>
                              {contrastLevel !== 100 && (
                                <button
                                  type="button"
                                  onClick={() => setContrastLevel(100)}
                                  className="text-[9px] px-1.5 py-0.5 rounded bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold transition cursor-pointer"
                                  title="Reset ke 100% terang normal"
                                >
                                  Reset
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Interactive Volume Slider */}
                          <div className="space-y-1">
                            <input
                              type="range"
                              min="100"
                              max="150"
                              step="1"
                              value={contrastLevel}
                              onChange={(e) => setContrastLevel(Number(e.target.value))}
                              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#009b4d] transition-all"
                              aria-label="Volume Bar Kontras Layar"
                            />
                            <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                              <button
                                type="button"
                                onClick={() => setContrastLevel(100)}
                                className={`hover:text-[#003366] transition cursor-pointer ${contrastLevel === 100 ? "text-[#009b4d] font-bold" : ""}`}
                              >
                                100% (Terang)
                              </button>
                              <button
                                type="button"
                                onClick={() => setContrastLevel(125)}
                                className={`hover:text-[#003366] transition cursor-pointer ${contrastLevel === 125 ? "text-[#003366] font-bold" : ""}`}
                              >
                                125% (Sedang)
                              </button>
                              <button
                                type="button"
                                onClick={() => setContrastLevel(150)}
                                className={`hover:text-[#003366] transition cursor-pointer ${contrastLevel === 150 ? "text-[#009b4d] font-bold" : ""}`}
                              >
                                150% (Gelap)
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Persona Active Summary */}
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1">
                        <span className="font-bold text-[#00803f] block">
                          Persona Aktif: {currentPersona.name}
                        </span>
                        <p className="text-slate-600 text-[11px]">
                          Device: <strong>{currentPersona.device.model}</strong> • {currentPersona.device.screenSize}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Interactive Phone Device Frame */}
                  <div className="lg:col-span-7 flex justify-center">
                    <div className="relative w-[340px] h-[690px] bg-slate-900 rounded-[50px] p-3.5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.5)] border-4 border-slate-800">
                      {/* Physical Phone Buttons */}
                      <div className="absolute -left-5 top-28 w-1 h-12 bg-slate-700 rounded-l-md" />
                      <div className="absolute -left-5 top-44 w-1 h-12 bg-slate-700 rounded-l-md" />
                      <div className="absolute -right-5 top-32 w-1 h-16 bg-slate-700 rounded-r-md" />

                      {/* Screen Glass */}
                      <div
                        className="w-full h-full rounded-[42px] overflow-hidden flex flex-col relative transition-colors duration-150"
                        style={{ backgroundColor: phoneScreenBg }}
                      >
                        {/* Dynamic Island / Notch */}
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-900 rounded-full z-40 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
                          <div className="w-2 h-2 rounded-full bg-emerald-900/40" />
                        </div>

                        {/* Top Mobile Status Bar */}
                        <div
                          className="pt-2 px-6 pb-1.5 flex items-center justify-between text-[10px] font-bold z-30 shrink-0 bg-transparent transition-colors duration-150"
                          style={{ color: phoneStatusBarColor }}
                        >
                          <span>09:41</span>
                          <div className="flex items-center gap-1.5 text-[10px]">
                            <Wifi size={11} />
                            <span>5G</span>
                            <BatteryMedium size={13} />
                          </div>
                        </div>

                        {/* Actual Medical App Screen */}
                        <div className="flex-1 overflow-hidden relative">
                          <MedicalAppScreen
                            currentPersona={currentPersona}
                            largeFont={simLargeFont}
                            contrastLevel={contrastLevel}
                            initialScreen={simActiveScreen}
                            onScreenChange={(s) => setSimActiveScreen(s)}
                            embeddedMode={true}
                          />
                        </div>

                        {/* Mobile Home Indicator Bar */}
                        <div
                          className="py-1 flex justify-center shrink-0 transition-colors duration-150"
                          style={{ backgroundColor: phoneHomeBarBg }}
                        >
                          <div
                            className="w-24 h-1 rounded-full transition-colors duration-150"
                            style={{ backgroundColor: phoneHomePillColor }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: 10-PILLAR OPENUX KIT ARCHITECTURE */}
              {activeTab === "pillars" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <h3 className="font-extrabold text-[#003366] text-base">
                      Arsitektur 10-Pilar MobPersona BPJS Kesehatan
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Struktur fondasi full-stack UX/UI mobile terpadu yang diterapkan pada seluruh lini aplikasi mobile BPJS Kesehatan.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {OPEN_UX_PILLARS.map((pillar) => (
                      <div
                        key={pillar.num}
                        className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5 hover:border-emerald-300 transition"
                      >
                        <div className="flex items-center justify-between">
                          <span className="w-8 h-8 rounded-xl bg-emerald-50 text-[#009b4d] font-black text-xs flex items-center justify-center border border-emerald-200">
                            {pillar.num}
                          </span>
                          <code className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-[#003366] font-bold border border-slate-200">
                            {pillar.folder}
                          </code>
                        </div>

                        <h4 className="font-extrabold text-slate-900 text-sm">
                          {pillar.name}
                        </h4>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {pillar.desc}
                        </p>

                        <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                          <strong className="text-slate-700">Deliverable BPJS:</strong> {pillar.deliverable}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: EMPATHY MAP MATRIX */}
              {activeTab === "empathy" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <h3 className="font-extrabold text-[#003366] text-base">
                      Matriks Empati Komparatif (Says, Thinks, Does, Feels)
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Membandingkan empat kuadran empati peserta lintas demografi untuk memastikan desain mobile inklusif.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#003366] text-white">
                            <th className="p-3.5 font-bold">Persona</th>
                            <th className="p-3.5 font-bold">💬 SAYS (Kata-kata)</th>
                            <th className="p-3.5 font-bold">🧠 THINKS (Pikiran)</th>
                            <th className="p-3.5 font-bold">🏃 DOES (Tindakan)</th>
                            <th className="p-3.5 font-bold">❤️ FEELS (Perasaan)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {MOB_PERSONAS.map((p) => (
                            <tr key={p.id} className="hover:bg-slate-50 transition">
                              <td className="p-3.5 font-bold align-top">
                                <div className="text-slate-900">{p.name}</div>
                                <span className="text-[10px] text-slate-500 font-medium block">
                                  {p.role}
                                </span>
                              </td>
                              <td className="p-3.5 text-slate-700 italic align-top">
                                "{p.empathy.says}"
                              </td>
                              <td className="p-3.5 text-slate-700 italic align-top">
                                "{p.empathy.thinks}"
                              </td>
                              <td className="p-3.5 text-slate-700 align-top">
                                {p.empathy.does}
                              </td>
                              <td className="p-3.5 text-slate-700 align-top">
                                {p.empathy.feels}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: ACCESSIBILITY WCAG MOBILE */}
              {activeTab === "accessibility" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <h3 className="font-extrabold text-[#003366] text-base">
                      Pedoman Aksesibilitas Mobile BPJS (WCAG 2.1 AA & OpenUX Kit)
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Standar teknis untuk memastikan aplikasi mobile ramah disabilitas, lansia, dan kondisi pencahayaan luar ruangan.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: "1. Target Sentuh Minimum 48 x 48 dp (WCAG 2.5.5 / 2.5.8)",
                        desc: "Semua elemen interaktif tombol dan tautan memiliki area sentuh minimum 48x48dp dengan jarak pemisah minimal 8dp guna mencegah salah pencet (*fat-finger error*).",
                        status: "Wajib (Level AA)",
                      },
                      {
                        title: "2. Skalabilitas Font Dinamis (Dynamic Type Support)",
                        desc: "Teks antarmuka mendukung pembesaran hingga 200% tanpa terjadi teks terpotong (*clipping*), tumpang-tindih (*overlap*), atau hilangnya fungsionalitas tombol.",
                        status: "Wajib (Level AA)",
                      },
                      {
                        title: "3. Rasio Kontras Warna Minimum 4.5:1 (WCAG 1.4.3)",
                        desc: "Teks informasi penting (nomor antrean, status rujukan, nama faskes) memiliki kontras minimum 4.5:1 terhadap warna latar belakang agar terbaca di bawah terik matahari.",
                        status: "Wajib (Level AA)",
                      },
                      {
                        title: "4. Kompatibilitas Pembaca Layar (TalkBack & VoiceOver)",
                        desc: "Setiap ikon dan gambar memiliki atribut `accessibilityLabel` atau teks alternatif informatif agar pengguna tunanetra dapat menavigasi aplikasi dengan lancar.",
                        status: "Wajib (Level AA)",
                      },
                      {
                        title: "5. Zona Jangkauan Jempol (One-Handed Thumb Reachability)",
                        desc: "Tombol aksi konfirmasi primer diletakkan pada 40% area bawah layar (*Bottom Action Bar*) agar mudah dioperasikan dengan satu tangan saat berjalan.",
                        status: "Rekomendasi Utama",
                      },
                      {
                        title: "6. Umpan Balik Haptik & Audio Multi-Modal",
                        desc: "Pemberitahuan perubahan nomor antrean disertai getaran haptik (*tactile feedback*) dan suara pengumuman agar ramah untuk pasien lanjut usia.",
                        status: "Rekomendasi Utama",
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-slate-900 text-xs">
                            {item.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-[10px] font-bold">
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Info size={14} className="text-[#009b4d]" />
                <span>
                  Sesuai Pedoman Desain Resmi & Standar Aksesibilitas Aplikasi Mobile BPJS Kesehatan 2026.
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition cursor-pointer"
                >
                  Tutup Dialog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
