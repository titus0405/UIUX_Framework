# Katalog Implementasi Framework-Agnostic 5 Stack
## DESIGN SYSTEM & UI/UX WEB BPJS KESEHATAN

Repositori ini memuat **5 paket starter project lengkap dan siap pakai** (*ready-to-use boilerplate & wrapper components*) yang mendemonstrasikan implementasi pustaka CSS Design System BPJS Kesehatan (`bpjs.css`) pada 5 lingkungan pengembangan web terpopuler sesuai amanat spesifikasi **PRD §5.3** dan **BRD §2**:

---

## 📦 Daftar 5 Stack Siap Pakai

| No | Direktori Starter Kit | Ekosistem / Framework | Paradigma & Fitur | Status Kesiapan |
| :-: | :--- | :--- | :--- | :-: |
| **1** | [01-html-static/](./01-html-static/) | **HTML5 Statis & Vanilla JS** | Zero-dependency, no-bundler, legacy PHP/HTML, dark mode & density toggle. | ✅ **Siap Pakai** |
| **2** | [02-react-nextjs/](./02-react-nextjs/) | **React 18/19 & Next.js 14** | TSX wrapper components, TypeScript strict props, client hooks, Vite/Next. | ✅ **Siap Pakai** |
| **3** | [03-vue-vite/](./03-vue-vite/) | **Vue 3 (SFC) & Vite** | Composition API (`<script setup>`), dua arah `v-model`, slot footer modal. | ✅ **Siap Pakai** |
| **4** | [04-laravel-blade/](./04-laravel-blade/) | **Laravel 10/11 & Blade** | Blade Components `<x-bpjs.*>`, integrasi validasi session `old()` & `@error`. | ✅ **Siap Pakai** |
| **5** | [05-angular/](./05-angular/) | **Angular 17/18 Standalone** | Standalone Components (No NgModule), ControlValueAccessor, `[(ngModel)]`. | ✅ **Siap Pakai** |

---

## 🎯 Mengapa Mampu Bekerja di Seluruh Stack?

Inti dari Design System Web BPJS Kesehatan adalah **Framework-Agnostic**:
1. **Zero Runtime Dependency:** Gaya visual murni dibangun dengan CSS dan SCSS standar ber-prefiks `bpjs-*`.
2. **Single Source of Truth:** Semua token warna, tipografi, dan spasi bersumber dari JSON W3C standar yang dikompilasi menjadi CSS Custom Properties (`--bpjs-*`).
3. **Standar Aksesibilitas Terintegrasi:** Kontras warna ≥ 4.5:1, keyboard operability, dan semantik ARIA tertanam pada struktur markup tanpa membutuhkan library widget pihak ketiga.

---

## 📖 Panduan Teknis Lengkap
Untuk telaah mendalam arsitektur perbandingan, panduan migrasi, dan pola penanganan state reaktif antar-framework, silakan buka:
👉 **[Dokumen Panduan Integrasi 5 Stack Framework-Agnostic (docs/panduan_integrasi_5_stack_framework_agnostic.md)](../docs/panduan_integrasi_5_stack_framework_agnostic.md)**
