import { locales } from "@/lib/i18n/config";
import Link from "next/link";
import { BpjsFrameworkAgnostic } from "@/components/bpjs/bpjs-framework-agnostic";
import { ArrowLeft, ExternalLink, FileCode, Layers, ShieldCheck, Zap } from "lucide-react";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function FrameworkAgnosticPage({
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

      {/* Main Content Area (z-10) */}
      <div className="relative z-10 space-y-10 sm:space-y-14">
        {/* Dedicated Header for Framework-Agnostic Tab */}
        <header className="sticky top-3 sm:top-4 z-50 max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            className="flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_4px_25px_0_rgba(0,51,102,0.06)]"
            aria-label="Navigasi Halaman Framework-Agnostic"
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
                    Framework-Agnostic 5 Stack
                  </span>
                </div>
              </div>
            </div>

            {/* Right Action CTA */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#009b4d] animate-pulse" />
                5 Stack Terverifikasi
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

        {/* Hero Banner Framework-Agnostic */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#009b4d]">
            <Zap size={14} />
            <span>Multi-Platform Zero-Runtime Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#003366] tracking-tight max-w-4xl mx-auto">
            Arsitektur Framework-Agnostic 5 Stack BPJS Kesehatan
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Pustaka antarmuka pengguna berbasis murni CSS BEM (<code className="text-[#009b4d] font-bold">bpjs.css</code>) yang dapat langsung digunakan pada <strong>HTML Statis, React/Next.js, Vue 3, Laravel Blade, dan Angular</strong> tanpa lock-in teknologi.
          </p>
        </section>

        {/* The Complete Interactive 5 Stack Workspace */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <BpjsFrameworkAgnostic />
        </div>

        {/* Technical Architecture Comparison Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-bold text-[#003366]">
              Mengapa Desain Kami 100% Bebas Ketergantungan Framework?
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl mx-auto">
              Mematuhi prinsip rekayasa perangkat lunak enterprise BPJS Kesehatan tanpa ketergantungan framework.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel rounded-3xl p-6 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#009b4d] font-bold">
                <Zap size={20} />
              </div>
              <h3 className="text-lg font-bold text-[#003366]">Zero Runtime JavaScript</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Seluruh aturan visual dan penataan letak terkompilasi ke dalam berkas CSS murni 22 KB tanpa membutuhkan runtime interpreter JS seperti Tailwind compiler atau CSS-in-JS.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0078c8] font-bold">
                <Layers size={20} />
              </div>
              <h3 className="text-lg font-bold text-[#003366]">Konvensi BEM Ber-prefiks Baku</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Penamaan kelas menggunakan prefiks ketat <code className="text-[#0078c8] font-bold">bpjs-*</code> (Block Element Modifier) menjamin tidak akan terjadi tabrakan gaya dengan CSS eksisting aplikasi rumah sakit atau faskes.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-lg font-bold text-[#003366]">Single Source of Truth W3C</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Semua token warna, ukuran huruf, dan spasi bersumber dari JSON standar W3C yang secara otomatis menghasilkan CSS Custom Properties (<code className="text-teal-700 font-bold">--bpjs-*</code>) untuk mode terang/gelap instan.
              </p>
            </div>
          </div>
        </section>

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
