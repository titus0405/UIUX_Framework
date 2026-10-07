import { locales } from "@/lib/i18n/config";
import Link from "next/link";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function CatalogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Catalog</h1>
      <p className="text-muted-foreground">Browse the unified registry — Magic UI + Tail-Kit components.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link href={`/${locale}`} className="block px-6 py-8 rounded-2xl border bg-card shadow-sm hover:shadow transition text-center">
          <h3 className="font-semibold">Back to Builder</h3>
          <p className="text-sm text-muted-foreground mt-1">Return to the page builder.</p>
        </Link>
      </div>
    </main>
  );
}
