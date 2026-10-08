"use client";

import { useState, useEffect } from "react";
import { Copy, Check, Palette, Ruler, Type, Box, Sliders, X, Sparkles } from "lucide-react";

export function BpjsTokensExplorer() {
  const [isOpen, setIsOpen] = useState(false);
  const [tokenTab, setTokenTab] = useState<"primitive" | "semantic" | "component">("primitive");
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Listen for programmatic event to open tokens modal
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener("open-bpjs-tokens-modal", handleOpen);
    return () => {
      window.removeEventListener("open-bpjs-tokens-modal", handleOpen);
    };
  }, []);

  // Intercept any click to '#tokens-bpjs' so it opens this modal instead of scrolling
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (target && target.getAttribute("href") === "#tokens-bpjs") {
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

  const copyVal = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedToken(val);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const primitiveColors = [
    { name: "bpjs-blue-900", hex: "#003366", usage: "Corporate Navy / App Bar" },
    { name: "bpjs-blue-700", hex: "#0055a4", usage: "Navy Medium / Hover" },
    { name: "bpjs-blue-500", hex: "#0078c8", usage: "Accent Blue / Links" },
    { name: "bpjs-teal-500", hex: "#009e7f", usage: "Primary Green JKN" },
    { name: "bpjs-orange-500", hex: "#e8771e", usage: "Aksen Oranye" },
    { name: "bpjs-gray-900", hex: "#1a1a2e", usage: "Teks Utama" },
    { name: "bpjs-gray-700", hex: "#4a5568", usage: "Teks Sekunder" },
    { name: "bpjs-gray-500", hex: "#718096", usage: "Teks Muted" },
    { name: "bpjs-gray-100", hex: "#edf2f7", usage: "Latar Belakang / Border" },
    { name: "bpjs-green-600", hex: "#2f855a", usage: "Status Sukses" },
    { name: "bpjs-yellow-400", hex: "#ecc94b", usage: "Status Peringatan" },
    { name: "bpjs-red-600", hex: "#c53030", usage: "Status Bahaya" },
  ];

  const semanticTokens = [
    { name: "--bpjs-color-primary", value: "#009b4d", ref: "{primitive.color.bpjs-teal-500}", desc: "Warna Utama Tombol, Badge & Aksen Aktif" },
    { name: "--bpjs-color-secondary", value: "#003366", ref: "{primitive.color.bpjs-blue-900}", desc: "Warna Bilah Navigasi / Header Korporat" },
    { name: "--bpjs-color-accent", value: "#0078c8", ref: "{primitive.color.bpjs-blue-500}", desc: "Warna Tautan & Fokus Papan Ketik" },
    { name: "--bpjs-color-danger", value: "#c53030", ref: "{primitive.color.bpjs-red-600}", desc: "Pesan Galat & Tombol Pembatalan Kritis" },
    { name: "--bpjs-color-success", value: "#2f855a", ref: "{primitive.color.bpjs-green-600}", desc: "Indikator Kepesertaan Aktif / Klaim Selesai" },
    { name: "--bpjs-color-warning", value: "#ecc94b", ref: "{primitive.color.bpjs-yellow-400}", desc: "Peringatan Dokumen / Masa Tenggang" },
    { name: "--bpjs-color-surface", value: "#ffffff", ref: "{primitive.color.bpjs-white}", desc: "Latar Kartu, Modal & Formulir (Light Mode)" },
    { name: "--bpjs-color-text-main", value: "#1a1a2e", ref: "{primitive.color.bpjs-gray-900}", desc: "Teks Judul & Label Formulir" },
  ];

  const componentTokens = [
    { comp: "Button", token: "button.bg-color", value: "var(--bpjs-color-primary)", desc: "Warna dasar tombol utama (#009b4d)" },
    { comp: "Button", token: "button.radius", value: "8px (bpjs-radius-md)", desc: "Sudut lengkung tombol standar" },
    { comp: "Card", token: "card.radius", value: "16px (bpjs-radius-lg)", desc: "Sudut lengkung kontainer kartu" },
    { comp: "Card", token: "card.shadow", value: "0 4px 6px -1px rgba(26,26,46,0.08)", desc: "Bayangan lembut kartu" },
    { comp: "Badge", token: "badge.radius", value: "9999px (bpjs-radius-full)", desc: "Radius pil lencana status" },
    { comp: "Table", token: "table.header-bg", value: "#f8fafc", desc: "Latar belakang kepala tabel (thead th)" },
    { comp: "Alert", token: "alert.border-left", value: "4px solid var(--bpjs-color-primary)", desc: "Aksen strip kiri umpan balik" },
  ];

  // If not open, render nothing in the main landing page flow
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tokens-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="bg-white max-w-4xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 bg-slate-50/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 font-bold text-xl shadow-xs shrink-0">
              🎨
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  id="tokens-modal-title"
                  className="text-base sm:text-lg font-extrabold text-[#003366]"
                >
                  W3C Design Tokens BPJS Kesehatan
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200 font-bold">
                  PRD §2 • Single Source of Truth
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Struktur 3 lapis W3C DTCG: primitives.json → semantic.json → components.json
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

        {/* Tab Switcher */}
        <div className="px-4 sm:px-6 pt-4 pb-2 bg-slate-50/60 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setTokenTab("primitive")}
              className={`flex-1 min-w-[120px] px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tokenTab === "primitive"
                  ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#003366] hover:bg-white"
              }`}
            >
              1. Primitives (Skala Dasar)
            </button>
            <button
              type="button"
              onClick={() => setTokenTab("semantic")}
              className={`flex-1 min-w-[120px] px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tokenTab === "semantic"
                  ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#003366] hover:bg-white"
              }`}
            >
              2. Semantics (Makna Peran)
            </button>
            <button
              type="button"
              onClick={() => setTokenTab("component")}
              className={`flex-1 min-w-[120px] px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tokenTab === "component"
                  ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#003366] hover:bg-white"
              }`}
            >
              3. Components (Spesifik Elemen)
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-6 bg-white">
          {tokenTab === "primitive" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Skala Warna Primitif (Klik kotak untuk menyalin kode HEX):
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  {copiedToken ? `✓ ${copiedToken} tersalin` : "12 Nilai Baku"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {primitiveColors.map((c) => (
                  <div
                    key={c.name}
                    onClick={() => copyVal(c.hex)}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-[#009b4d] transition-all cursor-pointer group space-y-2.5 shadow-2xs"
                  >
                    <div
                      className="h-12 rounded-xl border border-slate-200 shadow-inner group-hover:scale-102 transition-transform"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-[#003366]">
                        <span className="font-mono truncate">{c.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono shrink-0 ml-1">
                          {c.hex}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-1">{c.usage}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Spacing, Radius, Typography summary cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-xs font-bold uppercase text-[#009b4d] flex items-center gap-1.5">
                    <Ruler size={14} /> Skala Spasi (Spacing)
                  </span>
                  <p className="text-xs text-slate-700 font-mono leading-relaxed">
                    2xs: 4px | xs: 8px | sm: 12px | md: 16px | lg: 24px | xl: 32px | 2xl: 48px
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-xs font-bold uppercase text-[#009b4d] flex items-center gap-1.5">
                    <Box size={14} /> Sudut Lengkung (Radius)
                  </span>
                  <p className="text-xs text-slate-700 font-mono leading-relaxed">
                    none: 0px | sm: 4px | md: 8px | lg: 16px | full: 9999px
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-xs font-bold uppercase text-[#009b4d] flex items-center gap-1.5">
                    <Type size={14} /> Tipografi (Typography)
                  </span>
                  <p className="text-xs text-slate-700 font-mono leading-relaxed">
                    Open Sans (WOFF2) • 0.75rem (12px) - 1.875rem (30px)
                  </p>
                </div>
              </div>
            </div>
          )}

          {tokenTab === "semantic" && (
            <div className="space-y-4">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Token Semantik Terpetakan (tokens/semantic.json)
              </div>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">CSS Custom Property</th>
                      <th className="py-3 px-4">Nilai Resolusi</th>
                      <th className="py-3 px-4">Referensi Primitif</th>
                      <th className="py-3 px-4">Tujuan Penggunaan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {semanticTokens.map((t) => (
                      <tr key={t.name} className="hover:bg-slate-50 transition">
                        <td className="py-3 px-4 text-[#009b4d] font-bold">{t.name}</td>
                        <td className="py-3 px-4 flex items-center gap-2">
                          <span
                            className="w-3.5 h-3.5 rounded border border-slate-300 inline-block shrink-0"
                            style={{ backgroundColor: t.value }}
                          />
                          <span className="text-slate-800">{t.value}</span>
                        </td>
                        <td className="py-3 px-4 text-slate-500">{t.ref}</td>
                        <td className="py-3 px-4 font-sans text-slate-600">{t.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tokenTab === "component" && (
            <div className="space-y-4">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Token Spesifik Komponen (tokens/components.json)
              </div>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Komponen</th>
                      <th className="py-3 px-4">Nama Token</th>
                      <th className="py-3 px-4">Nilai Nilai / Variabel</th>
                      <th className="py-3 px-4">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {componentTokens.map((c, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition">
                        <td className="py-3 px-4 text-[#003366] font-bold font-sans">{c.comp}</td>
                        <td className="py-3 px-4 text-[#009b4d]">{c.token}</td>
                        <td className="py-3 px-4 text-slate-700">{c.value}</td>
                        <td className="py-3 px-4 font-sans text-slate-600">{c.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-5 border-t border-slate-200 bg-slate-50 gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Check size={14} className="text-[#009b4d]" />
            <span>Format W3C JSON dikompilasi otomatis ke CSS Variables, SCSS, dan Tailwind tokens.</span>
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
