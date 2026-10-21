"use client";

import { useState } from "react";
import {
  Code2,
  Check,
  Copy,
  ExternalLink,
  Layers,
  Terminal,
  Folder,
  FileCode,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  Monitor,
} from "lucide-react";

type StackId = "html" | "react" | "vue" | "laravel" | "angular";

interface StackDetail {
  id: StackId;
  name: string;
  tag: string;
  icon: string;
  badge: string;
  badgeColor: string;
  description: string;
  folderPath: string;
  liveDemoUrl?: string;
  command: string;
  componentsProvided: string[];
  snippetTitle: string;
  snippetFile: string;
  snippetCode: string;
}

const STACKS: Record<StackId, StackDetail> = {
  html: {
    id: "html",
    name: "HTML5 Statis (AdminLTE BPJS Edition)",
    tag: "Stack 1",
    icon: "🌐",
    badge: "Template AdminLTE Baku",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    description:
      "Template dashboard administratif mengadopsi arsitektur ColorlibHQ/AdminLTE (Sidebar collapsible, top navbar, small info boxes, card tools, data table, dan modal), namun 100% menggunakan komponen resmi BPJS Kesehatan (bpjs.css) tanpa dependensi Bootstrap maupun FontAwesome eksternal.",
    folderPath: "examples/01-html-static/",
    liveDemoUrl: "/examples/01-html-static/index.html",
    command: "npx serve examples/01-html-static",
    componentsProvided: [
      "AdminLTE Pushmenu Sidebar (.bpjs-admin-sidebar)",
      "Top Navbar & User Pill (.bpjs-admin-navbar)",
      "Metric Small Info-Boxes (.bpjs-info-box)",
      "Card Header Tools (.bpjs-card-header-tools)",
      "Tabel Antrean Pasien BEM (.bpjs-table)",
      "Modal Registrasi Pasien (.bpjs-modal)",
      "Treeview Submenu Navigasi",
      "Beralih Mode Gelap & Kerapatan UI",
    ],
    snippetTitle: "Arsitektur Layout AdminLTE dengan Komponen BPJS Kesehatan",
    snippetFile: "examples/01-html-static/index.html",
    snippetCode: `<!-- 1. Panggil Stylesheet Resmi BPJS Kesehatan & Layout AdminLTE BPJS -->
<link rel="stylesheet" href="css/bpjs.css">
<link rel="stylesheet" href="css/bpjs-adminlte.css">

<!-- 2. Struktur Dashboard AdminLTE BPJS Edition (HTML5 Murni) -->
<div class="bpjs-admin-layout">
  <!-- Top Navbar -->
  <header class="bpjs-admin-navbar">
    <button type="button" class="bpjs-nav-toggle-btn" data-action="toggle-sidebar">☰</button>
    <div class="bpjs-user-pill">dr. Hendra (FKTP 0124)</div>
  </header>

  <!-- Collapsible Main Sidebar -->
  <aside class="bpjs-admin-sidebar">
    <a href="#" class="bpjs-sidebar-brand">BPJS <span>Kesehatan</span></a>
    <nav class="bpjs-sidebar-nav">
      <div class="bpjs-nav-item"><a href="#" class="bpjs-nav-link active">📊 Dashboard Pelayanan</a></div>
      <div class="bpjs-nav-item bpjs-treeview open">
        <a href="#" class="bpjs-nav-link">👥 Pelayanan Pasien ▶</a>
      </div>
    </nav>
  </aside>

  <!-- Content Wrapper -->
  <main class="bpjs-admin-content-wrapper">
    <!-- Small Info Boxes (Metric Cards) -->
    <div class="bpjs-info-box-grid">
      <div class="bpjs-info-box bpjs-info-box--green">
        <div class="bpjs-info-box__icon">👥</div>
        <div class="bpjs-info-box__content">
          <div class="bpjs-info-box__label">Pasien Hari Ini</div>
          <div class="bpjs-info-box__number">1.284</div>
        </div>
      </div>
    </div>

    <!-- Data Table Card dengan Card Tools -->
    <section class="bpjs-card" id="tabel-antrean">
      <table class="bpjs-table" id="bpjs-patient-table">...</table>
    </section>
  </main>
</div>`,
  },
  react: {
    id: "react",
    name: "React 18/19 & Next.js 14 (AdminLTE BPJS Edition)",
    tag: "Stack 2",
    icon: "⚛️",
    badge: "Template AdminLTE TSX",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    description:
      "Dashboard administratif mengadopsi arsitektur ColorlibHQ/AdminLTE berbasis komponen TSX reaktif murni untuk React dan Next.js App Router. 100% menggunakan komponen resmi BPJS Kesehatan (bpjs.css & bpjs-adminlte.css) tanpa dependensi Bootstrap maupun FontAwesome eksternal.",
    folderPath: "examples/02-react-nextjs/",
    liveDemoUrl: "/examples/01-html-static/index.html",
    command: "cd examples/02-react-nextjs && npm install && npm run dev",
    componentsProvided: [
      "AdminLTE Pushmenu Sidebar (<AdminLteSidebar />)",
      "Top Navbar & User Pill (<AdminLteNavbar />)",
      "Small Info-Boxes Metrik (<BpjsInfoBox />)",
      "Card Header Tools (<BpjsCardHeaderTools />)",
      "Tabel Antrean Pasien BEM (<BpjsTable />)",
      "Modal Registrasi Pasien (<BpjsModal />)",
      "Treeview Submenu Navigasi Accordion",
      "Hooks Mode Gelap & Kerapatan UI",
    ],
    snippetTitle: "Implementasi Dashboard AdminLTE di React / Next.js (TSX)",
    snippetFile: "examples/02-react-nextjs/src/App.tsx",
    snippetCode: `import { useState } from "react";
// 1. Panggil Stylesheet Resmi BPJS Kesehatan & Layout AdminLTE BPJS
import "@uif/design-system/dist/bpjs.css";
import "@uif/design-system/dist/bpjs-adminlte.css";

export function AdminLteDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={\`bpjs-admin-layout \${sidebarCollapsed ? "sidebar-collapsed" : ""}\`} data-theme={theme}>
      {/* 1. Top Navbar AdminLTE */}
      <header className="bpjs-admin-navbar">
        <button type="button" className="bpjs-nav-toggle-btn" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
          ☰
        </button>
        <div className="bpjs-navbar-right">
          <button className="bpjs-button bpjs-button--outline" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? "🌙 Gelap" : "☀️ Terang"}
          </button>
          <span className="bpjs-badge bpjs-badge--success">● VClaim Online</span>
          <div className="bpjs-user-pill">dr. Hendra (FKTP 0124)</div>
        </div>
      </header>

      {/* 2. Collapsible Main Sidebar */}
      <aside className="bpjs-admin-sidebar">
        <a href="#" className="bpjs-sidebar-brand">BPJS <span>Kesehatan</span></a>
        <nav className="bpjs-sidebar-nav">
          <div className="bpjs-nav-item"><a href="#" className="bpjs-nav-link active">📊 Dashboard Pelayanan</a></div>
          <div className="bpjs-nav-item bpjs-treeview open">
            <a href="#" className="bpjs-nav-link">👥 Pelayanan Pasien ▶</a>
          </div>
        </nav>
      </aside>

      {/* 3. Content Wrapper */}
      <main className="bpjs-admin-content-wrapper">
        <div className="bpjs-info-box-grid">
          <div className="bpjs-info-box bpjs-info-box--green">
            <div className="bpjs-info-box__icon">👥</div>
            <div className="bpjs-info-box__content">
              <div className="bpjs-info-box__label">Pasien Hari Ini</div>
              <div className="bpjs-info-box__number">1.284</div>
            </div>
          </div>
          <div className="bpjs-info-box bpjs-info-box--amber">
            <div className="bpjs-info-box__icon">💳</div>
            <div className="bpjs-info-box__content">
              <div className="bpjs-info-box__label">Klaim Berjalan</div>
              <div className="bpjs-info-box__number">342</div>
            </div>
          </div>
        </div>

        <section className="bpjs-card">
          <div className="bpjs-card-header-tools">
            <h2>Antrean Pasien & Verifikasi SEP</h2>
            <button className="bpjs-button" onClick={() => setIsModalOpen(true)}>+ Registrasi Baru</button>
          </div>
          <table className="bpjs-table">...</table>
        </section>
      </main>
    </div>
  );
}`,
  },
  vue: {
    id: "vue",
    name: "Vue 3 SFC & Vite (AdminLTE BPJS Edition)",
    tag: "Stack 3",
    icon: "💚",
    badge: "Template AdminLTE SFC",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    description:
      "Template dashboard administratif mengadopsi arsitektur ColorlibHQ/AdminLTE berbasis Vue 3 Composition API & Single File Component (SFC) reaktif. 100% menggunakan komponen resmi BPJS Kesehatan (bpjs.css & bpjs-adminlte.css) tanpa dependensi Bootstrap maupun FontAwesome eksternal.",
    folderPath: "examples/03-vue-vite/",
    liveDemoUrl: "/examples/01-html-static/index.html",
    command: "cd examples/03-vue-vite && npm install && npm run dev",
    componentsProvided: [
      "AdminLTE Pushmenu Sidebar (v-model:collapsed)",
      "Top Navbar & User Pill (reaktif tema & kerapatan)",
      "Small Info-Boxes Metrik (<BpjsInfoBox />)",
      "Card Header Tools (slot #tools & refresh emit)",
      "Tabel Antrean Pasien BEM (v-model pencarian)",
      "Modal Registrasi Pasien (Teleport & v-model)",
      "Treeview Submenu Accordion Reaktif",
      "Dukungan Kerapatan UI (Comfortable/Compact)",
    ],
    snippetTitle: "Implementasi Dashboard AdminLTE di Vue 3 SFC",
    snippetFile: "examples/03-vue-vite/src/App.vue",
    snippetCode: `<script setup lang="ts">
import { ref } from "vue";
// 1. Impor stylesheet resmi BPJS Kesehatan & AdminLTE BPJS
import "@uif/design-system/dist/bpjs.css";
import "@uif/design-system/dist/bpjs-adminlte.css";

const isSidebarCollapsed = ref(false);
const theme = ref<"light" | "dark">("light");
const isModalOpen = ref(false);

const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value;
};

const toggleTheme = () => {
  theme.value = theme.value === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme.value);
};
</script>

<template>
  <div class="bpjs-admin-layout" :class="{ 'sidebar-collapsed': isSidebarCollapsed }">
    <!-- 1. Top Navbar AdminLTE -->
    <header class="bpjs-admin-navbar">
      <button type="button" class="bpjs-nav-toggle-btn" @click="toggleSidebar">☰</button>
      <div class="bpjs-navbar-right">
        <button type="button" class="bpjs-button bpjs-button--outline" @click="toggleTheme">
          {{ theme === 'light' ? '🌙 Gelap' : '☀️ Terang' }}
        </button>
        <span class="bpjs-badge bpjs-badge--success">● VClaim Online</span>
        <div class="bpjs-user-pill">dr. Hendra (FKTP 0124)</div>
      </div>
    </header>

    <!-- 2. Collapsible Sidebar -->
    <aside class="bpjs-admin-sidebar">
      <a href="#" class="bpjs-sidebar-brand">BPJS <span>Kesehatan</span></a>
      <nav class="bpjs-sidebar-nav">
        <div class="bpjs-nav-item"><a href="#" class="bpjs-nav-link active">📊 Dashboard Pelayanan</a></div>
        <div class="bpjs-nav-item bpjs-treeview open">
          <a href="#" class="bpjs-nav-link">👥 Pelayanan Pasien ▶</a>
        </div>
      </nav>
    </aside>

    <!-- 3. Content Wrapper -->
    <main class="bpjs-admin-content-wrapper">
      <div class="bpjs-info-box-grid">
        <div class="bpjs-info-box bpjs-info-box--green">
          <div class="bpjs-info-box__icon">👥</div>
          <div class="bpjs-info-box__content">
            <div class="bpjs-info-box__label">Pasien Hari Ini</div>
            <div class="bpjs-info-box__number">1.284</div>
          </div>
        </div>
      </div>

      <section class="bpjs-card">
        <div class="bpjs-card-header-tools">
          <h2>Antrean Pasien & Verifikasi SEP</h2>
          <button class="bpjs-button" @click="isModalOpen = true">+ Registrasi Baru</button>
        </div>
        <table class="bpjs-table">...</table>
      </section>
    </main>
  </div>
</template>`,
  },
  laravel: {
    id: "laravel",
    name: "Laravel 10/11 & Blade (AdminLTE BPJS Edition)",
    tag: "Stack 4",
    icon: "🔴",
    badge: "Template AdminLTE Blade",
    badgeColor: "bg-rose-50 text-rose-800 border-rose-200",
    description:
      "Template dashboard administratif mengadopsi arsitektur ColorlibHQ/AdminLTE untuk ekosistem Laravel Blade Components (<x-bpjs-adminlte-...>). 100% menggunakan komponen resmi BPJS Kesehatan (bpjs.css & bpjs-adminlte.css) tanpa dependensi Bootstrap maupun FontAwesome eksternal.",
    folderPath: "examples/04-laravel-blade/",
    liveDemoUrl: "/examples/01-html-static/index.html",
    command: "cp -r examples/04-laravel-blade/resources/views/components/bpjs your-laravel-app/resources/views/components/",
    componentsProvided: [
      "AdminLTE Master Layout (<x-bpjs-adminlte-layout>)",
      "Pushmenu Sidebar Blade (<x-bpjs-adminlte-sidebar>)",
      "Top Navbar & User Pill (<x-bpjs-adminlte-navbar>)",
      "Small Info-Boxes Metrik (<x-bpjs-info-box>)",
      "Card Header Tools (<x-bpjs-card> slot tools)",
      "Tabel Antrean Pasien Blade (<x-bpjs-table>)",
      "Modal Registrasi Pasien (<x-bpjs-modal>)",
      "CSRF & Laravel Validation ($errors)",
    ],
    snippetTitle: "Implementasi Dashboard AdminLTE di Laravel Blade",
    snippetFile: "examples/04-laravel-blade/resources/views/peserta/index.blade.php",
    snippetCode: `<x-bpjs-adminlte-layout title="Dashboard Faskes BPJS Kesehatan">
    {{-- 1. Top Navbar Slot (Pushmenu, User Pill & Dark Mode) --}}
    <x-slot:navbar>
        <x-bpjs-adminlte-navbar user="dr. Hendra (FKTP 0124)" status="VClaim Online" />
    </x-slot:navbar>

    {{-- 2. Sidebar Navigation Slot --}}
    <x-slot:sidebar>
        <x-bpjs-adminlte-sidebar active="dashboard" />
    </x-slot:sidebar>

    {{-- 3. Content Wrapper: Info Boxes & Data Table --}}
    <div class="bpjs-info-box-grid">
        <x-bpjs-info-box color="green" icon="👥" label="Pasien Hari Ini" number="1.284" badge="Terlayani" />
        <x-bpjs-info-box color="amber" icon="💳" label="Klaim SEP Berjalan" number="342" badge="Verifikasi" />
        <x-bpjs-info-box color="blue" icon="⏱️" label="Kepatuhan SLA" number="99.8%" badge="Sesuai BRD" />
        <x-bpjs-info-box color="teal" icon="🏥" label="Sisa Kuota Bed" number="48" badge="Tersedia" />
    </div>

    {{-- Dashboard Row: Col-8 Tabel Antrean & Col-4 Quick Action --}}
    <div class="bpjs-dashboard-row">
        <x-bpjs-card title="Antrean Pasien & Verifikasi SEP">
            <x-slot:tools>
                <button type="button" class="bpjs-tool-btn" data-card-tool="refresh">🔄 Refresh</button>
                <button type="button" class="bpjs-tool-btn" data-card-tool="collapse">−</button>
            </x-slot:tools>

            <table class="bpjs-table">
                <thead>...</thead>
                <tbody>...</tbody>
            </table>
        </x-bpjs-card>

        <x-bpjs-card title="🔍 Verifikasi NIK Kilat">
            <form method="POST" action="{{ route('peserta.verifikasi') }}">
                @csrf
                <x-bpjs-input name="nik" label="NIK (16 Digit)" required />
                <x-bpjs-button type="submit">Verifikasi Data</x-bpjs-button>
            </form>
        </x-bpjs-card>
    </div>
</x-bpjs-adminlte-layout>`,
  },
  angular: {
    id: "angular",
    name: "Angular 17/18 Standalone (AdminLTE BPJS Edition)",
    tag: "Stack 5",
    icon: "🅰️",
    badge: "Template AdminLTE Standalone",
    badgeColor: "bg-red-50 text-red-800 border-red-200",
    description:
      "Dashboard administratif mengadopsi arsitektur ColorlibHQ/AdminLTE menggunakan Angular Standalone Components dan Signals reaktif. 100% menggunakan komponen resmi BPJS Kesehatan (bpjs.css & bpjs-adminlte.css) tanpa dependensi Bootstrap maupun FontAwesome eksternal.",
    folderPath: "examples/05-angular/",
    liveDemoUrl: "/examples/01-html-static/index.html",
    command: "cd examples/05-angular && npm install && npm start",
    componentsProvided: [
      "AdminLTE Pushmenu (Signal sidebarCollapsed)",
      "Top Navbar & User Pill (<bpjs-adminlte-navbar>)",
      "Small Info-Boxes Metrik (<bpjs-info-box>)",
      "Card Header Tools (Collapse & Refresh Output)",
      "Tabel Antrean Pasien (<bpjs-table>)",
      "Modal Registrasi Pasien (<bpjs-modal>)",
      "Treeview Submenu Accordion Reaktif",
      "Reactive Forms & [(ngModel)] BPJS Input",
    ],
    snippetTitle: "Implementasi Dashboard AdminLTE di Angular Standalone",
    snippetFile: "examples/05-angular/src/app/app.component.html",
    snippetCode: `// app.component.ts (Angular 17/18 Standalone Component)
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  AdminLteSidebarComponent,
  AdminLteNavbarComponent,
  BpjsInfoBoxComponent,
  BpjsCardComponent,
  BpjsTableComponent,
  BpjsModalComponent
} from './components/bpjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, AdminLteSidebarComponent, AdminLteNavbarComponent, BpjsInfoBoxComponent, BpjsCardComponent, BpjsTableComponent, BpjsModalComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  sidebarCollapsed = signal(false);
  isModalOpen = signal(false);
  theme = signal<'light' | 'dark'>('light');

  toggleSidebar() {
    this.sidebarCollapsed.update(v => !v);
  }

  toggleTheme() {
    this.theme.update(t => t === 'light' ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', this.theme());
  }
}`,
  },
};

export function BpjsFrameworkAgnostic() {
  const [activeStack, setActiveStack] = useState<StackId>("html");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");

  const current = STACKS[activeStack];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(current.snippetCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyCommand = () => {
    navigator.clipboard.writeText(current.command);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <section
      id="framework-agnostic"
      className="scroll-mt-24 space-y-8"
      aria-label="Pustaka Framework-Agnostic 5 Stack"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009b4d] uppercase tracking-widest mb-2">
            <span className="w-2 h-2 rounded-full bg-[#009b4d] animate-ping" />
            <span>Multi-Stack Architecture (PRD §5.3 & BRD §2)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] tracking-tight">
            Pustaka Framework-Agnostic 5 Stack Siap Pakai
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg max-w-3xl leading-relaxed">
            Satu stylesheet baku (<code className="text-[#009b4d] font-bold">bpjs.css</code>) tanpa runtime lock-in. Pilih tumpukan teknologi Anda dan langsung jalankan starter kit lengkap dengan komponen pembungkus siap pakai.
          </p>
        </div>

        {/* Global Action Guides */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="/docs/panduan_integrasi_5_stack_framework_agnostic.md"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#003366] font-bold text-xs border border-slate-200 shadow-xs hover:shadow transition"
          >
            <FileCode size={14} className="text-[#009b4d]" />
            <span>Dokumen Panduan (MD)</span>
            <ExternalLink size={12} className="opacity-70" />
          </a>
          <a
            href="/docs/panduan_integrasi_5_stack_framework_agnostic.docx"
            download
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#003366] to-[#002244] hover:brightness-110 text-white font-bold text-xs shadow-xs hover:shadow transition"
          >
            <span>Unduh Panduan (.DOCX)</span>
            <span className="text-emerald-400">↓</span>
          </a>
        </div>
      </div>

      {/* Main Interactive Card */}
      <div className="glass-panel rounded-3xl p-4 sm:p-7 border border-slate-200/90 shadow-[0_15px_45px_rgba(0,51,102,0.06)] space-y-6">
        {/* Stack Selection Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200">
          {(Object.keys(STACKS) as StackId[]).map((key) => {
            const item = STACKS[key];
            const isActive = activeStack === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveStack(key)}
                className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl text-xs font-bold transition-all text-left ${
                  isActive
                    ? "bg-white text-[#003366] shadow-[0_4px_16px_rgba(0,51,102,0.12)] border border-slate-200 ring-2 ring-[#009b4d]/30"
                    : "text-slate-600 hover:text-[#003366] hover:bg-white/60"
                }`}
              >
                <span className="text-xl shrink-0">{item.icon}</span>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider block opacity-70">
                    {item.tag}
                  </span>
                  <span className="truncate block font-extrabold">{item.name}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stack Details Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Stack Overview, Quick Launch, and Components Included (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Header info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{current.icon}</span>
                <h3 className="text-xl font-extrabold text-[#003366]">
                  {current.name}
                </h3>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${current.badgeColor}`}
                >
                  {current.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {current.description}
              </p>
            </div>

            {/* Live Actions Area */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/40 border border-emerald-100 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
                Aksi Cepat & Starter Kit:
              </span>

              {/* If HTML stack has live browser demo */}
              {current.liveDemoUrl && (
                <a
                  href={current.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gradient-to-r from-[#009b4d] to-[#00803f] hover:brightness-110 text-white font-extrabold text-xs shadow-md transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Zap size={16} />
                    <span>Buka Live Demo di Browser Langsung</span>
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform">↗</span>
                </a>
              )}

              {/* Terminal command runner */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold">
                  <span className="flex items-center gap-1">
                    <Terminal size={12} /> Perintah Menjalankan:
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    className="text-[#009b4d] hover:underline flex items-center gap-1 font-bold"
                  >
                    {copiedCmd ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copiedCmd ? "Tersalin!" : "Salin Perintah"}</span>
                  </button>
                </div>
                <div className="p-2.5 rounded-xl bg-[#0f172a] text-emerald-300 font-mono text-[11px] overflow-x-auto border border-slate-800">
                  <code>{current.command}</code>
                </div>
              </div>

              {/* Directory info */}
              <div className="flex items-center gap-2 text-[11px] text-slate-600 pt-1">
                <Folder size={14} className="text-slate-400 shrink-0" />
                <span>Direktori Proyek:</span>
                <code className="text-[#003366] font-bold font-mono bg-white px-2 py-0.5 rounded border border-slate-200">
                  {current.folderPath}
                </code>
              </div>
            </div>

            {/* List of wrapper components */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Layers size={14} className="text-[#009b4d]" />
                <span>Komponen Pembungkus yang Disediakan:</span>
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                {current.componentsProvided.map((comp, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100 text-[11px] font-medium"
                  >
                    <Check size={13} className="text-[#009b4d] shrink-0" />
                    <span className="truncate">{comp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Preview or Code Viewer (7 cols) */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                {viewMode === "preview" ? (
                  <>
                    <Monitor size={15} className="text-[#009b4d]" />
                    <span>Pratinjau Live Dashboard AdminLTE BPJS Edition</span>
                  </>
                ) : (
                  <>
                    <Code2 size={15} className="text-[#003366]" />
                    <span>{current.snippetTitle}</span>
                  </>
                )}
              </span>

              {/* View Mode Toggle for ALL Stacks */}
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-200 text-xs">
                <button
                  type="button"
                  onClick={() => setViewMode("preview")}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                    viewMode === "preview"
                      ? "bg-white text-[#003366] shadow-xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  🖥️ Pratinjau Interaktif
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("code")}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                    viewMode === "code"
                      ? "bg-white text-[#003366] shadow-xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  💻 Kode {current.tag}
                </button>
              </div>
            </div>

            {/* If Preview Mode is selected: Render Interactive Iframe */}
            {viewMode === "preview" ? (
              <div className="rounded-2xl border border-slate-300 overflow-hidden bg-slate-100 shadow-xl flex flex-col">
                {/* Browser-style Titlebar */}
                <div className="flex items-center justify-between px-3.5 py-2 bg-slate-200/90 border-b border-slate-300 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="font-mono text-[11px] text-slate-700 ml-1 font-semibold truncate">
                      AdminLTE BPJS Edition • {current.name} (Zero Third-Party CSS)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href="/examples/01-html-static/index.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-[#003366] hover:underline flex items-center gap-1"
                      title="Buka pratinjau penuh di tab baru"
                    >
                      <span>Layar Penuh</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>

                {/* Micro Help Banner */}
                <div className="px-3.5 py-1.5 bg-emerald-50 border-b border-emerald-100 text-[11px] text-emerald-900 flex items-center justify-between">
                  <span>
                    💡 <strong>Pratinjau Langsung:</strong> Template arsitektur ColorlibHQ/AdminLTE dirender 100% menggunakan <strong>bpjs.css</strong>. Klik tombol <strong>💻 Kode {current.tag}</strong> untuk melihat sintaks komponen pembungkusnya.
                  </span>
                  <span className="font-semibold text-emerald-700">100% bpjs.css</span>
                </div>

                {/* Live Responsive Iframe */}
                <iframe
                  src="/examples/01-html-static/index.html"
                  title="AdminLTE BPJS Edition Live Interactive Dashboard"
                  className="w-full h-[520px] bg-white border-0"
                />
              </div>
            ) : (
              /* Code Box with copy button */
              <div className="relative rounded-2xl border border-slate-800 bg-[#0f172a] p-4.5 font-mono text-xs text-emerald-300 leading-relaxed overflow-auto max-h-[520px] shadow-2xl">
                <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
                  <span className="font-mono text-[11px] text-slate-400">
                    File: <code className="text-emerald-400">{current.snippetFile}</code>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition z-10 cursor-pointer"
                    title="Salin cuplikan kode"
                  >
                    {copiedCode ? (
                      <Check size={13} className="text-emerald-400" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>{copiedCode ? "Tersalin!" : "Salin Kode"}</span>
                  </button>
                </div>
                <pre className="mt-1">
                  <code>{current.snippetCode}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
export default BpjsFrameworkAgnostic;
