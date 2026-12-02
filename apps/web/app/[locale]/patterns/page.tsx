import { locales } from "@/lib/i18n/config";
import { BpjsPatternsWorkbench } from "@/components/bpjs/bpjs-patterns-workbench";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "UX Patterns & Do / Don't — BPJS Kesehatan Design System",
  description:
    "Kumpulan pola interaksi standar BPJS Kesehatan (Validasi Formulir, Konfirmasi Aksi Kritis, Empty State, Filter & Tabel Massal, Hierarki Umpan Balik) lengkap dengan pratinjau langsung, Do & Don't, aksesibilitas keyboard, dan kode HTML.",
};

export default async function PatternsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <BpjsPatternsWorkbench locale={locale} />;
}
