import { locales } from "@/lib/i18n/config";
import { PuckStudioEditor } from "@/components/puck/puck-studio-editor";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "BPJS Visual Studio — Drag & Drop Builder BPJS Kesehatan",
  description:
    "Editor visual berbasis komponen BEM BPJS Kesehatan dengan interaksi drag-and-drop, inspeksi properti, dan ekspor tata letak JSON.",
};

export default function BuilderStudioPage() {
  return <PuckStudioEditor />;
}
