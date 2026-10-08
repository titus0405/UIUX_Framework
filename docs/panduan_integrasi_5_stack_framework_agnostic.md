# DOKUMEN PANDUAN INTEGRASI TEKNIS FRAMEWORK-AGNOSTIC 5 STACK
## DESIGN SYSTEM & UI/UX WEB APPLICATION FRAMEWORK BPJS KESEHATAN

---

**Nomor Dokumen:** BPJS-TI-GUIDE-5STACK-2026-001  
**Klasifikasi:** INTERNAL TERBATAS / PEDOMAN REKAYASA PERANGKAT LUNAK  
**Versi:** 1.0.0 (Final)  
**Tanggal Rilis:** 8 Oktober 2026  
**Penyusun:** Tim Arsitektur & Rekayasa UI/UX Kedeputian Bidang TI BPJS Kesehatan  
**Kepatuhan Spesifikasi:** PRD §5.3 (*Framework Validation*) & BRD §2 (*Business Objectives*)  

---

## DAFTAR ISI

1. [BAB 1: RINGKASAN EKSEKUTIF & FILOSOFI FRAMEWORK-AGNOSTIC](#bab-1-ringkasan-eksekutif--filosofi-framework-agnostic)
2. [BAB 2: ARSITEKTUR INTI ZERO-RUNTIME DESIGN SYSTEM](#bab-2-arsitektur-inti-zero-runtime-design-system)
3. [BAB 3: MATRIKS PERBANDINGAN IMPLEMENTASI 5 STACK](#bab-3-matriks-perbandingan-implementasi-5-stack)
4. [BAB 4: PANDUAN INTEGRASI STACK 1 — HTML5 STATIS & VANILLA JS](#bab-4-panduan-integrasi-stack-1--html5-statis--vanilla-js)
5. [BAB 5: PANDUAN INTEGRASI STACK 2 — REACT 18/19 & NEXT.JS 14](#bab-5-panduan-integrasi-stack-2--react-1819--nextjs-14)
6. [BAB 6: PANDUAN INTEGRASI STACK 3 — VUE 3 SFC & VITE / NUXT 3](#bab-6-panduan-integrasi-stack-3--vue-3-sfc--vite--nuxt-3)
7. [BAB 7: PANDUAN INTEGRASI STACK 4 — LARAVEL 10/11 & BLADE COMPONENTS](#bab-7-panduan-integrasi-stack-4--laravel-1011--blade-components)
8. [BAB 8: PANDUAN INTEGRASI STACK 5 — ANGULAR 17/18 STANDALONE](#bab-8-panduan-integrasi-stack-5--angular-1718-standalone)
9. [BAB 9: MANAJEMEN TEMA (DARK/LIGHT) & KERAPATAN TAMPILAN LINTAS STACK](#bab-9-manajemen-tema-darklight--kerapatan-tampilan-lintas-stack)
10. [BAB 10: AKSESIBILITAS WCAG 2.1 AA & PERLINDUNGAN DATA (UU PDP)](#bab-10-aksesibilitas-wcag-21-aa--perlindungan-data-uu-pdp)
11. [BAB 11: KESIMPULAN & TATA KELOLA PEMELIHARAAN](#bab-11-kesimpulan--tata-kelola-pemeliharaan)

---

## BAB 1: RINGKASAN EKSEKUTIF & FILOSOFI FRAMEWORK-AGNOSTIC

### 1.1 Latar Belakang
BPJS Kesehatan mengoperasikan ekosistem digital nasional yang menghubungkan lebih dari 260 juta peserta JKN dan puluhan ribu fasilitas kesehatan (FKTP dan FKRTL). Portal web yang dibangun di lingkungan internal (Kantor Pusat, Kedeputian Wilayah, Kantor Cabang) maupun eksternal dikembangkan oleh berbagai tim dan vendor dengan menggunakan tumpukan teknologi (*technology stack*) yang sangat bervariasi:
* Sistem operasional backend monolitik berbasis **PHP / Laravel** dan **Blade**.
* Portal modern berbasis komponen reaktif seperti **React**, **Next.js**, dan **Vue 3**.
* Aplikasi enterprise perbankan dan faskes rujukan berbasis **Angular**.
* Modul ringkas, aplikasi intranet lama, atau halaman pelaporan berbasis **HTML Statis / PHP Native**.

Untuk mencegah fragmentasi identitas visual, inefisiensi pengerjaan CSS berulang, serta ketidaksesuaian aksesibilitas, BPJS Kesehatan menetapkan pendekatan **Framework-Agnostic Zero-Runtime Design System**.

### 1.2 Maksud & Tujuan Pembuatan 5 Starter Kit Siap Pakai
Dokumen ini mendampingi **5 Starter Project Resmi** yang tersedia di repositori pada folder `examples/`:
1. `examples/01-html-static/`: Untuk web server-rendered murni, legacy PHP, dan modul tanpa bundler.
2. `examples/02-react-nextjs/`: Untuk aplikasi React modern dan Next.js App Router (TypeScript).
3. `examples/03-vue-vite/`: Untuk ekosistem Vue 3 Single File Components (Composition API).
4. `examples/04-laravel-blade/`: Untuk ekosistem PHP Laravel 10/11 dengan sintaks `<x-bpjs.*>`.
5. `examples/05-angular/`: Untuk aplikasi enterprise Angular 17/18 berbasis Standalone Components.

Setiap paket starter kit telah dilengkapi dengan **komponen pembungkus (wrapper components)**, **halaman demo fungsional (Pelayanan Pasien JKN)**, dan **panduan instalasi mandiri**.

---

## BAB 2: ARSITEKTUR INTI ZERO-RUNTIME DESIGN SYSTEM

### 2.1 Mengapa Mampu Bekerja di Semua Framework?
Design System BPJS Kesehatan tidak dibangun di atas pustaka komponen berbasis JavaScript khusus (seperti MUI, Vuetify, atau Angular Material) yang mengunci pengembang pada satu framework. Sebaliknya, arsitektur sistem memisahkan **tampilan (CSS/HTML)** dari **logika reaktivitas (JavaScript/State Management)**.

```
+-------------------------------------------------------------------------------+
|                    W3C DESIGN TOKENS (tokens/*.json)                          |
|  - Primitives (colors, scales)  - Semantics (primary, danger)  - Components   |
+-------------------------------------------------------------------------------+
                                        |
                            Style Dictionary Compiler
                                        v
+-------------------------------------------------------------------------------+
|                    CORE STYLESHEET (dist/bpjs.css - 22 KB)                    |
|  - BEM Class Conventions (.bpjs-button, .bpjs-card, .bpjs-app-bar, dll.)      |
|  - CSS Custom Properties (--bpjs-color-primary: #003366, dll.)                |
|  - WCAG 2.1 AA Kontras & Focus Visible Rules                                  |
+-------------------------------------------------------------------------------+
           |                |                 |                |                |
           v                v                 v                v                v
     +-----------+    +-----------+     +-----------+    +-----------+    +-----------+
     |  Stack 1  |    |  Stack 2  |     |  Stack 3  |    |  Stack 4  |    |  Stack 5  |
     |   HTML5   |    |   React   |     |   Vue 3   |    |  Laravel  |    |  Angular  |
     |  Static   |    |  Next.js  |     |    SFC    |    |   Blade   |    |Standalone |
     +-----------+    +-----------+     +-----------+    +-----------+    +-----------+
```

### 2.2 Tiga Pilar Teknis Baku
1. **Konvensi BEM Ber-prefiks Baku (`bpjs-*`):**  
   Mencegah tabrakan kelas (*class collisions*) dengan stylesheet aplikasi bawaan.  
   * Blok: `.bpjs-button`, `.bpjs-card`, `.bpjs-table`  
   * Elemen: `.bpjs-card__title`, `.bpjs-modal__dialog`, `.bpjs-app-bar__brand`  
   * Modifikator: `.bpjs-button--secondary`, `.bpjs-alert--danger`, `.bpjs-badge--warning`
2. **Kompilasi CSS Variabel Berskala (`--bpjs-*`):**  
   Penggantian tema (*theme switching*) dan kerapatan (*density*) dilakukan tanpa kompilasi ulang kode sumber. Cukup mengubah atribut pada tag root:
   * `<html data-theme="light">` atau `<html data-theme="dark">`
   * `<html data-density="comfortable">` atau `<html data-density="compact">`
3. **Penyelarasan Aksesibilitas Bawaan (Accessibility Out-of-the-Box):**  
   Setiap markup BEM telah dirancang dengan rasio kontras teks minimal 4,5:1, semantik ARIA yang valid, dan outline penanda fokus navigasi keyboard yang jelas.

---

## BAB 3: MATRIKS PERBANDINGAN IMPLEMENTASI 5 STACK

| Parameter Evaluasi | Stack 1: HTML Statis | Stack 2: React / Next.js | Stack 3: Vue 3 / Vite | Stack 4: Laravel Blade | Stack 5: Angular Standalone |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lokasi Starter Kit** | `examples/01-html-static/` | `examples/02-react-nextjs/` | `examples/03-vue-vite/` | `examples/04-laravel-blade/` | `examples/05-angular/` |
| **Bahasa Pemrograman** | HTML5 + Vanilla JS | TypeScript (TSX) | TypeScript / JS (Vue SFC) | PHP 8.2+ (Blade Markup) | TypeScript |
| **Target Runtime** | Semua Browser Web | Node.js / Browser | Browser (ES Modules) | PHP Web Server (FPM) | Browser (V8/SpiderMonkey) |
| **Metode Import CSS** | Tag `<link rel="stylesheet">` | `import "bpjs.css"` | `import 'bpjs.css'` | Tag `<link>` / Vite asset | `styles` di `angular.json` |
| **Pola Reaktivitas** | DOM API (`addEventListener`) | React Hooks (`useState`) | Composition API (`ref`) | Server-side / Livewire / Alpine | Angular Signals & NgModel |
| **Data Binding Form** | Atribut `value` & `name` | `value` + `onChange` | Dua arah `v-model` | Direktif `old()` + `@error` | `ControlValueAccessor` / `[(ngModel)]` |
| **Ukuran Bundle Tambahan** | **0 KB** (Murni browser) | ~40 KB (React Core) | ~33 KB (Vue Core) | **0 KB** (Server rendered) | ~45 KB (Angular Core) |
| **Kesesuaian Penggunaan** | Intranet lama, PHP Native, CodeIgniter, landing page cepat | Portal operasional kompleks, dashboard analitik, Next.js | Portal interaktif faskes, sistem antrean, modul front-end ringan | SIM Rumah Sakit / Klinik berbasis Laravel, sistem administrasi | Aplikasi enterprise perbankan, portal terpusat skala besar |

---

## BAB 4: PANDUAN INTEGRASI STACK 1 — HTML5 STATIS & VANILLA JS

### 4.1 Deskripsi & Keunggulan
Starter kit pada folder `examples/01-html-static/` adalah pilihan terbaik untuk pengembang yang tidak ingin menggunakan Node.js build pipeline atau memelihara sistem warisan berbasis PHP murni.

### 4.2 Struktur Berkas
```
examples/01-html-static/
├── css/
│   └── bpjs.css             # Salinan stylesheet terkompilasi
├── js/
│   └── bpjs-interactive.js  # Script interaksi: theme toggle, modal, search filter
├── index.html               # Halaman showcase: App Bar, KPI Card, Tabel Pasien, Modal
└── README.md
```

### 4.3 Contoh Penggunaan Baku
```html
<!DOCTYPE html>
<html lang="id" data-theme="light" data-density="comfortable">
<head>
  <meta charset="UTF-8">
  <title>Verifikasi Peserta — BPJS Kesehatan</title>
  <!-- 1. Panggil Stylesheet Baku -->
  <link rel="stylesheet" href="css/bpjs.css">
</head>
<body class="bpjs-body">
  <div class="bpjs-card">
    <h3 class="bpjs-heading-3">Pencarian Peserta JKN</h3>
    <input type="text" class="bpjs-input" placeholder="Masukkan NIK 16 Digit">
    <button type="button" class="bpjs-button">Cari Peserta</button>
  </div>

  <!-- 2. Panggil Skrip Interaksi Pembantu -->
  <script src="js/bpjs-interactive.js"></script>
</body>
</html>
```

---

## BAB 5: PANDUAN INTEGRASI STACK 2 — REACT 18/19 & NEXT.JS 14

### 5.1 Deskripsi & Keunggulan
Starter kit pada folder `examples/02-react-nextjs/` menyediakan pustaka komponen pembungkus (*wrapper components*) berkemampuan TypeScript penuh. Mendukung Next.js 14 App Router baik pada Server Components (RSC) maupun Client Components (`"use client"`).

### 5.2 Komponen Wrapper yang Disediakan
* `<BpjsButton />`: Mendukung prop `variant="primary|secondary|outline|danger"`, `size="sm|md|lg"`, dan `fullWidth`.
* `<BpjsCard />`: Mendukung prop `title`, `subtitle`, dan children layout.
* `<BpjsInput />`: Mendukung prop `label`, `helperText`, `errorMessage`, `required`, dan penanganan aksesibilitas `aria-invalid`.
* `<BpjsAlert />`: Mendukung tipe `info`, `success`, `warning`, `danger`, serta penutupan `onClose`.
* `<BpjsBadge />`: Menampilkan badge status kepesertaan.
* `<BpjsModal />`: Dialog modal aksesibel dengan pendeteksi tombol Escape otomatis.
* `<BpjsTable />`: Kontainer tabel data responsif.

### 5.3 Contoh Implementasi di React / Next.js
```tsx
import React, { useState } from "react";
import { BpjsButton, BpjsCard, BpjsInput, BpjsAlert } from "./components/bpjs";

export function PatientVerification() {
  const [nik, setNik] = useState("");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (nik.length !== 16) {
      setError("NIK wajib terdiri dari 16 digit angka.");
      return;
    }
    setError("");
    alert(`Mencari NIK: ${nik}`);
  };

  return (
    <BpjsCard title="Verifikasi Peserta JKN" subtitle="Pengecekan hak eligibilitas faskes">
      <BpjsInput
        label="Nomor Induk Kependudukan (NIK)"
        placeholder="317101******0001"
        value={nik}
        onChange={(e) => setNik(e.target.value)}
        errorMessage={error}
        maxLength={16}
        required
      />
      <div style={{ marginTop: "1rem" }}>
        <BpjsButton onClick={handleSearch}>Verifikasi Data</BpjsButton>
      </div>
    </BpjsCard>
  );
}
```

---

## BAB 6: PANDUAN INTEGRASI STACK 3 — VUE 3 SFC & VITE / NUXT 3

### 6.1 Deskripsi & Keunggulan
Starter kit pada folder `examples/03-vue-vite/` dirancang menggunakan Vue 3 Single File Components (SFC) dengan sintaks modern `<script setup lang="ts">`. Memanfaatkan reaktivitas dua arah (*two-way binding*) `v-model` untuk formulir dan status modal.

### 6.2 Contoh Implementasi di Vue 3
```vue
<script setup lang="ts">
import { ref } from "vue";
import BpjsButton from "./components/bpjs/BpjsButton.vue";
import BpjsCard from "./components/bpjs/BpjsCard.vue";
import BpjsInput from "./components/bpjs/BpjsInput.vue";
import BpjsModal from "./components/bpjs/BpjsModal.vue";

const isModalOpen = ref(false);
const nik = ref("");
const nama = ref("");
</script>

<template>
  <BpjsCard title="Pendaftaran Peserta (Vue 3)">
    <BpjsButton @click="isModalOpen = true">Buka Formulir Pendaftaran</BpjsButton>
  </BpjsCard>

  <BpjsModal v-model="isModalOpen" title="Registrasi Pasien">
    <BpjsInput v-model="nik" label="NIK" placeholder="16 digit NIK" required />
    <BpjsInput v-model="nama" label="Nama Lengkap" placeholder="Nama Pasien" required />

    <template #footer>
      <BpjsButton variant="secondary" @click="isModalOpen = false">Batal</BpjsButton>
      <BpjsButton @click="isModalOpen = false">Simpan Data</BpjsButton>
    </template>
  </BpjsModal>
</template>
```

---

## BAB 7: PANDUAN INTEGRASI STACK 4 — LARAVEL 10/11 & BLADE COMPONENTS

### 7.1 Deskripsi & Keunggulan
Starter kit pada folder `examples/04-laravel-blade/` menghadirkan Blade Components bawaan Laravel (`<x-bpjs.*>`). Sangat efisien karena dirender secara langsung di sisi server (SSR), terintegrasi otomatis dengan sesi validasi Laravel (`$errors`), dan mempertahankan input lama saat validasi gagal (`old()`).

### 7.2 Struktur Komponen Blade
```
examples/04-laravel-blade/resources/views/
├── components/bpjs/
│   ├── app-layout.blade.php  # Master layout dengan stylesheet bpjs.css
│   ├── button.blade.php      # <x-bpjs.button>
│   ├── card.blade.php        # <x-bpjs.card>
│   ├── input.blade.php       # <x-bpjs.input> terintegrasi @error dan old()
│   ├── alert.blade.php       # <x-bpjs.alert>
│   ├── badge.blade.php       # <x-bpjs.badge>
│   └── modal.blade.php       # <x-bpjs.modal>
└── peserta/
    └── index.blade.php       # Halaman implementasi nyata
```

### 7.3 Contoh Implementasi di Blade View
```blade
<x-bpjs.app-layout title="Portal Klaim Faskes">
    <x-bpjs.card title="Pengajuan Klaim Pelayanan" subtitle="Isi formulir pelayanan pasien">
        <form method="POST" action="/klaim/simpan">
            @csrf
            <!-- Input otomatis mendeteksi $errors->has('nik') dan old('nik') -->
            <x-bpjs.input label="Nomor Induk Kependudukan (NIK)" name="nik" required />
            <x-bpjs.input label="Diagnosa Utama (ICD-10)" name="diagnosa" placeholder="Contoh: I10" required />

            <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                <x-bpjs.button type="submit">Kirim Klaim</x-bpjs.button>
                <x-bpjs.button variant="secondary" type="reset">Reset</x-bpjs.button>
            </div>
        </form>
    </x-bpjs.card>
</x-bpjs.app-layout>
```

---

## BAB 8: PANDUAN INTEGRASI STACK 5 — ANGULAR 17/18 STANDALONE

### 8.1 Deskripsi & Keunggulan
Starter kit pada folder `examples/05-angular/` menggunakan arsitektur Angular modern (`standalone: true`). Komponen input mengimplementasikan antarmuka `ControlValueAccessor` sehingga dapat dipakai secara mulus dengan **Reactive Forms (`formControlName`)** maupun **Template-Driven Forms (`[(ngModel)]`)**.

### 8.2 Registrasi Stylesheet di `angular.json`
```json
{
  "projects": {
    "bpjs-app": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "src/styles.css",
              "node_modules/@bpjs/design-system/dist/bpjs.css"
            ]
          }
        }
      }
    }
  }
}
```

### 8.3 Contoh Penggunaan di Template Komponen
```html
<bpjs-card title="Administrasi Faskes (Angular)">
  <form (ngSubmit)="onSave()">
    <bpjs-input
      label="Nomor Kartu JKN"
      placeholder="13 digit kartu JKN"
      [(ngModel)]="nomorJkn"
      name="nomorJkn"
      [required]="true"
    ></bpjs-input>

    <div style="margin-top: 1rem;">
      <bpjs-button type="submit">Verifikasi Status</bpjs-button>
    </div>
  </form>
</bpjs-card>
```

---

## BAB 9: MANAJEMEN TEMA (DARK/LIGHT) & KERAPATAN TAMPILAN LINTAS STACK

Seluruh 5 stack mendukung penggantian mode tampilan secara instan melalui manipulasi atribut pada elemen root HTML:

### 9.1 Mekanisme Pergantian Tema
* **Mode Terang (*Default*):** `<html data-theme="light">`
* **Mode Gelap (*Dark Mode*):** `<html data-theme="dark">`

Contoh JavaScript lintas stack:
```javascript
function toggleBpjsTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("bpjs-theme", next);
}
```

### 9.2 Mekanisme Kerapatan Tampilan (*Density*)
Sesuai PRD §2.2, aplikasi web BPJS Kesehatan dapat disesuaikan kerapatannya untuk kebutuhan pengguna kasir faskes yang membutuhkan data padat (*compact*) atau pengguna umum (*comfortable*):
* **Mode Nyaman (*Comfortable*):** `<html data-density="comfortable">` (padding dan tinggi baris lebih longgar).
* **Mode Ringkas (*Compact*):** `<html data-density="compact">` (mengurangi padding tombol, sel tabel, dan input form sebesar 25%).

---

## BAB 10: AKSESIBILITAS WCAG 2.1 AA & PERLINDUNGAN DATA (UU PDP)

### 10.1 Standar Kepatuhan Aksesibilitas pada 5 Stack
Setiap komponen pembungkus di seluruh 5 stack menjamin kepatuhan:
1. **Focus Management:** Elemen interaktif memiliki outline fokus yang kontras (`:focus-visible`).
2. **Keyboard Trapping:** Modal dialog di kelima stack mengunci fokus di dalam dialog dan otomatis tertutup ketika tombol `Escape` ditekan.
3. **Semantik ARIA:** Menggunakan atribut `role="alert"`, `aria-invalid`, `aria-describedby`, dan `aria-modal="true"`.

### 10.2 Penerapan Perlindungan Data Pribadi (UU PDP No. 27/2022)
Pada implementasi tabel data di kelima stack:
* **Sensor NIK (16 digit):** Wajib disensor pada 6 digit tengah (`317101******0001`).
* **Sensor No Kartu JKN (13 digit):** Ditampilkan dengan masking parsial (`0001*****7890`).
* **Dilarang Menyimpan PII di LocalStorage Browser:** Data klaim sensitif dan resume medis dilarang disimpan dalam format plaintext pada `localStorage` pengguna.

---

## BAB 11: KESIMPULAN & TATA KELOLA PEMELIHARAAN

Dengan tersedianya 5 paket starter kit komplit dan teruji di direktori `examples/`:
1. **Kecepatan Adopsi:** Tim pengembang di berbagai unit kerja BPJS Kesehatan dapat langsung melakukan kloning dan menjalankan proyek awal tanpa perlu membangun komponen dari nol.
2. **Kepatuhan Terjamin:** Seluruh komponen telah diselaraskan dengan pedoman identitas korporat, aturan WCAG 2.1 Level AA, dan konvensi penamaan BEM resmi.
3. **Fleksibilitas Penuh:** Membuktikan bahwa aset CSS BPJS Kesehatan benar-benar **100% Framework-Agnostic** dan siap digunakan pada berbagai skenario arsitektur modern maupun monolitik.

---
*Dokumen ini diterbitkan oleh Kedeputian Bidang TI BPJS Kesehatan sebagai standar rekayasa front-end terpadu.*
