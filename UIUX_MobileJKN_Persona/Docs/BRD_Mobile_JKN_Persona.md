# BRD — Mobile JKN Persona & Personalized Experience

**Dokumen:** Business Requirements Document (BRD)  
**Nama Inisiatif:** Mobile JKN Persona & Personalized Experience  
**Versi:** 1.0  
**Status:** Draft/Proposal  
**Tanggal:** 8 Oktober 2026  
**Platform Target:** Mobile Android & iOS  
**Referensi UI:** `aryamanshrivastava/Medical-App-UI`  
**Catatan:** Repository referensi digunakan sebagai sumber inspirasi UI/component pattern, bukan sebagai sumber business logic atau integrasi BPJS.

---

## 1. Ringkasan Eksekutif

Mobile JKN Persona & Personalized Experience adalah inisiatif untuk meningkatkan pengalaman pengguna Mobile JKN melalui pendekatan **persona-driven UX**, yaitu menyesuaikan prioritas informasi, navigasi, komponen, dan tingkat kompleksitas antarmuka berdasarkan kebutuhan dan karakteristik penggunaan peserta.

Repository `Medical-App-UI` dipakai sebagai referensi untuk pola antarmuka aplikasi medis berbasis Flutter, terutama clean interface, intuitive navigation, animation, responsive design, serta pola appointment/health-record. Repository tersebut sendiri adalah contoh UI Flutter/Dart dan berlisensi MIT; ia bukan aplikasi JKN dan tidak menyediakan domain/business logic BPJS. [Sumber: GitHub repository]

Mobile JKN saat ini sudah menyediakan berbagai layanan seperti informasi program JKN, informasi peserta, lokasi fasilitas kesehatan, iuran, virtual account, pendaftaran peserta baru, BUGAR yang terhubung dengan Health Connect, dan Call SOS; halaman Google Play juga mencatat fitur AI Triage serta perbaikan performa/bug pada pembaruan terbaru. [Sumber: Google Play Mobile JKN]

BRD ini mengusulkan lapisan pengalaman baru di atas layanan tersebut:

```text
Existing Mobile JKN Services
            ↓
      Persona Engine
            ↓
 Personalized Information Architecture
            ↓
 Personalized Home / Navigation / Components
            ↓
 Better User Experience
```

Tujuan utama bukan membuat aplikasi berbeda untuk setiap jenis pengguna, tetapi **satu aplikasi dengan satu backend dan satu design system yang dapat menghasilkan pengalaman UI berbeda secara terkontrol**.

---

## 2. Latar Belakang

Aplikasi layanan kesehatan publik harus melayani populasi dengan tingkat kebutuhan dan literasi digital yang sangat beragam. Peserta dapat menggunakan aplikasi untuk kebutuhan sederhana seperti melihat informasi kepesertaan, sampai kebutuhan yang lebih kompleks seperti mencari faskes, antrean, layanan keluarga, informasi kesehatan, dan bantuan.

Pendekatan UI yang sama untuk semua pengguna berisiko menimbulkan:

- terlalu banyak informasi di satu layar;
- fitur penting sulit ditemukan;
- pengguna digital pemula mengalami beban navigasi yang tinggi;
- pengguna lanjut usia membutuhkan interaksi yang lebih sederhana dan mudah dibaca;
- pengelola keluarga membutuhkan fokus pada anggota keluarga, bukan hanya akun individu;
- pengguna dengan kebutuhan kesehatan berulang membutuhkan akses cepat ke fungsi yang sering digunakan.

Tujuan business initiative ini adalah mengubah Mobile JKN dari sekadar **feature-centric application** menjadi **user- and journey-centric application**.

---

## 3. Masalah Bisnis

### 3.1 Masalah Utama

1. Semua pengguna pada dasarnya berhadapan dengan informasi dan struktur menu yang sama.
2. Prioritas layanan belum sepenuhnya dapat menyesuaikan konteks dan kebutuhan individu.
3. Pengguna harus melakukan beberapa langkah untuk mencapai fitur yang paling sering dipakai.
4. Kompleksitas tampilan dapat menjadi hambatan untuk pengguna dengan literasi digital yang lebih rendah.
5. Banyak fitur kesehatan dan administrasi berpotensi lebih mudah dipahami apabila dikelompokkan berdasarkan journey.
6. Perubahan UI berisiko menjadi redesign kosmetik jika tidak disertai model persona dan metrik keberhasilan.

### 3.2 Sinyal dari Pengalaman Pengguna

Halaman Google Play Mobile JKN yang diperbarui 7 Juli 2026 menunjukkan adanya ulasan pengguna terkait logout, CAPTCHA/login, serta kegagalan pemrosesan antrean. Contoh-contoh tersebut tidak boleh dianggap sebagai statistik representatif seluruh pengguna, tetapi menjadi sinyal bahwa reliability, recovery flow, error messaging, dan simplifikasi journey harus menjadi bagian dari desain pengalaman baru.

---

## 4. Tujuan Bisnis

### 4.1 Tujuan Utama

Membangun pengalaman Mobile JKN yang:

- lebih mudah dipahami;
- lebih cepat mencapai layanan utama;
- adaptif terhadap kebutuhan persona;
- konsisten secara visual melalui design system;
- aman untuk data pribadi dan data kesehatan;
- dapat diuji dengan data dan metrik yang terukur.

### 4.2 Tujuan Khusus

1. Membangun framework persona untuk pengguna Mobile JKN.
2. Memprioritaskan layanan berdasarkan kebutuhan pengguna.
3. Mengurangi jumlah langkah untuk journey utama.
4. Meningkatkan accessibility dan readability.
5. Menyiapkan design system yang reusable.
6. Menyiapkan arsitektur Flutter yang dapat dikembangkan tanpa coupling ke backend tertentu.
7. Memungkinkan personalisasi yang dapat dikontrol server-side tanpa meng-hard-code business rules di aplikasi.

---

## 5. Sasaran Bisnis dan Nilai yang Diharapkan

| Sasaran | Nilai Bisnis |
|---|---|
| Simplifikasi journey | Peserta lebih cepat menyelesaikan tugas |
| Personalized dashboard | Fitur penting lebih mudah ditemukan |
| Accessibility | Jangkauan penggunaan lebih inklusif |
| Consistent design system | Biaya maintenance UI lebih rendah |
| Better error recovery | Pengurangan drop-off pada transaksi |
| Telemetry & UX metrics | Keputusan desain lebih berbasis data |
| Secure-by-design | Risiko kebocoran/penyalahgunaan data berkurang |

---

## 6. Ruang Lingkup

### 6.1 In Scope

- Persona framework Mobile JKN.
- Persona classification/configuration.
- Personalized home dashboard.
- Personalized navigation.
- Service prioritization.
- Component variants.
- Accessibility profiles.
- Family-oriented experience.
- Senior-friendly experience.
- Digital-beginner experience.
- Health-journey-oriented experience.
- Design system Mobile JKN.
- Flutter UI implementation.
- API/configuration layer untuk persona.
- UX analytics dan experimentation framework.
- Security dan privacy controls pada sisi aplikasi.
- Usability testing.

### 6.2 Out of Scope untuk MVP

- Penggantian core backend JKN.
- Pembuatan sumber data kepesertaan baru.
- Meniru atau membypass API internal BPJS.
- Implementasi transaksi yang belum memiliki otorisasi/integrasi resmi.
- Diagnosis medis otomatis sebagai pengganti dokter.
- Perubahan kebijakan JKN.
- Perubahan eligibility atau entitlement peserta.

---

## 7. Prinsip Produk

1. **Persona-first, not demographic-only** — persona tidak ditentukan hanya oleh umur.
2. **One app, many experiences** — satu aplikasi, pengalaman yang dapat berbeda.
3. **Service consistency** — personalisasi tidak boleh mengubah hak/eligibility peserta.
4. **Accessible by default** — aksesibilitas menjadi baseline.
5. **Secure by design** — personalisasi tidak boleh membocorkan data sensitif.
6. **Explainable personalization** — pengguna selalu dapat memahami/mengubah preferensi tampilan yang bersifat opsional.
7. **Progressive disclosure** — tampilkan informasi penting terlebih dahulu.
8. **Failure-aware UX** — error, retry, timeout, offline, dan recovery adalah bagian dari desain utama.
9. **Data minimization** — gunakan data minimal yang diperlukan untuk personalisasi.
10. **Measurement-driven** — setiap perubahan UX memiliki metrik keberhasilan.

---

## 8. Persona Bisnis

> **Kaidah Nomenklatur:** Seluruh istilah kepesertaan, fasilitas kesehatan, rujukan, dan pembiayaan pada persona di bawah ini mengacu pada standar istilah di `docs/Glosarium_JKN_Berbasis_Sumber_Resmi_v1.0.md` (Perpres 82/2018 jo. Perpres 59/2024).

### 8.1 Persona P1 — Peserta Umum (PPU / PBPU / PBI JK)

**Tujuan:** menyelesaikan kebutuhan JKN sehari-hari dengan cepat.

**Kebutuhan:**
- melihat Status Kepesertaan (aktif/nonaktif sementara);
- Kartu Indonesia Sehat (KIS) Digital & identitas NIK;
- mencari Fasilitas Kesehatan Tingkat Pertama (FKTP) & Fasilitas Kesehatan Rujukan Tingkat Lanjutan (FKRTL);
- Antrean Online / pendaftaran pelayanan;
- Skrining Riwayat Kesehatan (SRK) & riwayat pelayanan;
- informasi Manfaat Jaminan Kesehatan & Standar KRIS.

**UX:** standard, ringkas, fokus pada tugas yang sering dipakai.

### 8.2 Persona P2 — Family Manager (Pengelola Anggota Keluarga yang Ditanggung)

**Tujuan:** mengelola kebutuhan JKN anggota keluarga serta kepastian pembayaran iuran/status aktif.

**Kebutuhan:**
- *switch* Anggota Keluarga yang Ditanggung;
- melihat Status Kepesertaan tiap anggota;
- informasi Iuran Jaminan Kesehatan, Virtual Account (VA), simulasi Program REHAB (Rencana Pembayaran Bertahap), serta edukasi perbedaan antara **Tunggakan Iuran** bulanan dan **Denda Pelayanan** (RITL 45 hari);
- Antrean Online per anggota;
- FKTP terdaftar, Mutasi Data Peserta, dan histori per anggota;
- notifikasi jatuh tempo iuran & jadwal keluarga.

**UX:** family-centric, member switcher terlihat jelas.

### 8.3 Persona P3 — Senior / Low Digital Literacy (Peserta Lansia / Bukan Pekerja — Penerima Pensiun)

**Tujuan:** menyelesaikan tindakan penting tanpa banyak navigasi.

**Kebutuhan:**
- Antrean Online FKTP/FKRTL;
- Kartu Indonesia Sehat (KIS) Digital;
- informasi Rujukan Berjenjang, Program Pengelolaan Penyakit Kronis (Prolanis), dan Program Rujuk Balik (PRB);
- bantuan / Call Center 165;
- notifikasi suara/haptik yang mudah dipahami.

**UX:** typography lebih besar, touch target besar, bahasa sederhana, navigasi pendek, kontras tinggi.

### 8.4 Persona P4 — Health Journey User (Peserta Prolanis / PRB / Rawat Jalan Berulang)

**Tujuan:** akses berulang ke informasi dan layanan kesehatan berkelanjutan.

**Kebutuhan:**
- riwayat pelayanan kesehatan (terintegrasi I-Care JKN) & Surat Eligibilitas Peserta (SEP);
- layanan yang sering dipakai (RJTP, RJTL, pemantauan Prolanis/PRB);
- informasi kesehatan promotif & preventif;
- pengingat jadwal kontrol & pengambilan obat kronis;
- akses cepat ke *journey* yang berulang.

**UX:** health-journey shortcuts.

### 8.5 Persona P5 — Digital Power User & Clinical Companion (Operator FKTP / P-Care)

**Tujuan:** mendapatkan akses layanan dan verifikasi data secara cepat dan efisien.

**Kebutuhan:**
- *search* instan faskes/peserta (NIK / QR KIS Digital);
- *shortcuts* & pemantauan status *Bridging System* (P-Care di FKTP, VClaim di FKRTL, I-Care JKN, dan Antrean Online);
- *quick actions* pengodean diagnosis (ICD-10);
- *minimal friction* & tampilan padat informasi (*data-dense view*).

**UX:** compact, shortcut-heavy, advanced interaction.

---

## 9. Konsep Persona Engine

```text
                    User Context
                        │
        ┌───────────────┼────────────────┐
        │               │                │
   Preferences      Behavior       Accessibility
        │               │                │
        └───────────────┼────────────────┘
                        ▼
                  Persona Engine
                        │
             Persona Configuration
                        │
        ┌───────────────┼────────────────┐
        ▼               ▼                ▼
   Navigation       Home Layout      Component Variant
                        │
                        ▼
                 Personalized UI
```

Data persona harus dipisahkan antara:

- data profil yang memang dibutuhkan;
- preference UI;
- behavioral telemetry yang telah diatur secara privacy-aware;
- rules dari produk.

---

## 10. Business Requirements

| ID | Business Requirement | Priority |
|---|---|---|
| BR-001 | Sistem harus menyediakan profil persona pengguna | Must |
| BR-002 | Sistem harus mampu memilih layout beranda berdasarkan persona | Must |
| BR-003 | Sistem harus mampu mengurutkan quick action berdasarkan prioritas persona | Must |
| BR-004 | Sistem harus mendukung mode accessibility | Must |
| BR-005 | Sistem harus mendukung family-oriented experience | Should |
| BR-006 | Sistem harus mendukung konfigurasi remote tanpa hard-code layout | Should |
| BR-007 | Personalisasi tidak boleh mengubah entitlement peserta | Must |
| BR-008 | Sistem harus menyediakan analytics untuk journey utama | Must |
| BR-009 | Sistem harus menyediakan fallback UI jika konfigurasi persona gagal | Must |
| BR-010 | Sistem harus mengikuti secure-by-design | Must |
| BR-011 | Sistem harus dapat diuji dengan A/B test secara terkontrol | Should |
| BR-012 | Semua komponen personalisasi harus berasal dari design system resmi | Must |

---

## 11. KPI / Success Metrics

### Primary KPI

- Task completion rate.
- Time to complete primary task.
- Task abandonment rate.
- Error recovery success rate.
- Feature discoverability.

### Secondary KPI

- Login success rate.
- Queue transaction success rate.
- Search-to-service conversion.
- Accessibility satisfaction.
- Crash-free sessions.
- App startup time.
- API error rate pada journey kritis.

### UX Research Metrics

- SUS (System Usability Scale).
- UMUX-Lite.
- Task success by persona.
- User-reported confidence.
- Cognitive load proxy melalui task time/error count.

---

## 12. Target Outcome

MVP dianggap berhasil apabila:

1. persona dapat ditentukan dan diterapkan secara konsisten;
2. pengguna persona dapat menyelesaikan journey utama tanpa kebingungan;
3. prioritas layanan pada home terasa relevan;
4. accessibility mode dapat digunakan tanpa mengorbankan fungsi utama;
5. kegagalan konfigurasi tidak menyebabkan aplikasi unusable;
6. seluruh komponen memiliki design-system token yang konsisten;
7. perubahan UX dapat diukur.

Target numerik harus ditetapkan setelah baseline usability study; jangan menetapkan angka tanpa baseline empiris.

---

## 13. Stakeholder

| Stakeholder | Peran |
|---|---|
| Product Owner | Prioritas dan keputusan produk |
| BPJS Business Owner | Validasi kebutuhan layanan |
| UX Researcher | Riset persona dan usability |
| UX/UI Designer | Design system dan flows |
| Mobile Engineer | Implementasi Flutter |
| Backend Engineer | Persona/configuration API |
| Security | Threat model, review, privacy |
| Data/Analytics | Telemetry dan KPI |
| QA | Functional/usability/regression test |
| Accessibility Specialist | Accessibility validation |
| Legal/Compliance/Privacy | Validasi regulasi dan penggunaan data |

---

## 14. High-Level User Journey

### Journey A — Peserta Umum

```text
Login
  ↓
Personalized Home
  ↓
Quick Action
  ↓
Service Detail
  ↓
Transaction
  ↓
Confirmation
  ↓
History
```

### Journey B — Family Manager

```text
Login
  ↓
Home
  ↓
Select Family Member
  ↓
Service
  ↓
Transaction
  ↓
Family Activity
```

### Journey C — Senior

```text
Login / Biometric
  ↓
Simple Home
  ↓
Large Primary Action
  ↓
Service
  ↓
Confirmation
```

---

## 15. Arsitektur Bisnis Tingkat Tinggi

```text
                    Mobile JKN App
                          │
              ┌───────────┴───────────┐
              │                       │
         Design System           Persona Engine
              │                       │
              └───────────┬───────────┘
                          │
                   Personalized UX
                          │
                    API Gateway
                          │
             ┌────────────┼────────────┐
             │            │            │
        Existing JKN   Persona CFG   Analytics
        Services/Data    Service       Service
```

---

## 16. Security & Privacy Business Requirements

- Persona tidak boleh digunakan untuk mengubah hak layanan peserta.
- Jangan menyimpan secret backend di aplikasi mobile.
- Data kesehatan/pribadi hanya diproses sesuai kebutuhan dan otorisasi.
- Preference UI harus dipisahkan dari data medis.
- Analytics harus menggunakan data seminimal mungkin.
- Identitas pengguna pada telemetry sebaiknya menggunakan identifier yang tidak langsung mengungkap NIK/NOKA.
- Remote configuration harus memiliki signature/version/rollback strategy.
- Audit trail wajib tersedia untuk perubahan konfigurasi persona di sisi server.

---

## 17. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Persona salah klasifikasi | UX tidak relevan | Allow user override + feedback |
| Personalization terlalu kompleks | Maintenance tinggi | Design-system + configuration-driven |
| Data sensitif masuk analytics | Privacy risk | Data minimization & pseudonymization |
| Remote config error | UI rusak | Cached safe config + fallback |
| Persona dianggap diskriminatif | Trust issue | Persona fokus pada kebutuhan UX, bukan entitlement |
| Redesign tidak meningkatkan usability | Investasi tidak efektif | Baseline + usability testing |
| Third-party UI source bermasalah | Legal/IP risk | Audit license/assets sebelum redistribusi |

---

## 18. Roadmap Bisnis

### Phase 0 — Discovery

- current-state mapping;
- user research;
- baseline usability;
- stakeholder workshop.

### Phase 1 — Design Foundation

- persona framework;
- design tokens;
- information architecture;
- core component library.

### Phase 2 — MVP Persona

- P1 Peserta Umum;
- P2 Family Manager;
- P3 Senior/Low Digital Literacy;
- personalized home;
- quick action;
- accessibility.

### Phase 3 — Experimentation

- analytics;
- A/B testing;
- remote configuration;
- UX optimization.

### Phase 4 — Scale

- more personas;
- deeper journey personalization;
- cross-channel consistency;
- continuous optimization.

---

## 19. Keputusan Strategis yang Direkomendasikan

1. **Flutter** dipertahankan sebagai target mobile UI apabila implementasi berasal dari repository referensi.
2. `Medical-App-UI` hanya menjadi reference/source untuk pattern UI dan perlu melalui audit code/assets sebelum dipakai dalam produk resmi.
3. Business logic JKN tidak ditempatkan di UI.
4. Persona configuration dibuat server-driven tetapi memiliki local fallback.
5. Personalization bersifat UX-only dan tidak mengubah eligibility/benefit peserta.
6. Design system wajib menjadi single source of truth komponen UI.
7. Security, privacy, accessibility, observability dan offline/error recovery masuk sejak fase desain.

---

## 20. Acceptance Criteria BRD

BRD dinyatakan siap masuk fase PRD apabila:

- stakeholder utama menyetujui tujuan dan scope;
- persona awal disepakati;
- journey prioritas disepakati;
- KPI baseline plan tersedia;
- security/privacy constraints disepakati;
- tidak ada ketergantungan bisnis kritis yang belum memiliki owner.

---

## 21. Sumber Referensi

1. GitHub — Medical-App-UI: https://github.com/aryamanshrivastava/Medical-App-UI
2. Google Play — Mobile JKN: https://play.google.com/store/apps/details?id=app.bpjs.mobile
3. Glosarium Istilah JKN Berbasis Sumber Resmi (`docs/Glosarium_JKN_Berbasis_Sumber_Resmi_v1.0.md`) — rujukan nomenklatur kepesertaan, pelayanan (FKTP/FKRTL, Prolanis, PRB, SRK), pembiayaan (Kapitasi, INA-CBG, Tunggakan Iuran vs. Denda Pelayanan, REHAB), dan integrasi sistem (P-Care, VClaim, I-Care JKN, Antrean Online).

**Catatan sumber:** Informasi fitur Mobile JKN di atas diambil dari listing publik Google Play yang diperbarui 7 Juli 2026. Detail internal API, backend, data model dan integrasi resmi BPJS tidak diasumsikan tersedia dari sumber publik tersebut.
