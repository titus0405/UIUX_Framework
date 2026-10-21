import { locales } from "@/lib/i18n/config";
import { EnhancedPageBuilderUI } from "@/components/page-builder/enhanced-page-builder";
import { TemplateGallery } from "@/components/templates/template-gallery";
import { BpjsComponentsCatalog } from "@/components/bpjs/bpjs-components-catalog";
import { BpjsTokensExplorer } from "@/components/bpjs/bpjs-tokens-explorer";
import { BpjsAccessibility } from "@/components/bpjs/bpjs-accessibility";
import { BpjsUxWriting } from "@/components/bpjs/bpjs-ux-writing";
import { BpjsStaticDocs } from "@/components/bpjs/bpjs-static-docs";
import { BpjsPillars } from "@/components/bpjs/bpjs-pillars";
import { BpjsNavbar } from "@/components/bpjs/bpjs-navbar";
import { BpjsMobPersona } from "@/components/bpjs/bpjs-mob-persona";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <main className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] overflow-hidden selection:bg-emerald-100 selection:text-emerald-900">
      {/* Dynamic Ambient BPJS Corporate Glows (#009b4d Emerald, #003366 Deep Navy, #0078c8 Blue) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Top spotlight: Emerald Green */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-emerald-100/70 via-[#009b4d]/5 to-transparent blur-[140px] rounded-full" />

        {/* Floating Orb 1: BPJS Corporate Navy */}
        <div className="animate-orb-1 absolute -top-24 -left-24 w-[550px] h-[550px] bg-gradient-to-br from-[#003366]/10 to-teal-600/10 blur-[130px] rounded-full" />

        {/* Floating Orb 2: Primary Green */}
        <div className="animate-orb-2 absolute top-1/3 -right-32 w-[600px] h-[600px] bg-gradient-to-bl from-emerald-500/10 via-teal-500/10 to-transparent blur-[140px] rounded-full" />

        {/* Floating Orb 3: Accent Blue */}
        <div className="absolute bottom-10 left-1/4 w-[700px] h-[500px] bg-blue-500/8 blur-[150px] rounded-full" />

        {/* Subtle Tech Grid Overlay */}
        <div className="absolute inset-0 bg-modern-grid mask-radial-fade opacity-70" />
      </div>

      {/* Main Content (z-10) */}
      <div className="relative z-10 space-y-16 sm:space-y-24">
        {/* Modern Glass Capsule Header */}
        <BpjsNavbar />

        {/* Hero Section */}
        <section className="relative pt-12 sm:pt-20 pb-8 px-4 sm:px-6" aria-label="Hero">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Announcement badge */}
            <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 border border-emerald-200 text-[11px] sm:text-sm font-medium text-slate-700 shadow-[0_2px_12px_rgba(0,155,77,0.08)] hover:border-emerald-400 transition-colors">
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[#00803f] text-[10px] sm:text-xs font-bold uppercase tracking-wider shrink-0">
                Resmi
              </span>
              <span className="truncate">Standar Baku Desain Web BPJS Kesehatan Sesuai BRD & PRD</span>
              <span className="text-[#009b4d] shrink-0">→</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-[#003366] drop-shadow-sm">
              Design System & UI/UX Web BPJS Kesehatan
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto">
              Pustaka antarmuka pengguna berbasis CSS <span className="text-[#009b4d] font-semibold">framework-agnostic (5 stack)</span> dengan identitas korporat BPJS Kesehatan, <strong className="text-[#003366] font-semibold">14 skeleton templates</strong>, <strong className="text-[#003366] font-semibold">40+ komponen BEM</strong>, W3C design tokens, dan kepatuhan aksesibilitas <strong className="text-[#009b4d] font-semibold">WCAG 2.1 Level AA</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#templates"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#009b4d] via-[#008c45] to-[#007a3d] text-white font-extrabold text-base shadow-[0_6px_22px_rgba(0,155,77,0.3)] hover:shadow-[0_10px_30px_rgba(0,155,77,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <span>Lihat 15 Template Resmi</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>

              <a
                href="#komponen-bpjs"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#003366] hover:text-[#002244] font-semibold text-base border border-slate-200 shadow-sm hover:border-slate-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <span>Pustaka 40+ Komponen</span>
              </a>

              <a
                href="#builder"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-emerald-50/70 hover:bg-emerald-100/70 text-[#003366] font-semibold text-base border border-emerald-200 transition"
              >
                <span>Visual Page Builder</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4 Core Pillars matching BRD §2 & PRD §1 */}
        <BpjsPillars />

        {/* Live Metrics / Stats Banner */}
        <section id="stats" className="max-w-7xl mx-auto px-4 sm:px-6" aria-label="Statistik Deliverables">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-[0_10px_30px_rgba(0,51,102,0.05)]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-slate-200">
              <a href="#templates" className="group block">
                <div className="text-4xl sm:text-5xl font-black text-[#009b4d] tracking-tight group-hover:scale-105 transition-transform">
                  15
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
                  Template Skeleton (PRD §4)
                </div>
              </a>
              <a href="#komponen-bpjs" className="group block">
                <div className="text-4xl sm:text-5xl font-black text-[#0078c8] tracking-tight group-hover:scale-105 transition-transform">
                  40+
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
                  Komponen BEM (PRD §3)
                </div>
              </a>
              <a href="#aksesibilitas-bpjs" className="group block">
                <div className="text-4xl sm:text-5xl font-black text-[#003366] tracking-tight group-hover:scale-105 transition-transform">
                  AA
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
                  WCAG 2.1 Aksesibilitas
                </div>
              </a>
              <div>
                <div className="text-4xl sm:text-5xl font-black text-slate-700 tracking-tight">
                  0
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 mt-2">
                  Ketergantungan JS Rumit
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 15 SKELETON TEMPLATES MODAL (PRD §4) */}
        <TemplateGallery />

        {/* SECTION 2: INTERACTIVE PAGE BUILDER CANVAS */}
        <section id="builder" className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24" aria-label="Visual Page Builder">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009b4d] uppercase tracking-widest mb-2">
                <span className="w-2 h-2 rounded-full bg-[#009b4d] animate-ping" />
                <span>Interactive Workspace</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] tracking-tight">
                Visual Page Builder & Live Sandbox
              </h2>
              <p className="text-slate-600 mt-1 text-base sm:text-lg">
                Uji langsung tata letak komponen BPJS Kesehatan dengan kontrol viewport, zoom, tema terang/gelap, dan peninjau kode TSX/HTML.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <a
                href="/builder"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#009b4d] to-[#00803f] hover:brightness-110 text-white shadow-sm hover:shadow transition-all"
                title="Buka BPJS Visual Studio Drag & Drop Editor Layar Penuh"
              >
                <span>Buka BPJS Studio Fullscreen</span>
                <span className="text-white/80">↗</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#009b4d] animate-pulse" /> Live Iframe Preview
              </span>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-3 sm:p-5 shadow-[0_15px_45px_rgba(0,51,102,0.07)] border border-slate-200/90">
            <EnhancedPageBuilderUI />
          </div>
        </section>

        {/* PUSTAKA 40+ KOMPONEN BEM MODAL (PRD §3) */}
        <BpjsComponentsCatalog />

        {/* SECTION 4: SITUS DOKUMENTASI STATIS (PRD §5.4) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <BpjsStaticDocs />
        </div>

        {/* DESIGN TOKENS EXPLORER MODAL (PRD §2) */}
        <BpjsTokensExplorer />

        {/* AKSESIBILITAS WCAG 2.1 LEVEL AA MODAL (PRD §5.2) */}
        <BpjsAccessibility />

        {/* SECTION 7: UX WRITING & GLOSARIUM JKN (PRD §6) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <BpjsUxWriting />
        </div>

        {/* SECTION 8: MOBPERSONA & OPENUX KIT INTEGRATION */}
        <BpjsMobPersona />

        {/* Official Corporate Footer */}
        <footer className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16" aria-label="Footer Resmi">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-[0_10px_30px_rgba(0,51,102,0.05)] relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="space-y-3">
                {/* Brand Header: Logo placed directly beside BPJS Kesehatan */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-[0_2px_10px_rgba(0,155,77,0.18)] border border-emerald-100 shrink-0">
                    <img src="/BPJS_Kesehatan.svg" alt="Logo BPJS Kesehatan" className="w-full h-full object-contain" />
                  </div>
                  <img
                    src="/BPJS_Kesehatan_Wordmark.png"
                    alt="BPJS Kesehatan"
                    className="h-7 sm:h-8 w-auto object-contain block shrink-0"
                  />
                </div>

                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-bold text-[#003366] tracking-tight">
                    Design System & UI/UX Web
                  </h2>
                  <span className="text-xs text-[#009b4d] font-bold block">
                    Dokumentasi Resmi Deliverables BRD & PRD
                  </span>
                  <p className="text-slate-600 text-xs sm:text-sm max-w-xl leading-relaxed">
                    Pustaka antarmuka standar korporat untuk ratusan aplikasi web di lingkungan BPJS Kesehatan (Kantor Pusat, Kedeputian Wilayah, Kantor Cabang, Faskes, dan Badan Usaha).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                  CSS Framework-Agnostic
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                  Konvensi BEM bpjs-*
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                  WCAG 2.1 AA
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                  EYD V & Glosarium JKN
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-800 text-xs font-semibold border border-blue-200">
                  MobPersona OpenUX Kit
                </span>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span>© 2026</span>
                <img src="/BPJS_Kesehatan.svg" alt="Logo BPJS Kesehatan" className="w-4 h-4 object-contain inline-block -mt-0.5" />
                <img src="/BPJS_Kesehatan_Wordmark.png" alt="BPJS Kesehatan" className="h-3.5 w-auto inline-block object-contain" />
                <span>• Seluruh hak cipta dilindungi undang-undang.</span>
              </div>
              <div className="flex flex-wrap gap-4 text-slate-600">
                <a href="#templates" className="hover:text-[#009b4d] transition">15 Template</a>
                <a href="#komponen-bpjs" className="hover:text-[#009b4d] transition">40+ Komponen</a>
                <a href="#dokumentasi-statis" className="hover:text-[#009b4d] transition">Dokumentasi Statis</a>
                <a href="#tokens-bpjs" className="hover:text-[#009b4d] transition">Design Tokens</a>
                <a href="#aksesibilitas-bpjs" className="hover:text-[#009b4d] transition">Aksesibilitas</a>
                <a href="#ux-writing" className="hover:text-[#009b4d] transition">UX Writing</a>
                <a href="#mobpersona" className="hover:text-[#009b4d] transition font-bold text-[#003366]">MobPersona</a>
                <a href="#builder" className="hover:text-[#009b4d] transition">Page Builder</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
