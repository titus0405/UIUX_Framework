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

*Dokumen Arsitektur Sistem, Relasi Basis Data, dan Spesifikasi API BPJS Kesehatan — Versi 1.0.0 (Tahun 2026).*
