import { locales } from "@/lib/i18n/config";
import { AiUiGeneratorStudio } from "@/components/ai/ai-ui-generator-studio";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "BPJS AI UI Generator — Prompt-to-UI BPJS Kesehatan",
  description:
    "Generator antarmuka otomatis berbasis prompt untuk ekosistem BPJS Kesehatan: menghasilkan tata letak BEM BPJS, pratinjau langsung, kode multi-framework, dan integrasi BPJS Visual Studio.",
};

export default async function AiGeneratorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <AiUiGeneratorStudio locale={locale} />;
}
