import { locales } from "@/lib/i18n/config";
import { BpjsGetStarted } from "@/components/bpjs/bpjs-get-started";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Get Started — BPJS Kesehatan Design System",
  description:
    "Panduan mulai cepat berbasis peran untuk Desainer UI/UX, Developer Web (5 Stack), dan Developer Mobile Flutter (MobPersona MJKN).",
};

export default async function GetStartedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <BpjsGetStarted locale={locale} />;
}
