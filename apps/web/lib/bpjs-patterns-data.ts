export interface BpjsPatternDoDont {
  doTitle: string;
  doDesc: string;
  dontTitle: string;
  dontDesc: string;
}

export interface BpjsPatternKeyboard {
  key: string;
  action: string;
}

export interface BpjsUxPattern {
  id: string;
  title: string;
  shortTitle: string;
  category: "Formulir" | "Overlay & Aksi" | "Data & Pencarian" | "Umpan Balik";
  summary: string;
  whenToUse: string[];
  whenNotToUse: string[];
  bpjsUseCases: string[];
  doDonts: BpjsPatternDoDont[];
  a11yNotes: string[];
  keyboard: BpjsPatternKeyboard[];
  htmlCode: string;
  recommendedTemplate?: string;
}

export const BPJS_UX_PATTERNS: BpjsUxPattern[] = [
  {
    id: "form-validation",
    title: "Formulir & Validasi Error",
    shortTitle: "Validasi Formulir",
    category: "Formulir",
    summary:
      "Pola validasi dua lapis (Ringkasan Error di atas formulir + Pesan Inline spesifik di bawah input) untuk menjamin akurasi data NIK 16 digit, Nomor Kartu JKN, dan klaim Faskes.",
    whenToUse: [
      "Formulir pendaftaran peserta baru, pembaruan data Faskes, atau pengajuan klaim VClaim.",
      "Input yang memiliki aturan format ketat (NIK 16 digit, No. Kartu JKN 13 digit, tanggal lahir).",
      "Formulir panjang lebih dari 4 kolom yang berisiko terlewat saat pengisian.",
    ],
    whenNotToUse: [
      "Pencarian sederhana satu kolom (gunakan SearchField + Empty State).",
      "Toggle pengaturan instan yang langsung tersimpan otomatis.",
    ],
    bpjsUseCases: [
      "Pendaftaran Peserta Mandiri (PBPU)",
      "Pembuatan SEP Rawat Jalan (VClaim)",
      "Input Bukti PoA Temuan Audit SMKI",
    ],
    doDonts: [
      {
        doTitle: "Sebutkan penyebab & cara memperbaiki",
        doDesc:
          "Contoh: \"NIK harus terdiri dari 16 digit angka tanpa spasi (saat ini 14 digit).\"",
        dontTitle: "Pesan galat generik tanpa konteks",
        dontDesc: "Hindari teks seperti \"Input tidak valid\" atau \"Error 422\" tanpa petunjuk perbaikan.",
      },
      {
        doTitle: "Validasi saat blur & submit + fokus otomatis",
        doDesc:
          "Tampilkan error setelah pengguna selesai mengisi kolom (onBlur) dan arahkan fokus ke ringkasan error saat submit gagal.",
        dontTitle: "Menampilkan error merah sebelum pengguna selesai mengetik",
        dontDesc:
          "Jangan langsung memunculkan pesan gagal pada karakter pertama karena mengganggu konsentrasi pengisian.",
      },
    ],
    a11yNotes: [
      "Hubungkan pesan error dengan input memakai atribut aria-describedby dan aria-invalid=\"true\".",
      "Gunakan role=\"alert\" pada kotak Ringkasan Error di bagian atas formulir agar langsung dibacakan screen reader.",
      "Jangan hanya mengandalkan warna merah — selalu sertakan ikon peringatan dan teks penjelasan kontras >= 4.5:1.",
    ],
    keyboard: [
      { key: "Tab", action: "Berpindah antar kolom formulir secara berurutan" },
      { key: "Enter", action: "Mengirim formulir atau memicu tautan lompat ke field error" },
      { key: "Shift + Tab", action: "Kembali ke kolom sebelumnya untuk perbaikan" },
    ],
    recommendedTemplate: "form-single-col",
    htmlCode: `<div class="bpjs-alert bpjs-alert--danger" role="alert">
  <strong>Periksa 2 kolom berikut sebelum menyimpan:</strong>
  <ul>
    <li><a href="#nik">NIK harus tepat 16 digit angka.</a></li>
    <li><a href="#no-jkn">Nomor Kartu JKN wajib diisi (13 digit).</a></li>
  </ul>
</div>

<div class="bpjs-field">
  <label for="nik" class="bpjs-label">Nomor Induk Kependudukan (NIK) *</label>
  <input id="nik" type="text" maxlength="16" aria-invalid="true" aria-describedby="nik-err" class="bpjs-input bpjs-input--error" value="32710412059001" />
  <p id="nik-err" class="bpjs-error-text">NIK harus terdiri dari 16 digit angka (kurang 2 digit).</p>
</div>`,
  },
  {
    id: "destructive-confirmation",
    title: "Konfirmasi Aksi Kritis (Destructive Modal)",
    shortTitle: "Konfirmasi Kritis",
    category: "Overlay & Aksi",
    summary:
      "Dialog konfirmasi berisiko tinggi yang mencegah penghapusan atau pembatalan tidak sengaja pada data layanan JKN, SEP, maupun temuan audit SMKI.",
    whenToUse: [
      "Aksi permanen yang tidak dapat dibatalkan (Batalkan SEP, Hapus Temuan Audit, Nonaktifkan Akun).",
      "Aksi yang berdampak pada hak layanan peserta atau pelaporan kepatuhan nasional.",
    ],
    whenNotToUse: [
      "Aksi ringan yang bisa di-undo (cukup gunakan Snackbar/Toast dengan tombol 'Urungkan').",
      "Sekadar menampilkan informasi baca-saja (gunakan Inline Alert atau Drawer).",
    ],
    bpjsUseCases: [
      "Pembatalan SEP (Surat Eligibilitas Peserta)",
      "Penolakan / Penghapusan Bukti Audit SMKI",
      "Penonaktifan Kepesertaan Badan Usaha",
    ],
    doDonts: [
      {
        doTitle: "Gunakan kata kerja aksi yang spesifik pada tombol",
        doDesc:
          "Contoh tombol utama: \"Ya, Batalkan SEP\" dan tombol sekunder: \"Kembali\".",
        dontTitle: "Label tombol ambigu seperti 'OK' / 'Ya'",
        dontDesc:
          "Pengguna yang memindai cepat bisa salah klik jika tombol hanya bertuliskan 'Ya' dan 'Tidak'.",
      },
      {
        doTitle: "Sebutkan objek & dampak secara eksplisit",
        doDesc:
          "Tulis nomor dokumen spesifik (mis. SEP 0112R0010526V001234) dan konsekuensi pembatalannya.",
        dontTitle: "Menaruh tombol destruktif sebagai fokus default",
        dontDesc:
          "Letakkan fokus awal pada tombol 'Batal/Kembali' untuk mencegah konfirmasi tak sengaja akibat tombol Enter.",
      },
    ],
    a11yNotes: [
      "Gunakan role=\"alertdialog\", aria-modal=\"true\", aria-labelledby, dan aria-describedby.",
      "Terapkan focus trap di dalam modal selama dialog terbuka dan kembalikan fokus ke tombol pemicu saat ditutup.",
      "Pastikan rasio kontras tombol merah (#be123c / #dc2626) dengan teks putih memenuhi WCAG AA >= 4.5:1.",
    ],
    keyboard: [
      { key: "Esc", action: "Menutup modal dan membatalkan aksi kritis" },
      { key: "Tab", action: "Berpindah di antara tombol Kembali dan tombol Aksi Destruktif (focus trap)" },
      { key: "Enter / Space", action: "Menjalankan tombol yang sedang menerima fokus" },
    ],
    recommendedTemplate: "detail-page",
    htmlCode: `<div role="alertdialog" aria-modal="true" aria-labelledby="del-title" aria-describedby="del-desc" class="bpjs-modal">
  <h2 id="del-title">Batalkan SEP 0112R0010526V001234?</h2>
  <p id="del-desc">
    Pembatalan SEP bersifat permanen dan tidak dapat dipulihkan. Pastikan pasien belum menerima penjaminan klaim pada kunjungan ini.
  </p>
  <div class="bpjs-modal__footer">
    <button type="button" class="bpjs-button bpjs-button--outline">Kembali</button>
    <button type="button" class="bpjs-button bpjs-button--danger">Ya, Batalkan SEP</button>
  </div>
</div>`,
  },
  {
    id: "empty-zero-state",
    title: "Empty State & Zero-Data",
    shortTitle: "Empty State",
    category: "Data & Pencarian",
    summary:
      "Tampilan pemandu saat tabel, riwayat pelayanan, atau hasil pencarian belum memiliki data — selalu menawarkan penyebab jelas dan satu langkah pemulihan utama.",
    whenToUse: [
      "Hasil pencarian NIK / Nomor SEP / Unit Kerja Audit mengembalikan 0 baris.",
      "Pengguna baru pertama kali membuka halaman daftar yang masih kosong.",
      "Filter aktif terlalu sempit sehingga tidak ada data yang cocok.",
    ],
    whenNotToUse: [
      "Saat data masih dimuat dari server (gunakan SkeletonLoader atau Spinner).",
      "Saat terjadi kegagalan koneksi / server 500 (gunakan halaman atau banner Error dengan tombol Muat Ulang).",
    ],
    bpjsUseCases: [
      "Pencarian Peserta JKN Tidak Ditemukan",
      "Riwayat Pelayanan Faskes Masih Kosong",
      "Filter Temuan Audit SMKI Tanpa Hasil",
    ],
    doDonts: [
      {
        doTitle: "Sediakan 1 tombol pemulihan yang relevan",
        doDesc:
          "Contoh: \"Reset Semua Filter\" pada pencarian kosong, atau \"+ Tambah Program Audit\" pada daftar awal.",
        dontTitle: "Membiarkan tabel kosong melompong tanpa penjelasan",
        dontDesc:
          "Hanya menulis 'No data' membuat pengguna ragu apakah sistem rusak atau memang datanya belum ada.",
      },
      {
        doTitle: "Gunakan nada bahasa yang membantu & tenang",
        doDesc:
          "Jelaskan filter apa yang sedang aktif dan sarankan pengecekan 16 digit NIK atau kata kunci lain.",
        dontTitle: "Menyalahkan pengguna dengan ikon merah error",
        dontDesc:
          "Empty state bukan kesalahan sistem — gunakan ikon netral (biru/abu lembut), bukan ikon silang merah.",
      },
    ],
    a11yNotes: [
      "Beri aria-hidden=\"true\" pada ilustrasi atau ikon dekoratif agar tidak membebani pembaca layar.",
      "Gunakan aria-live=\"polite\" pada ringkasan hasil pencarian agar screen reader mengumumkan '0 hasil ditemukan'.",
    ],
    keyboard: [
      { key: "Tab", action: "Langsung menuju tombol aksi pemulihan (Reset Filter / Tambah Data)" },
      { key: "Enter", action: "Menjalankan aksi pemulihan" },
    ],
    recommendedTemplate: "data-list-filter",
    htmlCode: `<section class="bpjs-empty-state" aria-live="polite">
  <div class="bpjs-empty-state__icon" aria-hidden="true">🔍</div>
  <h3>Data Peserta Tidak Ditemukan</h3>
  <p>Tidak ada peserta JKN yang cocok dengan kata kunci <strong>"327104999999"</strong> pada filter Status Aktif.</p>
  <div class="bpjs-empty-state__actions">
    <button type="button" class="bpjs-button bpjs-button--primary">Reset Filter Pencarian</button>
    <button type="button" class="bpjs-button bpjs-button--outline">Cek via No. Kartu JKN</button>
  </div>
</section>`,
  },
  {
    id: "search-filter-bulk-table",
    title: "Pencarian, Filter & Tabel Data Massal",
    shortTitle: "Filter & Tabel Massal",
    category: "Data & Pencarian",
    summary:
      "Pola standar layar operasional BPJS (VClaim, SMKI Admin, Database Kepesertaan) yang memadukan bilah pencarian, filter chip, seleksi massal (bulk bar), dan status lozenge.",
    whenToUse: [
      "Halaman manajemen data dengan puluhan hingga ribuan baris (peserta, klaim, jadwal audit SMKI).",
      "Pengguna perlu memfilter berdasarkan status, memilih beberapa baris, lalu menjalankan aksi serentak (ekspor/verifikasi).",
    ],
    whenNotToUse: [
      "Daftar di bawah 5 item statis (gunakan List atau Description List sederhana).",
      "Layar mobile sempit 390px tanpa kolom prioritas (gunakan kartu vertikal stack).",
    ],
    bpjsUseCases: [
      "Daftar Program & Unit Kerja Audit SMKI 2026",
      "Database Kepesertaan JKN & Segmen PBPU/PPU",
      "Verifikasi Berkas Klaim Faskes Tingkat Lanjutan",
    ],
    doDonts: [
      {
        doTitle: "Tampilkan jumlah hasil & tombol 'Reset Filter' saat filter aktif",
        doDesc:
          "Pengguna selalu tahu berapa baris yang tampil dari total populasi dan bisa kembali ke tampilan penuh dalam 1 klik.",
        dontTitle: "Menyembunyikan filter aktif di dalam modal terpisah tanpa indikator",
        dontDesc:
          "Jika filter tidak terlihat sebagai chip/badge, pengguna dapat mengira sebagian data hilang.",
      },
      {
        doTitle: "Munculkan Bulk Action Bar kontekstual hanya saat >= 1 baris dipilih",
        doDesc:
          "Menjaga toolbar tetap bersih di kondisi normal dan memfokuskan aksi saat seleksi aktif.",
        dontTitle: "Memadatkan lebih dari 7 kolom tanpa scroll horizontal yang jelas",
        dontDesc:
          "Selalu pasang tabular-nums untuk angka/NIK dan status lozenge ringkas untuk kolom status.",
      },
    ],
    a11yNotes: [
      "Setiap kolom header wajib memakai <th scope=\"col\"> dan checkbox baris wajib memiliki aria-label spesifik (mis. 'Pilih KC Cirebon').",
      "Bilah aksi massal menggunakan aria-live=\"polite\" saat jumlah item terpilih berubah.",
    ],
    keyboard: [
      { key: "/", action: "Fokus cepat ke kolom pencarian tabel" },
      { key: "Space", action: "Mencentang atau melepas pilihan baris yang sedang fokus" },
      { key: "Tab", action: "Berpindah antar filter chip, checkbox baris, dan tombol paginasi" },
    ],
    recommendedTemplate: "saas-data-grid",
    htmlCode: `<div class="bpjs-table-toolbar">
  <input type="search" class="bpjs-input" placeholder="Cari Unit Kerja / NIK..." aria-label="Cari data" />
  <div class="bpjs-filter-chips" role="group" aria-label="Filter status">
    <button type="button" class="bpjs-chip is-active">Semua</button>
    <button type="button" class="bpjs-chip">Disetujui</button>
    <button type="button" class="bpjs-chip">Verifikasi Asesor</button>
    <button type="button" class="bpjs-chip">Melewati Jadwal</button>
  </div>
</div>`,
  },
  {
    id: "status-feedback-matrix",
    title: "Hierarki Umpan Balik (Banner vs Toast vs Alert)",
    shortTitle: "Hierarki Feedback",
    category: "Umpan Balik",
    summary:
      "Panduan tegas memilih komponen umpan balik berdasarkan tingkat urgensi dan lingkup dampak — mengadopsi standar Atlassian Flag/Banner/Section Message untuk ekosistem BPJS.",
    whenToUse: [
      "Saat tim bingung memilih antara Banner sistem, Inline Alert di dalam halaman, Snackbar/Toast sementara, atau Modal.",
      "Untuk menjaga konsistensi notifikasi lintas aplikasi web dan Mobile JKN.",
    ],
    whenNotToUse: [
      "Jangan menumpuk lebih dari 2 banner di bagian atas layar sekaligus.",
      "Jangan menaruh pesan error kritis yang butuh tindakan panjang di dalam Toast yang otomatis hilang dalam 3 detik.",
    ],
    bpjsUseCases: [
      "Banner Pemeliharaan Server VClaim Nasional (System-wide)",
      "Inline Alert Audit Melewati Jadwal KC Cirebon (Section-level)",
      "Snackbar 'Data Peserta Berhasil Disimpan' (Transient feedback)",
    ],
    doDonts: [
      {
        doTitle: "Pakai Toast/Snackbar hanya untuk konfirmasi singkat non-kritis",
        doDesc:
          "Contoh: \"Tata letak tersimpan\" atau \"Token CSS disalin\" yang aman hilang otomatis dalam 3–5 detik.",
        dontTitle: "Menaruh kode error atau instruksi panjang di Toast",
        dontDesc:
          "Pengguna tidak sempat membaca atau menyalin pesan sebelum Toast menghilang otomatis.",
      },
      {
        doTitle: "Pakai Banner penuh di puncak layar untuk gangguan sistem global",
        doDesc:
          "Contoh: jadwal pemeliharaan sistem atau pengumuman regulasi Perpres terbaru yang relevan di seluruh halaman.",
        dontTitle: "Memakai Modal untuk sekadar memberi tahu 'Berhasil disimpan'",
        dontDesc:
          "Modal memutus alur kerja pengguna; gunakan Toast ringan agar pengguna bisa langsung lanjut bekerja.",
      },
    ],
    a11yNotes: [
      "Inline Alert error menggunakan role=\"alert\" (assertive), sedangkan Toast sukses memakai role=\"status\" dan aria-live=\"polite\".",
      "Sediakan tombol tutup eksplisit dengan aria-label=\"Tutup notifikasi\" pada Banner dan Snackbar.",
    ],
    keyboard: [
      { key: "Esc", action: "Menutup Toast/Snackbar aktif bila fokus berada di dalamnya" },
      { key: "Tab", action: "Menjangkau tombol aksi (Urungkan / Lihat Detail) pada notifikasi" },
    ],
    recommendedTemplate: "dashboard",
    htmlCode: `<!-- 1. System Banner (Global / Kritis) -->
<div class="bpjs-banner bpjs-banner--warning" role="region" aria-label="Pengumuman sistem">
  Pemeliharaan terjadwal layanan VClaim pada Minggu 02:00–04:00 WIB.
</div>

<!-- 2. Inline Alert (Kontekstual di dalam halaman) -->
<div class="bpjs-alert bpjs-alert--danger" role="alert">
  <strong>Audit Melewati Jadwal — Kantor Cabang Cirebon:</strong> Segera verifikasi bukti PoA.
</div>

<!-- 3. Snackbar / Toast (Konfirmasi ringan) -->
<div class="bpjs-snackbar" role="status" aria-live="polite">
  Perubahan data peserta berhasil disimpan.
</div>`,
  },
];
