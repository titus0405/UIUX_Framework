# BPJS Kesehatan — Starter Kit 1: HTML Statis / Vanilla JS

Starter kit resmi implementasi Design System BPJS Kesehatan untuk lingkungan **HTML5 Statis, PHP Native, CodeIgniter, atau Legacy Server-Rendered Web Applications**.

---

## 🌟 Karakteristik Utama
* **Zero Build Tools:** Tidak memerlukan `npm install`, Webpack, Vite, atau Node.js untuk dijalankan.
* **100% Framework-Agnostic:** Murni mengandalkan spesifikasi W3C HTML5, CSS3, dan Vanilla JavaScript standar.
* **Performa Maksimal:** Cukup menyematkan file `bpjs.css` (22 KB).
* **Aksesibilitas WCAG 2.1 AA:** Navigasi keyboard, kontras warna optimal, dan semantik ARIA.

---

## 🚀 Cara Menjalankan

1. Buka file `index.html` langsung pada browser web Anda (Chrome, Firefox, Safari, Edge):
   ```bash
   open index.html
   # atau klik ganda index.html di File Explorer / Finder
   ```
2. Atau jalankan via web server lokal sederhana:
   ```bash
   npx serve .
   # atau
   python3 -m http.server 8080
   ```

---

## 📁 Struktur Berkas

```
01-html-static/
├── css/
│   └── bpjs.css             # Stylesheet resmi BPJS Kesehatan
├── js/
│   └── bpjs-interactive.js  # Utilitas interaksi ringan (Modal, Dark Mode, Density, Search)
├── index.html               # Halaman lengkap: App Bar, KPI, Tabel Data, Modal Form
└── README.md
```

---

## 💡 Contoh Penggunaan Komponen Cepat

```html
<!-- Tombol Baku BPJS -->
<button type="button" class="bpjs-button">Simpan Data</button>
<button type="button" class="bpjs-button bpjs-button--secondary">Batal</button>
<button type="button" class="bpjs-button bpjs-button--outline">Ekspor</button>

<!-- Kartu Informasi -->
<div class="bpjs-card">
  <h3 class="bpjs-heading-3">Informasi Peserta</h3>
  <p class="bpjs-text-body">Data peserta aktif JKN-KIS.</p>
</div>

<!-- Input Form -->
<label for="nik" class="bpjs-label">NIK Pasien</label>
<input id="nik" type="text" class="bpjs-input" placeholder="Masukkan 16 digit NIK">
```
