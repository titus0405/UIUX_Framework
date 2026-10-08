# BPJS Kesehatan — Starter Kit 4: Laravel 10/11 & Blade

Starter kit resmi implementasi Design System BPJS Kesehatan untuk ekosistem **PHP Laravel (Blade Engine, Livewire, Alpine.js, atau Inertia)**.

---

## 🌟 Fitur Utama
* **Native Blade Components:** Menggunakan sintaks modern `<x-bpjs.*>` (seperti `<x-bpjs.button>`, `<x-bpjs.card>`, `<x-bpjs.input>`).
* **Integrasi Validasi Laravel:** Otomatis membaca status error validasi Laravel (`$errors->has($name)`) dan mempertahankan input lama (`old($name)`).
* **Master App Layout:** Template master `<x-bpjs.app-layout>` siap pakai dengan penyematan stylesheet `bpjs.css`.
* **Zero Runtime Dependencies:** Menggunakan murni CSS BEM `bpjs.css` (dapat di-compile via Vite atau ditaruh di folder `public/css/`).

---

## 🚀 Cara Integrasi ke Proyek Laravel Eksisting

1. **Salin Komponen Blade:**
   Salin folder `resources/views/components/bpjs` ke direktori proyek Laravel Anda:
   ```bash
   cp -r resources/views/components/bpjs your-laravel-app/resources/views/components/
   ```

2. **Salin Stylesheet `bpjs.css`:**
   Salin berkas `bpjs.css` ke direktori aset publik Laravel Anda:
   ```bash
   cp ../01-html-static/css/bpjs.css your-laravel-app/public/css/bpjs.css
   ```
   *Atau jika menggunakan Laravel Vite (`resources/css/app.css`):*
   ```css
   @import "@bpjs/design-system/dist/bpjs.css";
   ```

3. **Gunakan di View Blade Apa Pun:**
   ```blade
   <x-bpjs.app-layout title="Portal Faskes BPJS">
       <x-bpjs.card title="Pencarian Pasien JKN">
           <form method="POST" action="/cari">
               @csrf
               <x-bpjs.input label="NIK" name="nik" required />
               <x-bpjs.button type="submit">Cari Data</x-bpjs.button>
           </form>
       </x-bpjs.card>
   </x-bpjs.app-layout>
   ```
