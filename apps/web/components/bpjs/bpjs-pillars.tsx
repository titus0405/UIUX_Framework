"use client";

import { useState, useEffect } from "react";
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
  Terminal,
  Download,
} from "lucide-react";

type FrameworkTab = "html" | "react" | "vue" | "laravel" | "angular";

interface FrameworkDetail {
  id: FrameworkTab;
  label: string;
  icon: string;
  tag: string;
  badge: string;
  badgeColor: string;
  description: string;
  folderPath: string;
  command: string;
  liveDemoUrl?: string;
  componentsProvided: string[];
  snippetFile: string;
  code: string;
}

const FRAMEWORK_DATA: Record<FrameworkTab, FrameworkDetail> = {
  html: {
    id: "html",
    label: "HTML5 Statis",
    icon: "🌐",
    tag: "Stack 1",
    badge: "Zero Build Tools",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    description:
      "Aset CSS murni tanpa Node.js/bundler. Sangat ideal untuk aplikasi warisan (legacy), PHP Native, CodeIgniter, atau integrasi cepat.",
    folderPath: "examples/01-html-static/",
    command: "npx serve examples/01-html-static",
    liveDemoUrl: "/examples/01-html-static/index.html",
    componentsProvided: [
      "App Bar Baku (.bpjs-app-bar)",
      "Kartu Informasi (.bpjs-card)",
      "Tabel Data Pasien (.bpjs-table)",
      "Modal Dialog Aksesibel (.bpjs-modal)",
      "Paginasi & Badge Status",
      "Tema Gelap & Density Switcher",
    ],
    snippetFile: "examples/01-html-static/index.html",
    code: `<!-- 1. Sisipkan bpjs.css pada elemen <head> -->
<link rel="stylesheet" href="/css/bpjs.css">

<!-- 2. Gunakan komponen standar BEM BPJS Kesehatan langsung -->
<header class="bpjs-app-bar">
  <a href="#" class="bpjs-app-bar__brand">BPJS Kesehatan</a>
</header>

<main class="bpjs-container">
  <button type="button" class="bpjs-button">Simpan Data Peserta</button>
  <button type="button" class="bpjs-button bpjs-button--secondary">Batal</button>
  
  <div class="bpjs-alert bpjs-alert--success" role="alert">
    <strong>Sukses:</strong> Pengajuan klaim JKN berhasil diverifikasi.
  </div>
</main>`,
  },
  react: {
    id: "react",
    label: "React / Next.js",
    icon: "⚛️",
    tag: "Stack 2",
    badge: "TypeScript TSX",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    description:
      "Pustaka komponen wrapper TSX siap pakai untuk React (Vite/CRA) dan Next.js App Router dengan pengetikan prop strict dan client hooks.",
    folderPath: "examples/02-react-nextjs/",
    command: "cd examples/02-react-nextjs && npm install && npm run dev",
    componentsProvided: [
      "<BpjsButton /> (primary, secondary, outline, danger)",
      "<BpjsCard /> (header, title, subtitle, footer)",
      "<BpjsInput /> (auto-id, helperText, errorMessage)",
      "<BpjsAlert /> (info, success, warning, danger)",
      "<BpjsBadge /> (indikator kepesertaan aktif)",
      "<BpjsModal /> (keyboard trap, Escape key dismiss)",
    ],
    snippetFile: "examples/02-react-nextjs/src/App.tsx",
    code: `// 1. Impor stylesheet resmi BPJS di level Root
import "@uif/design-system/dist/bpjs.css";
import { useState } from "react";
import { BpjsButton, BpjsCard, BpjsInput, BpjsBadge } from "./components/bpjs";

// 2. Gunakan wrapper components TSX dengan type-safety lengkap
export function PatientProfile() {
  const [nik, setNik] = useState("");
  
  return (
    <BpjsCard title="Informasi Peserta JKN">
      <BpjsInput 
        label="Nomor Induk Kependudukan (NIK)" 
        value={nik} 
        onChange={(e) => setNik(e.target.value)} 
        placeholder="16 digit NIK" 
      />
      <div className="bpjs-flex bpjs-gap-sm bpjs-mt-md">
        <BpjsButton variant="primary" onClick={() => alert("Cek NIK: " + nik)}>
          Verifikasi Peserta
        </BpjsButton>
        <BpjsBadge variant="success">Status: Aktif</BpjsBadge>
      </div>
    </BpjsCard>
  );
}`,
  },
  vue: {
    id: "vue",
    label: "Vue 3 / Vite",
    icon: "💚",
    tag: "Stack 3",
    badge: "Composition API",
    badgeColor: "bg-teal-50 text-teal-800 border-teal-200",
    description:
      "Komponen Vue 3 Single File Component (.vue) dengan TypeScript, dukungan v-model dua arah, emit bawaan, dan Vite HMR.",
    folderPath: "examples/03-vue-vite/",
    command: "cd examples/03-vue-vite && npm install && npm run dev",
    componentsProvided: [
      "<BpjsButton> (props variant, disabled, icon)",
      "<BpjsInput> (v-model support, errorMessage, helperText)",
      "<BpjsCard> (title, subtitle, slot body & footer)",
      "<BpjsAlert> (alert message, dismissible)",
      "<BpjsModal> (v-model show, teleport body)",
    ],
    snippetFile: "examples/03-vue-vite/src/App.vue",
    code: `<!-- 1. Komponen Vue 3 dengan v-model dua arah -->
<script setup lang="ts">
import { ref } from 'vue';
import { BpjsButton, BpjsCard, BpjsInput } from './components/bpjs';

const nomorBpjs = ref('');
const submitFaskes = () => {
  console.log('Mendaftarkan faskes nomor:', nomorBpjs.value);
};
</script>

<template>
  <BpjsCard title="Portal Pendaftaran FKTP">
    <BpjsInput
      v-model="nomorBpjs"
      label="Nomor Kartu BPJS"
      placeholder="13 Digit Nomor Kartu"
    />
    <BpjsButton class="bpjs-mt-md" @click="submitFaskes">
      Daftarkan Peserta
    </BpjsButton>
  </BpjsCard>
</template>`,
  },
  laravel: {
    id: "laravel",
    label: "Laravel Blade",
    icon: "🔴",
    tag: "Stack 4",
    badge: "Blade Components",
    badgeColor: "bg-rose-50 text-rose-800 border-rose-200",
    description:
      "Komponen Blade kustom <x-bpjs.*> terintegrasi dengan layout master, Vite compiler, helper asset(), dan proteksi CSRF.",
    folderPath: "examples/04-laravel-blade/",
    command: "cd examples/04-laravel-blade && composer install && npm install && npm run dev",
    componentsProvided: [
      "<x-bpjs.button> (primary, secondary, danger, outline)",
      "<x-bpjs.card> (title, slot default & footer)",
      "<x-bpjs.input> (name, label, value, required, error)",
      "<x-bpjs.alert> (success, warning, danger, info)",
      "<x-bpjs.badge> (status kepesertaan)",
    ],
    snippetFile: "resources/views/demo.blade.php",
    code: `{{-- Gunakan Tag Blade Komponen Kustom BPJS --}}
@extends('layouts.app')

@section('content')
  <x-bpjs.card title="Pengajuan Klaim Faskes Tingkat Lanjut">
    <form action="{{ route('klaim.store') }}" method="POST">
      @csrf
      <x-bpjs.input 
        name="no_sep" 
        label="Nomor Surat Eligibilitas Peserta (SEP)" 
        placeholder="SEP-2026-XXXX" 
        required 
      />
      <div class="bpjs-flex bpjs-gap-sm bpjs-mt-md">
        <x-bpjs.button type="submit" variant="primary">
          Kirim Berkas Klaim
        </x-bpjs.button>
        <x-bpjs.button type="reset" variant="secondary">
          Batal
        </x-bpjs.button>
      </div>
    </form>
  </x-bpjs.card>
@endsection`,
  },
  angular: {
    id: "angular",
    label: "Angular 17+",
    icon: "🅰️",
    tag: "Stack 5",
    badge: "Standalone Signals",
    badgeColor: "bg-red-50 text-red-800 border-red-200",
    description:
      "Arsitektur modern Angular Standalone Components, dukungan ControlValueAccessor untuk [(ngModel)], Signals, dan SCSS/CSS bundle.",
    folderPath: "examples/05-angular/",
    command: "cd examples/05-angular && npm install && ng serve",
    componentsProvided: [
      "<bpjs-button> (input variant, type, (clicked) output)",
      "<bpjs-card> (input title, subtitle, ng-content slots)",
      "<bpjs-input> (ControlValueAccessor, [(ngModel)] 2-way)",
      "<bpjs-alert> (input type, dismissible, (closed))",
      "<bpjs-badge> (input variant, label)",
    ],
    snippetFile: "src/app/app.component.ts",
    code: `// Komponen Standalone Angular 17+
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BpjsButtonComponent, BpjsCardComponent, BpjsInputComponent } from './components/bpjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, BpjsButtonComponent, BpjsCardComponent, BpjsInputComponent],
  template: \`
    <bpjs-card title="Verifikasi Kepesertaan JKN">
      <bpjs-input label="Nomor Rujukan FKTP" [(ngModel)]="noRujukan"></bpjs-input>
      <bpjs-button variant="primary" (clicked)="verifikasi()">Cek Rujukan</bpjs-button>
    </bpjs-card>
  \`
})
export class AppComponent {
  noRujukan = signal('');
  verifikasi() {
    console.log('Verifikasi:', this.noRujukan());
  }
}`,
  },
};

export function BpjsPillars() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<FrameworkTab>("html");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  // Listen for global open modal events (from Navbar or any other component)
  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ tab?: FrameworkTab }>;
      if (customEvent.detail?.tab && FRAMEWORK_DATA[customEvent.detail.tab]) {
        setActiveTab(customEvent.detail.tab);
      }
      setIsModalOpen(true);
    };

    window.addEventListener("open-bpjs-framework-modal", handleOpen);
    return () => {
      window.removeEventListener("open-bpjs-framework-modal", handleOpen);
    };
  }, []);

  // Listen for Escape key to close modal
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const copySnippet = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const scrollToSection = (id: string) => {
    setIsModalOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const current = FRAMEWORK_DATA[activeTab];

  return (
    <>
      {/* 4 Core Pillars matching BRD §2 & PRD §1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6" aria-label="Pilar Utama">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Framework-Agnostic (Buka Modal Langsung di UI Ini) */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 block text-left transition-all w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#009b4d]"
            title="Buka Pustaka 5 Stack Framework-Agnostic di Dialog UI"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#009b4d] font-bold text-lg group-hover:scale-105 transition-transform">
                ⚡
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200 group-hover:bg-[#009b4d] group-hover:text-white transition-colors">
                5 Tab Framework ⚡
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-[#009b4d] transition-colors flex items-center gap-1.5">
              <span>Framework-Agnostic</span>
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Aset CSS standar (<code className="text-[#009b4d] font-semibold">bpjs.css</code>) tanpa ketergantungan runtime JS. Kompatibel di React, Vue, Angular, Laravel, maupun HTML statis.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-[#009b4d] group-hover:translate-x-1 transition-transform">
              <span>Buka Panduan 5 Framework di UI Ini →</span>
            </div>
          </button>

          {/* Card 2: 15 Skeleton Templates (Buka Modal Langsung di UI Ini) */}
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("open-bpjs-templates-modal"));
              }
            }}
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 block text-left transition-all w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-600"
            title="Buka 15 Skeleton Templates di Dialog UI"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold text-lg group-hover:scale-105 transition-transform">
                📐
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                15 Template ⚡
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-teal-700 transition-colors">
              15 Skeleton Templates
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Login, Dashboard, Data List Filter, Form 1 & 2 Kolom, Wizard, Detail, Upload, Settings, Report, Error 403/404/500, dan App Shell.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-teal-700 group-hover:translate-x-1 transition-transform">
              <span>Buka 15 Template di UI Ini →</span>
            </div>
          </button>

          {/* Card 3: WCAG 2.1 Level AA (Buka Modal Langsung di UI Ini) */}
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("open-bpjs-accessibility-modal"));
              }
            }}
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 block text-left transition-all w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0078c8]"
            title="Buka Standar Aksesibilitas WCAG 2.1 AA di Dialog UI"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0078c8] font-bold text-lg group-hover:scale-105 transition-transform">
                ♿
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0078c8] border border-blue-200 group-hover:bg-[#0078c8] group-hover:text-white transition-colors">
                Skor 98/100 ⚡
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-[#0078c8] transition-colors">
              WCAG 2.1 Level AA
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Rasio kontras minimal 4,5:1, navigasi papan ketik 100%, penanda fokus 2px/3px, atribut ARIA semantik, dan skor Lighthouse 98/100.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-[#0078c8] group-hover:translate-x-1 transition-transform">
              <span>Buka Audit Aksesibilitas di UI Ini →</span>
            </div>
          </button>

          {/* Card 4: W3C Design Tokens (Buka Modal Langsung di UI Ini) */}
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("open-bpjs-tokens-modal"));
              }
            }}
            className="glass-panel glass-panel-hover rounded-3xl p-6 group space-y-3 block text-left transition-all w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-700"
            title="Buka Explorer Design Tokens W3C di Dialog UI"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 font-bold text-lg group-hover:scale-105 transition-transform">
                🎨
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                W3C DTCG ⚡
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#003366] group-hover:text-purple-700 transition-colors">
              W3C Design Tokens
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Format baku W3C JSON, CSS Variables, SCSS, dan Tailwind tokens. Dilengkapi pemilih tema terang/gelap dan pengatur densitas antarmuka.
            </p>

            <div className="pt-2 flex items-center text-xs font-bold text-purple-700 group-hover:translate-x-1 transition-transform">
              <span>Buka Design Tokens di UI Ini →</span>
            </div>
          </button>
        </div>
      </section>

      {/* Interactive Modal: Panduan Arsitektur & Integrasi Framework-Agnostic (Tetap di Dalam UI yang Sama) */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="framework-agnostic-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="bg-white max-w-4xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 bg-slate-50/90">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#009b4d] font-black text-xl shadow-xs shrink-0">
                  ⚡
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3
                      id="framework-agnostic-title"
                      className="text-base sm:text-lg font-extrabold text-[#003366]"
                    >
                      Arsitektur Framework-Agnostic BPJS Kesehatan
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#009b4d] border border-emerald-200 font-bold">
                      5 Stack Siap Pakai • PRD §5.3
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Zero-dependency CSS framework • Konvensi BEM <code className="text-[#009b4d] font-semibold">bpjs-*</code> • Tanpa vendor lock-in
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition shrink-0 cursor-pointer"
                title="Tutup dialog"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-5 bg-white">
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
                    Starter kit lengkap untuk React, Vue, Angular, Laravel, & HTML Statis.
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

              {/* Framework Code Tabs Switcher (5 Framework Tabs) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Pilih Tab Framework (Tampil di UI Ini):
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">
                    {current.snippetFile}
                  </span>
                </div>

                {/* 5 Tabs Button Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200">
                  {(Object.keys(FRAMEWORK_DATA) as FrameworkTab[]).map((key) => {
                    const item = FRAMEWORK_DATA[key];
                    const isActive = activeTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveTab(key)}
                        className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          isActive
                            ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white shadow-sm"
                            : "text-slate-600 hover:text-[#003366] hover:bg-white"
                        }`}
                      >
                        <span className="text-sm">{item.icon}</span>
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Stack Details Card */}
                <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{current.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-extrabold text-[#003366]">
                            {current.label}
                          </h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${current.badgeColor}`}>
                            {current.badge}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">
                          {current.folderPath}
                        </span>
                      </div>
                    </div>

                    {/* Quick Action Buttons for Active Tab */}
                    <div className="flex items-center gap-2">
                      {current.liveDemoUrl && (
                        <a
                          href={current.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition"
                          title="Buka pratinjau langsung demo HTML di peramban"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => copyCommand(current.command)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition cursor-pointer"
                        title="Salin perintah terminal untuk menjalankan starter kit"
                      >
                        <Terminal size={12} className="text-[#009b4d]" />
                        <span>{copiedCmd ? "Perintah Tersalin!" : "Salin Perintah"}</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {current.description}
                  </p>

                  {/* Terminal Command Display Box */}
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto">
                    <span className="text-slate-400 select-none">$</span>
                    <span className="flex-1 truncate">{current.command}</span>
                    <button
                      type="button"
                      onClick={() => copyCommand(current.command)}
                      className="text-slate-400 hover:text-white shrink-0 text-[11px] underline cursor-pointer"
                    >
                      {copiedCmd ? "✓ Tersalin" : "Salin"}
                    </button>
                  </div>

                  {/* Components Provided Tags */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Komponen Baku Tersedia di Stack Ini:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {current.componentsProvided.map((comp) => (
                        <span
                          key={comp}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-white text-slate-700 border border-slate-200"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Code Block with Copy Button */}
                <div className="relative rounded-2xl border border-slate-800 bg-[#0f172a] p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-auto max-h-[260px] shadow-inner">
                  <button
                    type="button"
                    onClick={() => copySnippet(current.code)}
                    className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition z-10 cursor-pointer"
                    title="Salin cuplikan kode"
                  >
                    {copiedCode ? (
                      <Check size={13} className="text-emerald-400" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>{copiedCode ? "Tersalin!" : "Salin Kode"}</span>
                  </button>
                  <pre className="pr-24">
                    <code>{current.code}</code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-5 border-t border-slate-200 bg-slate-50 gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <a
                  href="/docs/panduan_integrasi_5_stack_framework_agnostic.docx"
                  download
                  className="inline-flex items-center gap-1 font-bold text-[#003366] hover:underline"
                >
                  <Download size={13} className="text-[#009b4d]" />
                  <span>Unduh Panduan (.DOCX)</span>
                </a>
                <span>•</span>
                <a
                  href="/docs/panduan_integrasi_5_stack_framework_agnostic.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-[#003366]"
                >
                  <span>Lihat Panduan (MD)</span>
                  <ExternalLink size={11} />
                </a>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(new CustomEvent("open-bpjs-components-modal"));
                    }
                  }}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white hover:brightness-105 shadow-sm transition cursor-pointer"
                >
                  <Layers size={14} />
                  <span>Jelajahi 40+ Komponen BEM</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition cursor-pointer"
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
