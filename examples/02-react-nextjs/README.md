# BPJS Kesehatan — Starter Kit 2: React 18/19 & Next.js

Starter kit resmi implementasi Design System BPJS Kesehatan untuk ekosistem **React (Vite / CRA) dan Next.js (App Router / Pages Router)**.

---

## 🌟 Fitur Utama
* **TypeScript Native:** Seluruh komponen memiliki definisi tipe prop yang lengkap (`BpjsButtonProps`, `BpjsInputProps`, dll.).
* **Zero Runtime Overhead:** Menggunakan murni kelas CSS BEM `bpjs.css` tanpa keterikatan Tailwind, emotion, atau styled-components.
* **Komponen Wrapper Siap Pakai:**
  * `<BpjsButton />` (varian: primary, secondary, outline, danger)
  * `<BpjsCard />` (title, subtitle, layout)
  * `<BpjsInput />` (label, helperText, errorMessage, required, auto-ID)
  * `<BpjsAlert />` (info, success, warning, danger, dismissible)
  * `<BpjsBadge />` (status indikator)
  * `<BpjsModal />` (dialog aksesibel dengan trap keyboard Escape)
  * `<BpjsTable />` (data grid responsif)

---

## 🚀 Cara Menjalankan

1. Masuk ke direktori:
   ```bash
   cd examples/02-react-nextjs
   ```
2. Pasang dependensi dan jalankan dev server:
   ```bash
   npm install
   npm run dev
   ```

---

## 💡 Contoh Penggunaan di Next.js App Router

```tsx
// app/layout.tsx
import "@bpjs/design-system/dist/bpjs.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light" data-density="comfortable">
      <body className="bpjs-body">{children}</body>
    </html>
  );
}
```

```tsx
// app/page.tsx
"use client";
import { useState } from "react";
import { BpjsButton, BpjsCard, BpjsInput } from "@/components/bpjs";

export default function PatientPage() {
  const [nik, setNik] = useState("");

  return (
    <BpjsCard title="Verifikasi Kepesertaan JKN">
      <BpjsInput
        label="Nomor Induk Kependudukan (NIK)"
        value={nik}
        onChange={(e) => setNik(e.target.value)}
        placeholder="16 digit NIK"
      />
      <BpjsButton onClick={() => alert(`Cek NIK: ${nik}`)}>
        Cari Data
      </BpjsButton>
    </BpjsCard>
  );
}
```
