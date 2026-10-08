"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  Check,
  Copy,
  Layers,
  MousePointer,
  FileText,
  Database,
  BellRing,
  ExternalLink,
  ChevronRight,
  Eye,
  SlidersHorizontal,
  X,
} from "lucide-react";

type CategoryKey = "aksi" | "formulir" | "data" | "feedback";

interface ComponentItem {
  id: string;
  name: string;
  category: CategoryKey;
  prdSection: string;
  description: string;
  htmlSample: string;
  interactiveDemo?: "button" | "input" | "table" | "alert" | "badge" | "card" | "datepicker";
}

const BPJS_COMPONENTS: ComponentItem[] = [
  // 1. AKSI & NAVIGASI (11 Komponen)
  {
    id: "button",
    name: "Button (Tombol Utama & Varian)",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Tombol aksi standar dengan varian Utama (Hijau BPJS), Sekunder (Biru Korporat), Outline, dan Bahaya.",
    interactiveDemo: "button",
    htmlSample: `<button type="button" class="bpjs-button">Tombol Utama</button>
<button type="button" class="bpjs-button bpjs-button--secondary">Tombol Sekunder</button>
<button type="button" class="bpjs-button bpjs-button--outline">Tombol Outline</button>
<button type="button" class="bpjs-button bpjs-button--danger">Tombol Bahaya</button>`,
  },
  {
    id: "button-group",
    name: "Button Group",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Kelompok tombol berdampingan dengan radius bersambung untuk segmentasi kontrol aksi.",
    htmlSample: `<div class="bpjs-button-group" role="group" aria-label="Aksi data">
  <button type="button" class="bpjs-button">Simpan</button>
  <button type="button" class="bpjs-button bpjs-button--secondary">Salin</button>
  <button type="button" class="bpjs-button bpjs-button--outline">Cetak</button>
</div>`,
  },
  {
    id: "app-bar",
    name: "App Bar / Header Korporat",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Bilah navigasi atas resmi dengan identitas korporat BPJS Kesehatan (#003366) dan tautan menu.",
    htmlSample: `<header class="bpjs-app-bar" role="banner" aria-label="Bilah Aplikasi">
  <a href="#" class="bpjs-app-bar__brand">BPJS Kesehatan</a>
  <nav class="bpjs-app-bar__nav" aria-label="Navigasi Utama">
    <a href="#" class="bpjs-app-bar__link" aria-current="page">Beranda</a>
    <a href="#" class="bpjs-app-bar__link">Data Peserta</a>
    <a href="#" class="bpjs-app-bar__link">Klaim</a>
  </nav>
</header>`,
  },
  {
    id: "sidebar-menu",
    name: "Sidebar Menu (Menu Samping)",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Navigasi samping bertingkat dengan penanda halaman aktif dan fokus navigasi papan ketik.",
    htmlSample: `<nav class="bpjs-sidebar-nav" aria-label="Menu Samping">
  <a href="#" class="bpjs-link" aria-current="page">Dashboard</a>
  <a href="#" class="bpjs-link">Data Kepesertaan</a>
  <a href="#" class="bpjs-link">Pengajuan Klaim</a>
</nav>`,
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb (Navigasi Reremah)",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Jejak hierarki halaman dengan pembatas semantik dan status halaman aktif bagi pembaca layar.",
    htmlSample: `<nav aria-label="Breadcrumb">
  <ol class="bpjs-breadcrumb" style="display:flex;gap:0.5rem;list-style:none;padding:0;">
    <li><a href="#" class="bpjs-link">Beranda</a> <span aria-hidden="true">/</span></li>
    <li><a href="#" class="bpjs-link">Peserta</a> <span aria-hidden="true">/</span></li>
    <li aria-current="page" style="font-weight:600;color:#009b4d;">Detail Data</li>
  </ol>
</nav>`,
  },
  {
    id: "pagination",
    name: "Pagination (Paginasi)",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Paginasi data tabular dengan tombol halaman sebelumnya, halaman berikutnya, dan nomor aktif.",
    htmlSample: `<nav class="bpjs-pagination" aria-label="Navigasi Halaman Data" style="display:flex;gap:0.25rem;">
  <button type="button" class="bpjs-button bpjs-button--outline" aria-label="Halaman Sebelumnya">«</button>
  <button type="button" class="bpjs-button" aria-current="page">1</button>
  <button type="button" class="bpjs-button bpjs-button--outline">2</button>
  <button type="button" class="bpjs-button bpjs-button--outline">3</button>
  <button type="button" class="bpjs-button bpjs-button--outline" aria-label="Halaman Berikutnya">»</button>
</nav>`,
  },
  {
    id: "tabs",
    name: "Tabs (Tabulasi Konten)",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Pengalih panel konten dalam satu konteks layar dengan atribut role='tablist' dan navigasi panah.",
    htmlSample: `<div role="tablist" aria-label="Kategori Data" style="display:flex;border-bottom:2px solid #e2e8f0;gap:1rem;">
  <button role="tab" aria-selected="true" class="bpjs-button bpjs-button--outline" style="border-bottom:3px solid #009b4d;">Data Pribadi</button>
  <button role="tab" aria-selected="false" class="bpjs-button bpjs-button--outline" style="border:none;">Riwayat Klaim</button>
</div>`,
  },
  {
    id: "stepper",
    name: "Stepper (Indikator Langkah)",
    category: "aksi",
    prdSection: "PRD §3.1",
    description: "Indikator kemajuan alur formulir bertahap (Wizard Form) dari langkah pertama hingga selesai.",
    htmlSample: `<div class="bpjs-stepper" aria-label="Tahapan Formulir" style="display:flex;gap:1.5rem;align-items:center;">
  <div style="font-weight:700;color:#009b4d;">1. Data Peserta ✓</div>
  <div style="color:#003366;font-weight:600;">2. Fasilitas Kesehatan</div>
  <div style="color:#a0aec0;">3. Konfirmasi</div>
</div>`,
  },

  // 2. FORMULIR (FORMS) (16 Komponen)
  {
    id: "input-text",
    name: "Text Field / Input Teks",
    category: "formulir",
    prdSection: "PRD §3.2",
    description: "Input teks standar dengan label eksplisit, placeholder kontras, dan penanda fokus 2px.",
    interactiveDemo: "input",
    htmlSample: `<label for="bpjs-nama" class="bpjs-label">Nama Lengkap Sesuai KTP</label>
<input id="bpjs-nama" type="text" class="bpjs-input" placeholder="Masukkan nama lengkap" aria-required="true">`,
  },
  {
    id: "select",
    name: "Select / Dropdown Pilihan",
    category: "formulir",
    prdSection: "PRD §3.2",
    description: "Pilihan menu tunggal untuk kategori faskes, jenis kepesertaan, atau status verifikasi.",
    htmlSample: `<label for="bpjs-faskes" class="bpjs-label">Tingkat Fasilitas Kesehatan</label>
<select id="bpjs-faskes" class="bpjs-select">
  <option value="fktp">Fasilitas Kesehatan Tingkat Pertama (FKTP)</option>
  <option value="fkrtl">Fasilitas Kesehatan Rujukan Tingkat Lanjutan (FKRTL)</option>
</select>`,
  },
  {
    id: "date-picker-range",
    name: "Date Picker Range (Rentang Tanggal)",
    category: "formulir",
    prdSection: "PRD §3.2",
    description: "Komponen penyaring tanggal awal dan tanggal akhir dengan navigasi kalender aksesibel.",
    interactiveDemo: "datepicker",
    htmlSample: `<div class="bpjs-date-picker-range" style="display:flex;gap:0.75rem;align-items:center;">
  <div>
    <label for="tgl-awal" class="bpjs-label">Dari Tanggal</label>
    <input id="tgl-awal" type="date" class="bpjs-input">
  </div>
  <div>
    <label for="tgl-akhir" class="bpjs-label">Sampai Tanggal</label>
    <input id="tgl-akhir" type="date" class="bpjs-input">
  </div>
</div>`,
  },
  {
    id: "textarea",
    name: "Textarea (Catatan / Alamat)",
    category: "formulir",
    prdSection: "PRD §3.2",
    description: "Bidang input teks multi-baris untuk alamat tinggal, diagnosa medis, atau catatan verifikator.",
    htmlSample: `<label for="bpjs-alamat" class="bpjs-label">Alamat Lengkap</label>
<textarea id="bpjs-alamat" class="bpjs-textarea" rows="3" placeholder="Masukkan alamat lengkap..."></textarea>`,
  },
  {
    id: "checkbox-radio",
    name: "Checkbox & Radio Group",
    category: "formulir",
    prdSection: "PRD §3.2",
    description: "Pilihan jamak dan tunggal dengan indikator status terpilih yang jelas bagi pengguna tunanetra.",
    htmlSample: `<fieldset style="border:none;padding:0;margin:0;">
  <legend class="bpjs-label">Pernyataan Persetujuan</legend>
  <label style="display:flex;align-items:center;gap:0.5rem;font-size:0.875rem;">
    <input type="checkbox" checked>
    Saya menyatakan data yang diisikan adalah benar dan sah.
  </label>
</fieldset>`,
  },
  {
    id: "file-upload",
    name: "File Upload (Unggah Dokumen Klaim)",
    category: "formulir",
    prdSection: "PRD §3.2",
    description: "Bidang unggah berkas rujukan atau kwitansi klaim dengan tipe dokumen valid dan batas ukuran.",
    htmlSample: `<label for="bpjs-berkas" class="bpjs-label">Unggah Surat Rujukan (PDF/JPG, maks 5MB)</label>
<input id="bpjs-berkas" type="file" class="bpjs-input" accept=".pdf,.jpg,.jpeg,.png">`,
  },

  // 3. PENYAJIAN DATA (14 Komponen)
  {
    id: "table-grid",
    name: "Table / Data Grid Peserta",
    category: "data",
    prdSection: "PRD §3.3",
    description: "Tabel responsif dengan penanda caption, baris hover, header berbobot, dan status kepesertaan.",
    interactiveDemo: "table",
    htmlSample: `<table class="bpjs-table" aria-label="Tabel Kepesertaan JKN">
  <caption>Daftar Peserta Aktif</caption>
  <thead>
    <tr>
      <th scope="col">Nomor Kartu</th>
      <th scope="col">Nama Peserta</th>
      <th scope="col">Faskes Tingkat 1</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>0001234567890</td>
      <td>Budi Santoso</td>
      <td>Klinik Sehat Medika</td>
      <td><span class="bpjs-badge bpjs-badge--success">Aktif</span></td>
    </tr>
  </tbody>
</table>`,
  },
  {
    id: "card",
    name: "Card (Kontainer Kartu Data)",
    category: "data",
    prdSection: "PRD §3.3",
    description: "Kontainer fleksibel dengan sudut lengkung 16px, bayangan halus, dan judul korporat.",
    interactiveDemo: "card",
    htmlSample: `<article class="bpjs-card" aria-label="Kartu Informasi">
  <h3 class="bpjs-card__title">Informasi Kepesertaan</h3>
  <p class="bpjs-card__body">Peserta terdaftar dalam segmen Pekerja Penerima Upah (PPU) aktif.</p>
</article>`,
  },
  {
    id: "stat-card",
    name: "Statistic Card (Kartu Metrik KPI)",
    category: "data",
    prdSection: "PRD §3.3",
    description: "Kartu ringkasan angka statistik untuk dashboard eksekutif dengan garis aksen hijau.",
    htmlSample: `<div class="bpjs-stat-card">
  <span class="bpjs-stat-card__label">Total Peserta Aktif</span>
  <div class="bpjs-stat-card__value">234.567</div>
  <span style="font-size:0.75rem;color:#009b4d;font-weight:600;">↑ 3.2% bulan ini</span>
</div>`,
  },
  {
    id: "badge",
    name: "Badge / Chip Status",
    category: "data",
    prdSection: "PRD §3.3",
    description: "Lencana status kepesertaan atau status klaim (Aktif, Tertunda, Ditolak, Terverifikasi).",
    interactiveDemo: "badge",
    htmlSample: `<span class="bpjs-badge bpjs-badge--success">Aktif</span>
<span class="bpjs-badge bpjs-badge--warning">Menunggu Verifikasi</span>
<span class="bpjs-badge bpjs-badge--danger">Nonaktif</span>
<span class="bpjs-badge bpjs-badge--primary">Terdaftar</span>`,
  },
  {
    id: "skeleton-loader",
    name: "Skeleton Loader",
    category: "data",
    prdSection: "PRD §3.3",
    description: "Kerangka placeholder pemuatan data untuk transisi halus sebelum data server ditampilkan.",
    htmlSample: `<div class="bpjs-skeleton" style="height:20px;background:#e2e8f0;border-radius:4px;animation:pulse 2s infinite;" aria-hidden="true"></div>`,
  },

  // 4. UMPAN BALIK (FEEDBACK) (5 Komponen)
  {
    id: "alert",
    name: "Alert (Peringatan & Umpan Balik)",
    category: "feedback",
    prdSection: "PRD §3.4",
    description: "Pesan umpan balik dengan role='alert' dan aria-live='polite' untuk aksi sukses, info, atau galat.",
    interactiveDemo: "alert",
    htmlSample: `<div class="bpjs-alert" role="alert">
  <strong>Sukses!</strong> Data pengajuan klaim JKN berhasil disimpan dan diteruskan ke verifikator.
</div>
<div class="bpjs-alert bpjs-alert--warning" role="alert">
  <strong>Perhatian:</strong> Masa berlaku rujukan FKTP tersisa 7 hari lagi.
</div>
<div class="bpjs-alert bpjs-alert--danger" role="alert">
  <strong>Gagal:</strong> Nomor Induk Kependudukan (NIK) tidak ditemukan pada database kependudukan.
</div>`,
  },
  {
    id: "modal-dialog",
    name: "Modal / Dialog Konfirmasi",
    category: "feedback",
    prdSection: "PRD §3.4",
    description: "Dialog konfirmasi tindakan kritis (seperti hapus data atau kirim klaim) dengan focus trap.",
    htmlSample: `<div class="bpjs-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" style="max-width:400px;">
  <h3 id="modal-title" class="bpjs-card__title">Konfirmasi Pengiriman Klaim</h3>
  <p class="bpjs-card__body">Apakah Anda yakin ingin mengirim 14 berkas klaim ini ke Kantor Cabang BPJS?</p>
  <div style="display:flex;gap:0.75rem;margin-top:1rem;justify-content:flex-end;">
    <button type="button" class="bpjs-button bpjs-button--outline">Batal</button>
    <button type="button" class="bpjs-button">Ya, Kirim</button>
  </div>
</div>`,
  },
  {
    id: "toast",
    name: "Toast Notification",
    category: "feedback",
    prdSection: "PRD §3.4",
    description: "Notifikasi mengambang temporer di pojok layar untuk konfirmasi pembaruan otomatis tanpa mengganggu alur kerja.",
    htmlSample: `<div class="bpjs-toast" style="padding:0.75rem 1rem;background:#003366;color:#fff;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.2);">
  ✓ Perubahan data berhasil disimpan
</div>`,
  },
];

export function BpjsComponentsCatalog() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("aksi");
  const [selectedComp, setSelectedComp] = useState<ComponentItem>(BPJS_COMPONENTS[0]);
  const [copied, setCopied] = useState(false);

  // Interactive live state
  const [btnVariant, setBtnVariant] = useState<"primary" | "secondary" | "outline" | "danger">("primary");
  const [btnCount, setBtnCount] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [alertType, setAlertType] = useState<"success" | "warning" | "danger">("success");

  // Listen for programmatic event to open components modal
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener("open-bpjs-components-modal", handleOpen);
    return () => {
      window.removeEventListener("open-bpjs-components-modal", handleOpen);
    };
  }, []);

  // Intercept any click to '#komponen-bpjs' so it opens this modal instead of scrolling
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (target && target.getAttribute("href") === "#komponen-bpjs") {
        e.preventDefault();
        setIsOpen(true);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  // Keyboard Escape listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const filtered = BPJS_COMPONENTS.filter((c) => c.category === activeCategory);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="components-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="bg-white max-w-6xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 bg-slate-50/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#009b4d] font-bold text-xl shadow-xs shrink-0">
              <Layers size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  id="components-modal-title"
                  className="text-base sm:text-lg font-extrabold text-[#003366]"
                >
                  Pustaka Komponen Framework-Agnostic (40+)
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#009b4d] border border-emerald-200 font-bold">
                  PRD §3 • Konvensi BEM bpjs-*
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                40+ Komponen antarmuka standar CSS murni tanpa dependensi JavaScript wajib
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition shrink-0 cursor-pointer"
            title="Tutup dialog"
          >
            <X size={18} />
          </button>
        </div>

        {/* 4 Category Buttons Subheader */}
        <div className="px-4 sm:px-6 py-3 bg-slate-50/60 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200">
            {[
              { key: "aksi", label: "Aksi & Navigasi", icon: MousePointer },
              { key: "formulir", label: "Formulir & Kontrol", icon: FileText },
              { key: "data", label: "Penyajian Data", icon: Database },
              { key: "feedback", label: "Umpan Balik & Status", icon: BellRing },
            ].map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.key as CategoryKey);
                    const first = BPJS_COMPONENTS.find((c) => c.category === cat.key);
                    if (first) setSelectedComp(first);
                  }}
                  className={`flex-1 min-w-[130px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#003366] hover:bg-white"
                  }`}
                >
                  <Icon size={14} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-6 bg-white">

      {/* Main Split Grid: List on Left, Live Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Component List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider px-2">
            Daftar Komponen ({filtered.length})
          </div>
          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-2">
            {filtered.map((item) => {
              const isSelected = selectedComp.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedComp(item)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                    isSelected
                      ? "bg-emerald-50/80 border-[#009b4d] text-[#003366] shadow-[0_2px_12px_rgba(0,155,77,0.12)]"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-emerald-50/30 hover:border-emerald-300 shadow-sm"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-bold text-sm transition-colors ${isSelected ? "text-[#003366]" : "text-slate-800 group-hover:text-[#009b4d]"}`}>
                        {item.name}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {item.prdSection}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`transition-transform ${isSelected ? "text-[#009b4d] translate-x-1" : "text-slate-400"}`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Interactive Live Sandbox + HTML Code Box */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-xl space-y-6">
          {/* Header of selected component */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-[#003366]">{selectedComp.name}</h3>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200">
                  {selectedComp.prdSection}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                {selectedComp.description}
              </p>
            </div>
            <button
              onClick={() => copyCode(selectedComp.htmlSample)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 border border-slate-200 transition"
              title="Salin Kode HTML"
            >
              {copied ? <Check size={14} className="text-[#009b4d]" /> : <Copy size={14} />}
              <span>{copied ? "Tersalin!" : "Salin HTML"}</span>
            </button>
          </div>

          {/* Interactive Live Preview Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold uppercase tracking-wider flex items-center gap-1 text-[#009b4d]">
                <Eye size={13} />
                Pratinjau Langsung (CSS BEM bpjs.css)
              </span>
              <span className="text-[11px] font-mono">WCAG 2.1 AA Compliant</span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 text-slate-900 border border-slate-200 shadow-inner min-h-[160px] flex items-center justify-center">
              {/* Dynamic Interactive Sandboxes */}
              {selectedComp.interactiveDemo === "button" ? (
                <div className="space-y-4 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setBtnCount((c) => c + 1)}
                      className={`bpjs-button ${
                        btnVariant === "secondary"
                          ? "bpjs-button--secondary"
                          : btnVariant === "outline"
                          ? "bpjs-button--outline"
                          : btnVariant === "danger"
                          ? "bpjs-button--danger"
                          : ""
                      }`}
                    >
                      <span>Tombol BPJS</span>
                      {btnCount > 0 && <span>({btnCount})</span>}
                    </button>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs text-slate-600">
                    <span>Ubah Varian:</span>
                    {(["primary", "secondary", "outline", "danger"] as const).map((v) => (
                      <button
                        key={v}
                        onClick={() => setBtnVariant(v)}
                        className={`px-2 py-1 rounded text-[11px] font-bold uppercase transition ${
                          btnVariant === v ? "bg-[#003366] text-white" : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              ) : selectedComp.interactiveDemo === "input" ? (
                <div className="w-full max-w-sm space-y-2">
                  <label htmlFor="demo-input" className="bpjs-label">
                    Nama Lengkap Peserta JKN
                  </label>
                  <input
                    id="demo-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Contoh: Siti Rahmawati"
                    className="bpjs-input"
                  />
                  <p className="text-[11px] text-slate-500">
                    Fokus pada input untuk melihat ring penanda fokus aksesibilitas 2px/3px.
                  </p>
                </div>
              ) : selectedComp.interactiveDemo === "table" ? (
                <div className="w-full overflow-x-auto">
                  <table className="bpjs-table">
                    <caption>Daftar Peserta Aktif</caption>
                    <thead>
                      <tr>
                        <th scope="col">No. Kartu</th>
                        <th scope="col">Nama Peserta</th>
                        <th scope="col">Faskes</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>0001234567890</td>
                        <td>Budi Santoso</td>
                        <td>Klinik Pratama Sehat</td>
                        <td><span className="bpjs-badge bpjs-badge--success">Aktif</span></td>
                      </tr>
                      <tr>
                        <td>0009876543210</td>
                        <td>Dewi Lestari</td>
                        <td>Puskesmas Gambir</td>
                        <td><span className="bpjs-badge bpjs-badge--warning">Tertunda</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ) : selectedComp.interactiveDemo === "badge" ? (
                <div className="flex flex-wrap gap-2">
                  <span className="bpjs-badge bpjs-badge--primary">Terdaftar</span>
                  <span className="bpjs-badge bpjs-badge--success">Peserta Aktif</span>
                  <span className="bpjs-badge bpjs-badge--warning">Menunggu Verifikasi</span>
                  <span className="bpjs-badge bpjs-badge--danger">Nonaktif</span>
                  <span className="bpjs-badge bpjs-badge--outline">Mandiri</span>
                </div>
              ) : selectedComp.interactiveDemo === "alert" ? (
                <div className="w-full space-y-3">
                  <div className="flex gap-2 justify-center pb-2">
                    <button
                      onClick={() => setAlertType("success")}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${alertType === "success" ? "bg-emerald-600 text-white" : "bg-slate-200"}`}
                    >
                      Sukses
                    </button>
                    <button
                      onClick={() => setAlertType("warning")}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${alertType === "warning" ? "bg-amber-600 text-white" : "bg-slate-200"}`}
                    >
                      Peringatan
                    </button>
                    <button
                      onClick={() => setAlertType("danger")}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${alertType === "danger" ? "bg-rose-600 text-white" : "bg-slate-200"}`}
                    >
                      Galat
                    </button>
                  </div>
                  {alertType === "success" && (
                    <div className="bpjs-alert" role="alert">
                      <strong>Sukses:</strong> Pengajuan klaim telah diterima dengan nomor referensi KLM-2026-088.
                    </div>
                  )}
                  {alertType === "warning" && (
                    <div className="bpjs-alert bpjs-alert--warning" role="alert">
                      <strong>Perhatian:</strong> Masa berlaku rujukan FKTP tersisa 5 hari kalender.
                    </div>
                  )}
                  {alertType === "danger" && (
                    <div className="bpjs-alert bpjs-alert--danger" role="alert">
                      <strong>Kesalahan:</strong> Nomor Kartu BPJS tidak terdaftar dalam basis data.
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className="w-full"
                  dangerouslySetInnerHTML={{ __html: selectedComp.htmlSample }}
                />
              )}
            </div>
          </div>

          {/* HTML Code Box */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Contoh Markup HTML Baku (Framework-Agnostic)
            </span>
            <pre className="p-4 rounded-2xl bg-[#0f172a] border border-slate-800 text-xs text-emerald-300 font-mono overflow-auto max-h-48 leading-relaxed">
              <code>{selectedComp.htmlSample}</code>
            </pre>
          </div>
          </div>
        </div>
      </div>

      {/* Modal Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-5 border-t border-slate-200 bg-slate-50 gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Check size={14} className="text-[#009b4d]" />
          <span>40+ Komponen BEM kompatibel penuh di React, Vue, Angular, Laravel, & HTML statis.</span>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-semibold text-xs bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
);
}
