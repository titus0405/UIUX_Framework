"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  Filter,
  Keyboard,
  Layers,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import { BPJS_UX_PATTERNS, type BpjsUxPattern } from "@/lib/bpjs-patterns-data";

type PatternTab = "preview" | "usage" | "a11y" | "code";

function PatternLiveDemo({ patternId }: { patternId: string }) {
  // 1. Form validation interactive demo
  const [nik, setNik] = useState("32710412059001");
  const [jkn, setJkn] = useState("");
  const [submitted, setSubmitted] = useState(true);
  const nikInvalid = submitted && !/^\d{16}$/.test(nik);
  const jknInvalid = submitted && !/^\d{13}$/.test(jkn);

  // 2. Destructive modal demo
  const [cancelledSep, setCancelledSep] = useState(false);

  // 3. Empty state demo
  const [emptyFilterActive, setEmptyFilterActive] = useState(true);

  // 4. Search + Filter + Bulk Table demo
  const [tableQuery, setTableQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("Semua");
  const [selectedRows, setSelectedRows] = useState<string[]>(["cirebon"]);
  const rows = [
    { id: "cirebon", unit: "Kantor Cabang Cirebon", temuan: "4 NC • 6 OFI", status: "Melewati Jadwal", tone: "red" },
    { id: "jakpus", unit: "Kantor Cabang Jakarta Pusat", temuan: "2 NC • 5 OFI", status: "Verifikasi Asesor", tone: "blue" },
    { id: "jabar", unit: "Kedeputian Wilayah Jawa Barat", temuan: "3 NC • 4 OFI", status: "Dikerjakan Auditi", tone: "amber" },
    { id: "surabaya", unit: "Kantor Cabang Surabaya", temuan: "0 NC • 3 OFI", status: "Disetujui", tone: "green" },
  ];
  const filteredRows = rows.filter((r) => {
    const matchStatus = statusFilter === "Semua" || r.status === statusFilter;
    const matchQuery =
      !tableQuery.trim() ||
      r.unit.toLowerCase().includes(tableQuery.toLowerCase()) ||
      r.status.toLowerCase().includes(tableQuery.toLowerCase());
    return matchStatus && matchQuery;
  });

  // 5. Status feedback demo
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  if (patternId === "form-validation") {
    return (
      <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        {(nikInvalid || jknInvalid) ? (
          <div
            role="alert"
            className="rounded-xl bg-rose-50 border border-rose-200 border-l-4 border-l-rose-600 p-3.5 text-xs text-rose-900 space-y-1.5"
          >
            <div className="font-extrabold flex items-center gap-1.5">
              <AlertTriangle size={14} className="text-rose-600" />
              <span>Periksa kolom berikut sebelum menyimpan:</span>
            </div>
            <ul className="list-disc pl-5 space-y-0.5 text-rose-800">
              {nikInvalid && <li>NIK harus tepat 16 digit angka (saat ini {nik.length} digit).</li>}
              {jknInvalid && <li>Nomor Kartu JKN wajib tepat 13 digit angka (saat ini {jkn.length} digit).</li>}
            </ul>
          </div>
        ) : (
          <div
            role="status"
            className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs font-bold text-[#00803f] flex items-center gap-2"
          >
            <CheckCircle2 size={15} />
            <span>Validasi lolos! Data NIK (16 digit) &amp; Nomor Kartu JKN (13 digit) siap dikirim.</span>
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label htmlFor="demo-nik" className="block text-xs font-bold text-slate-800 mb-1">
              Nomor Induk Kependudukan (NIK) <span className="text-rose-600">*</span>
            </label>
            <input
              id="demo-nik"
              type="text"
              maxLength={16}
              value={nik}
              onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
              aria-invalid={nikInvalid}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-mono outline-none transition ${
                nikInvalid
                  ? "border-rose-500 bg-rose-50/40 text-slate-900 focus:ring-2 focus:ring-rose-200"
                  : "border-slate-300 bg-white text-slate-900 focus:border-[#0E64DF]"
              }`}
              placeholder="Contoh: 3271041205900001"
            />
            {nikInvalid && (
              <p className="text-[11px] font-semibold text-rose-700 mt-1">
                NIK harus terdiri dari 16 digit angka tanpa spasi (kurang {Math.max(0, 16 - nik.length)} digit).
              </p>
            )}
          </div>

          <div>
            <label htmlFor="demo-jkn" className="block text-xs font-bold text-slate-800 mb-1">
              Nomor Kartu JKN <span className="text-rose-600">*</span>
            </label>
            <input
              id="demo-jkn"
              type="text"
              maxLength={13}
              value={jkn}
              onChange={(e) => setJkn(e.target.value.replace(/\D/g, ""))}
              aria-invalid={jknInvalid}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-mono outline-none transition ${
                jknInvalid
                  ? "border-rose-500 bg-rose-50/40 text-slate-900 focus:ring-2 focus:ring-rose-200"
                  : "border-slate-300 bg-white text-slate-900 focus:border-[#0E64DF]"
              }`}
              placeholder="Contoh: 0001234567890"
            />
            {jknInvalid && (
              <p className="text-[11px] font-semibold text-rose-700 mt-1">
                Masukkan 13 digit Nomor Kartu JKN sesuai kartu fisik atau Mobile JKN.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="px-4 py-2 rounded-xl bg-[#009b4d] hover:bg-[#00803f] text-white text-xs font-bold cursor-pointer transition"
            >
              Validasi &amp; Simpan
            </button>
            <button
              type="button"
              onClick={() => {
                setNik("3271041205900001");
                setJkn("0001234567890");
                setSubmitted(true);
              }}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer transition"
            >
              Isi Contoh Valid
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (patternId === "destructive-confirmation") {
    return (
      <div className="max-w-lg mx-auto">
        {cancelledSep ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-3 shadow-xs">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 size={20} />
            </div>
            <h4 className="text-sm font-extrabold text-slate-900">SEP 0112R0010526V001234 Dibatalkan</h4>
            <p className="text-xs text-slate-600">Status pembatalan tercatat pada log audit VClaim.</p>
            <button
              type="button"
              onClick={() => setCancelledSep(false)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <RefreshCw size={13} />
              <span>Tampilkan Dialog Lagi</span>
            </button>
          </div>
        ) : (
          <div
            role="alertdialog"
            aria-label="Contoh Konfirmasi Pembatalan SEP"
            className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <ShieldAlert size={20} />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-extrabold text-slate-900">
                  Batalkan SEP 0112R0010526V001234?
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Pembatalan SEP atas nama <strong>Rina Kartika</strong> bersifat permanen dan tidak dapat dipulihkan. Pastikan pasien belum menerima penjaminan klaim pada kunjungan ini.
                </p>
              </div>
            </div>
            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={() => setCancelledSep(true)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Ya, Batalkan SEP
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (patternId === "empty-zero-state") {
    return (
      <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-7 text-center shadow-xs space-y-4">
        {emptyFilterActive ? (
          <>
            <div className="w-14 h-14 rounded-2xl bg-[#F3F8FF] border border-blue-200 text-[#0E64DF] flex items-center justify-center mx-auto">
              <Search size={24} />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-base font-extrabold text-[#003366]">
                Data Peserta Tidak Ditemukan
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Tidak ada peserta JKN yang cocok dengan NIK <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-slate-800">327104999999</code> pada filter <strong>Status: Aktif</strong>. Periksa kembali 16 digit NIK atau reset filter.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEmptyFilterActive(false)}
                className="px-4 py-2 rounded-xl bg-[#0E64DF] hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                Reset Semua Filter
              </button>
              <button
                type="button"
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cari via No. Kartu JKN
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-xs font-bold">
              <CheckCircle2 size={14} />
              <span>Filter direset — menampilkan 234.567 peserta aktif JKN</span>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setEmptyFilterActive(true)}
                className="text-xs font-bold text-[#0E64DF] hover:underline cursor-pointer"
              >
                Simulasikan Empty State Kembali
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (patternId === "search-filter-bulk-table") {
    const toggleRow = (id: string) =>
      setSelectedRows((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    const toneStyle: Record<string, string> = {
      red: "bg-rose-50 text-rose-700 border-rose-200",
      blue: "bg-blue-50 text-blue-700 border-blue-200",
      amber: "bg-amber-50 text-amber-800 border-amber-200",
      green: "bg-emerald-50 text-[#00803f] border-emerald-200",
    };

    return (
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={tableQuery}
              onChange={(e) => setTableQuery(e.target.value)}
              placeholder="Cari Unit Kerja / Status..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#0E64DF]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter size={13} className="text-slate-400 mr-1" />
            {["Semua", "Melewati Jadwal", "Verifikasi Asesor", "Disetujui"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                  statusFilter === st
                    ? "bg-[#003366] text-white border-[#003366]"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {selectedRows.length > 0 && (
          <div
            aria-live="polite"
            className="px-4 py-2.5 bg-[#F3F8FF] border-b border-blue-200 flex flex-wrap items-center justify-between gap-2 text-xs"
          >
            <span className="font-bold text-[#003366]">
              {selectedRows.length} unit kerja terpilih
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="px-3 py-1 rounded-lg bg-[#0E64DF] text-white font-bold text-[11px] cursor-pointer"
              >
                Kirim Pengingat PoA
              </button>
              <button
                type="button"
                onClick={() => setSelectedRows([])}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold text-[11px] cursor-pointer"
              >
                Batal Pilih
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th scope="col" className="py-2.5 px-4 w-10">Pilih</th>
                <th scope="col" className="py-2.5 px-4 font-bold">Unit Kerja</th>
                <th scope="col" className="py-2.5 px-4 font-bold">Temuan</th>
                <th scope="col" className="py-2.5 px-4 font-bold">Status Lozenge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/80">
                  <td className="py-2.5 px-4">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(r.id)}
                      onChange={() => toggleRow(r.id)}
                      aria-label={`Pilih ${r.unit}`}
                      className="rounded border-slate-300 cursor-pointer"
                    />
                  </td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{r.unit}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-600">{r.temuan}</td>
                  <td className="py-2.5 px-4">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${toneStyle[r.tone]}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // 5. Status feedback matrix
  return (
    <div className="space-y-3.5 max-w-2xl mx-auto">
      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-center justify-between gap-3 text-xs text-amber-950">
        <div>
          <span className="inline-block px-2 py-0.5 rounded bg-amber-200/80 text-amber-950 font-extrabold text-[10px] mr-2">
            1. BANNER GLOBAL
          </span>
          <span>Pemeliharaan terjadwal layanan VClaim pada Minggu 02:00–04:00 WIB.</span>
        </div>
      </div>

      <div className="rounded-xl bg-rose-50 border border-rose-200 border-l-4 border-l-rose-600 px-4 py-3 text-xs text-rose-900">
        <div className="font-extrabold mb-0.5">
          <span className="inline-block px-2 py-0.5 rounded bg-rose-200/70 text-rose-900 text-[10px] mr-2">
            2. INLINE ALERT
          </span>
          Audit Melewati Jadwal — Kantor Cabang Cirebon
        </div>
        <p className="text-rose-800 m-0">
          Tetap terlihat di dalam halaman sampai masalah diselesaikan oleh auditi &amp; asesor.
        </p>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-700">
          <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-[#00803f] font-extrabold text-[10px] mr-2">
            3. SNACKBAR / TOAST
          </span>
          Uji notifikasi konfirmasi singkat (hilang otomatis dalam 3 detik):
        </div>
        <button
          type="button"
          onClick={() => {
            setToastMsg("Perubahan data peserta berhasil disimpan.");
            setTimeout(() => setToastMsg(null), 3000);
          }}
          className="px-3.5 py-1.5 rounded-xl bg-[#009b4d] hover:bg-[#00803f] text-white text-xs font-bold cursor-pointer"
        >
          Tampilkan Toast
        </button>
      </div>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl bg-[#0f172a] text-white px-4 py-3 text-xs font-semibold flex items-center justify-between shadow-lg"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-400" />
            <span>{toastMsg}</span>
          </span>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            className="text-emerald-300 font-bold hover:underline cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}
    </div>
  );
}

export function BpjsPatternsWorkbench({ locale }: { locale: string }) {
  const [activeId, setActiveId] = useState<string>(BPJS_UX_PATTERNS[0].id);
  const [activeTab, setActiveTab] = useState<PatternTab>("preview");
  const [copied, setCopied] = useState(false);

  const activePattern: BpjsUxPattern =
    BPJS_UX_PATTERNS.find((p) => p.id === activeId) || BPJS_UX_PATTERNS[0];

  const copyHtml = () => {
    navigator.clipboard?.writeText(activePattern.htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900">
      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition"
            >
              <ArrowLeft size={14} />
              <span>Portal</span>
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shadow-2xs">
                <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-extrabold text-[#003366] leading-tight">
                  UX Patterns &amp; Do / Don&apos;t Guide
                </h1>
                <p className="text-[11px] text-slate-500">
                  Pola interaksi standar BPJS Kesehatan — Pratinjau, Pedoman, Aksesibilitas &amp; Kode
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/${locale}/get-started`}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition"
            >
              Get Started
            </Link>
            <Link
              href={`/${locale}/storybook`}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition"
            >
              Storybook
            </Link>
            <Link
              href={`/${locale}/builder`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white text-xs font-bold shadow-xs hover:brightness-105 transition"
            >
              <Layers size={13} />
              <span>Buka Visual Studio</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Pattern Directory */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-2xl p-3 space-y-2 shadow-xs">
          <div className="px-2 pt-1 pb-2 border-b border-slate-100 flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Pola Interaksi ({BPJS_UX_PATTERNS.length})
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200">
              WCAG AA
            </span>
          </div>

          <nav aria-label="Daftar UX Patterns" className="space-y-1">
            {BPJS_UX_PATTERNS.map((pattern) => {
              const active = pattern.id === activePattern.id;
              return (
                <button
                  key={pattern.id}
                  type="button"
                  onClick={() => {
                    setActiveId(pattern.id);
                    setActiveTab("preview");
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                    active
                      ? "bg-[#F3F8FF] border-[#0E64DF] text-[#003366]"
                      : "bg-white border-transparent hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {pattern.category}
                  </div>
                  <div className="text-xs font-extrabold mt-0.5">{pattern.title}</div>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Detail Panel (Atlassian 4-Tab Model) */}
        <main className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* Header Card */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0E64DF] border border-blue-200 text-[11px] font-bold">
                  <Sparkles size={12} />
                  <span>{activePattern.category}</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#003366]">
                  {activePattern.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activePattern.summary}
                </p>
              </div>

              <Link
                href={`/${locale}/builder`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold transition shrink-0"
              >
                <span>Terapkan di Visual Studio</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            {/* BPJS Context Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-bold text-slate-500">Contoh Kasus BPJS:</span>
              {activePattern.bpjsUseCases.map((uc) => (
                <span
                  key={uc}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {uc}
                </span>
              ))}
            </div>

            {/* Unified 4-Tab Bar (Examples · Usage Do/Don't · Accessibility · Code) */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
              {[
                { key: "preview", label: "Pratinjau Interaktif", icon: Eye },
                { key: "usage", label: "Usage (Do & Don't)", icon: CheckCircle2 },
                { key: "a11y", label: "Aksesibilitas & Keyboard", icon: ShieldCheck },
                { key: "code", label: "Kode HTML", icon: Code2 },
              ].map((t) => {
                const Icon = t.icon;
                const selected = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key as PatternTab)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      selected
                        ? "bg-[#0E64DF] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={14} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tab Content */}
          {activeTab === "preview" && (
            <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-inner">
              <PatternLiveDemo patternId={activePattern.id} />
            </section>
          )}

          {activeTab === "usage" && (
            <section className="space-y-4">
              {/* When to use / When not to use */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#00803f] flex items-center gap-1.5">
                    <CheckCircle2 size={15} />
                    <span>Kapan Digunakan</span>
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
                    {activePattern.whenToUse.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-rose-200 rounded-2xl p-5 space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                    <XCircle size={15} />
                    <span>Kapan Tidak Digunakan</span>
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
                    {activePattern.whenNotToUse.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Visual Do & Don't Cards */}
              <div className="space-y-3">
                {activePattern.doDonts.map((pair, idx) => (
                  <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white border border-emerald-200 border-t-4 border-t-[#009b4d] rounded-2xl p-4 space-y-1.5 shadow-2xs">
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#00803f] uppercase">
                        <CheckCircle2 size={13} /> Do (Lakukan)
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900">{pair.doTitle}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{pair.doDesc}</p>
                    </div>

                    <div className="bg-white border border-rose-200 border-t-4 border-t-rose-600 rounded-2xl p-4 space-y-1.5 shadow-2xs">
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-rose-700 uppercase">
                        <XCircle size={13} /> Don&apos;t (Hindari)
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900">{pair.dontTitle}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{pair.dontDesc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === "a11y" && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#003366] flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#009b4d]" />
                  <span>Persyaratan Aksesibilitas (WCAG 2.1 AA)</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed list-disc pl-4">
                  {activePattern.a11yNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#003366] flex items-center gap-2">
                  <Keyboard size={16} className="text-[#0E64DF]" />
                  <span>Interaksi Keyboard</span>
                </h3>
                <div className="divide-y divide-slate-100">
                  {activePattern.keyboard.map((kb) => (
                    <div key={kb.key} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                      <kbd className="px-2 py-1 rounded-lg bg-slate-100 border border-slate-300 font-mono text-[11px] font-extrabold text-slate-800 shrink-0">
                        {kb.key}
                      </kbd>
                      <span className="text-slate-600 text-right">{kb.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {activeTab === "code" && (
            <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-extrabold text-[#003366]">
                  Contoh Markup HTML Semantik ({activePattern.id}.html)
                </span>
                <button
                  type="button"
                  onClick={copyHtml}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {copied ? <Check size={13} className="text-[#009b4d]" /> : <Copy size={13} />}
                  <span>{copied ? "Tersalin!" : "Salin HTML"}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#0f172a] text-emerald-300 text-xs font-mono overflow-x-auto leading-relaxed">
                <code>{activePattern.htmlCode}</code>
              </pre>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
