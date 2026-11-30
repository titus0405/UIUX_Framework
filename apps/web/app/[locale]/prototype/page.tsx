import { locales } from "@/lib/i18n/config";
import { PrototypeFlowBuilder } from "@/components/prototype/prototype-flow-builder";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Prototype Flow Builder — BPJS Kesehatan UI/UX Framework",
  description:
    "Editor alur prototipe multi-layar interaktif dengan hotspot, transisi, mode Play Prototype, serta preset Mobile JKN Personalisasi dan Web Portal BPJS.",
};

export default async function PrototypePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <PrototypeFlowBuilder locale={locale} />;
}
