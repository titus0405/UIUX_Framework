"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Puck, type Data } from "@measured/puck";
import "@measured/puck/dist/index.css";
import { bpjsPuckConfig, type BpjsPuckProps } from "@/lib/puck/puck-config";
import { BPJS_PUCK_TEMPLATES } from "@/lib/puck/initial-data";
import {
  ArrowLeft,
  Sparkles,
  Download,
  Copy,
  Check,
  RotateCcw,
  ShieldCheck,
  Layers,
  FileCode,
  ExternalLink,
} from "lucide-react";

const PUCK_STORAGE_KEY = "bpjs-puck-studio-data-v1";

export function PuckStudioEditor() {
  const [data, setData] = useState<Data<BpjsPuckProps>>(BPJS_PUCK_TEMPLATES.dashboard.data);
  const [isMounted, setIsMounted] = useState(false);
  const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>("dashboard");
  const [notice, setNotice] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportedJson, setExportedJson] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const [puckVersion, setPuckVersion] = useState(0);

  // Restore saved layout from localStorage if available
  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem(PUCK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.content) {
          setData(parsed);
        }
      }
    } catch {
      // Fallback to default
    }
  }, []);

  const showNotification = useCallback((msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3000);
  }, []);

  // Handle template switch
  const handleSelectTemplate = (key: string) => {
    if (!BPJS_PUCK_TEMPLATES[key]) return;
    const tmpl = BPJS_PUCK_TEMPLATES[key];
    setSelectedTemplateKey(key);
    setData(tmpl.data);
    setPuckVersion((v) => v + 1);
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(tmpl.data));
    } catch {}
    showNotification(`Template "${tmpl.name}" berhasil dimuat ke kanvas BPJS Studio!`);
  };

  // Save changes
  const handlePublish = async (newData: Data<BpjsPuckProps>) => {
    setData(newData);
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(newData));
    } catch {}
    showNotification("Tata letak berhasil disimpan ke penyimpanan lokal!");
  };

  // Open Export Modal
  const handleOpenExport = () => {
    setExportedJson(JSON.stringify(data, null, 2));
    setShowExportModal(true);
  };

  // Download JSON file
  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bpjs-studio-layout-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification("Berkas JSON tata letak berhasil diunduh!");
  };

  // Reset to default
  const handleReset = () => {
    if (confirm("Reset kanvas kembali ke template default?")) {
      const tmpl = BPJS_PUCK_TEMPLATES[selectedTemplateKey] || BPJS_PUCK_TEMPLATES.dashboard;
      setData(tmpl.data);
      setPuckVersion((v) => v + 1);
      try {
        localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(tmpl.data));
      } catch {}
      showNotification(`Kanvas berhasil direset ke template ${tmpl.name}!`);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-semibold">Memuat BPJS Visual Studio...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      {/* Toast Notification */}
      {notice && (
        <div className="fixed top-16 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg animate-bounce">
          <Sparkles size={16} />
          <span>{notice}</span>
        </div>
      )}

      {/* Top Studio Control Bar */}
      <header className="h-14 border-b border-slate-800 bg-slate-950/95 backdrop-blur px-4 flex items-center justify-between shrink-0 z-40">
        {/* Left: Brand & Back */}
        <div className="flex items-center gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition"
            title="Kembali ke Portal Dokumentasi"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Kembali</span>
          </a>

          <div className="h-4 w-px bg-slate-800 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0">
              <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xs sm:text-sm tracking-tight text-white">
                  BPJS Visual Studio
                </span>
                <span className="text-[10px] px-2 py-0.2 rounded-full font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  BPJS BEM
                </span>
              </div>
              <span className="text-[10px] text-slate-400 hidden md:block">
                Drag-and-Drop Page Builder & WYSIWYG Editor
              </span>
            </div>
          </div>
        </div>

        {/* Center: Template Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">Template:</span>
          <select
            value={selectedTemplateKey}
            onChange={(e) => handleSelectTemplate(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 transition cursor-pointer max-w-[200px] sm:max-w-xs md:max-w-sm"
          >
            <optgroup label="Autentikasi (2 Template)">
              <option value="login">1. Halaman Masuk (Login)</option>
              <option value="lupa-password">2. Halaman Lupa Kata Sandi</option>
            </optgroup>
            <optgroup label="Dashboard & Penyajian Data (4 Template)">
              <option value="dashboard">3. Dashboard Utama JKN</option>
              <option value="data-list-filter">4. Daftar Data (Filter & Paginasi)</option>
              <option value="detail-page">8. Detail Data Peserta</option>
              <option value="report">11. Cetak & Rekapitulasi Laporan</option>
            </optgroup>
            <optgroup label="Formulir & Masukan (4 Template)">
              <option value="form-single-col">5. Formulir Satu Kolom</option>
              <option value="form-two-col">6. Formulir Dua Kolom</option>
              <option value="wizard-form">7. Formulir Bertahap (Wizard Form)</option>
              <option value="upload-file">9. Unggah Berkas & Dokumen</option>
            </optgroup>
            <optgroup label="Pengaturan & Shell (2 Template)">
              <option value="settings">10. Pengaturan Aplikasi (Settings)</option>
              <option value="app-shell">15. Kerangka Aplikasi (App Shell)</option>
            </optgroup>
            <optgroup label="Galat / Error HTTP (3 Template)">
              <option value="error-403">12. Galat 403 (Akses Ditolak)</option>
              <option value="error-404">13. Galat 404 (Halaman Tidak Ditemukan)</option>
              <option value="error-500">14. Galat 500 (Gangguan Server)</option>
            </optgroup>
            <optgroup label="Kanvas Desain">
              <option value="blank">⬜ Kanvas Kosong (Mulai dari Nol)</option>
            </optgroup>
          </select>
        </div>

        {/* Right Actions: Export, Download & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title="Reset ke Default"
          >
            <RotateCcw size={15} />
          </button>

          <button
            onClick={handleOpenExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition"
            title="Ekspor Struktur JSON"
          >
            <FileCode size={14} className="text-emerald-400" />
            <span className="hidden sm:inline">Ekspor JSON</span>
          </button>

          <button
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition"
            title="Unduh Berkas JSON"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Unduh</span>
          </button>
        </div>
      </header>

      {/* Puck Workspace (Full Height 100vh - header) */}
      <div className="flex-1 overflow-hidden relative">
        <Puck
          key={`${selectedTemplateKey}-${puckVersion}`}
          config={bpjsPuckConfig}
          data={data}
          onPublish={handlePublish}
          iframe={{ enabled: false }}
          headerTitle="BPJS Design System Editor"
        />
      </div>

      {/* Export JSON Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileCode className="text-emerald-400" size={18} />
                <h3 className="font-bold text-sm text-white">Struktur Data Tata Letak (BPJS JSON)</h3>
              </div>
              <button
                onClick={() => setShowExportModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Data JSON ini merepresentasikan hierarki seluruh komponen, zona drop, dan nilai properti yang telah disusun di kanvas BPJS Studio.
            </p>

            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300 max-h-72 overflow-y-auto">
              {exportedJson}
            </pre>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => copyToClipboard(exportedJson)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white transition"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copied ? "Tersalin ke Clipboard!" : "Salin JSON"}</span>
              </button>

              <button
                onClick={() => setShowExportModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
