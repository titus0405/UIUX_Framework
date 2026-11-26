import { locales } from "@/lib/i18n/config";
import Link from "next/link";
import { BpjsMobPersona } from "@/components/bpjs/bpjs-mob-persona";
import { ArrowLeft, Smartphone, Sparkles, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "MobPersona • Simulator MJKN Personalisasi BPJS Kesehatan",
  description:
    "Simulator antarmuka Mobile JKN Personalisasi (6 skenario, BPJS Design System 1.1), 4 core personas, matriks empati, dan 10 pilar OpenUX Kit BPJS Kesehatan.",
};

export default async function MobPersonaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <main className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] overflow-hidden selection:bg-emerald-100 selection:text-emerald-900">
      {/* Dynamic Ambient BPJS Corporate Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-emerald-100/70 via-[#009b4d]/5 to-transparent blur-[140px] rounded-full" />
        <div className="absolute -top-24 -left-24 w-[550px] h-[550px] bg-gradient-to-br from-[#003366]/10 to-teal-600/10 blur-[130px] rounded-full" />
        <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] bg-gradient-to-bl from-emerald-500/10 via-teal-500/10 to-transparent blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-modern-grid mask-radial-fade opacity-70" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 space-y-8 sm:space-y-12">
        {/* Dedicated Header for MobPersona New Tab */}
        <header className="sticky top-3 sm:top-4 z-50 max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            className="flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_4px_25px_0_rgba(0,51,102,0.06)]"
            aria-label="Navigasi Halaman MobPersona"
          >
            {/* Back to Home & Logo */}
            <div className="flex items-center gap-3">
              <Link
                href={`/${locale}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#003366] text-xs font-bold transition shrink-0"
                title="Kembali ke Beranda Portal Utama"
              >
                <ArrowLeft size={14} />
                <span>Portal Utama</span>
              </Link>

              <div className="h-5 w-px bg-slate-200 shrink-0" aria-hidden="true" />

              <div className="flex items-center gap-2 shrink-0">
                <img
                  src="/BPJS_Kesehatan.svg"
                  alt="Logo BPJS Kesehatan"
                  className="w-7 h-7 object-contain"
                />
                <div className="flex flex-col">
                  <img
                    src="/BPJS_Kesehatan_Wordmark.png"
                    alt="BPJS Kesehatan"
                    className="h-4 w-auto object-contain block"
                  />
                  <span className="text-[10px] font-bold text-[#009b4d] tracking-tight">
                    MobPersona • UIUX Mobile JKN
                  </span>
                </div>
              </div>
            </div>

            {/* Right Action CTA */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#009b4d] animate-pulse" />
                Resmi OpenUX Kit
              </span>

              <a
                href="/docs/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shadow-xs hover:shadow transition"
              >
                <span>Situs Docs</span>
                <span className="text-emerald-400">↗</span>
              </a>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#009b4d]">
            <Sparkles size={14} />
            <span>Mobile-First JKN Persona Experience</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#003366] tracking-tight max-w-4xl mx-auto">
            UIUX Mobile JKN Persona & Personalisasi
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Simulator interaktif Mobile JKN Personalisasi berbasis BPJS Design System 1.1 yang menggabungkan 6 skenario utama (Onboarding, Atur Menu Pilihan 3–6 layanan, Rujukan & Buat Antrean, Pilih Antrean, Info Iuran, dan Pengingat Kunjungan) dengan 4 arketipe persona serta kepatuhan WCAG 2.1 AA/AAA.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span className="px-3 py-1 rounded-lg bg-emerald-100 text-[#00803f] text-xs font-bold flex items-center gap-1.5">
              <Smartphone size={13} /> 6 Skenario MJKN Personalisasi
            </span>
            <span className="px-3 py-1 rounded-lg bg-blue-100 text-[#003366] text-xs font-bold flex items-center gap-1.5">
              <Users size={13} /> 4 Core MobPersonas
            </span>
            <span className="px-3 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck size={13} /> WCAG 2.1 AA/AAA Mobile
            </span>
          </div>
        </section>

        {/* The Complete Interactive MobPersona Workspace */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <BpjsMobPersona defaultOpen={true} standalone={true} />
        </div>

        {/* Footer */}
        <footer className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-12">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <div className="flex items-center gap-2">
              <img src="/BPJS_Kesehatan.svg" alt="BPJS Kesehatan" className="w-4 h-4 object-contain" />
              <span>© 2026 BPJS Kesehatan • Hak cipta dilindungi undang-undang.</span>
            </div>
            <div className="flex items-center gap-4 text-slate-600 font-semibold">
              <Link href={`/${locale}`} className="hover:text-[#009b4d] transition">
                ← Kembali ke Beranda
              </Link>
              <a href="/docs/index.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#009b4d] transition">
                Dokumentasi Statis ↗
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
