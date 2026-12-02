# DOKUMEN ARSITEKTUR SISTEM, RELASI DATABASE, DAN SPESIFIKASI API
## DESIGN SYSTEM & FRAMEWORK UI/UX WEB BPJS KESEHATAN

---

## 1. Ringkasan Eksekutif & Arsitektur Global Sistem

Dokumen ini merupakan panduan arsitektur teknis resmi yang mendefinisikan seluruh **alur kerja sistem (workflows)**, **relasi antar database (Entity Relationship Diagram - ERD)**, **skema tabel-tabel data**, serta **spesifikasi lengkap antarmuka pemrograman aplikasi (RESTful API)** pada implementasi aplikasi berbasis Web Design System BPJS Kesehatan.

Sistem ini dirancang untuk menjembatani ribuan portal web operasional internal BPJS Kesehatan (Kantor Pusat, Kedeputian Wilayah, Kantor Cabang) serta kanal pemangku kepentingan eksternal (Fasilitas Kesehatan Tingkat Pertama / FKTP, Fasilitas Kesehatan Rujukan Tingkat Lanjutan / FKRTL, dan Badan Usaha) dengan mematuhi prinsip:
1. **Framework-Agnostic & Zero Runtime Dependency:** Menggunakan aset CSS berbasis BEM (Block Element Modifier) ber-prefiks bpjs-* yang dapat diintegrasikan pada ekosistem React, Next.js, Angular, Vue, Laravel, maupun HTML/PHP statis.
2. **Kepatuhan Aksesibilitas WCAG 2.1 Level AA:** Menjamin seluruh interaksi data, navigasi keyboard, dan kontras warna ramah disabilitas.
3. **Kepatuhan Regulasi & Keamanan Data:** Mematuhi UU Perlindungan Data Pribadi (UU PDP No. 27/2022) dan standar integrasi BPJS TrustMark.

---

## 2. Relasi Antar Database (Entity Relationship Diagram - ERD)

Seluruh model data dinormalisasi hingga tahap Third Normal Form (3NF) guna mencegah redundansi data dan menjamin integritas referensial:
* **USERS (1) -> USER_ROLES (N) <- ROLES (1):** Hak Akses Berbasis Peran (RBAC).
* **PESERTA_JKN (1) -> PESERTA_FASKES (N) <- FASKES (1):** Riwayat pendaftaran & mutasi FKTP.
* **PESERTA_JKN (1) -> KLAIM_LAYANAN (N) <- FASKES (1):** Transaksi klaim pelayanan kesehatan.
* **KLAIM_LAYANAN (1) -> BERKAS_KLAIM (N):** Berkas pendukung klaim (rujukan, kwitansi, resume medis).
* **BUILDER_TEMPLATES (1) -> BUILDER_PAGES (N):** Tata letak visual yang disimpan di BPJS Studio.
* **USERS (1) -> SYSTEM_AUDIT_LOGS (N):** Rekam jejak audit operasional sistem (Append-Only).

---

## 3. Spesifikasi 12 Tabel Basis Data (PostgreSQL 16)

1. **users:** Kredensial pegawai, NIP/NIK, email, hash password, status aktif, last_login_at.
2. **roles & permissions:** Definisi peran pengguna (Administrator, Verifikator, Petugas Faskes).
3. **user_roles:** Relasi many-to-many pengguna dan peran.
4. **peserta_jkn:** Nomor Kartu JKN (13 digit), NIK (16 digit), nama lengkap, kelas rawat, status peserta.
5. **faskes:** Kode faskes (8 digit), nama faskes, jenis (FKTP/FKRTL), status akreditasi, wilayah cabang.
6. **peserta_faskes:** Riwayat kepesertaan faskes primer peserta.
7. **klaim_layanan:** Nomor SEP, nomor tiket, diagnosa ICD-10, biaya pengajuan, status verifikasi.
8. **berkas_klaim:** Dokumen rujukan, resume medis, ukuran maks 5 MB, hash SHA-256.
9. **builder_templates:** Konfigurasi 15 template skeleton resmi BPJS Kesehatan.
10. **builder_pages:** Data JSON hierarki pohon komponen Puck yang disimpan pengguna.
11. **system_audit_logs:** Catatan audit trail, IP address, user agent, payload perubahan.
12. **notifikasi_sistem:** Umpan balik dan notifikasi pengguna (info, success, warning, danger).

---

## 4. Spesifikasi Katalog RESTful API

Header Keamanan Standar BPJS: X-Cons-ID, X-Timestamp, X-Signature (HMAC-SHA256), Authorization (Bearer JWT).

* **POST /api/v1/auth/login:** Masuk akun portal JKN.
* **POST /api/v1/auth/forgot-password:** Pemulihan kata sandi via email terdaftar.
* **GET /api/v1/participants:** Mengambil daftar data peserta dengan filter dan paginasi (Template 4).
* **GET /api/v1/participants/{id_atau_nik}:** Mengambil detail rekam peserta JKN (Template 8).
* **POST /api/v1/participants:** Pendaftaran peserta baru atau mutasi faskes (Template 5 & 6).
* **POST /api/v1/claims/{id}/documents:** Mengunggah berkas pendukung klaim maks 5 MB (Template 9).
* **GET /api/v1/dashboard/metrics:** Mengambil metrik KPI eksekutif (Template 3).
* **GET /api/v1/builder/templates:** Mengambil daftar 15 skeleton template resmi dan skema BEM.
* **POST /api/v1/builder/pages:** Menyimpan struktur JSON tata letak kanvas Puck.

---

## 5. Spesifikasi Endpoint API Aplikasi Web Studio (`apps/web`) & Persistensi Client-Side

Selain katalog API operasional korporat pada Bagian 4, aplikasi web studio `apps/web` mengimplementasikan endpoint Next.js App Router aktif dan penyimpanan lokal browser (`localStorage`):

### 5.1. Endpoint Aktif: `POST /api/ai-ui`
Digunakan oleh **BPJS AI UI Generator** (`/ai-generator` dan modal AI pada `/builder`) untuk menghasilkan tata letak komponen BPJS BEM secara otomatis dari teks prompt.

* **Request Body (JSON):**
  * `prompt` *(string, wajib)*: Deskripsi antarmuka yang diinginkan pengguna.
  * `provider` *(opsional)*: `"auto" | "openrouter" | "local" | "gemini" | "openai" | "smart"`.
  * `model` *(opsional)*: ID model LLM (mis. `openrouter/free`, `qwen2.5:7b`, `llama3.2`).
  * `baseUrl` *(opsional)*: Endpoint OpenAI-compatible lokal (mis. `http://localhost:11434/v1` untuk Ollama atau `http://localhost:1234/v1` untuk LM Studio).
  * `apiKey` *(opsional)*: Kunci API kustom dari Modal Pengaturan AI (jika kosong, server membaca `OPENROUTER_API_KEY`, `GEMINI_API_KEY`, atau `OPENAI_API_KEY` dari `.env.local`).
* **Mekanisme Fallback:** Jika provider eksternal mengalami error kuota/rate-limit atau jaringan tidak tersedia, endpoint otomatis mencoba model cadangan OpenRouter atau beralih ke **BPJS Smart Engine** (deterministik offline) agar pengguna tetap memperoleh struktur layout valid.
* **Response Body (JSON):** `{ data: BpjsPuckData, providerUsed: string, modelUsed: string, notes: string }`.

### 5.2. Persistensi Client-Side (`localStorage`)
Untuk mendukung kerja cepat tanpa ketergantungan basis data eksternal pada lingkungan studio lokal:
* **BPJS Visual Studio (`/builder`):** Menyimpan pohon data kanvas **Mode Block** (`bpjs-puck-studio-data-v1`) dan koordinat elemen **Mode Kanvas Bebas** secara otomatis.
* **Pengaturan Provider AI (`/ai-generator` & `/builder`):** Menyimpan preferensi provider, model, base URL lokal, dan API key kustom di browser lokal (`bpjs-ai-ui-settings-v1`) agar sinkron antar-halaman.
* **Prototype Flow Builder (`/prototype`):** Menyimpan state layar, hotspot, dan koneksi alur aktif di `localStorage` serta mendukung **Ekspor / Impor JSON** untuk kolaborasi tim.

---

*Dokumen Arsitektur Sistem, Relasi Basis Data, dan Spesifikasi API BPJS Kesehatan — Versi 1.1.0 (Desember 2026).*
