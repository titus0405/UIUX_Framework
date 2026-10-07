export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const translations = {
  en: {
    title: "UIUX Framework",
    subtitle: "Visual page builder + unified component registry.",
    builder: "Page Builder",
    catalog: "Catalog",
    locale: "Language",
    en: "English",
    id: "Indonesian",
    save: "Save Layout",
    exportLabel: "Export",
    importLabel: "Import",
    preview: "Live Preview",
    dragHint: "Drag components from catalog.",
  },
  id: {
    title: "Kerangka UIUX",
    subtitle: "Pembuat halaman visual + registri komponen terpadu.",
    builder: "Pembuat Halaman",
    catalog: "Katalog",
    locale: "Bahasa",
    en: "Bahasa Inggris",
    id: "Bahasa Indonesia",
    save: "Simpan Tata Letak",
    exportLabel: "Ekspor",
    importLabel: "Impor",
    preview: "Pratinjau Langsung",
    dragHint: "Seret komponen dari katalog.",
  },
} as const;

export function t(locale: Locale, key: keyof (typeof translations)["en"]) {
  return translations[locale]?.[key] ?? translations.en[key];
}
