"use client";

import { useState } from "react";
import {
  BookOpen,
  Terminal,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  ExternalLink,
  Download,
  Code2,
  FileCode,
  ShieldCheck,
  Package,
  Layers,
  Sparkles,
} from "lucide-react";

export function BpjsStaticDocs() {
  const [activeTab, setActiveTab] = useState<"instalasi" | "dodont" | "markup" | "distribusi">("instalasi");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const doDontItems = [
    {
      title: "1. Konvensi BEM & Hirarki Kelas",
      do: {
        title: "Selalu sertakan kelas blok dasar BEM",
        desc: "Sertakan kelas .bpjs-button sebelum modifier .bpjs-button--secondary.",
        code: `<button class="bpjs-button bpjs-button--secondary">\n  Batalkan Transaksi\n</button>`,
      },
      dont: {
        title: "Memanggil modifier tanpa kelas dasar",
        desc: "Hanya menggunakan kelas modifier sendirian tanpa menyertakan blok dasar.",
        code: `<!-- SALAH: Modifier tanpa kelas dasar -->\n<button class="bpjs-button--secondary">\n  Batalkan Transaksi\n</button>`,
      },
    },
    {
      title: "2. Nilai Warna & Tema (Design Tokens)",
      do: {
        title: "Gunakan token variabel CSS semantik",
        desc: "Memakai var(--bpjs-color-primary) agar otomatis mendukung Light/Dark mode.",
        code: `.kartu-layanan {\n  background: var(--bpjs-color-surface);\n  border-color: var(--bpjs-color-border);\n}`,
      },
      dont: {
        title: "Hardcode kode warna heksadesimal",
        desc: "Menulis warna secara permanen di CSS lokal yang merusak konsistensi tema.",
        code: `/* SALAH: Hardcode warna */\n.kartu-layanan {\n  background: #ffffff;\n  border-color: #e2e8f0;\n}`,
      },
    },
    {
      title: "3. Aksesibilitas & Focus Ring Papan Ketik",
      do: {
        title: "Pertahankan :focus-visible & sediakan label ARIA",
        desc: "Gunakan penanda fokus kontras tinggi dan aria-label pada tombol ikon.",
        code: `<button type="button" class="bpjs-icon-button" aria-label="Cari Berkas">\n  <svg ...></svg>\n</button>`,
      },
      dont: {
        title: "Menghapus outline fokus tanpa alternatif",
        desc: "Menggunakan outline: none yang menghilangkan aksesibilitas bagi tunanetra.",
        code: `/* SALAH: Melanggar WCAG 2.1 AA */\n.bpjs-button:focus {\n  outline: none;\n}`,
      },
    },
    {
      title: "4. Penulisan UX Writing & Glosarium Resmi",
      do: {
        title: "Patuhi istilah baku layanan JKN (EYD V)",
        desc: "Gunakan istilah 'Peserta', 'Faskes', 'Klaim', 'Iuran', 'Masuk ke Akun'.",
        code: `<label>Nomor Kartu JKN Peserta</label>\n<button>Masuk ke Akun</button>`,
      },
      dont: {
        title: "Menggunakan istilah komersial / asing",
        desc: "Menulis istilah tidak baku seperti 'Member', 'Nasabah', 'Premi', 'Login'.",
        code: `<!-- SALAH: Istilah tidak baku -->\n<label>ID Member Nasabah</label>\n<button>Sign In</button>`,
      },
    },
  ];

  return (
    <section id="dokumentasi-statis" className="scroll-mt-24 space-y-8" aria-label="Situs Dokumentasi Statis PRD 5.4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-2 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009b4d] uppercase tracking-widest mb-2">
            <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-4 h-4 object-contain" />
            <span>Spesifikasi PRD §5.4 • Situs Dokumentasi Statis</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] tracking-tight">
            Portal Dokumentasi Statis Pengembang
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg max-w-3xl leading-relaxed">
            Situs dokumentasi internal terstandarisasi (setara <strong className="text-[#003366] font-semibold">Storybook / VitePress / Docusaurus</strong>) yang memuat panduan instalasi, aturan <strong className="text-[#009b4d] font-semibold">Do & Don't</strong>, contoh markup HTML statis, dan contoh kode multi-kerangka kerja.
          </p>
        </div>

        {/* Quick Action Links */}
        <div className="flex items-center gap-3 flex-wrap">
          <a
            href="/docs/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-[#009b4d] to-[#0078c8] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <span>Buka Situs Statis Mandiri</span>
            <ExternalLink size={16} />
          </a>
          <a
            href="/bpjs.css"
            download="bpjs.css"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-white text-[#003366] border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition"
          >
            <Download size={16} className="text-[#009b4d]" />
            <span>Unduh bpjs.css (20 KB)</span>
          </a>
        </div>
      </div>

      {/* Tab Navigation Menu */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 no-scrollbar">
        <button
          onClick={() => setActiveTab("instalasi")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
            activeTab === "instalasi"
              ? "bg-[#003366] text-white shadow-sm"
              : "text-slate-600 hover:text-[#003366] hover:bg-slate-100"
          }`}
        >
          <Terminal size={16} />
          <span>1. Panduan Instalasi (npm & CDN)</span>
        </button>

        <button
          onClick={() => setActiveTab("dodont")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
            activeTab === "dodont"
              ? "bg-[#003366] text-white shadow-sm"
              : "text-slate-600 hover:text-[#003366] hover:bg-slate-100"
          }`}
        >
          <ShieldCheck size={16} />
          <span>2. Aturan Do & Don't</span>
        </button>

        <button
          onClick={() => setActiveTab("markup")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
            activeTab === "markup"
              ? "bg-[#003366] text-white shadow-sm"
              : "text-slate-600 hover:text-[#003366] hover:bg-slate-100"
          }`}
        >
          <Code2 size={16} />
          <span>3. Contoh Markup HTML Statis</span>
        </button>

        <button
          onClick={() => setActiveTab("distribusi")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
            activeTab === "distribusi"
              ? "bg-[#003366] text-white shadow-sm"
              : "text-slate-600 hover:text-[#003366] hover:bg-slate-100"
          }`}
        >
          <Package size={16} />
          <span>4. Distribusi & SemVer Changelog</span>
        </button>
      </div>

      {/* Tab 1: PANDUAN INSTALASI */}
      {activeTab === "instalasi" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
          {/* Method A: Internal NPM Registry */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#009b4d] flex items-center justify-center font-bold">
                  <Package size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-[#003366] text-base">Metode 1: Paket npm Resmi</h3>
                  <span className="text-xs text-slate-500">Internal npm Registry BPJS Kesehatan</span>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-100/70 text-[#00803f] font-bold">
                Direkomendasikan
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Konfigurasikan file <code className="bg-slate-100 px-1.5 py-0.5 rounded text-rose-600 font-mono">.npmrc</code> proyek web untuk mengarah ke registri privat internal BPJS:
            </p>

            <div className="relative bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-xs overflow-x-auto">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] text-slate-400">
                <span>.npmrc</span>
                <button
                  onClick={() => copyToClipboard(`@bpjs:registry=https://npm.bpjs-kesehatan.go.id/`, "npmrc")}
                  className="hover:text-white transition flex items-center gap-1"
                >
                  {copiedKey === "npmrc" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  <span>{copiedKey === "npmrc" ? "Tersalin" : "Salin"}</span>
                </button>
              </div>
              <code>@bpjs:registry=https://npm.bpjs-kesehatan.go.id/</code>
            </div>

            <p className="text-xs sm:text-sm text-slate-600">Pasang paket dependensi menggunakan package manager pilihan Anda:</p>

            <div className="space-y-2">
              <div className="relative bg-slate-900 text-slate-100 p-3 rounded-xl font-mono text-xs flex items-center justify-between">
                <code>npm install @bpjs/design-system</code>
                <button
                  onClick={() => copyToClipboard(`npm install @bpjs/design-system`, "cmd-npm")}
                  className="text-slate-400 hover:text-white transition"
                >
                  {copiedKey === "cmd-npm" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>
              <div className="relative bg-slate-900 text-slate-100 p-3 rounded-xl font-mono text-xs flex items-center justify-between">
                <code>pnpm add @bpjs/design-system</code>
                <button
                  onClick={() => copyToClipboard(`pnpm add @bpjs/design-system`, "cmd-pnpm")}
                  className="text-slate-400 hover:text-white transition"
                >
                  {copiedKey === "cmd-pnpm" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
              <strong className="text-[#003366] block">Cara Import CSS:</strong>
              <code className="text-[#009b4d] block font-mono">import "@bpjs/design-system/dist/bpjs.css";</code>
            </div>
          </div>

          {/* Method B: Internal CDN Link */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0078c8] flex items-center justify-center font-bold">
                  <FileCode size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-[#003366] text-base">Metode 2: Berkas Tunggal via CDN</h3>
                  <span className="text-xs text-slate-500">HTML Statis / Monolitik (Laravel, PHP, .NET)</span>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-100/70 text-blue-800 font-bold">
                Zero Setup
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Cukup sematkan tag <code className="bg-slate-100 px-1.5 py-0.5 rounded text-rose-600 font-mono">&lt;link&gt;</code> ke dalam berkas tata letak utama HTML tanpa perlu proses build JS:
            </p>

            <div className="relative bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-xs overflow-x-auto space-y-2">
              <div className="flex items-center justify-between pb-2 mb-1 border-b border-slate-800 text-[11px] text-slate-400">
                <span>index.html / layout.blade.php</span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `<link rel="stylesheet" href="https://cdn.bpjs-kesehatan.go.id/design-system/v1.0.0/dist/bpjs.css">`,
                      "cdn-link"
                    )
                  }
                  className="hover:text-white transition flex items-center gap-1"
                >
                  {copiedKey === "cdn-link" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  <span>{copiedKey === "cdn-link" ? "Tersalin" : "Salin"}</span>
                </button>
              </div>
              <code className="text-emerald-400 block">
                &lt;!-- CSS Tunggal Design System BPJS (20 KB) --&gt;
              </code>
              <code className="text-slate-200 block break-all">
                &lt;link rel="stylesheet" href="https://cdn.bpjs-kesehatan.go.id/design-system/v1.0.0/dist/bpjs.css"&gt;
              </code>
              <code className="text-blue-300 block">
                &lt;!-- Font Resmi BPJS (Open Sans) --&gt;
              </code>
              <code className="text-slate-200 block break-all">
                &lt;link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap"&gt;
              </code>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950 space-y-1.5">
              <div className="font-bold text-[#009b4d] flex items-center gap-1.5">
                <CheckCircle2 size={15} />
                <span>Karakteristik Zero Dependency (PRD §1)</span>
              </div>
              <p className="text-slate-700 leading-relaxed text-[11px]">
                Berkas CSS mandiri ini memuat seluruh gaya untuk 46 komponen antarmuka, variabel token CSS, dan mekanisme tema terang/gelap tanpa membutuhkan runtime JS pihak ketiga.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: ATURAN DO & DON'T */}
      {activeTab === "dodont" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-700">
              <strong className="text-[#003366]">Pedoman Kepatuhan Desain & Kode:</strong> Seluruh aplikasi web wajib mematuhi aturan baku berikut guna menjamin konsistensi antarmuka korporat dan aksesibilitas WCAG 2.1 AA.
            </div>
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 self-start sm:self-auto shrink-0">
              Wajib Dipatuhi
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {doDontItems.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-extrabold text-base text-[#003366] pb-3 border-b border-slate-200">
                    {item.title}
                  </h3>

                  {/* DO Box */}
                  <div className="mt-4 p-4 rounded-2xl bg-emerald-50/90 border border-emerald-200 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                      <CheckCircle2 size={16} className="text-[#009b4d]" />
                      <span>DO (Praktik Terbaik)</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800">{item.do.title}</p>
                    <p className="text-[11px] text-slate-600">{item.do.desc}</p>
                    <div className="bg-white p-3 rounded-xl border border-emerald-200/80 font-mono text-[11px] text-slate-800 overflow-x-auto whitespace-pre">
                      {item.do.code}
                    </div>
                  </div>

                  {/* DON'T Box */}
                  <div className="mt-3 p-4 rounded-2xl bg-rose-50/90 border border-rose-200 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-800 uppercase tracking-wider">
                      <XCircle size={16} className="text-rose-600" />
                      <span>DON'T (Dilarang)</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800">{item.dont.title}</p>
                    <p className="text-[11px] text-slate-600">{item.dont.desc}</p>
                    <div className="bg-white p-3 rounded-xl border border-rose-200/80 font-mono text-[11px] text-rose-900 overflow-x-auto whitespace-pre">
                      {item.dont.code}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: CONTOH MARKUP HTML STATIS */}
      {activeTab === "markup" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-bold text-[#003366]">Koleksi Contoh Markup HTML Statis</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Markup murni tanpa framework JS, siap disalin ke halaman statis atau template engine server-side (Blade/JSP/ASP).
                </p>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                CSS Class: bpjs-*
              </span>
            </div>

            {/* Example 1: Button Variants */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[#003366] tracking-wider">
                  Contoh 1: Variasi Tombol Aksi (Buttons)
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `<button type="button" class="bpjs-button">Simpan Data Peserta</button>\n<button type="button" class="bpjs-button bpjs-button--secondary">Batal</button>\n<button type="button" class="bpjs-button bpjs-button--outline">Pratinjau</button>\n<button type="button" class="bpjs-button bpjs-button--danger">Hapus</button>`,
                      "code-btn"
                    )
                  }
                  className="text-xs text-slate-600 hover:text-[#003366] flex items-center gap-1 font-semibold"
                >
                  {copiedKey === "code-btn" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span>{copiedKey === "code-btn" ? "Tersalin" : "Salin Markup"}</span>
                </button>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-wrap gap-2.5 items-center">
                <button type="button" className="bpjs-button">Simpan Data Peserta</button>
                <button type="button" className="bpjs-button bpjs-button--secondary">Batal</button>
                <button type="button" className="bpjs-button bpjs-button--outline">Pratinjau</button>
                <button type="button" className="bpjs-button bpjs-button--danger">Hapus</button>
              </div>
              <pre className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
{`<!-- Tombol Primer (#009b4d) -->
<button type="button" class="bpjs-button">Simpan Data Peserta</button>

<!-- Tombol Sekunder (#003366) -->
<button type="button" class="bpjs-button bpjs-button--secondary">Batal</button>

<!-- Tombol Outline & Bahaya -->
<button type="button" class="bpjs-button bpjs-button--outline">Pratinjau</button>
<button type="button" class="bpjs-button bpjs-button--danger">Hapus</button>`}
              </pre>
            </div>

            {/* Example 2: Form Group */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[#003366] tracking-wider">
                  Contoh 2: Formulir dengan Pesan Validasi
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `<div class="bpjs-form-group">\n  <label class="bpjs-label" for="nik">Nomor NIK <span aria-hidden="true">*</span></label>\n  <input type="text" id="nik" class="bpjs-input" placeholder="Masukkan 16 digit NIK..." maxlength="16" aria-required="true">\n  <span class="bpjs-validation-message" role="alert">Nomor NIK harus terdiri dari 16 digit angka.</span>\n</div>`,
                      "code-form"
                    )
                  }
                  className="text-xs text-slate-600 hover:text-[#003366] flex items-center gap-1 font-semibold"
                >
                  {copiedKey === "code-form" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span>{copiedKey === "code-form" ? "Tersalin" : "Salin Markup"}</span>
                </button>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 max-w-md">
                <div className="bpjs-form-group">
                  <label className="bpjs-label" htmlFor="nik-sample">
                    Nomor NIK <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="nik-sample"
                    className="bpjs-input"
                    placeholder="Masukkan 16 digit NIK..."
                    defaultValue="317101234567890"
                  />
                  <span className="bpjs-validation-message">Nomor NIK harus terdiri dari 16 digit angka.</span>
                </div>
              </div>
              <pre className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
{`<div class="bpjs-form-group">
  <label class="bpjs-label" for="nik">Nomor NIK <span aria-hidden="true">*</span></label>
  <input type="text" id="nik" class="bpjs-input" placeholder="16 digit NIK" aria-required="true">
  <span class="bpjs-validation-message" role="alert">Nomor NIK harus terdiri dari 16 digit angka.</span>
</div>`}
              </pre>
            </div>

            {/* Example 3: Checkbox & Radio Cards */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[#003366] tracking-wider">
                  Contoh 3: Kotak Centang (Checkbox) & Pilihan Tunggal (Radio)
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `<fieldset class="bpjs-fieldset">\n  <legend class="bpjs-fieldset__legend">Pilihan Kelas Rawat Inap</legend>\n  <div class="bpjs-radio-group">\n    <label class="bpjs-radio-wrapper bpjs-radio-wrapper--card">\n      <input type="radio" name="kelas" value="1" class="bpjs-radio">\n      <div class="bpjs-radio-label">\n        <span class="bpjs-radio-label__title">Kelas I</span>\n        <span class="bpjs-radio-label__desc">Iuran Rp 150.000 / jiwa / bulan</span>\n      </div>\n    </label>\n  </div>\n</fieldset>`,
                      "code-check-radio"
                    )
                  }
                  className="text-xs text-slate-600 hover:text-[#003366] flex items-center gap-1 font-semibold"
                >
                  {copiedKey === "code-check-radio" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span>{copiedKey === "code-check-radio" ? "Tersalin" : "Salin Markup"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Checkbox Group */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-[#003366] uppercase">Checkbox Group</h4>
                  <div className="bpjs-checkbox-group">
                    <label className="bpjs-checkbox-wrapper bpjs-checkbox-wrapper--card">
                      <input type="checkbox" className="bpjs-checkbox" defaultChecked />
                      <div className="bpjs-checkbox-label">
                        <span className="bpjs-checkbox-label__title">Syarat & Ketentuan JKN</span>
                        <span className="bpjs-checkbox-label__desc">Persetujuan pemrosesan administrasi.</span>
                      </div>
                    </label>
                    <label className="bpjs-checkbox-wrapper bpjs-checkbox-wrapper--card">
                      <input type="checkbox" className="bpjs-checkbox" />
                      <div className="bpjs-checkbox-label">
                        <span className="bpjs-checkbox-label__title">Salinan Kartu e-ID</span>
                        <span className="bpjs-checkbox-label__desc">Kirim PDF resmi ke email terdaftar.</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Radio Group */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-[#003366] uppercase">Radio Group (Fieldset)</h4>
                  <fieldset className="bpjs-fieldset" style={{ margin: 0, padding: "0.75rem 1rem" }}>
                    <legend className="bpjs-fieldset__legend">Kelas Rawat Inap</legend>
                    <div className="bpjs-radio-group">
                      <label className="bpjs-radio-wrapper bpjs-radio-wrapper--card">
                        <input type="radio" name="demo-kelas" value="1" className="bpjs-radio" />
                        <div className="bpjs-radio-label">
                          <span className="bpjs-radio-label__title">Kelas I</span>
                          <span className="bpjs-radio-label__desc">Rp 150.000 / bulan</span>
                        </div>
                      </label>
                      <label className="bpjs-radio-wrapper bpjs-radio-wrapper--card">
                        <input type="radio" name="demo-kelas" value="2" className="bpjs-radio" defaultChecked />
                        <div className="bpjs-radio-label">
                          <span className="bpjs-radio-label__title">Kelas II (Rekomendasi)</span>
                          <span className="bpjs-radio-label__desc">Rp 100.000 / bulan</span>
                        </div>
                      </label>
                    </div>
                  </fieldset>
                </div>
              </div>

              <pre className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
{`<!-- Checkbox Card -->
<label class="bpjs-checkbox-wrapper bpjs-checkbox-wrapper--card">
  <input type="checkbox" class="bpjs-checkbox" checked>
  <div class="bpjs-checkbox-label">
    <span class="bpjs-checkbox-label__title">Syarat & Ketentuan JKN</span>
    <span class="bpjs-checkbox-label__desc">Persetujuan pemrosesan administrasi.</span>
  </div>
</label>

<!-- Radio Group Fieldset -->
<fieldset class="bpjs-fieldset">
  <legend class="bpjs-fieldset__legend">Kelas Rawat Inap</legend>
  <div class="bpjs-radio-group">
    <label class="bpjs-radio-wrapper bpjs-radio-wrapper--card">
      <input type="radio" name="kelas" value="2" class="bpjs-radio" checked>
      <div class="bpjs-radio-label">
        <span class="bpjs-radio-label__title">Kelas II</span>
        <span class="bpjs-radio-label__desc">Rp 100.000 / bulan</span>
      </div>
    </label>
  </div>
</fieldset>`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: DISTRIBUSI & SEMVER CHANGELOG */}
      {activeTab === "distribusi" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Package Details */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4">
            <h3 className="font-extrabold text-[#003366] text-base pb-3 border-b border-slate-200 flex items-center gap-2">
              <Package size={18} className="text-[#009b4d]" />
              <span>Paket npm Internal</span>
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Nama Paket:</span>
                <span className="font-mono font-bold text-[#003366]">@bpjs/design-system</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Versi Terkini:</span>
                <span className="font-mono font-bold text-[#009b4d]">1.0.0 (SemVer)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Registri URL:</span>
                <span className="font-mono text-slate-700">npm.bpjs-kesehatan.go.id</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Ukuran CSS:</span>
                <span className="font-mono text-slate-700">20.9 KB (Minified)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Lisensi:</span>
                <span className="font-bold text-slate-700">Internal BPJS Kesehatan</span>
              </div>
            </div>
          </div>

          {/* SemVer Policy */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4">
            <h3 className="font-extrabold text-[#003366] text-base pb-3 border-b border-slate-200 flex items-center gap-2">
              <Sparkles size={18} className="text-[#0078c8]" />
              <span>Kebijakan SemVer</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pengelolaan versi mengikuti standar <strong className="text-[#003366]">Semantic Versioning (MAJOR.MINOR.PATCH)</strong>:
            </p>
            <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
              <li><strong>MAJOR:</strong> Perubahan arsitektur token atau modifikasi kelas BEM yang berpotensi *breaking change*.</li>
              <li><strong>MINOR:</strong> Penambahan komponen antarmuka baru atau varian template tanpa merusak kompatibilitas.</li>
              <li><strong>PATCH:</strong> Perbaikan bug CSS, penyempurnaan rasio kontras warna, atau perbaikan microcopy.</li>
            </ul>
          </div>

          {/* Standalone Static Website Access */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-extrabold text-[#003366] text-base pb-3 border-b border-slate-200 flex items-center gap-2">
                <Layers size={18} className="text-emerald-600" />
                <span>Situs Statis Standalone</span>
              </h3>
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                Berkas HTML statis mandiri siap di-deploy langsung pada web server internal (Nginx/Apache/IIS) tanpa Node.js runtime.
              </p>
            </div>
            <div className="space-y-2 pt-4">
              <a
                href="/docs/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#003366] text-white hover:bg-[#002244] transition"
              >
                <span>Buka /docs/index.html</span>
                <ExternalLink size={14} />
              </a>
              <a
                href="/dist/bpjs.css"
                download="bpjs.css"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
              >
                <Download size={14} />
                <span>Unduh Dist CDN Bundle</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
