"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Layers,
  Palette,
  PenTool,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";

type RoleKey = "designer" | "web-dev" | "mobile-dev";

interface RoleTrack {
  key: RoleKey;
  label: string;
  badge: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number }>;
  accent: string;
  steps: {
    step: string;
    title: string;
    desc: string;
    actionLabel: string;
    href: string;
  }[];
  snippetTitle: string;
  snippetLang: string;
  snippetCode: string;
}

const SPACING_TOKENS = [
  { name: "space.050", px: 4, use: "Jarak ikon & label padat" },
  { name: "space.100", px: 8, use: "Unit dasar grid (gap chip & input)" },
  { name: "space.150", px: 12, use: "Padding tombol & item daftar" },
  { name: "space.200", px: 16, use: "Padding kartu mobile & margin layar" },
  { name: "space.300", px: 24, use: "Padding kartu desktop & jarak antar-seksi" },
  { name: "space.400", px: 32, use: "Pemisah blok halaman utama" },
];

export function BpjsGetStarted({ locale }: { locale: string }) {
  const [role, setRole] = useState<RoleKey>("designer");
  const [copied, setCopied] = useState(false);

  const roles: RoleTrack[] = [
    {
      key: "designer",
      label: "Untuk Desainer UI/UX",
      badge: "Figma • Kanvas Bebas • Patterns",
      subtitle:
        "Rancang antarmuka web dan Mobile JKN secara konsisten memakai Design Tokens 8px, UX Patterns, dan BPJS Visual Studio.",
      icon: PenTool,
      accent: "bg-emerald-50 text-[#00803f] border-emerald-200",
      steps: [
        {
          step: "01",
          title: "Pelajari Fondasi Warna, Tipografi & Grid 8px",
          desc: "Gunakan token semantik (--bpjs-brand-primary, --bpjs-surface-*, --bpjs-text-*) dan kelipatan 8px agar handoff ke engineer presisi.",
          actionLabel: "Jelajahi Storybook & Tokens",
          href: `/${locale}/storybook`,
        },
        {
          step: "02",
          title: "Cek UX Patterns & Pedoman Do / Don't",
          desc: "Pastikan alur validasi NIK, modal konfirmasi kritis, empty state, dan tabel filter mengikuti standar operasional BPJS Kesehatan.",
          actionLabel: "Buka UX Patterns",
          href: `/${locale}/patterns`,
        },
        {
          step: "03",
          title: "Susun Wireframe & Prototipe di Visual Studio",
          desc: "Gunakan Mode Kanvas Bebas (Desktop 1120px / Mobile 390px) untuk drag-and-drop 70+ komponen & 27 template siap pakai.",
          actionLabel: "Buka BPJS Visual Studio",
          href: `/${locale}/builder`,
        },
        {
          step: "04",
          title: "Rangkai Alur Multi-Layar Interaktif",
          desc: "Hubungkan hotspot antar-layar untuk presentasi stakeholder atau pengujian usability tanpa menulis kode.",
          actionLabel: "Buka Prototype Flow",
          href: `/${locale}/prototype`,
        },
      ],
      snippetTitle: "Aturan Token Desain Wajib Saat Handoff",
      snippetLang: "Design Checklist",
      snippetCode: `/* Warna Korporat & Semantik BPJS Kesehatan */
--bpjs-primary:        #0e64df;  /* Aksi utama & tautan */
--bpjs-accent-green:   #009b4d;  /* Identitas BPJS & status disetujui */
--bpjs-navy:           #003366;  /* Heading & App Bar korporat */
--bpjs-danger:         #dc2626;  /* Non-Conformity & aksi destruktif */

/* Grid Spasi 8px (Atlassian & BPJS Enterprise Rhythm) */
--bpjs-space-100:      8px;      /* Gap elemen mikro */
--bpjs-space-200:      16px;     /* Padding kartu & margin mobile 390px */
--bpjs-space-300:      24px;     /* Padding kontainer desktop */`,
    },
    {
      key: "web-dev",
      label: "Untuk Developer Web",
      badge: "HTML5 • React • Vue • Laravel • Angular",
      subtitle:
        "Integrasikan stylesheet framework-agnostic bpjs.css dan katalog resmi @bpjs/design-system (311 stories, 359 token CSS) tanpa vendor lock-in.",
      icon: Code2,
      accent: "bg-blue-50 text-[#0E64DF] border-blue-200",
      steps: [
        {
          step: "01",
          title: "Pasang Stylesheet bpjs.css / Token CSS",
          desc: "Cukup satu berkas CSS zero-dependency untuk langsung memakai kelas BEM .bpjs-* dan 359 CSS Custom Properties.",
          actionLabel: "Lihat Panduan 5 Stack",
          href: `/${locale}/framework-agnostic`,
        },
        {
          step: "02",
          title: "Inspeksi 311 Stories & Salin Markup BEM",
          desc: "Gunakan Storybook Workbench untuk mencoba tema Terang/Gelap, mengecek prop komponen, dan menyalin token var(--bpjs-*).",
          actionLabel: "Buka Storybook Workbench",
          href: `/${locale}/storybook`,
        },
        {
          step: "03",
          title: "Generate Kode Multi-Framework Instan",
          desc: "Ekspor tata letak dari Visual Studio atau AI UI Generator langsung ke React TSX, Vue 3, Laravel Blade, HTML5, atau JSON.",
          actionLabel: "Coba AI UI Generator",
          href: `/${locale}/ai-generator`,
        },
        {
          step: "04",
          title: "Verifikasi Kepatuhan WCAG 2.1 Level AA",
          desc: "Pastikan rasio kontras >= 4.5:1, penanda :focus-visible, navigasi keyboard, dan atribut ARIA sesuai checklist.",
          actionLabel: "Buka Dokumentasi Statis",
          href: `/docs/index.html`,
        },
      ],
      snippetTitle: "Quickstart Integrasi Web (HTML / React / Vue / Laravel)",
      snippetLang: "HTML + CSS",
      snippetCode: `<!-- 1. Muat Design Tokens & Stylesheet Resmi BPJS -->
<link rel="stylesheet" href="/bpjsds/tokens/tokens.css" />
<link rel="stylesheet" href="/bpjsds/assets/bpjs.css" />

<!-- 2. Gunakan Kelas BEM Semantik & Status Lozenge -->
<div class="bpjs-card" style="padding: var(--bpjs-space-200, 16px);">
  <span class="bpjs-badge bpjs-badge--success">Disetujui</span>
  <h2 style="color: #003366; margin: 8px 0;">Audit SMKI 2026</h2>
  <button type="button" class="bpjs-button bpjs-button--primary">
    Verifikasi Bukti PoA
  </button>
</div>`,
    },
    {
      key: "mobile-dev",
      label: "Untuk Developer Mobile (Flutter)",
      badge: "Flutter Material 3 • MobPersona MJKN",
      subtitle:
        "Bangun layar Mobile JKN (390px) dengan komponen Mjkn*, simulasi persona aksesibilitas, dan ekspor langsung menjadi widget Flutter (.dart).",
      icon: Smartphone,
      accent: "bg-sky-50 text-[#027DFD] border-sky-200",
      steps: [
        {
          step: "01",
          title: "Uji Persona & Skenario di MobPersona MJKN",
          desc: "Simulasikan kebutuhan peserta lansia, kontras tinggi, dan ukuran font besar pada skenario MJKN 1–6.",
          actionLabel: "Buka MobPersona MJKN",
          href: `/${locale}/builder?mode=mobpersona`,
        },
        {
          step: "02",
          title: "Sesuaikan Layout di Kanvas Bebas Mobile (390px)",
          desc: "Susun komponen MjknHeader, MjknMenuGrid, MjknMediaSection, dan MjknBottomNav dengan docking otomatis ke dasar layar.",
          actionLabel: "Buka Kanvas Mobile 390px",
          href: `/${locale}/builder`,
        },
        {
          step: "03",
          title: "Ekspor Widget Flutter (.dart) + Pratinjau HP",
          desc: "Code Generator otomatis mendeteksi desain Mobile/MJKN dan menampilkan Split View (Kode Dart + Pratinjau Android/iOS).",
          actionLabel: "Buka Storybook Auto-Flutter",
          href: `/${locale}/storybook`,
        },
      ],
      snippetTitle: "Contoh Widget Hasil Ekspor Auto-Flutter (.dart)",
      snippetLang: "Dart / Flutter",
      snippetCode: `Scaffold(
  backgroundColor: const Color(0xFFF2F9FF),
  body: SafeArea(
    child: ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        MjknHeaderWidget(userName: 'Rina Kartika', points: '1.480 poin'),
        SizedBox(height: 12),
        MjknMenuGridWidget(title: 'Menu Pilihan Anda', actionLabel: 'Atur'),
      ],
    ),
  ),
  bottomNavigationBar: const MjknBottomNavBar(activeIndex: 0),
);`,
    },
  ];

  const activeTrack = roles.find((r) => r.key === role) || roles[0];

  const copySnippet = () => {
    navigator.clipboard?.writeText(activeTrack.snippetCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900">
      {/* Header */}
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
                  Get Started — Panduan Mulai Cepat
                </h1>
                <p className="text-[11px] text-slate-500">
                  Jalur onboarding berbasis peran untuk Desainer UI/UX, Developer Web, dan Developer Mobile Flutter
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/${locale}/patterns`}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition"
            >
              UX Patterns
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
              <span>Visual Studio</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero Role Selector */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-xs font-bold">
              <Sparkles size={13} />
              <span>Onboarding Berbasis Peran</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#003366]">
              Pilih Peran Anda untuk Memulai
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Setiap jalur dirancang agar tim desain maupun engineering BPJS Kesehatan dapat langsung memproduksi antarmuka standar dalam hitungan menit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {roles.map((item) => {
              const Icon = item.icon;
              const selected = item.key === role;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setRole(item.key)}
                  className={`text-left p-5 rounded-2xl border-2 transition cursor-pointer space-y-2.5 ${
                    selected
                      ? "bg-white border-[#0E64DF] shadow-md"
                      : "bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.accent}`}>
                      <Icon size={18} />
                    </div>
                    {selected && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0E64DF] text-white text-[10px] font-extrabold">
                        Aktif
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#003366]">{item.label}</div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">{item.badge}</div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed m-0">{item.subtitle}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Role Steps + Code Snippet */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Step-by-Step Checklist */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-[#003366] flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#009b4d]" />
                <span>Langkah Cepat: {activeTrack.label}</span>
              </h3>
              <span className="text-[11px] font-bold text-slate-500">
                {activeTrack.steps.length} Tahap
              </span>
            </div>

            <div className="space-y-3">
              {activeTrack.steps.map((s) => (
                <div
                  key={s.step}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#003366] text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                      {s.step}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-sm font-extrabold text-slate-900">{s.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed m-0">{s.desc}</p>
                    </div>
                  </div>
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-[#F3F8FF] border border-slate-300 hover:border-[#0E64DF] text-[11px] font-bold text-[#003366] shrink-0 self-start sm:self-center transition"
                  >
                    <span>{s.actionLabel}</span>
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Code & Grid Rhythm Panel */}
          <div className="lg:col-span-5 space-y-5">
            {/* Copyable Starter Code */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal size={15} className="text-[#0E64DF]" />
                  <h3 className="text-xs font-extrabold text-[#003366]">
                    {activeTrack.snippetTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={copySnippet}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer"
                >
                  {copied ? <Check size={12} className="text-[#009b4d]" /> : <Copy size={12} />}
                  <span>{copied ? "Tersalin" : "Salin"}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#0f172a] text-emerald-300 text-[11px] font-mono overflow-x-auto leading-relaxed">
                <code>{activeTrack.snippetCode}</code>
              </pre>
            </div>

            {/* 8px Spacing Scale Reference */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold text-[#003366] flex items-center gap-2">
                  <Palette size={15} className="text-[#009b4d]" />
                  <span>Skala Spasi Grid 8px (Layout Primitives)</span>
                </h3>
                <span className="text-[10px] font-mono font-bold text-slate-500">Base 8px</span>
              </div>
              <div className="space-y-2">
                {SPACING_TOKENS.map((sp) => (
                  <div key={sp.name} className="flex items-center gap-3 text-xs">
                    <code className="w-20 text-[11px] font-mono font-bold text-[#0E64DF] shrink-0">
                      {sp.name}
                    </code>
                    <div className="w-12 flex items-center shrink-0">
                      <div
                        className="h-3 rounded bg-gradient-to-r from-[#0E64DF] to-[#009b4d]"
                        style={{ width: `${sp.px}px` }}
                      />
                    </div>
                    <span className="w-10 text-[11px] font-mono font-bold text-slate-700 shrink-0">
                      {sp.px}px
                    </span>
                    <span className="text-[11px] text-slate-600 truncate">{sp.use}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Docs Card */}
            <div className="bg-[#003366] text-white rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-extrabold flex items-center gap-1.5">
                  <BookOpen size={14} className="text-emerald-400" />
                  <span>Butuh Panduan Pencarian Cepat?</span>
                </div>
                <p className="text-[11px] text-blue-100 m-0">
                  Tekan <kbd className="px-1.5 py-0.5 rounded bg-white/15 font-mono font-bold">⌘K</kbd> atau <kbd className="px-1.5 py-0.5 rounded bg-white/15 font-mono font-bold">Ctrl+K</kbd> di bilah navigasi portal untuk melompat langsung ke komponen, token, pattern, atau template.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
