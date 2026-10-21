# Mobile JKN Persona — Use Case, User Journey, Information Architecture & Wireframe Specification

**Versi:** 1.0  
**Tanggal:** 8 Oktober 2026  
**Status:** Draft UX/Product Specification  
**Turunan dari:** `BRD_Mobile_JKN_Persona.md` + `PRD_Mobile_JKN_Persona.md`  
**UI Reference:** `aryamanshrivastava/Medical-App-UI`  
**Target:** Mobile Android & iOS  
**Implementation Target:** Flutter + Dart

> **Catatan penting:** Dokumen ini mendefinisikan konsep UX/product dan arsitektur aplikasi. Integrasi data, entitlement, antrean, kepesertaan, dan layanan JKN harus menggunakan backend/API yang resmi dan berwenang. Persona hanya mengatur pengalaman UI/UX dan tidak boleh mengubah hak layanan peserta.

---

## 1. Product Design North Star

```text
             EXISTING JKN SERVICES
                      │
                      ▼
               PERSONA ENGINE
                      │
       ┌──────────────┼──────────────┐
       ▼              ▼              ▼
  GENERAL          FAMILY          SENIOR
       │              │              │
       └──────────────┼──────────────┘
                      ▼
               JKN DESIGN SYSTEM
                      │
                      ▼
            PERSONALIZED EXPERIENCE
                      │
                      ▼
               MOBILE JKN APP
```

### Prinsip desain

1. **One app, many experiences.** Satu aplikasi, banyak konfigurasi pengalaman.
2. **Journey-first.** Organisasi informasi mengikuti tujuan pengguna, bukan sekadar daftar fitur.
3. **Persona = UX preference.** Persona tidak menjadi dasar penentuan eligibility atau benefit.
4. **Accessibility by default.** Accessibility adalah capability inti, bukan fitur tambahan.
5. **Progressive disclosure.** Tampilkan tindakan terpenting lebih dahulu.
6. **Safe fallback.** Jika persona/config gagal, aplikasi tetap usable dengan konfigurasi default.
7. **Recovery-first.** Loading, timeout, retry, pending, reconciliation, dan offline dirancang sejak awal.

---

# 2. Use Case Model

## 2.1 Aktor

| Aktor | Deskripsi |
|---|---|
| Peserta JKN | Pengguna utama aplikasi |
| Family Manager | Peserta yang sering mengelola kebutuhan anggota keluarga |
| Senior / Low Digital Literacy User | Pengguna yang membutuhkan UI sederhana dan aksesibilitas lebih tinggi |
| Power User | Peserta yang menginginkan shortcut dan akses cepat |
| Persona Config Service | Menyediakan konfigurasi UX persona yang tervalidasi |
| JKN Service/API | Menyediakan data/transaction yang resmi dan diotorisasi |
| Notification Service | Menyediakan notifikasi yang relevan |
| Support/Operations | Menangani support, konfigurasi, monitoring, dan incident |
| Analytics Service | Mengumpulkan telemetry UX yang privacy-aware |

## 2.2 Use Case Diagram

```mermaid
flowchart LR
    U[Peserta JKN]
    F[Family Manager]
    S[Senior / Low Literacy]
    P[Power User]
    PC[Persona Config Service]
    JS[JKN Service/API]
    NS[Notification Service]
    AS[Analytics Service]

    U --> UC1((Login / Verify))
    U --> UC3((View Personalized Home))
    U --> UC5((View JKN Card))
    U --> UC6((Find Facility))
    U --> UC8((Take Queue))
    U --> UC11((View History))
    U --> UC14((Manage Profile))

    F --> UC12((Manage Family Context))
    F --> UC8
    F --> UC11

    S --> UC3
    S --> UC5
    S --> UC6
    S --> UC8
    S --> UC15((Use Accessibility / Help))

    P --> UC3
    P --> UC7((Use Quick Actions))

    UC1 --> PC
    UC3 --> PC
    UC6 --> JS
    UC8 --> JS
    UC11 --> JS
    UC5 --> JS
    UC12 --> JS
    UC14 --> JS
    UC3 --> AS
    UC8 --> AS
    UC8 --> NS
```

## 2.3 Use Case Detail

### UC-01 — Login & Verification

**Tujuan:** peserta masuk dengan mekanisme autentikasi resmi.

**Precondition:** aplikasi terpasang; koneksi tersedia untuk remote authentication.

**Main flow:**
1. User membuka aplikasi.
2. Sistem menampilkan login.
3. User memasukkan credential sesuai mekanisme resmi.
4. Sistem melakukan verifikasi.
5. Jika berhasil, sistem mendapatkan session/token.
6. Sistem memuat preference lokal.
7. Sistem mengambil persona configuration bila tersedia.
8. Sistem membuka Personalized Home.

**Alternative:** timeout/error → tampilkan retry; jika persona config gagal → gunakan fallback default.

### UC-02 — Resolve Persona

**Tujuan:** menentukan konfigurasi UX yang paling sesuai.

**Rule precedence:**

```text
Explicit User Preference
        > Accessibility Settings
        > Approved Server Configuration
        > Behavioral Recommendation
        > Default
```

**Output:** `PersonaContext` + `AccessibilityContext` + `HomeConfiguration`.

### UC-03 — View Personalized Home

**Tujuan:** memperlihatkan layanan paling relevan.

**Main sections:**

```text
Greeting
→ JKN status/card
→ Primary action
→ Quick actions
→ Current activity/queue
→ Relevant information
→ Optional health/wellness
```

### UC-04 — Change Persona Preference

User dapat mengatur **preferensi pengalaman**, misalnya:
- layanan favorit;
- ukuran teks;
- tombol besar;
- mode sederhana;
- kontras tinggi;
- reduced motion.

Preferensi tidak mengubah entitlement peserta.

### UC-05 — View JKN Card

**Tujuan:** melihat informasi kartu/kepesertaan yang memang tersedia melalui layanan resmi.

**UX:** tap dari Home → Card detail → optional secure presentation/verification sesuai kemampuan sistem resmi.

### UC-06 — Find Facility

**Tujuan:** mencari faskes berdasarkan kebutuhan/lokasi yang diperbolehkan.

**Flow:** Search → Filter → Map/List → Detail.

### UC-07 — Use Quick Actions

Home menampilkan shortcut berdasarkan persona dan preference.

### UC-08 — Take Queue / Register Service

**Tujuan:** mengambil antrean melalui layanan yang tersedia dan terintegrasi.

**Flow:** peserta → faskes → layanan/poli → tanggal/jadwal → submit → transaction state → confirmation.

> Panduan Mobile JKN publik menjelaskan bahwa pendaftaran pelayanan di FKTP terkait dengan FKTP yang telah terdaftar pada sistem antrean dan jadwal praktik yang tersedia; peserta juga harus memiliki status aktif. citeturn313256search7

### UC-09 — Reconcile Transaction

Digunakan saat request menghasilkan status yang belum pasti.

```text
SUBMIT
  ↓
PENDING
  ↓
RECONCILING
  ├── SUCCESS
  └── FAILED
```

### UC-10 — Notification

Menampilkan status antrean, perubahan layanan, reminder, dan pesan resmi yang relevan.

### UC-11 — View History

Menampilkan riwayat yang tersedia pada layanan resmi dalam bentuk timeline/card yang mudah dipahami.

### UC-12 — Family Context

**Main flow:** Home → Family Switcher → pilih anggota → lihat konteks → buka layanan.

**Security rule:** konteks peserta harus selalu terlihat agar tindakan tidak salah terhadap anggota keluarga.

### UC-13 — Search / Filter Service

User mencari fasilitas, layanan, informasi, atau fungsi aplikasi tanpa harus mengetahui posisi menu.

### UC-14 — Manage Profile

Kelola profile/preferences/security sesuai capability backend resmi.

### UC-15 — Accessibility / Help

User mengubah accessibility settings atau membuka bantuan.

---

# 3. Persona-Specific User Journey

## 3.1 Journey P1 — Peserta Umum

| Stage | User Goal | UI | System Response | Risk |
|---|---|---|---|---|
| Open | Masuk aplikasi | Splash/Login | Session check | Session expired |
| Orient | Tahu status | Personalized Home | Status JKN + quick actions | Information overload |
| Act | Ambil layanan | Quick Action | Service screen | Menu sulit ditemukan |
| Execute | Selesaikan transaksi | Queue/Service Flow | Pending/success/error | Timeout |
| Confirm | Tahu hasil | Confirmation | Transaction state | Double submission |
| Return | Pantau | History/Notification | Status tersimpan | Inconsistent state |

**Critical path:** `Home → Quick Action → Service → Transaction → Confirmation`.

## 3.2 Journey P2 — Family Manager

```text
Login
  ↓
Home
  ↓
Family Switcher
  ↓
Pilih anggota
  ↓
Lihat context
  ↓
Pilih layanan
  ↓
Transaction
  ↓
Family Activity
```

**UX requirement:** identitas anggota aktif harus tampil pada setiap critical action screen.

## 3.3 Journey P3 — Senior / Low Digital Literacy

```text
Login / Biometric
      ↓
Simple Home
      ↓
Primary Action
      ↓
Service
      ↓
Confirmation
      ↓
Help jika diperlukan
```

**Design rule:** satu screen kritis sebaiknya memiliki satu primary CTA yang sangat jelas.

## 3.4 Journey P4 — Health Journey User

```text
Home
 ↓
Frequent Service
 ↓
Activity / Reminder
 ↓
Health / Wellness information
 ↓
History
```

## 3.5 Journey P5 — Power User

```text
Home
 ↓
Search / Quick Action
 ↓
Service
 ↓
Confirmation
```

UI dapat lebih compact namun tetap mengikuti design system.

---

# 4. Information Architecture

## 4.1 Top-Level IA

```text
Mobile JKN
│
├── Beranda
│   ├── Greeting
│   ├── JKN Status / Card
│   ├── Primary Quick Action
│   ├── Quick Actions
│   ├── Current Activity
│   ├── Information
│   └── Personalized Content
│
├── Layanan
│   ├── Pendaftaran / Antrean
│   ├── Cari Faskes
│   ├── Informasi JKN
│   ├── Iuran
│   ├── Virtual Account
│   ├── BUGAR
│   ├── AI Triage* 
│   └── SOS*
│
├── Riwayat
│   ├── Riwayat Layanan
│   ├── Riwayat Antrean
│   └── Detail Riwayat
│
└── Profil
    ├── Data Peserta
    ├── Keluarga
    ├── Preferensi Persona
    ├── Accessibility
    ├── Security
    └── Bantuan
```

`AI Triage` dan `SOS` diperlakukan sebagai existing/optional service integration berdasarkan capability saat ini, bukan fitur yang harus dibangun ulang oleh Persona Engine. Listing publik Mobile JKN yang diperbarui 7 Juli 2026 mencantumkan AI Triage, BUGAR, dan Call SOS, selain informasi peserta, faskes, iuran dan virtual account. citeturn313256search1turn313256search2

## 4.2 Bottom Navigation

```text
┌───────────────────────────────────────────┐
│  Beranda   │  Layanan  │ Riwayat │ Profil │
└───────────────────────────────────────────┘
```

**Decision:** gunakan 4 top-level navigation item. Persona memengaruhi **urutan/prioritas content di dalam section**, bukan mengganti navigasi menjadi struktur yang sepenuhnya berbeda.

## 4.3 Contextual Navigation

### General
```text
Beranda → Quick Action → Layanan
```

### Family
```text
Beranda → Pilih Anggota → Layanan
```

### Senior
```text
Beranda → Primary CTA → Layanan
```

---

# 5. Screen Inventory — 20 Screens

| ID | Screen | Persona impact | MVP |
|---|---|---|---|
| SCR-001 | Splash / Session Check | Low | Yes |
| SCR-002 | Login | Low | Integrate |
| SCR-003 | OTP / Verification | Low | Integrate |
| SCR-004 | Persona & Accessibility Onboarding | High | Yes |
| SCR-005 | Personalized Home — General | High | Yes |
| SCR-006 | Personalized Home — Family | High | Yes |
| SCR-007 | Personalized Home — Senior | High | Yes |
| SCR-008 | JKN Card | Medium | Yes |
| SCR-009 | Layanan | High | Yes |
| SCR-010 | Cari Faskes | Medium | Yes |
| SCR-011 | Detail Faskes | Medium | Yes |
| SCR-012 | Ambil Antrean | High | Yes |
| SCR-013 | Detail Antrean | High | Yes |
| SCR-014 | Riwayat | Medium | Yes |
| SCR-015 | Family Manager | High | Yes |
| SCR-016 | Family Member Detail | High | Yes |
| SCR-017 | Notification Center | Medium | Should |
| SCR-018 | Profile | Medium | Yes |
| SCR-019 | Persona + Accessibility Settings | High | Yes |
| SCR-020 | Error / Offline / Recovery | High | Yes |

---

# 6. Low-Fidelity Wireframes

> Wireframe di bawah adalah **low-fidelity functional wireframe** untuk memvalidasi information architecture dan task flow. Bukan final visual design.

## SCR-001 — Splash / Session Check

```text
┌────────────────────────────────────┐
│                                    │
│              [ JKN ]               │
│                                    │
│        Memeriksa sesi Anda...      │
│                                    │
│              ○ ○ ○                 │
│                                    │
└────────────────────────────────────┘
```

**Behavior:** session valid → Home; session expired → Login.

## SCR-002 — Login

```text
┌────────────────────────────────────┐
│ ←                                  │
│          Masuk ke Mobile JKN       │
│                                    │
│ Nomor / credential                 │
│ ┌────────────────────────────────┐ │
│ │                                │ │
│ └────────────────────────────────┘ │
│                                    │
│            [ Masuk ]               │
│                                    │
│ Lupa akses?                        │
└────────────────────────────────────┘
```

## SCR-003 — OTP / Verification

```text
┌────────────────────────────────────┐
│ ←        Verifikasi                │
│                                    │
│ Kode telah dikirim ke              │
│ kontak terdaftar                   │
│                                    │
│ [ _ ][ _ ][ _ ][ _ ][ _ ][ _ ]     │
│                                    │
│          Kirim ulang (30s)         │
│                                    │
│          [ Verifikasi ]            │
└────────────────────────────────────┘
```

## SCR-004 — Persona & Accessibility Onboarding

```text
┌────────────────────────────────────┐
│ Lewati                             │
│                                    │
│ Sesuaikan pengalaman Anda          │
│                                    │
│ Apa yang paling sering Anda pakai? │
│                                    │
│ [ Antrean ] [ Faskes ]             │
│ [ Kartu JKN ] [ Riwayat ]          │
│                                    │
│ Tampilan                            │
│ ○ Standar                          │
│ ○ Teks lebih besar                │
│ ○ Mode sederhana                  │
│                                    │
│          [ Simpan ]                │
└────────────────────────────────────┘
```

## SCR-005 — Personalized Home / General

```text
┌────────────────────────────────────┐
│ Halo, [Nama] 👋            🔔      │
│ Status JKN: Aktif                 │
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │       KARTU JKN DIGITAL        │ │
│ │       **** **** 1234           │ │
│ │       [ Lihat ]                │ │
│ └────────────────────────────────┘ │
│                                    │
│ Layanan utama                      │
│ [ Antrean ] [ Faskes ]             │
│ [ Riwayat ] [ Semua Layanan ]      │
│                                    │
│ Aktivitas                           │
│ ┌────────────────────────────────┐ │
│ │ Antrean terakhir               │ │
│ │ Poli Umum • No. A-023          │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ Beranda │ Layanan │ Riwayat │ Profil│
└────────────────────────────────────┘
```

## SCR-006 — Personalized Home / Family

```text
┌────────────────────────────────────┐
│ Halo, [Nama] 👋                    │
│ Keluarga ▼                         │
├────────────────────────────────────┤
│ Anggota aktif:                     │
│ [ Saya ] [ Anak ] [ Orang Tua ]    │
│                                    │
│ ┌────────────────────────────────┐ │
│ │ STATUS JKN • [Anggota Aktif]  │ │
│ └────────────────────────────────┘ │
│                                    │
│ Kebutuhan keluarga                │
│ [ Antrean ] [ Faskes ]             │
│ [ Riwayat ] [ Anggota ]            │
│                                    │
│ Aktivitas keluarga                 │
│ • [Anggota] — antrean ...          │
└────────────────────────────────────┘
```

## SCR-007 — Personalized Home / Senior

```text
┌────────────────────────────────────┐
│ Selamat datang                     │
│ [Nama]                             │
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │       KARTU JKN                │ │
│ │       STATUS: AKTIF            │ │
│ └────────────────────────────────┘ │
│                                    │
│ ┌────────────────────────────────┐ │
│ │        AMBIL ANTREAN           │ │
│ └────────────────────────────────┘ │
│                                    │
│ ┌────────────────────────────────┐ │
│ │        CARI FASKES             │ │
│ └────────────────────────────────┘ │
│                                    │
│ ┌────────────────────────────────┐ │
│ │        BANTUAN                 │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ Beranda │ Layanan │ Riwayat │ Profil│
└────────────────────────────────────┘
```

## SCR-008 — JKN Card

```text
┌────────────────────────────────────┐
│ ←          Kartu JKN               │
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │             JKN                │ │
│ │                                │ │
│ │ Nama: [Nama Peserta]           │ │
│ │ No:   **** **** 1234           │ │
│ │ Status: AKTIF                   │ │
│ │ FKTP: [Faskes]                 │ │
│ │                    [ QR ]      │ │
│ └────────────────────────────────┘ │
│                                    │
│ [ Simpan/Tampilkan ]              │
└────────────────────────────────────┘
```

## SCR-009 — Layanan

```text
┌────────────────────────────────────┐
│ Layanan                    🔍      │
├────────────────────────────────────┤
│ Layanan utama                      │
│ [ Antrean ] [ Cari Faskes ]        │
│ [ Iuran ] [ Virtual Account ]      │
│                                    │
│ Kesehatan & kebugaran              │
│ [ BUGAR ] [ AI Triage ]            │
│                                    │
│ Bantuan darurat                    │
│ [ SOS ]                            │
│                                    │
│ Informasi                          │
│ [ Program JKN ]                    │
└────────────────────────────────────┘
```

## SCR-010 — Cari Faskes

```text
┌────────────────────────────────────┐
│ ← Cari Fasilitas Kesehatan         │
│ ┌────────────────────────────────┐ │
│ │ Cari faskes / area...      🔍  │ │
│ └────────────────────────────────┘ │
│ [Terdekat] [FKTP] [RS]             │
│                                    │
│ ┌────────────────────────────────┐ │
│ │ Puskesmas ABC                  │ │
│ │ 1.2 km • [Open/Status]        │ │
│ │                         >      │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ Klinik XYZ                     │ │
│ │ 2.4 km                         │ │
│ └────────────────────────────────┘ │
└────────────────────────────────────┘
```

## SCR-011 — Detail Faskes

```text
┌────────────────────────────────────┐
│ ← Puskesmas ABC                   │
├────────────────────────────────────┤
│ [ Map / Foto ]                     │
│                                    │
│ Puskesmas ABC                      │
│ Alamat: ...                        │
│ Jarak: 1.2 km                      │
│                                    │
│ Layanan                             │
│ • Poli Umum                       │
│ • ...                              │
│                                    │
│ Jadwal / Ketersediaan              │
│                                    │
│ [ Ambil Antrean ]                  │
└────────────────────────────────────┘
```

## SCR-012 — Ambil Antrean

```text
┌────────────────────────────────────┐
│ ← Ambil Antrean                   │
├────────────────────────────────────┤
│ Peserta                             │
│ [Anggota Aktif ▼]                 │
│                                    │
│ Faskes                              │
│ [Puskesmas ABC]                   │
│                                    │
│ Poli / Layanan                     │
│ [Poli Umum ▼]                     │
│                                    │
│ Tanggal                             │
│ [ 08 ] [ 09 ] [ 10 ] [ 11 ]       │
│                                    │
│ Jadwal                              │
│ [08:00] [08:30] [09:00]            │
│                                    │
│         [ Ambil Antrean ]          │
└────────────────────────────────────┘
```

## SCR-013 — Detail Antrean

```text
┌────────────────────────────────────┐
│ ← Antrean Saya                    │
├────────────────────────────────────┤
│ Status                             │
│ ● MENUNGGU                         │
│                                    │
│ Puskesmas ABC                      │
│ Poli Umum                          │
│                                    │
│ Nomor Anda                         │
│            A-023                   │
│                                    │
│ Estimasi                            │
│            10:30                   │
│                                    │
│ [ Lihat Detail ] [ Bantuan ]       │
└────────────────────────────────────┘
```

## SCR-014 — Riwayat

```text
┌────────────────────────────────────┐
│ Riwayat                     🔍      │
├────────────────────────────────────┤
│ [ Semua ] [ Antrean ] [ Layanan ]  │
│                                    │
│ OCTOBER 2026                       │
│                                    │
│ ● 08 Okt                           │
│   Puskesmas ABC                    │
│   Poli Umum                  >     │
│                                    │
│ ● 20 Sep                           │
│   RS XYZ                           │
│   ...                         >    │
└────────────────────────────────────┘
```

## SCR-015 — Family Manager

```text
┌────────────────────────────────────┐
│ ← Keluarga Saya                   │
├────────────────────────────────────┤
│ [ + Tambah / Kelola ]             │
│                                    │
│ ┌────────────────────────────────┐ │
│ │ 👤 Saya                        │ │
│ │ Status JKN: Aktif              │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ 👦 Anak                        │ │
│ │ Status JKN: Aktif              │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ 👵 Orang Tua                   │ │
│ │ Status JKN: Aktif              │ │
│ └────────────────────────────────┘ │
└────────────────────────────────────┘
```

## SCR-016 — Family Member Detail

```text
┌────────────────────────────────────┐
│ ← Detail Anggota                  │
├────────────────────────────────────┤
│ [Nama Anggota]                     │
│ Status JKN: Aktif                  │
│                                    │
│ Kartu JKN                          │
│ [ Lihat ]                          │
│                                    │
│ Layanan cepat                      │
│ [Antrean] [Faskes] [Riwayat]      │
│                                    │
│ Aktivitas terbaru                  │
│ ...                                │
└────────────────────────────────────┘
```

## SCR-017 — Notification Center

```text
┌────────────────────────────────────┐
│ Notifikasi                  ✓      │
├────────────────────────────────────┤
│ Hari ini                           │
│                                    │
│ 🔔 Antrean                         │
│ Status antrean Anda berubah       │
│                                    │
│ 🔔 Informasi                       │
│ Ada informasi layanan baru         │
│                                    │
│ 🔔 Reminder                        │
│ Jadwal Anda ...                    │
└────────────────────────────────────┘
```

## SCR-018 — Profile

```text
┌────────────────────────────────────┐
│ Profil                             │
├────────────────────────────────────┤
│        [ Avatar ]                  │
│        [Nama Peserta]              │
│                                    │
│ Data Peserta                    >  │
│ Keluarga                        >  │
│ Preferensi Persona              >  │
│ Accessibility                    >  │
│ Keamanan                         >  │
│ Bantuan                          >  │
└────────────────────────────────────┘
```

## SCR-019 — Persona + Accessibility Settings

```text
┌────────────────────────────────────┐
│ ← Preferensi Pengalaman           │
├────────────────────────────────────┤
│ Layanan favorit                   │
│ [✓ Antrean] [✓ Faskes]             │
│ [  Riwayat] [  Iuran]             │
│                                    │
│ Tampilan                           │
│ Ukuran teks   [────●────]          │
│ Tombol besar  [ ON ]               │
│ Kontras tinggi [ ON ]              │
│ Mode sederhana[ ON ]               │
│ Reduced motion[ OFF]               │
│                                    │
│ [ Simpan Perubahan ]               │
└────────────────────────────────────┘
```

## SCR-020 — Error / Offline / Recovery

```text
┌────────────────────────────────────┐
│ ←                                 │
│                                    │
│          [ ! ]                     │
│                                    │
│ Belum dapat diproses               │
│ Koneksi atau layanan sedang        │
│ mengalami kendala.                 │
│                                    │
│ [ Coba Lagi ]                      │
│ [ Lihat Status Transaksi ]         │
│ [ Bantuan ]                        │
│                                    │
│ Status: PENDING / OFFLINE          │
└────────────────────────────────────┘
```

---

# 7. Screen-to-Use-Case Traceability

| Screen | Use Case | Primary Persona |
|---|---|---|
| SCR-001 | UC-01 | Semua |
| SCR-002 | UC-01 | Semua |
| SCR-003 | UC-01 | Semua |
| SCR-004 | UC-02, UC-04, UC-15 | Semua |
| SCR-005 | UC-03, UC-07 | General |
| SCR-006 | UC-03, UC-12 | Family Manager |
| SCR-007 | UC-03, UC-15 | Senior |
| SCR-008 | UC-05 | Semua |
| SCR-009 | UC-07, UC-13 | Semua |
| SCR-010 | UC-06, UC-13 | Semua |
| SCR-011 | UC-06 | Semua |
| SCR-012 | UC-08, UC-12 | General/Family/Senior |
| SCR-013 | UC-08, UC-09 | Semua |
| SCR-014 | UC-11 | Semua |
| SCR-015 | UC-12 | Family Manager |
| SCR-016 | UC-12 | Family Manager |
| SCR-017 | UC-10 | Semua |
| SCR-018 | UC-14 | Semua |
| SCR-019 | UC-04, UC-15 | Semua |
| SCR-020 | UC-09, UC-15 | Semua |

---

# 8. Persona Configuration Model

```json
{
  "schemaVersion": 1,
  "persona": "GENERAL",
  "accessibility": {
    "fontScale": 1.0,
    "largeTouchTarget": false,
    "highContrast": false,
    "simplifiedNavigation": false,
    "reducedMotion": false
  },
  "home": {
    "sections": [
      "membership_card",
      "quick_actions",
      "current_activity",
      "information"
    ]
  },
  "quickActions": [
    "queue",
    "facility",
    "history",
    "services"
  ],
  "expiresAt": "2026-10-08T23:59:59Z"
}
```

### Rule

Configuration hanya menentukan **presentation/prioritization**. Configuration tidak boleh mengandung keputusan seperti:

```text
"allowHospitalTreatment": true
"allowQueue": false
```

Keputusan eligibility harus tetap berasal dari service resmi JKN.

---

# 9. API Contract untuk UX Layer

## GET `/v1/mobile/persona/config`

```json
{
  "schemaVersion": 1,
  "profile": {
    "persona": "FAMILY_MANAGER"
  },
  "ui": {
    "homeSections": [
      "family_switcher",
      "membership_card",
      "quick_actions",
      "family_activity"
    ]
  }
}
```

## GET `/v1/mobile/preferences`

Mengambil preferensi yang dibuat user.

## PUT `/v1/mobile/preferences`

Contoh:

```json
{
  "favoriteServices": ["queue", "facility"],
  "accessibility": {
    "fontScale": 1.15,
    "largeTouchTarget": true,
    "highContrast": false,
    "simplifiedNavigation": true,
    "reducedMotion": true
  }
}
```

## POST `/v1/mobile/telemetry`

```json
{
  "event": "queue_flow_completed",
  "journey": "queue",
  "screen": "queue_detail",
  "durationMs": 15400,
  "errorCount": 0,
  "persona": "GENERAL"
}
```

**Privacy rule:** jangan mengirim raw NIK, NOKA, detail diagnosis, atau data medis mentah sebagai bagian dari event analytics UX.

---

# 10. Translation to Flutter Architecture

## 10.1 Target Architecture

```text
Flutter App
│
├── presentation
│   ├── screens
│   ├── widgets
│   └── providers/controllers
│
├── domain
│   ├── entities
│   ├── repositories
│   └── usecases
│
├── data
│   ├── datasources
│   ├── dto
│   └── repositories_impl
│
├── core
│   ├── networking
│   ├── security
│   ├── routing
│   ├── telemetry
│   ├── storage
│   └── error
│
└── design_system
    ├── tokens
    ├── components
    ├── themes
    └── accessibility
```

## 10.2 Recommended Folder Structure

```text
lib/
├── main.dart
│
├── app/
│   ├── app.dart
│   ├── router.dart
│   ├── bootstrap.dart
│   └── dependency_injection.dart
│
├── core/
│   ├── config/
│   │   ├── env.dart
│   │   └── feature_flags.dart
│   ├── error/
│   │   ├── app_exception.dart
│   │   └── failure.dart
│   ├── network/
│   │   ├── api_client.dart
│   │   ├── interceptors.dart
│   │   └── network_info.dart
│   ├── security/
│   │   ├── secure_storage.dart
│   │   ├── session_manager.dart
│   │   └── biometric_service.dart
│   ├── telemetry/
│   │   ├── analytics_event.dart
│   │   └── telemetry_service.dart
│   ├── storage/
│   │   └── local_cache.dart
│   └── routing/
│       └── route_guards.dart
│
├── design_system/
│   ├── tokens/
│   │   ├── colors.dart
│   │   ├── typography.dart
│   │   ├── spacing.dart
│   │   ├── radius.dart
│   │   └── motion.dart
│   ├── themes/
│   │   ├── jkn_theme.dart
│   │   └── accessibility_theme.dart
│   └── components/
│       ├── jkn_button.dart
│       ├── jkn_card.dart
│       ├── jkn_app_bar.dart
│       ├── jkn_bottom_navigation.dart
│       ├── jkn_status_badge.dart
│       ├── jkn_queue_card.dart
│       ├── jkn_membership_card.dart
│       ├── jkn_family_switcher.dart
│       ├── jkn_error_state.dart
│       ├── jkn_empty_state.dart
│       └── jkn_loading_state.dart
│
├── features/
│   ├── auth/
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   ├── persona/
│   │   ├── data/
│   │   ├── domain/
│   │   │   ├── entities/persona_context.dart
│   │   │   ├── entities/accessibility_context.dart
│   │   │   ├── repositories/persona_repository.dart
│   │   │   └── usecases/resolve_persona.dart
│   │   └── presentation/
│   ├── home/
│   ├── membership/
│   ├── services/
│   ├── facility/
│   ├── queue/
│   ├── history/
│   ├── family/
│   ├── notifications/
│   ├── profile/
│   └── accessibility/
│
└── shared/
    ├── widgets/
    ├── extensions/
    └── utils/
```

---

# 11. Flutter Domain Model

## PersonaContext

```dart
class PersonaContext {
  final PersonaType persona;
  final AccessibilityContext accessibility;
  final List<ServiceType> quickActions;
  final List<HomeSectionType> homeSections;
  final int schemaVersion;

  const PersonaContext({
    required this.persona,
    required this.accessibility,
    required this.quickActions,
    required this.homeSections,
    required this.schemaVersion,
  });
}
```

## PersonaType

```dart
enum PersonaType {
  general,
  familyManager,
  senior,
  healthJourney,
  powerUser,
  digitalBeginner,
}
```

## AccessibilityContext

```dart
class AccessibilityContext {
  final double fontScale;
  final bool largeTouchTarget;
  final bool highContrast;
  final bool simplifiedNavigation;
  final bool reducedMotion;

  const AccessibilityContext({
    required this.fontScale,
    required this.largeTouchTarget,
    required this.highContrast,
    required this.simplifiedNavigation,
    required this.reducedMotion,
  });
}
```

---

# 12. Persona Engine Flow in Flutter

```text
App Start
   ↓
Load Local Preference
   ↓
Load Cached Persona Config
   ↓
Remote Config (if available)
   ↓
Validate Schema
   ├── valid → merge
   └── invalid → cached/default
   ↓
Apply Precedence
   ↓
Build PersonaContext
   ↓
Render Home
```

### Pseudocode

```dart
Future<PersonaContext> resolvePersona() async {
  final localPreference = await preferenceRepository.get();
  final cachedConfig = await personaRepository.getCachedConfig();

  final remoteConfig = await personaRepository
      .getRemoteConfig()
      .catchError((_) => null);

  final config = validate(remoteConfig) ? remoteConfig! : cachedConfig;

  return personaResolver.resolve(
    config: config ?? PersonaConfig.defaultConfig(),
    explicitPreference: localPreference,
  );
}
```

---

# 13. Home Rendering Strategy

Gunakan section registry, bukan `if/else` yang tersebar di banyak screen.

```dart
final homeSections = personaContext.homeSections;

return ListView.builder(
  itemCount: homeSections.length,
  itemBuilder: (_, index) {
    return homeSectionFactory.build(homeSections[index]);
  },
);
```

Contoh registry:

```dart
final homeSectionFactory = <HomeSectionType, Widget Function()> {
  HomeSectionType.membershipCard: () => const MembershipCard(),
  HomeSectionType.familySwitcher: () => const FamilySwitcher(),
  HomeSectionType.quickActions: () => const QuickActions(),
  HomeSectionType.currentActivity: () => const CurrentActivityCard(),
  HomeSectionType.information: () => const InformationSection(),
};
```

Keuntungan:
- configuration-driven;
- mudah diuji;
- minim coupling;
- mudah membuat persona variant;
- tidak membuat screen duplikatif.

---

# 14. Recommended State Management

**Default recommendation:** Riverpod.

Alasan:
- dependency injection lebih terstruktur;
- async state cocok untuk API/config;
- mudah membuat provider per feature;
- testability baik;
- memisahkan state UI dari domain use case.

Contoh:

```dart
final personaProvider = FutureProvider<PersonaContext>((ref) async {
  return ref.watch(resolvePersonaUseCaseProvider).call();
});
```

Screen hanya bergantung pada state:

```dart
ref.watch(personaProvider).when(
  data: (context) => HomeByPersona(context: context),
  loading: () => const HomeLoading(),
  error: (_, __) => const HomeFallback(),
);
```

---

# 15. Routing

Rekomendasi: `go_router`.

```text
/
├── /login
├── /verify
├── /home
├── /services
├── /membership
├── /facilities
│   └── /:facilityId
├── /queue
│   ├── /create
│   └── /:queueId
├── /history
├── /family
│   └── /:memberId
├── /notifications
├── /profile
├── /preferences/persona
└── /preferences/accessibility
```

Route guard:

```text
Unauthenticated → Login
Authenticated → Home
Expired session → Re-auth
```

---

# 16. Error / Offline Architecture

```text
UI Request
   ↓
Repository
   ↓
Remote API
   ├── success → domain result
   ├── timeout → recoverable error
   ├── 4xx → mapped business error
   ├── 5xx → retryable error
   └── network unavailable → offline state
```

Critical transaction states:

```dart
enum TransactionState {
  idle,
  submitting,
  pending,
  reconciling,
  success,
  failed,
}
```

---

# 17. Security Translation to Flutter

## Never

```dart
const apiKey = 'SECRET';
```

## Prefer

```text
Flutter
  ↓
Short-lived session token
  ↓
Secure Storage
  ↓
API Gateway
```

Security controls:
- secure storage untuk material session;
- token expiry;
- logout/session revocation;
- TLS;
- optional biometric app unlock;
- strict input validation;
- no sensitive data in logs;
- privacy-safe telemetry;
- remote config signature/version validation;
- kill switch/rollback.

---

# 18. Accessibility Translation

Design tokens harus menjadi sumber kebenaran.

```dart
ThemeData buildJknTheme(AccessibilityContext a11y) {
  return ThemeData(
    textTheme: buildTypography(scale: a11y.fontScale),
    // touch target and contrast rules applied by components
  );
}
```

Komponen tidak boleh membuat ukuran font sendiri-sendiri.

```text
Bad:
fontSize: 13

Good:
fontSize: context.jknTypography.bodyMedium.fontSize
```

---

# 19. Testing Strategy

## Unit Test
- Persona resolver.
- Configuration validator.
- Preference precedence.
- Transaction state reducer.
- Repository mapping.

## Widget Test
- Home per persona.
- Large text.
- High contrast.
- Family switcher.
- Error/empty/loading state.

## Integration Test
- Login → Home.
- Home → queue.
- Queue pending → reconciliation.
- Family member switch → transaction context.

## Accessibility Test
- screen reader semantics;
- dynamic text;
- touch target;
- color contrast;
- reduced motion.

## UX Research
Minimal test set:
- general participant;
- family manager;
- senior/low digital literacy.

Tasks:
1. menemukan kartu JKN;
2. mencari faskes;
3. mengambil antrean;
4. mengganti anggota keluarga;
5. mengubah ukuran teks;
6. pulih dari error transaksi.

---

# 20. Product Metrics Mapped to Screens

| KPI | Screen / Journey |
|---|---|
| Time to first useful action | SCR-005/006/007 |
| Task completion | SCR-010 → SCR-013 |
| Queue completion | SCR-012 → SCR-013 |
| Discoverability | SCR-005 → SCR-009 |
| Family task success | SCR-015 → SCR-016 → SCR-012 |
| Accessibility task success | SCR-007/SCR-019 |
| Error recovery rate | SCR-020 |
| Notification engagement | SCR-017 |

Baseline harus diukur sebelum menetapkan target numerik final.

---

# 21. MVP Delivery Sequence

```text
Sprint 0
Discovery + baseline usability
        ↓
Sprint 1
Design Tokens + Components
        ↓
Sprint 2
Persona Engine + Preferences
        ↓
Sprint 3
Home General + Senior + Family
        ↓
Sprint 4
Facility + Queue + History
        ↓
Sprint 5
Accessibility + Recovery + Notifications
        ↓
Sprint 6
Telemetry + Integration Test
        ↓
Pilot / Usability Test
```

---

# 22. Definition of Done

A feature dianggap selesai apabila:

- UI menggunakan JKN Design System;
- use case punya happy path dan error path;
- loading/empty/error state tersedia;
- accessibility baseline lulus;
- sensitive data tidak masuk log/telemetry tanpa dasar yang sah;
- unit/widget/integration test tersedia sesuai risiko;
- API contract tervalidasi;
- persona fallback tersedia;
- screen traceability ke use case tercatat;
- UX metric event sudah didefinisikan jika relevan.

---

# 23. Recommended Repository Layout

```text
mobile-jkn-persona/
│
├── docs/
│   ├── brd.md
│   ├── prd.md
│   ├── use-cases.md
│   ├── user-journeys.md
│   ├── information-architecture.md
│   ├── wireframes.md
│   └── architecture.md
│
├── app/
│   └── mobile/
│
├── packages/
│   ├── jkn_design_system/
│   ├── jkn_persona/
│   ├── jkn_networking/
│   └── jkn_security/
│
├── backend-contracts/
│   ├── persona.yaml
│   ├── preferences.yaml
│   └── telemetry.yaml
│
└── README.md
```

Untuk organisasi yang ingin satu repository Flutter saja, struktur `packages/` dapat tetap berupa folder di dalam `lib/`/module internal sesuai aturan engineering organisasi.

---

# 24. Decision Log

| Keputusan | Alasan |
|---|---|
| Flutter sebagai target | Konsisten dengan repository UI reference dan cross-platform |
| 4 bottom-nav item | Menjaga mental model sederhana |
| Persona tidak mengatur entitlement | Memisahkan UX personalization dari business rules |
| Remote config + fallback | Mengurangi risiko UI unusable ketika config gagal |
| Family context | Kebutuhan penting untuk family manager |
| Senior mode | Mendukung accessibility dan lower digital literacy |
| Shared design system | Menghindari fork component per persona |
| Error/recovery sebagai screen/state kelas satu | Journey layanan kritis membutuhkan recovery |

---

# 25. Source References

1. Medical-App-UI — GitHub: https://github.com/aryamanshrivastava/Medical-App-UI
2. Mobile JKN — Google Play: https://play.google.com/store/apps/details?id=app.bpjs.mobile
3. Mobile JKN Public Manual — Pendaftaran Pelayanan: https://bpjs-kesehatan.go.id/user-manual-mobile-jkn/pelayanan%20jkn.html

**Reference note:** fitur publik Mobile JKN yang menjadi baseline pada dokumen ini berasal dari listing Google Play dan panduan publik BPJS Kesehatan. Implementasi production harus diverifikasi terhadap API, security control, data contract, privacy requirement, serta kebijakan internal/otorisasi BPJS Kesehatan yang berlaku.
