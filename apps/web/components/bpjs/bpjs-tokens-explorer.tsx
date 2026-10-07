"use client";

import { useState } from "react";
import { Copy, Check, Palette, Ruler, Type, Box, Sliders } from "lucide-react";

export function BpjsTokensExplorer() {
  const [tokenTab, setTokenTab] = useState<"primitive" | "semantic" | "component">("primitive");
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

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

  return (
    <section id="tokens-bpjs" className="scroll-mt-24 space-y-8" aria-label="Design Tokens BPJS">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009b4d] uppercase tracking-widest mb-2">
            <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-4 h-4 object-contain" />
            <span>Spesifikasi PRD §2 • Arsitektur W3C Design Tokens</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] tracking-tight">
            Design Tokens (Single Source of Truth)
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg max-w-2xl leading-relaxed">
            Struktur 3 lapis berbasis format standar W3C (<code className="text-[#009b4d] font-semibold">primitives.json</code> → <code className="text-[#009b4d] font-semibold">semantic.json</code> → <code className="text-[#009b4d] font-semibold">components.json</code>) yang dikompilasi otomatis menjadi variabel CSS dan SCSS.
          </p>
        </div>

        {/* 3 Tabs */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => setTokenTab("primitive")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              tokenTab === "primitive"
                ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white font-extrabold shadow-sm"
                : "text-slate-600 hover:text-[#003366]"
            }`}
          >
            1. Primitives (Dasar)
          </button>
          <button
            onClick={() => setTokenTab("semantic")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              tokenTab === "semantic"
                ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white font-extrabold shadow-sm"
                : "text-slate-600 hover:text-[#003366]"
            }`}
          >
            2. Semantics (Makna)
          </button>
          <button
            onClick={() => setTokenTab("component")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              tokenTab === "component"
                ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white font-extrabold shadow-sm"
                : "text-slate-600 hover:text-[#003366]"
            }`}
          >
            3. Components (Elemen)
          </button>
        </div>
      </div>

      {/* Content depending on tab */}
      {tokenTab === "primitive" && (
        <div className="space-y-6">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Skala Warna Primitif (tokens/primitives.json)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {primitiveColors.map((c) => (
              <div
                key={c.name}
                onClick={() => copyVal(c.hex)}
                className="glass-panel glass-panel-hover p-4 rounded-2xl border border-slate-200/90 shadow-sm cursor-pointer group space-y-3"
              >
                <div
                  className="h-14 rounded-xl border border-slate-200 shadow-inner transition-transform group-hover:scale-105"
                  style={{ backgroundColor: c.hex }}
                />
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#003366]">
                    <span className="font-mono">{c.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{c.hex}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">{c.usage}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold uppercase text-[#009b4d] flex items-center gap-1.5">
                <Ruler size={14} /> Skala Spasi (Spacing)
              </span>
              <p className="text-xs text-slate-700 font-mono">
                2xs: 4px | xs: 8px | sm: 12px | md: 16px | lg: 24px | xl: 32px | 2xl: 48px
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold uppercase text-[#009b4d] flex items-center gap-1.5">
                <Box size={14} /> Sudut Lengkung (Radius)
              </span>
              <p className="text-xs text-slate-700 font-mono">
                none: 0px | sm: 4px | md: 8px | lg: 16px | full: 9999px
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold uppercase text-[#009b4d] flex items-center gap-1.5">
                <Type size={14} /> Tipografi (Typography)
              </span>
              <p className="text-xs text-slate-700 font-mono">
                Open Sans (WOFF2) • 0.75rem - 1.875rem
              </p>
            </div>
          </div>
        </div>
      )}

      {tokenTab === "semantic" && (
        <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md overflow-hidden space-y-4">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Token Semantik Terpetakan (tokens/semantic.json)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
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
                      <span className="w-3.5 h-3.5 rounded border border-slate-300 inline-block" style={{ backgroundColor: t.value }} />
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
        <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md overflow-hidden space-y-4">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Token Spesifik Komponen (tokens/components.json)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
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
    </section>
  );
}
