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
    name: "HTML5 Statis / Vanilla JS",
    tag: "Stack 1",
    icon: "🌐",
    badge: "Zero Build Tools",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    description:
      "Aset CSS murni tanpa Node.js/bundler. Sangat ideal untuk aplikasi warisan (legacy), PHP Native, CodeIgniter, atau landing page cepat.",
    folderPath: "examples/01-html-static/",
    liveDemoUrl: "/examples/01-html-static/index.html",
    command: "npx serve examples/01-html-static",
    componentsProvided: [
      "App Bar Baku (.bpjs-app-bar)",
      "Kartu Informasi (.bpjs-card)",
      "Tabel Data Pasien (.bpjs-table)",
      "Modal Dialog Aksesibel (.bpjs-modal)",
      "Paginasi & Badge Status",
      "Tema Gelap & Density Switcher",
    ],
    snippetTitle: "Sematkan Stylesheet & Gunakan Elemen BEM Langsung",
    snippetFile: "examples/01-html-static/index.html",
    snippetCode: `<!-- 1. Panggil Stylesheet Resmi BPJS Kesehatan -->
<link rel="stylesheet" href="css/bpjs.css">

<!-- 2. Gunakan Komponen BEM Tanpa Library JS Tambahan -->
<header class="bpjs-app-bar">
  <span class="bpjs-app-bar__brand">BPJS Kesehatan</span>
</header>

<main class="bpjs-container">
  <div class="bpjs-card">
    <h3 class="bpjs-heading-3">Pencarian Peserta JKN</h3>
    <input type="text" class="bpjs-input" placeholder="Masukkan NIK 16 digit">
    <button type="button" class="bpjs-button">Verifikasi Data</button>
  </div>
</main>`,
  },
  react: {
    id: "react",
    name: "React 18/19 & Next.js 14",
    tag: "Stack 2",
    icon: "⚛️",
    badge: "TypeScript TSX",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    description:
      "Pustaka komponen wrapper TSX siap pakai untuk React (Vite/CRA) dan Next.js App Router dengan pengetikan prop strict dan client hooks.",
    folderPath: "examples/02-react-nextjs/",
    command: "cd examples/02-react-nextjs && npm install && npm run dev",
    componentsProvided: [
      "<BpjsButton /> (variants: primary, secondary, outline, danger)",
      "<BpjsCard /> (header, title, subtitle, footer)",
      "<BpjsInput /> (auto-id, helperText, errorMessage, required)",
      "<BpjsAlert /> (info, success, warning, danger, dismissible)",
      "<BpjsBadge /> (indikator kepesertaan aktif/mutasi)",
      "<BpjsModal /> (keyboard trap, Escape key dismiss)",
      "<BpjsTable /> (tabel responsif)",
    ],
    snippetTitle: "Impor Komponen Wrapper TSX di React / Next.js",
    snippetFile: "examples/02-react-nextjs/src/App.tsx",
    snippetCode: `import { useState } from "react";
import { BpjsButton, BpjsCard, BpjsInput, BpjsBadge } from "./components/bpjs";

export function PatientVerification() {
  const [nik, setNik] = useState("");

  return (
    <BpjsCard title="Verifikasi Peserta JKN" subtitle="Pengecekan hak eligibilitas faskes">
      <BpjsInput
        label="Nomor Induk Kependudukan (NIK)"
        placeholder="317101******0001"
        value={nik}
        onChange={(e) => setNik(e.target.value)}
        maxLength={16}
        required
      />
      <div style={{ marginTop: "1rem" }}>
        <BpjsButton onClick={() => alert("Cek NIK: " + nik)}>
          Verifikasi Data
        </BpjsButton>
      </div>
    </BpjsCard>
  );
}`,
  },
  vue: {
    id: "vue",
    name: "Vue 3 SFC & Vite",
    tag: "Stack 3",
    icon: "💚",
    badge: "Composition API",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    description:
      "Komponen Single File Components (SFC) berbasis <script setup lang=\"ts\"> dengan dukungan reaktivitas dua arah v-model untuk input dan modal.",
    folderPath: "examples/03-vue-vite/",
    command: "cd examples/03-vue-vite && npm install && npm run dev",
    componentsProvided: [
      "BpjsButton.vue (props: variant, size, disabled)",
      "BpjsCard.vue (slots: default, header, footer)",
      "BpjsInput.vue (v-model support, validasi dinamis)",
      "BpjsAlert.vue (dismissible event)",
      "BpjsBadge.vue (status varian)",
      "BpjsModal.vue (v-model:isOpen support)",
    ],
    snippetTitle: "Gunakan Komponen Vue 3 dengan v-model Dua Arah",
    snippetFile: "examples/03-vue-vite/src/App.vue",
    snippetCode: `<script setup lang="ts">
import { ref } from "vue";
import BpjsButton from "./components/bpjs/BpjsButton.vue";
import BpjsCard from "./components/bpjs/BpjsCard.vue";
import BpjsInput from "./components/bpjs/BpjsInput.vue";
import BpjsModal from "./components/bpjs/BpjsModal.vue";

const isModalOpen = ref(false);
const nik = ref("");
</script>

<template>
  <BpjsCard title="Pelayanan Pasien JKN (Vue 3)">
    <BpjsInput v-model="nik" label="NIK" placeholder="16 digit angka" required />
    <BpjsButton @click="isModalOpen = true">Buka Formulir</BpjsButton>
  </BpjsCard>

  <BpjsModal v-model="isModalOpen" title="Registrasi Pasien">
    <p>Formulir reaktif Vue 3...</p>
  </BpjsModal>
</template>`,
  },
  laravel: {
    id: "laravel",
    name: "Laravel 10/11 & Blade",
    tag: "Stack 4",
    icon: "🔴",
    badge: "<x-bpjs.*> Blade",
    badgeColor: "bg-rose-50 text-rose-800 border-rose-200",
    description:
      "Native Laravel Blade Components dengan sintaks <x-bpjs.*>, terhubung langsung dengan validasi sesi Laravel ($errors) dan old().",
    folderPath: "examples/04-laravel-blade/",
    command: "cp -r examples/04-laravel-blade/resources/views/components/bpjs your-laravel-app/resources/views/components/",
    componentsProvided: [
      "<x-bpjs.app-layout> (Master template dengan bpjs.css)",
      "<x-bpjs.button> (varian: primary, secondary, outline)",
      "<x-bpjs.card> (title, subtitle, slot)",
      "<x-bpjs.input> (terintegrasi old() dan @error bawaan)",
      "<x-bpjs.alert> (info, success, warning, danger)",
      "<x-bpjs.badge> (status badge)",
      "<x-bpjs.modal> (modal dialog Blade)",
    ],
    snippetTitle: "Sintaks Komponen Blade Bawaan Laravel",
    snippetFile: "examples/04-laravel-blade/resources/views/peserta/index.blade.php",
    snippetCode: `<x-bpjs.app-layout title="Portal Klaim Faskes">
    <x-bpjs.card title="Pengajuan Klaim Pelayanan" subtitle="Isi formulir pasien">
        <form method="POST" action="/klaim/simpan">
            @csrf
            <!-- Otomatis membaca status error validasi Laravel -->
            <x-bpjs.input label="NIK Pasien" name="nik" required />
            <x-bpjs.input label="Diagnosa Utama" name="diagnosa" placeholder="ICD-10" required />

            <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                <x-bpjs.button type="submit">Kirim Berkas</x-bpjs.button>
                <x-bpjs.button variant="secondary" type="reset">Batal</x-bpjs.button>
            </div>
        </form>
    </x-bpjs.card>
</x-bpjs.app-layout>`,
  },
  angular: {
    id: "angular",
    name: "Angular 17/18 Standalone",
    tag: "Stack 5",
    icon: "🅰️",
    badge: "Standalone Components",
    badgeColor: "bg-red-50 text-red-800 border-red-200",
    description:
      "Komponen Standalone modern tanpa overhead NgModule. Mengimplementasikan ControlValueAccessor untuk integrasi Reactive Forms dan [(ngModel)].",
    folderPath: "examples/05-angular/",
    command: "cd examples/05-angular && npm install && npm start",
    componentsProvided: [
      "<bpjs-button> (inputs: variant, size, disabled, outputs: onClick)",
      "<bpjs-card> (inputs: title, subtitle)",
      "<bpjs-input> (ControlValueAccessor, [(ngModel)], formControlName)",
      "<bpjs-alert> (inputs: type, title, dismissible)",
      "<bpjs-badge> (inputs: variant)",
      "<bpjs-modal> (inputs: isOpen, title, outputs: onClose)",
    ],
    snippetTitle: "Gunakan Standalone Component & [(ngModel)] di Angular",
    snippetFile: "examples/05-angular/src/app/app.component.html",
    snippetCode: `<bpjs-card title="Pelayanan Pasien JKN (Angular 17/18)">
  <form (ngSubmit)="savePatient()">
    <!-- Terhubung ke ngModel via ControlValueAccessor -->
    <bpjs-input
      label="Nomor Induk Kependudukan (NIK)"
      placeholder="16 digit NIK"
      [(ngModel)]="formNik"
      name="formNik"
      [required]="true"
    ></bpjs-input>

    <div style="margin-top: 1rem;">
      <bpjs-button type="submit">Simpan Pasien</bpjs-button>
    </div>
  </form>
</bpjs-card>`,
  },
};

export function BpjsFrameworkAgnostic() {
  const [activeStack, setActiveStack] = useState<StackId>("html");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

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

          {/* Right Column: Code Viewer (7 cols) */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <Code2 size={15} className="text-[#003366]" />
                <span>{current.snippetTitle}</span>
              </span>
              <span className="font-mono text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                {current.snippetFile}
              </span>
            </div>

            {/* Code Box with copy button */}
            <div className="relative rounded-2xl border border-slate-800 bg-[#0f172a] p-4.5 font-mono text-xs text-emerald-300 leading-relaxed overflow-auto max-h-[460px] shadow-2xl">
              <button
                type="button"
                onClick={handleCopyCode}
                className="sticky top-0 float-right flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition z-10"
                title="Salin cuplikan kode"
              >
                {copiedCode ? (
                  <Check size={13} className="text-emerald-400" />
                ) : (
                  <Copy size={13} />
                )}
                <span>{copiedCode ? "Tersalin!" : "Salin Kode"}</span>
              </button>
              <pre className="mt-1">
                <code>{current.snippetCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default BpjsFrameworkAgnostic;
