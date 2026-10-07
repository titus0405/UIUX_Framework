import { locales } from "@/lib/i18n/config";
import Link from "next/link";
import { BpjsStaticDocs } from "@/components/bpjs/bpjs-static-docs";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function DocsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <main className="min-h-screen bg-[#f8fafc] text-[#0f172a] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#003366] hover:bg-slate-50 shadow-sm transition"
            >
              <ArrowLeft size={16} />
              <span>Kembali ke Beranda Portal</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
              <img src="/BPJS_Kesehatan.svg" alt="Logo BPJS Kesehatan" className="w-5 h-5 object-contain" />
              <span className="text-xs font-bold text-[#003366]">BPJS Kesehatan</span>
            </div>
          </div>

          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200">
            PRD §5.4 Kepatuhan Standar Dokumentasi
          </span>
        </div>

        <BpjsStaticDocs />
      </div>
    </main>
  );
}
