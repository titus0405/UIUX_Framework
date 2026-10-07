# BUSINESS REQUIREMENTS DOCUMENT (BRD)
## DESIGN SYSTEM & UI/UX WEB BPJS KESEHATAN

---

### 1. Ringkasan Eksekutif & Latar Belakang

BPJS Kesehatan mengoperasikan Program Jaminan Kesehatan Nasional (JKN) dengan dukungan ratusan aplikasi berbasis web yang digunakan oleh pegawai internal (Kantor Pusat, Kedeputian Wilayah, Kantor Cabang) serta pemangku kepentingan eksternal (fasilitas kesehatan, badan usaha, dan pemerintah daerah).

Aplikasi-aplikasi ini dibangun pada periode waktu yang berbeda oleh berbagai tim pengembang (internal maupun pihak ketiga) dengan kerangka kerja (*framework*) *front-end* yang beragam. Kondisi ini memicu beberapa masalah utama:

* **Inkonsistensi Visual & Identitas Merek:** Tampilan antarmuka antaraplikasi belum seragam sehingga identitas visual korporat BPJS Kesehatan belum terwujud secara konsisten.
* **Inefisiensi Pengembangan:** Pekerjaan *front-end* terjadi secara berulang (*redundant*) pada setiap inisiatif pengembangan aplikasi baru.
* **Kesenjangan Aksesibilitas:** Kaidah aksesibilitas web belum diterapkan secara terstandar.
* **Kesenjangan Implementasi Desain:** *Design system* kanal *mobile* sudah ada, namun padanan untuk kanal web belum tersedia. Aset desain yang ada sebelumnya umumnya berhenti di berkas desain tanpa diterjemahkan menjadi kode siap pakai.

Proyek ini bertujuan untuk menyusun *Design System* berbasis web yang menghasilkan kerangka dasar (*skeleton*) bertema identitas BPJS Kesehatan serta didistribusikan dalam bentuk aset CSS yang bersifat *framework-agnostic*.

---

### 2. Maksud dan Tujuan Bisnis (*Business Objectives*)

1. **Penyusunan Acuan Baku:** Menyediakan standar acuan perancangan antarmuka aplikasi berbasis web di lingkungan BPJS Kesehatan beserta aset kode siap pakai.
2. **Penyediaan Design System & Template Korporat:** Menyediakan fondasi visual, *design token*, pustaka komponen, pedoman penggunaan, serta minimal 12 *template/skeleton* situs web bertema identitas BPJS Kesehatan.
3. **Fleksibilitas Teknis:** Menyediakan aset CSS standar *framework-agnostic* yang fleksibel digunakan di *framework front-end* apa pun maupun *server-side rendering*.
4. **Kepatuhan Aksesibilitas:** Memenuhi kaidah aksesibilitas tingkat **WCAG 2.1 Level AA** pada seluruh komponen dan *template*.
5. **Keberlanjutan & Alih Pengetahuan:** Melaksanakan *transfer knowledge* kepada tim internal BPJS Kesehatan agar *design system* dapat dipelihara dan dikembangkan secara mandiri.

---

### 3. Ruang Lingkup Bisnis (*Business Scope*)

#### 3.1. Masuk dalam Lingkup (*In-Scope*)
* Penyusunan Dokumen *Design System* Web (fondasi visual, *design token*, anatomi komponen, pola interaksi, aturan penulisan).
* Pembuatan *Design File* di Figma (*Variables*, *Components*, *Auto Layout*, terhubung ke *design token*).
* Pengembangan Pustaka Komponen (minimal 40 komponen) dan *Template/Skeleton* (minimal 12 *template*) dalam bentuk aset CSS *framework-agnostic* beserta contoh HTML statis.
* Pembangunan Situs Dokumentasi Statis internal (Storybook/VitePress/Docusaurus).
* Penyusunan Dokumen Aksesibilitas (WCAG 2.1 AA) serta *Contribution & Versioning Guideline*.
* Penyusunan Pedoman *UX Writing*, Glosarium Istilah Baku JKN, serta Pustaka *Microcopy* (format JSON/CSV & Figma).
* Pendampingan penerapan pada **1 (satu) aplikasi web percontohan** (*pilot project*).
* Pelaksanaan *transfer knowledge* (minimal 2 sesi lokakarya).
* Penyerahan dokumen formal: Laporan Akhir, BAST, BAPP, dan materi presentasi final kepada Manajemen TI.

#### 3.2. Luar Lingkup (*Out-of-Scope*)
* Perancangan *design system* untuk kanal *mobile* (sudah tersedia secara terpisah).
* Migrasi penuh seluruh aplikasi web eksisting BPJS Kesehatan (hanya pendampingan pada 1 aplikasi percontohan).
* Pengembangan fungsi *back-end* atau logika bisnis aplikasi.

---

### 4. Pemangku Kepentingan Utama (*Key Stakeholders*)

* **Manajemen TI BPJS Kesehatan:** Penerima laporan, pembuat keputusan strategis, dan peninjau presentasi final.
* **Tim Pengembang (Internal & Pihak Ketiga):** Pengguna utama pustaka CSS, *template*, dan situs dokumentasi.
* **Tim UI/UX & UX Writer Internal:** Pengelola dan pemelihara berkelanjutan *design system* dan pustaka *microcopy*.
* **Pengguna Akhir (Pegawai & Pemangku Kepentingan Eksternal):** Penerima manfaat berupa tampilan aplikasi web yang konsisten, mudah digunakan, dan aksesibel.

---

### 5. Metodologi Kerja & Tahapan Proyek

1. **Kick-off Meeting:** Penyamaan pemahaman ruang lingkup, jadwal, dan koordinasi.
2. **Pengumpulan Data & Observasi:** Pengumpulan data aplikasi web eksisting dan analisis kebutuhan.
3. **Asesmen & Audit UI/UX:** Audit *usability*, konsistensi visual, dan aksesibilitas.
4. **Penyusunan Fondasi & Token:** Penyelarasan dengan pedoman identitas korporat BPJS Kesehatan.
5. **Perancangan Iteratif:** *Design review* berkala untuk komponen dan *template* di Figma.
6. **Implementasi Kode CSS:** Siklus kerja berkala, *code review*, dan penyimpanan di repositori resmi BPJS Kesehatan.
7. **Pilot Project:** Pendampingan penerapan pada 1 aplikasi web percontohan.
8. **Transfer Knowledge:** Lokakarya minimal 2 sesi dan penyerahan dokumentasi.
9. **Evaluasi & Serah Terima:** Penyusunan rekomendasi lanjutan, BAST, dan BAPP.

---

### 6. Serah Terima & Ketentuan Pengiriman (*Deliverables & Delivery*)

* **Hardcopy:** Dokumen laporan dan panduan diserahkan sebanyak **2 (dua) rangkap**.
* **Softcopy:** Berkas dikirim dalam format `.zip`/`.rar` ber-kata sandi via surat elektronik.
* **Repositori:** Seluruh kode sumber, berkas desain, dan dokumentasi disimpan pada repositori resmi (GitLab) BPJS Kesehatan.