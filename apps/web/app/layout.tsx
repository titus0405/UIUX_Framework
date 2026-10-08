import "./globals.css";
import "../../../design-system/dist/bpjs.css";
import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Design System & UI/UX Web BPJS Kesehatan — Portal Dokumentasi & Template",
  description:
    "Standar resmi antarmuka pengguna berbasis CSS framework-agnostic BPJS Kesehatan dengan 15 skeleton templates, 40+ komponen BEM, W3C design tokens, dan kepatuhan aksesibilitas WCAG 2.1 AA.",
  icons: {
    icon: [
      { url: "/BPJS_Kesehatan.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/BPJS_Kesehatan.svg",
    apple: "/BPJS_Kesehatan.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="light" data-theme="light" data-density="comfortable" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/BPJS_Kesehatan.svg" />
        <link rel="apple-touch-icon" href="/BPJS_Kesehatan.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Open Sans', system-ui, -apple-system, sans-serif" }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
