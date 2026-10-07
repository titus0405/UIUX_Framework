"use client";

import { useState } from "react";
import {
  Zap,
  Check,
  Copy,
  X,
  Layers,
  ArrowRight,
  Code2,
  FileCode,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

type FrameworkTab = "html" | "react" | "vue" | "laravel" | "angular";

const FRAMEWORK_SNIPPETS: Record<
  FrameworkTab,
  { label: string; file: string; code: string }
> = {
  html: {
    label: "HTML Statis",
    file: "index.html",
    code: `<!-- 1. Sisipkan bpjs.css pada elemen <head> -->
<link rel="stylesheet" href="/dist/bpjs.css">

<!-- 2. Gunakan komponen standar BEM BPJS Kesehatan langsung -->
<header class="bpjs-app-bar">
  <a href="#" class="bpjs-app-bar__brand">BPJS Kesehatan</a>
</header>

<main class="bpjs-container">
  <button type="button" class="bpjs-button">Simpan Data Peserta</button>
  <button type="button" class="bpjs-button bpjs-button--secondary">Batal</button>
  
  <div class="bpjs-alert" role="alert">
    <strong>Sukses:</strong> Pengajuan klaim JKN berhasil diverifikasi.
  </div>
</main>`,
  },
  react: {
    label: "React / Next.js",
    file: "app/layout.tsx atau src/App.tsx",
    code: `// 1. Impor stylesheet resmi BPJS di level Root
import "@uif/design-system/dist/bpjs.css";

// 2. Gunakan markup BEM tanpa ketergantungan library pihak ketiga
export function PatientProfile() {
  return (
    <div className="bpjs-card">
      <h3 className="bpjs-card__title">Informasi Peserta JKN</h3>
      <p className="bpjs-card__body">Status: Aktif (FKTP Pratama Sehat)</p>
      
      <div className="bpjs-button-group">
        <button type="button" className="bpjs-button">
          Cetak Kartu
        </button>
        <button type="button" className="bpjs-button bpjs-button--outline">
          Ubah Faskes
        </button>
      </div>
    </div>
  );
}`,
  },
  vue: {
    label: "Vue 3 / Vite",
    file: "src/main.js atau App.vue",
    code: `<!-- 1. Impor stylesheet pada entry point -->
<script setup>
import '@uif/design-system/dist/bpjs.css';
</script>

<!-- 2. Template Vue dengan kelas BEM standar -->
<template>
  <header class="bpjs-app-bar">
    <div class="bpjs-app-bar__brand">Portal Faskes BPJS</div>
  </header>
  
  <div class="bpjs-container">
    <button class="bpjs-button" @click="submitClaim">
      Kirim Berkas Klaim
    </button>
  </div>
</template>`,
  },
  laravel: {
    label: "Laravel / Blade",
    file: "resources/views/layouts/app.blade.php",
    code: `{{-- 1. Sisipkan di layout utama Blade --}}
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>Portal BPJS Kesehatan</title>
  <link rel="stylesheet" href="{{ asset('css/bpjs.css') }}">
</head>
<body>
  {{-- 2. Gunakan komponen BEM di seluruh view Blade --}}
  <div class="bpjs-app-bar">
    <span class="bpjs-app-bar__brand">Sistem Informasi Eksekutif BPJS</span>
  </div>

  <div class="bpjs-container">
    @yield('content')
  </div>
</body>
</html>`,
  },
  angular: {
    label: "Angular",
    file: "angular.json",
    code: `// 1. Daftarkan bpjs.css pada berkas angular.json
{
  "projects": {
    "bpjs-app": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "src/styles.css",
              "node_modules/@uif/design-system/dist/bpjs.css"
            ]
          }
        }
      }
    }
  }
}

// 2. Pada template komponen (app.component.html)
// <button class="bpjs-button">Verifikasi NIK</button>`,
  },
};

export function BpjsPillars() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<FrameworkTab>("html");
  const [copied, setCopied] = useState(false);

  const copySnippet = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (id: string) => {
    setIsModalOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 4 Core Pillars matching BRD §2 & PRD §1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6" aria-label="Pilar Utama">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Framework-Agnostic (Interactive Clickable Card) */}
          <div
            onClick={() => setIsModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsModalOpen(true);
              }
            }}
            tabIndex={0}
            role="button"
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 cursor-pointer text-left relative focus:outline-none focus:ring-2 focus:ring-[#009b4d] focus:ring-offset-2 transition-all"
            title="Klik untuk membuka panduan integrasi Framework-Agnostic"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#009b4d] font-bold text-lg group-hover:scale-105 transition-transform">
                ⚡
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200 group-hover:bg-[#009b4d] group-hover:text-white transition-colors">
                Buka Panduan ↗
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-[#009b4d] transition-colors flex items-center gap-1.5">
              <span>Framework-Agnostic</span>
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Aset CSS standar (<code className="text-[#009b4d] font-semibold">bpjs.css</code>) tanpa ketergantungan runtime JS. Kompatibel di React, Vue, Angular, Laravel, maupun HTML statis.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-[#009b4d] group-hover:translate-x-1 transition-transform">
              <span>Pelajari Integrasi 5 Stack & Komponen →</span>
            </div>
          </div>

          {/* Card 2: 14 Skeleton Templates (Links to #templates) */}
          <a
            href="#templates"
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 block text-left transition-all"
            title="Buka 14 Skeleton Templates"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold text-lg group-hover:scale-105 transition-transform">
                📐
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                PRD §4
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-teal-700 transition-colors">
              14 Skeleton Templates
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Login, Dashboard, Data List Filter, Form 1 & 2 Kolom, Wizard, Detail, Upload, Settings, Report, Error 403/404/500, dan App Shell.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-teal-700 group-hover:translate-x-1 transition-transform">
              <span>Lihat 15 Template Resmi →</span>
            </div>
          </a>

          {/* Card 3: WCAG 2.1 Level AA (Links to #aksesibilitas-bpjs) */}
          <a
            href="#aksesibilitas-bpjs"
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 block text-left transition-all"
            title="Buka Standar Aksesibilitas WCAG 2.1 AA"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0078c8] font-bold text-lg group-hover:scale-105 transition-transform">
                ♿
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0078c8] border border-blue-200">
                Skor 98/100
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-[#0078c8] transition-colors">
              WCAG 2.1 Level AA
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Rasio kontras minimal 4,5:1, navigasi papan ketik 100%, penanda fokus 2px/3px, atribut ARIA semantik, dan skor Lighthouse 98/100.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-[#0078c8] group-hover:translate-x-1 transition-transform">
              <span>Cek Hasil Audit Aksesibilitas →</span>
            </div>
          </a>

          {/* Card 4: W3C Design Tokens (Links to #tokens-bpjs) */}
          <a
            href="#tokens-bpjs"
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 block text-left transition-all"
            title="Buka Design Tokens W3C"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 font-bold text-lg group-hover:scale-105 transition-transform">
                🎨
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                W3C Spec
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-amber-700 transition-colors">
              W3C Design Tokens
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Single source of truth berbasis JSON 3 lapis (Primitives, Semantic, Components) yang dikompilasi otomatis ke CSS custom properties.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-amber-700 group-hover:translate-x-1 transition-transform">
              <span>Eksplorasi Token Desain →</span>
            </div>
          </a>
        </div>
      </section>

      {/* Interactive Modal: Panduan Arsitektur & Integrasi Framework-Agnostic */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="framework-agnostic-title"
        >
          <div className="bg-white max-w-3xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-slate-50/90">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#009b4d] font-black text-xl shadow-xs">
                  ⚡
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3
                      id="framework-agnostic-title"
                      className="text-lg font-extrabold text-[#003366]"
                    >
                      Arsitektur Framework-Agnostic BPJS Kesehatan
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#009b4d] border border-emerald-200 font-bold">
                      BRD §2.5 & PRD §1
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Zero-dependency CSS framework • Konvensi BEM <code className="text-[#009b4d] font-semibold">bpjs-*</code> • Tanpa lock-in teknologi
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition"
                title="Tutup dialog"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-auto p-5 sm:p-6 space-y-6 bg-white">
              {/* Highlight Pillars Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                  <div className="text-xs font-bold text-[#009b4d] flex items-center gap-1.5">
                    <Check size={14} /> Zero Runtime JS
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Aset CSS murni tanpa overhead JS, performa render secepat kilat.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-1">
                  <div className="text-xs font-bold text-[#0078c8] flex items-center gap-1.5">
                    <ShieldCheck size={14} /> Bebas Vendor Lock-in
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Dapat dipakai di React, Vue, Angular, Laravel, maupun aplikasi warisan (legacy).
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                  <div className="text-xs font-bold text-amber-700 flex items-center gap-1.5">
                    <Code2 size={14} /> Konvensi Standar BEM
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Penamaan kelas konsisten <code className="text-[#003366]">bpjs-[blok]__[elemen]</code>.
                  </p>
                </div>
              </div>

              {/* Framework Code Tabs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Pilih Panduan Integrasi Framework:
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">
                    {FRAMEWORK_SNIPPETS[activeTab].file}
                  </span>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200">
                  {(
                    Object.keys(FRAMEWORK_SNIPPETS) as FrameworkTab[]
                  ).map((key) => {
                    const isActive = activeTab === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveTab(key)}
                        className={`flex-1 min-w-[100px] px-3 py-2 rounded-xl text-xs font-bold transition ${
                          isActive
                            ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white shadow-sm"
                            : "text-slate-600 hover:text-[#003366] hover:bg-white"
                        }`}
                      >
                        {FRAMEWORK_SNIPPETS[key].label}
                      </button>
                    );
                  })}
                </div>

                {/* Code Block */}
                <div className="relative rounded-2xl border border-slate-800 bg-[#0f172a] p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-auto max-h-[300px] shadow-inner">
                  <button
                    onClick={() =>
                      copySnippet(FRAMEWORK_SNIPPETS[activeTab].code)
                    }
                    className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition z-10"
                    title="Salin cuplikan kode"
                  >
                    {copied ? (
                      <Check size={13} className="text-emerald-400" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>{copied ? "Tersalin!" : "Salin Kode"}</span>
                  </button>
                  <pre className="pr-20">
                    <code>{FRAMEWORK_SNIPPETS[activeTab].code}</code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-5 border-t border-slate-200 bg-slate-50 gap-3">
              <span className="text-xs text-slate-600 text-center sm:text-left">
                Tersedia 40+ Komponen BEM & 15 Template Skeleton siap pakai.
              </span>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  onClick={() => scrollToSection("komponen-bpjs")}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white hover:brightness-105 shadow-sm transition"
                >
                  <Layers size={14} />
                  <span>Jelajahi 40+ Komponen BEM</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
