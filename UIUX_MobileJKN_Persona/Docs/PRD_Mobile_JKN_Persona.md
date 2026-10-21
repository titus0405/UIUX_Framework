# PRD — Mobile JKN Persona & Personalized Experience

**Dokumen:** Product Requirements Document (PRD)  
**Nama Produk:** Mobile JKN Persona Experience  
**Versi:** 1.0  
**Status:** Draft/MVP Proposal  
**Tanggal:** 8 Oktober 2026  
**Target:** Android & iOS  
**UI Reference:** `aryamanshrivastava/Medical-App-UI`  
**Recommended Mobile Stack:** Flutter + Dart  
**Recommended Backend Reference:** Go + Gin + PostgreSQL + Redis

---

## 1. Product Vision

> Membuat Mobile JKN yang menampilkan layanan yang paling relevan bagi setiap peserta, dengan pengalaman yang sederhana, aman, inklusif, konsisten dan dapat diukur.

Produk tidak membuat aplikasi baru terpisah dari Mobile JKN. Produk ini adalah **personalization layer + design system + UX framework** yang dapat diterapkan di atas layanan JKN yang sudah tersedia.

---

## 2. Product Principles

- One app, many experiences.
- Progressive disclosure.
- Personalization without entitlement manipulation.
- Accessibility by default.
- Configuration over hard-code.
- Fail safe.
- Secure by design.
- Evidence-driven UX.

---

## 3. Current-State Reference

Repository `Medical-App-UI` saat ini adalah contoh aplikasi medical UI berbasis Flutter/Dart. README repository menyebut clean interface, animation, responsive design dan menyediakan cara menjalankan dengan `flutter pub get` lalu `flutter run`; repository berlisensi MIT.

Mobile JKN saat ini, menurut listing Google Play, menyediakan informasi program, peserta, faskes, iuran, virtual account, pendaftaran peserta baru, BUGAR/Health Connect, Call SOS, dan pembaruan terbaru mencantumkan AI Triage serta perbaikan performa/bug.

PRD ini tidak menganggap semua fitur tersebut harus diubah. Fokusnya adalah membuat experience layer di atas layanan yang sudah ada.

---

## 4. Goals

### G-01 — Personalized Home
Menampilkan quick actions, cards, dan informasi yang relevan dengan persona.

### G-02 — Personalized Navigation
Menu yang diprioritaskan berdasarkan kebutuhan pengguna.

### G-03 — Accessibility
Mendukung text scale, touch target, contrast dan simplified mode.

### G-04 — Design System
Membangun komponen UI reusable dan konsisten.

### G-05 — Configuration Driven
Memungkinkan perubahan prioritas UI tanpa merilis aplikasi untuk setiap perubahan kecil.

### G-06 — Measurement
Mengukur task completion, conversion, error recovery dan UX quality.

---

## 5. Non-Goals

- Tidak mengganti core JKN eligibility engine.
- Tidak mengimplementasikan API BPJS yang tidak tersedia/diizinkan.
- Tidak mengambil data pribadi/medis tambahan hanya demi personalisasi.
- Tidak memberikan diagnosis klinis.
- Tidak membuat persona menjadi dasar penolakan layanan.
- Tidak menyimpan token/secret integrasi server di aplikasi.

---

## 6. Persona Model

### 6.1 Persona Types

```text
P1 GENERAL
P2 FAMILY_MANAGER
P3 SENIOR
P4 HEALTH_JOURNEY
P5 POWER_USER
P6 DIGITAL_BEGINNER
```

Persona dapat berupa primary persona + accessibility preference.

Contoh:

```json
{
  "primaryPersona": "FAMILY_MANAGER",
  "accessibility": {
    "fontScale": 1.0,
    "largeTouchTarget": false,
    "highContrast": false,
    "simplifiedNavigation": false
  }
}
```

Senior:

```json
{
  "primaryPersona": "SENIOR",
  "accessibility": {
    "fontScale": 1.25,
    "largeTouchTarget": true,
    "highContrast": true,
    "simplifiedNavigation": true
  }
}
```

---

## 7. Persona Determination

### 7.1 Data yang Boleh Dipertimbangkan

- UI preference yang dipilih user.
- Accessibility preference.
- Feature usage frequency dalam bentuk agregat.
- Family-management preference.
- Frequently used services.
- Device capability/screen class.

### 7.2 Data yang Tidak Boleh Digunakan Sembarangan

- NIK/NOKA sebagai raw telemetry identifier.
- Data medis detail untuk menentukan tema UI tanpa dasar kebutuhan.
- Sensitive attributes yang tidak relevan dengan UX.
- Data dari third-party tanpa dasar persetujuan/otorisasi yang sesuai.

### 7.3 Precedence Rule

```text
Explicit User Preference
        >
Accessibility Settings
        >
Server Persona Configuration
        >
Behavioral Recommendation
        >
Default UI
```

Dengan aturan ini, rekomendasi tidak boleh mengalahkan preferensi eksplisit pengguna.

---

## 8. Information Architecture

### 8.1 Recommended Bottom Navigation

```text
Beranda | Layanan | Riwayat | Profil
```

Untuk persona tertentu, item dapat memiliki prioritas visual berbeda, tetapi struktur inti tidak boleh berubah secara ekstrem sehingga merusak discoverability.

### 8.2 Home Sections

```text
Header / Greeting
↓
JKN Status Card
↓
Primary Quick Action
↓
Secondary Quick Actions
↓
Current Activity / Queue
↓
Relevant Information
↓
Optional Health/Wellness
```

---

## 9. Screen Inventory

| Screen ID | Screen | MVP |
|---|---|---|
| SCR-001 | Splash | Yes |
| SCR-002 | Login | Existing/Integrate |
| SCR-003 | OTP/Verification | Existing/Integrate |
| SCR-004 | Personalized Home | Yes |
| SCR-005 | JKN Card | Yes |
| SCR-006 | Services | Yes |
| SCR-007 | Facility Search | Yes |
| SCR-008 | Queue/Appointment | Yes |
| SCR-009 | Queue Detail | Yes |
| SCR-010 | History | Yes |
| SCR-011 | Family | Yes |
| SCR-012 | Family Member Detail | Yes |
| SCR-013 | Profile | Yes |
| SCR-014 | Accessibility Settings | Yes |
| SCR-015 | Notification Center | Should |
| SCR-016 | AI Triage Entry | Optional/Existing Integration |
| SCR-017 | SOS | Existing Integration |
| SCR-018 | Persona Preference | Yes |
| SCR-019 | Error/Recovery | Yes |
| SCR-020 | Offline State | Yes |

---

## 10. Home UI Requirements

### 10.1 General Persona

```text
┌──────────────────────────────────┐
│ Halo, [Nama] 👋                 │
│ Status JKN: Aktif               │
├──────────────────────────────────┤
│ [ Kartu JKN ]                   │
├──────────────────────────────────┤
│ Layanan Utama                   │
│ [Antrean] [Faskes]              │
│ [Riwayat] [Layanan]             │
├──────────────────────────────────┤
│ Aktivitas Saya                  │
│ [Recent / Queue / Reminder]     │
├──────────────────────────────────┤
│ Informasi                      │
└──────────────────────────────────┘
```

### 10.2 Family Manager

Priority order:

1. Member switcher.
2. Active queue/activity.
3. Family services.
4. Facility.
5. History.

### 10.3 Senior

Priority order:

1. JKN Card.
2. Queue.
3. Facility.
4. Help.
5. Other services.

Rules:

- minimum touch target sesuai guideline accessibility yang dipilih organisasi;
- typography tidak hard-coded di screen;
- gunakan semantic labels untuk screen reader;
- tampilkan satu primary CTA yang jelas pada setiap critical flow.

---

## 11. Design System Requirements

### 11.1 Tokens

```text
Color
Typography
Spacing
Radius
Elevation
Motion
Iconography
Grid
Breakpoints
```

### 11.2 Components

```text
JKNButton
JKNCard
JKNStatusBadge
JKNBottomNavigation
JKNAppBar
JKNInput
JKNSearch
JKNQueueCard
JKNMembershipCard
JKNFamilySwitcher
JKNNotificationCard
JKNEmptyState
JKNErrorState
JKNLoadingState
JKNConfirmDialog
```

### 11.3 Component Variant

Semua komponen harus mendukung variant berdasarkan design token, bukan fork UI terpisah.

```dart
JKNButton(
  variant: JKNButtonVariant.primary,
  size: JKNButtonSize.large,
  semanticsLabel: 'Ambil antrean',
)
```

---

## 12. Persona Engine Requirements

### Functional Requirements

**PE-001** Sistem dapat mengambil persona configuration setelah autentikasi.

**PE-002** Sistem menyimpan safe local fallback configuration.

**PE-003** Sistem menggunakan schema version.

**PE-004** Sistem menolak configuration yang invalid.

**PE-005** Sistem dapat menampilkan default UI apabila persona service gagal.

**PE-006** Pengguna dapat mengubah accessibility preference.

**PE-007** Pengguna dapat mengatur layanan favorit/quick action.

**PE-008** Sistem tidak boleh mengubah eligibility peserta berdasarkan persona.

---

## 13. Persona Configuration Example

```json
{
  "schemaVersion": 1,
  "persona": "SENIOR",
  "home": {
    "sections": [
      "membership_card",
      "queue",
      "facility",
      "help"
    ]
  },
  "navigation": {
    "items": [
      "home",
      "services",
      "profile"
    ]
  },
  "accessibility": {
    "fontScale": 1.25,
    "highContrast": true,
    "largeTouchTarget": true,
    "simplifiedNavigation": true
  }
}
```

---

## 14. API Requirements

### 14.1 Persona Configuration

`GET /v1/mobile/persona/config`

Response:

```json
{
  "schemaVersion": 1,
  "profile": {
    "persona": "GENERAL"
  },
  "ui": {
    "homeSections": [
      "membership_card",
      "quick_actions",
      "queue",
      "information"
    ]
  },
  "expiresAt": "2026-10-08T23:59:59Z"
}
```

### 14.2 User Preference

`GET /v1/mobile/preferences`

`PUT /v1/mobile/preferences`

Contoh:

```json
{
  "favoriteServices": [
    "queue",
    "facility"
  ],
  "accessibility": {
    "fontScale": 1.1,
    "highContrast": false,
    "largeTouchTarget": true
  }
}
```

### 14.3 UX Telemetry

`POST /v1/mobile/telemetry`

Event example:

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

Telemetry payload harus menghindari raw NIK/NOKA dan data medis detail.

---

## 15. Error & Recovery UX

Semua critical transaction harus memiliki:

1. loading state;
2. timeout state;
3. retry action;
4. clear error message;
5. transaction state reconciliation;
6. support/help path.

Contoh:

```text
Permintaan belum dapat diproses

Koneksi atau layanan sedang mengalami kendala.

[ Coba Lagi ]
[ Lihat Status Transaksi ]
[ Bantuan ]
```

Untuk transaksi antrean, jangan menampilkan "gagal" jika status server masih unknown. Gunakan state:

```text
PENDING
RECONCILING
SUCCESS
FAILED
```

---

## 16. Security Requirements

### Authentication

- Gunakan mekanisme autentikasi resmi yang tersedia.
- Access token short-lived.
- Refresh token disimpan di secure storage bila mekanisme tersebut digunakan.
- Support biometric unlock bila kebijakan produk mengizinkan.

### Transport

- HTTPS/TLS.
- Certificate pinning hanya setelah threat model dan operational process siap.
- Jangan hard-code secret di Flutter.

### Local Storage

- Hindari menyimpan data sensitif lebih lama dari kebutuhan.
- Encrypt sensitive local values.
- Logout harus menghapus material sesi yang sesuai.

### Remote Config

- Signed/validated config.
- Schema validation.
- Versioning.
- Expiry.
- Rollback.
- Kill switch.

### Privacy

- Data minimization.
- Purpose limitation.
- Analytics pseudonymization.
- Consent/preferences bila diperlukan.
- Audit access ke data sensitif.

---

## 17. Accessibility Requirements

- Support Dynamic Text Scaling.
- Support screen reader semantics.
- Touch target memadai.
- Contrast sesuai standar organisasi.
- Jangan mengandalkan warna sebagai satu-satunya penanda status.
- Error message harus dapat dibaca screen reader.
- Motion dapat dikurangi untuk pengguna yang memilih reduced motion.
- Simplified Mode dapat mengurangi jumlah pilihan di layar.

---

## 18. Technical Architecture

```text
Flutter
│
├── Presentation
│   ├── Screens
│   ├── Widgets
│   └── State Management
│
├── Domain
│   ├── Persona Rules
│   ├── Use Cases
│   └── Entities
│
├── Data
│   ├── API
│   ├── Local Cache
│   └── Repositories
│
└── Core
    ├── Security
    ├── Routing
    ├── Telemetry
    └── Design Tokens

             │
             ▼
        API Gateway
             │
     ┌───────┼────────┐
     ▼       ▼        ▼
   JKN     Persona   Analytics
  Services  Config
```

Recommended state management: Riverpod atau BLoC; pilih satu standar resmi untuk proyek.

---

## 19. Suggested Flutter Project Structure

```text
lib/
├── core/
│   ├── config/
│   ├── network/
│   ├── security/
│   ├── storage/
│   ├── telemetry/
│   └── routing/
├── design_system/
│   ├── tokens/
│   ├── components/
│   └── themes/
├── features/
│   ├── auth/
│   ├── home/
│   ├── membership/
│   ├── services/
│   ├── queue/
│   ├── facility/
│   ├── family/
│   ├── history/
│   ├── notifications/
│   ├── profile/
│   └── persona/
├── shared/
│   ├── widgets/
│   └── states/
└── main.dart
```

---

## 20. Recommended Dependencies

Pemilihan final harus mengikuti standard engineering organisasi. Kandidat:

```text
flutter_riverpod
 dio
 go_router
 freezed
 json_serializable
 flutter_secure_storage
 connectivity_plus
 local_auth
 intl
```

Tambahkan library analytics/observability hanya setelah kebijakan data dan security review tersedia.

---

## 21. State Model untuk Persona

```text
Unknown
  ↓
Loading
  ↓
Resolved
  ├── GENERAL
  ├── FAMILY_MANAGER
  ├── SENIOR
  ├── HEALTH_JOURNEY
  ├── POWER_USER
  └── DIGITAL_BEGINNER

Failure
  ↓
Fallback Default
```

Application startup tidak boleh bergantung sepenuhnya pada persona service.

---

## 22. Product Backlog MVP

### Epic 1 — Design System

- DS-001 tokens.
- DS-002 typography.
- DS-003 buttons.
- DS-004 cards.
- DS-005 navigation.
- DS-006 states.

### Epic 2 — Persona Engine

- PE-001 persona schema.
- PE-002 local default.
- PE-003 remote config.
- PE-004 validation.
- PE-005 fallback.

### Epic 3 — Personalized Home

- HM-001 general home.
- HM-002 family home.
- HM-003 senior home.
- HM-004 quick actions.
- HM-005 activity card.

### Epic 4 — Accessibility

- AC-001 font scaling.
- AC-002 large touch target.
- AC-003 high contrast.
- AC-004 screen reader.
- AC-005 reduced motion.

### Epic 5 — Reliability UX

- ER-001 loading state.
- ER-002 retry state.
- ER-003 timeout.
- ER-004 transaction reconciliation.
- ER-005 offline state.

### Epic 6 — Measurement

- AN-001 event taxonomy.
- AN-002 task completion.
- AN-003 error tracking.
- AN-004 funnel dashboard.
- AN-005 persona comparison.

---

## 23. User Stories

### US-001 General User

**Sebagai** peserta JKN umum,  
**saya ingin** melihat layanan yang paling sering saya gunakan di Home,  
**sehingga** saya tidak perlu mencari melalui banyak menu.

Acceptance Criteria:

- quick action tampil di Home;
- urutan mengikuti configuration;
- fallback tetap berfungsi;
- user dapat membuka layanan dalam jumlah langkah yang disepakati pada usability test.

### US-002 Family Manager

**Sebagai** pengguna yang mengelola keluarga,  
**saya ingin** memilih anggota keluarga dari Home,  
**sehingga** saya dapat melihat konteks layanan anggota yang tepat.

Acceptance Criteria:

- member switcher jelas;
- konteks peserta selalu terlihat;
- tidak ada kebocoran data antar anggota;
- switching memiliki loading/error state.

### US-003 Senior

**Sebagai** pengguna dengan kebutuhan aksesibilitas lebih tinggi,  
**saya ingin** tombol utama berukuran besar dan menu sederhana,  
**sehingga** saya dapat menggunakan aplikasi dengan lebih percaya diri.

Acceptance Criteria:

- large touch target aktif;
- typography menggunakan scaling token;
- primary action jelas;
- screen reader label tersedia.

### US-004 Preference

**Sebagai** pengguna,  
**saya ingin** mengubah preferensi tampilan,  
**sehingga** aplikasi sesuai dengan kenyamanan saya.

Acceptance Criteria:

- preference tersimpan;
- preference mengalahkan recommendation;
- tidak mengubah data entitlement.

---

## 24. Acceptance Criteria Produk MVP

### Personalized Home

- Home dapat dirender dari config.
- Minimal tiga persona dapat digunakan.
- Layout tidak crash bila satu section tidak tersedia.

### Persona Engine

- schema validation 100% pada test suite.
- invalid config mengaktifkan fallback.
- config memiliki version dan expiry.

### Accessibility

- text scaling tersedia.
- large touch target tersedia.
- semantics tersedia pada critical control.

### Reliability

- semua critical transaction memiliki retry/recovery.
- unknown transaction state tidak langsung dianggap failed.

### Security

- tidak ada hard-coded secret.
- sensitive local values menggunakan secure storage.
- telemetry tidak mengirim raw NIK/NOKA.

---

## 25. Non-Functional Requirements

### Performance

- Target startup, rendering, API latency, dan memory harus ditentukan melalui baseline device testing.
- Hindari network call serial yang tidak perlu.
- Persona config dapat di-cache.

### Reliability

- App harus tetap menampilkan default home jika persona service down.
- Crash-free goal ditentukan dari baseline production monitoring.

### Scalability

- Configuration service dapat menangani jutaan pengguna tanpa menghasilkan config yang terlalu besar.
- Cache/CDN dapat digunakan untuk konfigurasi non-sensitive.

### Observability

- crash reporting;
- performance tracing;
- API latency;
- error classification;
- feature adoption.

---

## 26. Testing Strategy

### Unit Testing

- persona resolver;
- config validator;
- ranking/priority logic;
- accessibility settings.

### Widget Testing

- Home per persona;
- component variants;
- error states;
- empty states.

### Integration Testing

- login → home;
- home → queue;
- family switch → service;
- retry/reconciliation.

### Accessibility Testing

- screen reader;
- font scale;
- contrast;
- touch target;
- reduced motion.

### Security Testing

- static analysis;
- dependency scan;
- secrets scan;
- runtime storage review;
- API authorization test;
- remote config tampering test.

### Usability Testing

Gunakan scenario nyata per persona dan ukur:

- task success;
- task time;
- error count;
- confidence;
- SUS/UMUX-Lite.

---

## 27. Analytics Event Taxonomy

Contoh:

```text
app_open
persona_resolved
home_loaded
quick_action_clicked
queue_started
queue_completed
queue_failed
queue_reconciled
facility_search
family_member_switched
accessibility_changed
error_recovered
```

Event harus memiliki:

```text
session_id
anonymous_user_id
persona
screen
journey
result
latency_bucket
error_code_category
```

Jangan kirim NIK/NOKA sebagai event property.

---

## 28. Remote Configuration

Configuration minimum:

```text
schemaVersion
configVersion
persona
featureFlags
homeSections
navigationOrder
quickActions
accessibilityDefaults
expiresAt
```

Feature flags harus memiliki:

- owner;
- rollout percentage;
- start/end date;
- kill switch;
- rollback version.

---

## 29. MVP Release Plan

### Release 0 — Foundation

Design system + persona schema + instrumentation.

### Release 1 — 3 Personas

General + Family Manager + Senior.

### Release 2 — Reliability

Error recovery + transaction reconciliation + offline state.

### Release 3 — Optimization

Analytics + A/B testing + remote config optimization.

---

## 30. Definition of Done

Story dinyatakan selesai apabila:

- code reviewed;
- unit/widget test tersedia;
- accessibility checklist dipenuhi;
- security checklist dipenuhi;
- analytics event terdaftar bila relevan;
- error/loading/empty state tersedia;
- UI menggunakan design system;
- tidak ada hard-coded credential/secret;
- dokumentasi diperbarui.

---

## 31. Open Questions

1. Persona mana yang menjadi target MVP resmi?
2. Apakah persona akan ditentukan oleh preference, rule, ML/recommendation, atau hybrid?
3. Sumber layanan mana yang dapat digunakan pada fase awal melalui integrasi resmi?
4. Apakah konfigurasi persona dikelola satu platform pusat?
5. Apakah A/B testing diizinkan untuk layanan kritis?
6. Standar accessibility apa yang menjadi baseline organisasi?
7. Data apa yang diperbolehkan masuk telemetry?
8. Apa SLA untuk persona/configuration service?

---

## 32. Rekomendasi Implementasi dari Medical-App-UI

Gunakan repository tersebut sebagai berikut:

```text
Medical-App-UI
      ↓
Audit Code & Assets
      ↓
Extract Useful UI Patterns
      ↓
Rebuild in JKN Design System
      ↓
Refactor to Clean Architecture
      ↓
Add Persona Engine
      ↓
Integrate Authorized JKN Services
```

Jangan meng-copy business logic yang tidak relevan. Karena repository berlisensi MIT, penggunaan/pengubahan secara teknis dimungkinkan sesuai ketentuan lisensinya, tetapi komponen/assets pihak ketiga tetap harus diaudit lisensinya sebelum distribusi produk resmi.

---

## 33. Future Vision

Setelah MVP stabil, sistem dapat berkembang menjadi:

```text
                    Persona Platform
                           │
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
      Personal UI      Journey Engine    Experimentation
          │                │                │
          └────────────────┼────────────────┘
                           ▼
                 Adaptive Mobile JKN
```

Tahap lanjut dapat mencakup:

- context-aware service recommendations;
- adaptive shortcuts;
- accessibility intelligence;
- proactive notification preference;
- journey orchestration;
- AI-assisted navigation/search yang tetap berada dalam batas keamanan dan governance.

---

## 34. Sources

1. GitHub — Medical-App-UI: https://github.com/aryamanshrivastava/Medical-App-UI
2. Google Play — Mobile JKN: https://play.google.com/store/apps/details?id=app.bpjs.mobile

**Catatan:** Fitur internal, endpoint, schema backend dan entitlement tidak diasumsikan dari public listing. Implementasi produksi wajib mengikuti kontrak integrasi resmi, kebijakan keamanan, privasi, dan governance organisasi.
