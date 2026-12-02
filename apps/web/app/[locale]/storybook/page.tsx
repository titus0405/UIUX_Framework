import { locales } from "@/lib/i18n/config";
import { BpjsStorybookWorkbench } from "@/components/storybook/bpjs-storybook-workbench";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "BPJS Storybook Workbench — Design System & UI/UX Framework",
  description:
    "Component workbench interaktif bergaya Storybook untuk menguji 58 komponen BPJS BEM & MobPersona MJKN DS 1.1 dengan Live Controls, Autodocs, 6-format Code Generator (Auto-Flutter Dart), dan audit WCAG 2.1 AA.",
};

export default async function StorybookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <BpjsStorybookWorkbench locale={locale} />;
}
