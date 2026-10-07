export interface BpjsCatalogComponent {
  id: string;
  name: string;
  title: string;
  category: "Aksi & Navigasi" | "Formulir (Forms)" | "Penyajian Data" | "Umpan Balik (Feedback)";
  categoryKey: "aksi" | "formulir" | "data" | "feedback";
  description: string;
  source: "BPJS Design System";
  tags: string[];
  prdSection: string;
  bemClass: string;
  htmlSample: string;
  wcagNote: string;
}

export const BPJS_CATALOG_COMPONENTS: BpjsCatalogComponent[] = [
  // =========================================================================
  // KATEGORI 1: AKSI & NAVIGASI (11 Komponen - PRD §3.1)
  // =========================================================================
  {
    id: "bpjs-button",
    name: "bpjs-button",
    title: "Button (Tombol Aksi)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Tombol utama (#009B4D), sekunder (#003366), outline, dan bahaya dengan interaksi keyboard Enter/Spasi.",
    source: "BPJS Design System",
    tags: ["Button", "Aksi", "Tombol", "Primer", "Sekunder"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-button",
    htmlSample: `<button type="button" class="bpjs-button">Simpan Data Peserta</button>
<button type="button" class="bpjs-button bpjs-button--secondary">Batal</button>
<button type="button" class="bpjs-button bpjs-button--outline">Pratinjau</button>
<button type="button" class="bpjs-button bpjs-button--danger">Hapus Berkas</button>`,
    wcagNote: "Kontras teks >= 4.5:1, :focus-visible 2px solid, role='button'.",
  },
  {
    id: "bpjs-icon-button",
    name: "bpjs-icon-button",
    title: "Icon Button (Tombol Ikon)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Tombol aksi berbasis ikon untuk fungsi kompak dengan atribut aria-label eksplisit.",
    source: "BPJS Design System",
    tags: ["Icon", "Button", "Aksi", "Aria Label"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-icon-button",
    htmlSample: `<button type="button" class="bpjs-icon-button" aria-label="Cari data peserta">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
</button>`,
    wcagNote: "Wajib menyertakan aria-label deskriptif untuk pembaca layar.",
  },
  {
    id: "bpjs-button-group",
    name: "bpjs-button-group",
    title: "Button Group (Grup Tombol)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Rangkaian tombol aksi bersambung horizontal atau vertikal untuk segmentasi kontrol.",
    source: "BPJS Design System",
    tags: ["Button Group", "Segmented", "Aksi"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-button-group",
    htmlSample: `<div class="bpjs-button-group" role="group" aria-label="Tindakan persetujuan klaim">
  <button type="button" class="bpjs-button">Setujui</button>
  <button type="button" class="bpjs-button bpjs-button--secondary">Tinjau Ulang</button>
  <button type="button" class="bpjs-button bpjs-button--danger">Tolak</button>
</div>`,
    wcagNote: "Role='group' dengan aria-label menjelaskan konteks grup.",
  },
  {
    id: "bpjs-link",
    name: "bpjs-link",
    title: "Link (Tautan Teks)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Tautan navigasi dengan garis bawah jelas (underline offset) dan warna kontras tinggi (#0078C8).",
    source: "BPJS Design System",
    tags: ["Link", "Tautan", "Navigasi"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-link",
    htmlSample: `<a href="#" class="bpjs-link">Syarat & Ketentuan Pendaftaran Peserta JKN</a>`,
    wcagNote: "Garis bawah tidak boleh dihilangkan secara default untuk kepatuhan pengguna buta warna.",
  },
  {
    id: "bpjs-breadcrumb",
    name: "bpjs-breadcrumb",
    title: "Breadcrumb (Navigasi Reremah)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Penunjuk hierarki lokasi halaman saat ini dengan elemen nav dan penanda aria-current.",
    source: "BPJS Design System",
    tags: ["Breadcrumb", "Hierarki", "Navigasi"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-breadcrumb",
    htmlSample: `<nav aria-label="Jejak Halaman">
  <ol class="bpjs-breadcrumb">
    <li><a href="#" class="bpjs-link">Beranda</a></li>
    <li><a href="#" class="bpjs-link">Kepesertaan</a></li>
    <li aria-current="page">Detail Peserta</li>
  </ol>
</nav>`,
    wcagNote: "Tag <nav aria-label='...'> dengan <li aria-current='page'> pada halaman aktif.",
  },
  {
    id: "bpjs-pagination",
    name: "bpjs-pagination",
    title: "Pagination (Paginasi)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Paginasi data tabular dengan tombol sebelumnya, nomor halaman aktif, dan tombol berikutnya.",
    source: "BPJS Design System",
    tags: ["Pagination", "Paginasi", "Tabel", "Navigasi"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-pagination",
    htmlSample: `<nav class="bpjs-pagination" aria-label="Navigasi Halaman Data Peserta">
  <button type="button" class="bpjs-button bpjs-button--outline" aria-label="Halaman Sebelumnya">« Sebelumnya</button>
  <button type="button" class="bpjs-button" aria-current="page">1</button>
  <button type="button" class="bpjs-button bpjs-button--outline">2</button>
  <button type="button" class="bpjs-button bpjs-button--outline">3</button>
  <button type="button" class="bpjs-button bpjs-button--outline" aria-label="Halaman Berikutnya">Berikutnya »</button>
</nav>`,
    wcagNote: "Aria-label pada tombol panah dan aria-current='page' pada nomor aktif.",
  },
  {
    id: "bpjs-tabs",
    name: "bpjs-tabs",
    title: "Tabs (Tabulasi Konten)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Pengalih panel tampilan konten dalam satu layar dengan role='tablist' dan navigasi panah keyboard.",
    source: "BPJS Design System",
    tags: ["Tabs", "Tabulasi", "Navigasi"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-tabs",
    htmlSample: `<div class="bpjs-tabs">
  <div role="tablist" aria-label="Informasi Data Peserta" class="bpjs-tabs__list">
    <button role="tab" aria-selected="true" class="bpjs-tabs__tab bpjs-tabs__tab--active">Data Pribadi</button>
    <button role="tab" aria-selected="false" class="bpjs-tabs__tab">Riwayat Pelayanan</button>
    <button role="tab" aria-selected="false" class="bpjs-tabs__tab">Status Iuran</button>
  </div>
</div>`,
    wcagNote: "Atribut role='tablist', role='tab', aria-selected='true/false'.",
  },
  {
    id: "bpjs-stepper",
    name: "bpjs-stepper",
    title: "Stepper (Indikator Langkah)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Indikator langkah kemajuan alur formulir bertahap (*Wizard Form*) dari tahap awal sampai selesai.",
    source: "BPJS Design System",
    tags: ["Stepper", "Wizard", "Langkah", "Form"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-stepper",
    htmlSample: `<nav class="bpjs-stepper" aria-label="Tahapan Pendaftaran">
  <div class="bpjs-stepper__step bpjs-stepper__step--complete">1. Identitas Peserta ✓</div>
  <div class="bpjs-stepper__step bpjs-stepper__step--active" aria-current="step">2. Pemilihan Faskes</div>
  <div class="bpjs-stepper__step">3. Konfirmasi & Pembayaran</div>
</nav>`,
    wcagNote: "Aria-current='step' pada langkah yang sedang aktif.",
  },
  {
    id: "bpjs-sidebar-menu",
    name: "bpjs-sidebar-menu",
    title: "Sidebar Menu (Menu Samping)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Menu navigasi vertikal samping tetap dengan pengelompokan modul dan penanda halaman aktif.",
    source: "BPJS Design System",
    tags: ["Sidebar", "Menu", "Navigasi Samping"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-sidebar-menu",
    htmlSample: `<nav class="bpjs-sidebar-menu" aria-label="Navigasi Menu Aplikasi">
  <a href="#" class="bpjs-sidebar-menu__item bpjs-sidebar-menu__item--active" aria-current="page">Dashboard JKN</a>
  <a href="#" class="bpjs-sidebar-menu__item">Data Kepesertaan</a>
  <a href="#" class="bpjs-sidebar-menu__item">Verifikasi Klaim</a>
  <a href="#" class="bpjs-sidebar-menu__item">Rekapitulasi Faskes</a>
  <a href="#" class="bpjs-sidebar-menu__item">Pengaturan Sistem</a>
</nav>`,
    wcagNote: "Fokus tab berurutan, latar kontras tinggi, penanda halaman aktif.",
  },
  {
    id: "bpjs-app-bar",
    name: "bpjs-app-bar",
    title: "App Bar (Header Aplikasi)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Bilah navigasi atas korporat dengan latar belakang Deep Navy (#003366) dan tautan modul utama.",
    source: "BPJS Design System",
    tags: ["App Bar", "Header", "Korporat", "Navy"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-app-bar",
    htmlSample: `<header class="bpjs-app-bar" role="banner" aria-label="Header BPJS Kesehatan">
  <div class="bpjs-app-bar__brand">BPJS Kesehatan</div>
  <nav class="bpjs-app-bar__nav" aria-label="Navigasi Header">
    <a href="#" class="bpjs-app-bar__link" aria-current="page">Beranda</a>
    <a href="#" class="bpjs-app-bar__link">Data Peserta</a>
    <a href="#" class="bpjs-app-bar__link">Klaim</a>
    <a href="#" class="bpjs-app-bar__link">Pengaturan</a>
  </nav>
</header>`,
    wcagNote: "Role='banner', kontras teks putih terhadap navy 14:1 (lulus AAA).",
  },
  {
    id: "bpjs-dropdown-menu",
    name: "bpjs-dropdown-menu",
    title: "Dropdown Menu (Menu Aksi Mengambang)",
    category: "Aksi & Navigasi",
    categoryKey: "aksi",
    description: "Menu tindakan mengambang dengan tombol pemicu aria-expanded dan navigasi keyboard panah.",
    source: "BPJS Design System",
    tags: ["Dropdown", "Menu", "Aksi"],
    prdSection: "PRD §3.1",
    bemClass: "bpjs-dropdown-menu",
    htmlSample: `<div class="bpjs-dropdown-menu">
  <button type="button" class="bpjs-button bpjs-button--outline" aria-haspopup="true" aria-expanded="false">
    Tindakan Peserta ▼
  </button>
  <div class="bpjs-dropdown-menu__content" role="menu">
    <a href="#" role="menuitem" class="bpjs-dropdown-menu__item">Ubah Data Kepesertaan</a>
    <a href="#" role="menuitem" class="bpjs-dropdown-menu__item">Cetak Kartu Digital</a>
    <a href="#" role="menuitem" class="bpjs-dropdown-menu__item">Lihat Riwayat Klaim</a>
  </div>
</div>`,
    wcagNote: "Atribut aria-haspopup='true' dan aria-expanded='true/false'.",
  },

  // =========================================================================
  // KATEGORI 2: FORMULIR (FORMS) (16 Komponen - PRD §3.2)
  // =========================================================================
  {
    id: "bpjs-input",
    name: "bpjs-input",
    title: "Text Field (Input Teks)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Input teks standar dengan label eksplisit, penanda wajib diisi (aria-required), dan focus-ring 2px.",
    source: "BPJS Design System",
    tags: ["Input", "Text Field", "Form", "Label"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-input",
    htmlSample: `<label for="bpjs-nik" class="bpjs-label">Nomor Induk Kependudukan (NIK)</label>
<input id="bpjs-nik" type="text" class="bpjs-input" placeholder="Masukkan 16 digit NIK" aria-required="true" maxlength="16">`,
    wcagNote: "Label terkait erat via ID 'for', penanda fokus jelas, aria-required.",
  },
  {
    id: "bpjs-textarea",
    name: "bpjs-textarea",
    title: "Textarea (Input Multi-Baris)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Bidang input teks multi-baris untuk catatan verifikator, alamat tinggal, atau keluhan peserta.",
    source: "BPJS Design System",
    tags: ["Textarea", "Multi-Baris", "Alamat", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-textarea",
    htmlSample: `<label for="bpjs-alamat" class="bpjs-label">Alamat Lengkap Sesuai KTP</label>
<textarea id="bpjs-alamat" class="bpjs-textarea" rows="3" placeholder="Masukkan nama jalan, RT/RW, kelurahan, dan kecamatan..."></textarea>`,
    wcagNote: "Rasio kontras border dan teks memenuhi WCAG 2.1 AA.",
  },
  {
    id: "bpjs-select",
    name: "bpjs-select",
    title: "Select (Menu Pilihan Tunggal)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Dropdown pilihan tunggal standar browser untuk memilih jenis faskes, segmen kepesertaan, atau kelas.",
    source: "BPJS Design System",
    tags: ["Select", "Dropdown", "Pilihan", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-select",
    htmlSample: `<label for="bpjs-segmen" class="bpjs-label">Segmen Kepesertaan JKN</label>
<select id="bpjs-segmen" class="bpjs-select">
  <option value="">-- Pilih Segmen Kepesertaan --</option>
  <option value="ppu">Pekerja Penerima Upah (PPU)</option>
  <option value="pbi">Penerima Bantuan Iuran (PBI)</option>
  <option value="pbpu">Pekerja Bukan Penerima Upah (PBPU / Mandiri)</option>
</select>`,
    wcagNote: "Dukungan navigasi panah atas/bawah keyboard standar.",
  },
  {
    id: "bpjs-multiselect",
    name: "bpjs-multiselect",
    title: "Multi-select (Pilihan Jamak)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Pilihan banyak opsi sekaligus dengan lencana chip hasil pilihan yang dapat dihapus satu per satu.",
    source: "BPJS Design System",
    tags: ["Multi-select", "Pilihan Jamak", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-multiselect",
    htmlSample: `<fieldset class="bpjs-fieldset">
  <legend class="bpjs-label">Layanan Faskes yang Dibutuhkan (Pilih beberapa)</legend>
  <div class="bpjs-multiselect__options">
    <label class="bpjs-checkbox"><input type="checkbox" value="ugd"> Instalasi Gawat Darurat</label>
    <label class="bpjs-checkbox"><input type="checkbox" value="rawat-inap"> Rawat Inap Tingkat 1</label>
    <label class="bpjs-checkbox"><input type="checkbox" value="persalinan"> Pelayanan Persalinan</label>
  </div>
</fieldset>`,
    wcagNote: "Fieldset dan legend untuk aksesibilitas pembaca layar pada opsi jamak.",
  },
  {
    id: "bpjs-combobox",
    name: "bpjs-combobox",
    title: "Combobox (Cari & Pilih)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Input pencarian cerdas terintegrasi dropdown opsi yang dapat disaring saat pengguna mengetik.",
    source: "BPJS Design System",
    tags: ["Combobox", "Autocomplete", "Pencarian", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-combobox",
    htmlSample: `<label for="bpjs-faskes-combo" class="bpjs-label">Cari Fasilitas Kesehatan (Klinik / Puskesmas)</label>
<div class="bpjs-combobox">
  <input id="bpjs-faskes-combo" type="text" role="combobox" aria-expanded="false" class="bpjs-input" placeholder="Ketik nama klinik atau kode faskes...">
</div>`,
    wcagNote: "Atribut role='combobox', aria-autocomplete, aria-expanded.",
  },
  {
    id: "bpjs-checkbox",
    name: "bpjs-checkbox",
    title: "Checkbox (Kotak Centang)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Kotak centang untuk persetujuan syarat, aktivasi fitur, atau seleksi baris tabel data peserta.",
    source: "BPJS Design System",
    tags: ["Checkbox", "Kotak Centang", "Persetujuan", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-checkbox",
    htmlSample: `<label class="bpjs-checkbox-wrapper">
  <input type="checkbox" class="bpjs-checkbox" id="bpjs-syarat" required>
  <span class="bpjs-checkbox-label">Saya menyetujui seluruh syarat dan ketentuan kepesertaan JKN-KIS.</span>
</label>`,
    wcagNote: "Label dapat diklik (klik pada teks akan mencentang kotak).",
  },
  {
    id: "bpjs-radio",
    name: "bpjs-radio",
    title: "Radio (Pilihan Tunggal Opsi)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Tombol radio untuk memilih satu dari beberapa opsi saling eksklusif (misalnya Kelas Perawatan).",
    source: "BPJS Design System",
    tags: ["Radio", "Pilihan Tunggal", "Kelas", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-radio",
    htmlSample: `<fieldset class="bpjs-fieldset">
  <legend class="bpjs-label">Pilihan Kelas Perawatan BPJS</legend>
  <label class="bpjs-radio-wrapper"><input type="radio" name="kelas" value="1" class="bpjs-radio"> Kelas I</label>
  <label class="bpjs-radio-wrapper"><input type="radio" name="kelas" value="2" class="bpjs-radio" checked> Kelas II</label>
  <label class="bpjs-radio-wrapper"><input type="radio" name="kelas" value="3" class="bpjs-radio"> Kelas III</label>
</fieldset>`,
    wcagNote: "Elemen fieldset dan legend mengelompokkan radio button secara semantis.",
  },
  {
    id: "bpjs-switch",
    name: "bpjs-switch",
    title: "Switch (Sakelar Pengalih)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Sakelar toggle on/off instan untuk preferensi notifikasi SMS, email, atau autodebet iuran.",
    source: "BPJS Design System",
    tags: ["Switch", "Toggle", "Sakelar", "Pengaturan"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-switch",
    htmlSample: `<label class="bpjs-switch-wrapper">
  <input type="checkbox" role="switch" class="bpjs-switch" checked aria-checked="true">
  <span class="bpjs-switch-label">Aktifkan Notifikasi Pengingat Iuran Bulanan</span>
</label>`,
    wcagNote: "Role='switch' dengan aria-checked='true/false'.",
  },
  {
    id: "bpjs-date-picker",
    name: "bpjs-date-picker",
    title: "Date Picker (Pemilih Tanggal)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Pemilih tanggal tunggal untuk tanggal lahir peserta, tanggal mulai aktif, atau tanggal pemeriksaan.",
    source: "BPJS Design System",
    tags: ["Date Picker", "Tanggal", "Kalender", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-date-picker",
    htmlSample: `<label for="bpjs-tgl-lahir" class="bpjs-label">Tanggal Lahir Peserta</label>
<input id="bpjs-tgl-lahir" type="date" class="bpjs-input" aria-required="true">`,
    wcagNote: "Format lokal ID dengan label eksplisit.",
  },
  {
    id: "bpjs-date-time-picker",
    name: "bpjs-date-time-picker",
    title: "Date Time Picker (Tanggal & Waktu)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Pemilih gabungan tanggal dan waktu tepat untuk jadwal antrean faskes atau jadwal rujukan IGD.",
    source: "BPJS Design System",
    tags: ["Date Time Picker", "Waktu", "Antrean", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-date-time-picker",
    htmlSample: `<label for="bpjs-antrean-waktu" class="bpjs-label">Waktu Rencana Pelayanan Medis</label>
<input id="bpjs-antrean-waktu" type="datetime-local" class="bpjs-input">`,
    wcagNote: "Mendukung pengetikan langsung maupun kalender bawaan browser.",
  },
  {
    id: "bpjs-date-picker-range",
    name: "bpjs-date-picker-range",
    title: "Date Picker Range (Rentang Tanggal)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Penyaring periode tanggal awal dan akhir untuk pencarian klaim bulanan atau laporan FKTP.",
    source: "BPJS Design System",
    tags: ["Date Range", "Rentang Tanggal", "Periode", "Laporan"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-date-picker-range",
    htmlSample: `<div class="bpjs-date-picker-range">
  <div>
    <label for="bpjs-periode-awal" class="bpjs-label">Periode Mulai</label>
    <input id="bpjs-periode-awal" type="date" class="bpjs-input">
  </div>
  <div>
    <label for="bpjs-periode-akhir" class="bpjs-label">Periode Selesai</label>
    <input id="bpjs-periode-akhir" type="date" class="bpjs-input">
  </div>
</div>`,
    wcagNote: "Kedua input memiliki label terpisah dan validasi tanggal akhir >= awal.",
  },
  {
    id: "bpjs-time-picker",
    name: "bpjs-time-picker",
    title: "Time Picker (Pemilih Jam)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Input pemilihan waktu jam dan menit untuk jam operasional faskes atau jam tindakan dokter.",
    source: "BPJS Design System",
    tags: ["Time Picker", "Jam", "Waktu", "Form"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-time-picker",
    htmlSample: `<label for="bpjs-jam-praktek" class="bpjs-label">Jam Pelayanan Dokter</label>
<input id="bpjs-jam-praktek" type="time" class="bpjs-input">`,
    wcagNote: "Mendukung format 24 jam Indonesia (WIB/WITA/WIT).",
  },
  {
    id: "bpjs-file-upload",
    name: "bpjs-file-upload",
    title: "File Upload (Unggah Berkas Dokumen)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Bidang unggah berkas surat rujukan, kwitansi klaim, atau berkas resume medis PDF/JPG.",
    source: "BPJS Design System",
    tags: ["File Upload", "Unggah", "Dokumen", "Klaim"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-file-upload",
    htmlSample: `<label for="bpjs-dok-rujukan" class="bpjs-label">Unggah Berkas Surat Rujukan (Format PDF/JPG, maks 5 MB)</label>
<input id="bpjs-dok-rujukan" type="file" class="bpjs-input" accept=".pdf,.jpg,.jpeg,.png">`,
    wcagNote: "Menyebutkan batas ukuran berkas dan format file yang diizinkan.",
  },
  {
    id: "bpjs-search-field",
    name: "bpjs-search-field",
    title: "Search Field (Kolom Pencarian)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Kolom pencarian dengan role='searchbox', ikon cari, dan tombol pembersih masukan.",
    source: "BPJS Design System",
    tags: ["Search", "Pencarian", "Filter", "NIK"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-search-field",
    htmlSample: `<label for="bpjs-search-peserta" class="bpjs-label">Cari Peserta JKN</label>
<input id="bpjs-search-peserta" type="search" class="bpjs-input" placeholder="Ketik NIK, Nama, atau No. Kartu BPJS...">`,
    wcagNote: "Type='search' mendukung tombol 'Esc' untuk membersihkan teks secara native.",
  },
  {
    id: "bpjs-form-layout",
    name: "bpjs-form-layout",
    title: "Form Layout (Tata Letak Formulir)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Kerangka tata letak formulir responsif berbasis CSS Grid yang menyesuaikan 1 kolom di HP dan 2 kolom di Desktop.",
    source: "BPJS Design System",
    tags: ["Form Layout", "Tata Letak", "CSS Grid", "Responsif"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-form-layout",
    htmlSample: `<form class="bpjs-form-layout bpjs-form-layout--two-col">
  <div class="bpjs-form-group">
    <label for="nama" class="bpjs-label">Nama Lengkap</label>
    <input id="nama" type="text" class="bpjs-input">
  </div>
  <div class="bpjs-form-group">
    <label for="email" class="bpjs-label">Email Terdaftar</label>
    <input id="email" type="email" class="bpjs-input">
  </div>
</form>`,
    wcagNote: "Urutan fokus logis mengikuti alur baris kolom.",
  },
  {
    id: "bpjs-validation-message",
    name: "bpjs-validation-message",
    title: "Validation Message (Pesan Validasi)",
    category: "Formulir (Forms)",
    categoryKey: "formulir",
    description: "Pesan galat atau sukses tepat di bawah bidang input dengan warna kontras dan aria-describedby.",
    source: "BPJS Design System",
    tags: ["Validation", "Pesan Galat", "Validasi", "Error"],
    prdSection: "PRD §3.2",
    bemClass: "bpjs-validation-message",
    htmlSample: `<input id="nik" type="text" class="bpjs-input" aria-invalid="true" aria-describedby="nik-err">
<p id="nik-err" class="bpjs-validation-message bpjs-validation-message--error">
  Nomor NIK harus tepat 16 digit angka sesuai KTP.
</p>`,
    wcagNote: "Dihubungkan ke input via aria-describedby, dibacakan saat fokus pembaca layar.",
  },

  // =========================================================================
  // KATEGORI 3: PENYAJIAN DATA (14 Komponen - PRD §3.3)
  // =========================================================================
  {
    id: "bpjs-table",
    name: "bpjs-table",
    title: "Table / Data Grid (Tabel Peserta)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Tabel data tabular responsif dengan caption, header kolom scope='col', baris hover, dan strip zebra.",
    source: "BPJS Design System",
    tags: ["Table", "Data Grid", "Tabel", "Peserta"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-table",
    htmlSample: `<table class="bpjs-table" aria-label="Tabel Data Peserta Aktif">
  <caption>Daftar Peserta Aktif BPJS Kesehatan</caption>
  <thead>
    <tr>
      <th scope="col">No. Kartu</th>
      <th scope="col">Nama Peserta</th>
      <th scope="col">Faskes Tingkat 1</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>0001234567890</td>
      <td>Budi Santoso</td>
      <td>Klinik Sehat Medika</td>
      <td><span class="bpjs-badge bpjs-badge--success">Aktif</span></td>
    </tr>
    <tr>
      <td>0009876543210</td>
      <td>Siti Rahmawati</td>
      <td>Puskesmas Gambir</td>
      <td><span class="bpjs-badge bpjs-badge--warning">Tertunda</span></td>
    </tr>
  </tbody>
</table>`,
    wcagNote: "Caption deskriptif, scope='col' pada TH, rasio kontras zebra baris.",
  },
  {
    id: "bpjs-card",
    name: "bpjs-card",
    title: "Card (Kontainer Kartu)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Kontainer konten dengan sudut 16px (radius-lg), bayangan lembut, dan judul korporat Deep Navy (#003366).",
    source: "BPJS Design System",
    tags: ["Card", "Kartu", "Kontainer", "Layout"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-card",
    htmlSample: `<article class="bpjs-card">
  <h3 class="bpjs-card__title">Informasi Kepesertaan JKN</h3>
  <p class="bpjs-card__body">Peserta terdaftar aktif pada Fasilitas Kesehatan Tingkat Pertama (FKTP) Wilayah Jakarta Pusat.</p>
</article>`,
    wcagNote: "Menggunakan tag semantik article, judul kartu menggunakan h3/h4.",
  },
  {
    id: "bpjs-list",
    name: "bpjs-list",
    title: "List (Daftar Entitas Berbaris)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Daftar entitas bertingkat untuk riwayat pembayaran, daftar anggota keluarga, atau daftar poli rujukan.",
    source: "BPJS Design System",
    tags: ["List", "Daftar", "Item", "Riwayat"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-list",
    htmlSample: `<ul class="bpjs-list" aria-label="Daftar Anggota Keluarga Terdaftar">
  <li class="bpjs-list__item">
    <strong>Budi Santoso</strong> — Kepala Keluarga (Peserta Utama)
  </li>
  <li class="bpjs-list__item">
    <strong>Siti Rahmawati</strong> — Istri (Tanggungan)
  </li>
  <li class="bpjs-list__item">
    <strong>Ahmad Santoso</strong> — Anak ke-1 (Tanggungan)
  </li>
</ul>`,
    wcagNote: "Tag <ul> berurutan semantik dengan pemisah garis kontras.",
  },
  {
    id: "bpjs-badge",
    name: "bpjs-badge",
    title: "Badge / Chip (Lencana Status)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Lencana status kepesertaan atau klaim: Aktif (Hijau), Tertunda (Kuning), Ditolak/Nonaktif (Merah), Info (Biru).",
    source: "BPJS Design System",
    tags: ["Badge", "Chip", "Status", "Lencana"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-badge",
    htmlSample: `<span class="bpjs-badge bpjs-badge--success">Aktif</span>
<span class="bpjs-badge bpjs-badge--warning">Menunggu Verifikasi</span>
<span class="bpjs-badge bpjs-badge--danger">Nonaktif</span>
<span class="bpjs-badge bpjs-badge--primary">PBI APBN</span>
<span class="bpjs-badge bpjs-badge--outline">Mandiri</span>`,
    wcagNote: "Teks huruf kapital, kontras warna teks terhadap latar badge >= 4.5:1.",
  },
  {
    id: "bpjs-avatar",
    name: "bpjs-avatar",
    title: "Avatar (Foto / Inisial Pengguna)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Representasi visual profil pengguna dengan inisial nama atau foto profil berbingkai bulat.",
    source: "BPJS Design System",
    tags: ["Avatar", "Profil", "Foto", "Inisial"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-avatar",
    htmlSample: `<div class="bpjs-avatar" aria-label="Profil Budi Santoso">
  <span class="bpjs-avatar__initials">BS</span>
</div>`,
    wcagNote: "Aria-label menyebutkan nama pengguna yang diwakili avatar.",
  },
  {
    id: "bpjs-tooltip",
    name: "bpjs-tooltip",
    title: "Tooltip (Keterangan Mengambang)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Keterangan informasi singkat yang muncul saat kursor diarahkan atau elemen mendapat fokus keyboard.",
    source: "BPJS Design System",
    tags: ["Tooltip", "Keterangan", "Fokus", "Bantuan"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-tooltip",
    htmlSample: `<span class="bpjs-tooltip-trigger" tabindex="0" aria-describedby="tip-fktp">
  FKTP (?)
  <span id="tip-fktp" role="tooltip" class="bpjs-tooltip">
    Fasilitas Kesehatan Tingkat Pertama (Klinik Pratama / Puskesmas)
  </span>
</span>`,
    wcagNote: "Role='tooltip', dihubungkan via aria-describedby, dapat diakses via keyboard Tab.",
  },
  {
    id: "bpjs-popover",
    name: "bpjs-popover",
    title: "Popover (Panel Informasi Kontekstual)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Panel konten mengambang interaktif yang dapat memuat teks penjelasan detail, tombol, atau tautan.",
    source: "BPJS Design System",
    tags: ["Popover", "Popup", "Informasi", "Panel"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-popover",
    htmlSample: `<div class="bpjs-popover" role="dialog" aria-label="Detail Ringkasan Iuran">
  <h4 class="bpjs-popover__title">Rincian Iuran Bulan Ini</h4>
  <p class="bpjs-popover__body">Iuran pokok: Rp 150.000 | Denda: Rp 0</p>
</div>`,
    wcagNote: "Role='dialog' dengan tombol tutup yang dapat dioperasikan via keyboard Esc.",
  },
  {
    id: "bpjs-accordion",
    name: "bpjs-accordion",
    title: "Accordion (Panel Lipat Buka-Tutup)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Panel lipat ekspansi untuk bagian FAQ, rincian syarat rujukan, atau rekapitulasi klaim per poli.",
    source: "BPJS Design System",
    tags: ["Accordion", "FAQ", "Lipat", "Buka Tutup"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-accordion",
    htmlSample: `<div class="bpjs-accordion">
  <button type="button" class="bpjs-accordion__trigger" aria-expanded="true">
    Bagaimana alur rujukan dari FKTP ke FKRTL?
  </button>
  <div class="bpjs-accordion__content">
    <p>Peserta memeriksakan diri ke FKTP terdaftar terlebih dahulu. Jika dokter menilai diperlukan penanganan lanjutan, surat rujukan elektronik akan diterbitkan secara otomatis.</p>
  </div>
</div>`,
    wcagNote: "Tombol pemicu menggunakan aria-expanded='true/false'.",
  },
  {
    id: "bpjs-timeline",
    name: "bpjs-timeline",
    title: "Timeline (Garis Waktu Riwayat)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Garis waktu berurutan vertikal untuk riwayat pelayanan kesehatan peserta atau status progres klaim faskes.",
    source: "BPJS Design System",
    tags: ["Timeline", "Garis Waktu", "Riwayat", "Progres"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-timeline",
    htmlSample: `<ol class="bpjs-timeline" aria-label="Riwayat Penanganan Klaim">
  <li class="bpjs-timeline__item bpjs-timeline__item--done">
    <strong>01 Okt 2026:</strong> Berkas klaim diterima Kantor Cabang
  </li>
  <li class="bpjs-timeline__item bpjs-timeline__item--done">
    <strong>03 Okt 2026:</strong> Verifikasi administrasi medis lolos
  </li>
  <li class="bpjs-timeline__item bpjs-timeline__item--active">
    <strong>07 Okt 2026:</strong> Proses pencairan dana ke Faskes
  </li>
</ol>`,
    wcagNote: "Elemen berurutan <ol> dengan status kemajuan eksplisit.",
  },
  {
    id: "bpjs-empty-state",
    name: "bpjs-empty-state",
    title: "Empty State (Status Data Kosong)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Tampilan ilustratif informatif ketika tidak ada data klaim atau pencarian tidak membuahkan hasil.",
    source: "BPJS Design System",
    tags: ["Empty State", "Data Kosong", "Nol Hasil"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-empty-state",
    htmlSample: `<div class="bpjs-empty-state" role="status">
  <div class="bpjs-empty-state__icon">📋</div>
  <h3 class="bpjs-empty-state__title">Belum Ada Riwayat Klaim</h3>
  <p class="bpjs-empty-state__desc">Peserta belum pernah mengajukan klaim pelayanan kesehatan pada periode ini.</p>
</div>`,
    wcagNote: "Role='status' memberitahukan pembaca layar bahwa hasil data kosong.",
  },
  {
    id: "bpjs-skeleton",
    name: "bpjs-skeleton",
    title: "Skeleton Loader (Placeholder Animasi)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Placeholder animasi pemuatan berbentuk blok teks atau kartu saat data asinkron sedang diunduh.",
    source: "BPJS Design System",
    tags: ["Skeleton", "Loader", "Loading", "Placeholder"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-skeleton",
    htmlSample: `<div class="bpjs-skeleton bpjs-skeleton--title" aria-hidden="true"></div>
<div class="bpjs-skeleton bpjs-skeleton--text" aria-hidden="true"></div>
<div class="bpjs-skeleton bpjs-skeleton--text" style="width:60%;" aria-hidden="true"></div>`,
    wcagNote: "Aria-hidden='true' agar animasi loading tidak dibacakan berulang kali.",
  },
  {
    id: "bpjs-progress-bar",
    name: "bpjs-progress-bar",
    title: "Progress Bar (Bilah Kemajuan)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Bilah indikator persentase penyelesaian verifikasi berkas atau kuota antrean faskes.",
    source: "BPJS Design System",
    tags: ["Progress Bar", "Kemajuan", "Persentase", "Progres"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-progress-bar",
    htmlSample: `<div class="bpjs-progress-bar-wrapper">
  <label for="kuota" class="bpjs-label">Keterisian Kuota Antrean Poli Gigi (75%)</label>
  <div class="bpjs-progress-bar" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
    <div class="bpjs-progress-bar__fill" style="width: 75%;"></div>
  </div>
</div>`,
    wcagNote: "Role='progressbar' dengan aria-valuenow, aria-valuemin, aria-valuemax.",
  },
  {
    id: "bpjs-spinner",
    name: "bpjs-spinner",
    title: "Spinner (Indikator Pemuatan Putar)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Indikator visual lingkaran berputar untuk tombol aksi atau pemuatan halaman cepat.",
    source: "BPJS Design System",
    tags: ["Spinner", "Loading", "Indikator Putar"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-spinner",
    htmlSample: `<div class="bpjs-spinner" role="status" aria-label="Memproses permohonan...">
  <span class="bpjs-sr-only">Sedang memproses data...</span>
</div>`,
    wcagNote: "Menyertakan teks alternatif .bpjs-sr-only untuk pembaca layar.",
  },
  {
    id: "bpjs-stat-card",
    name: "bpjs-stat-card",
    title: "Statistic Card (Kartu Metrik KPI)",
    category: "Penyajian Data",
    categoryKey: "data",
    description: "Kartu ringkasan angka statistik kunci untuk Dashboard Eksekutif JKN (Peserta Aktif, Klaim, Faskes).",
    source: "BPJS Design System",
    tags: ["Stat Card", "KPI", "Metrik", "Dashboard"],
    prdSection: "PRD §3.3",
    bemClass: "bpjs-stat-card",
    htmlSample: `<article class="bpjs-stat-card" aria-label="Metrik Peserta Aktif">
  <span class="bpjs-stat-card__label">Total Peserta JKN Aktif</span>
  <div class="bpjs-stat-card__value">234.567</div>
  <p class="bpjs-stat-card__desc">Naik 3,2% dari bulan sebelumnya</p>
</article>`,
    wcagNote: "Angka berukuran 2.25rem dengan rasio kontras 14:1 terhadap latar putih.",
  },

  // =========================================================================
  // KATEGORI 4: UMPAN BALIK (FEEDBACK) (5 Komponen - PRD §3.4)
  // =========================================================================
  {
    id: "bpjs-alert",
    name: "bpjs-alert",
    title: "Alert (Peringatan & Umpan Balik)",
    category: "Umpan Balik (Feedback)",
    categoryKey: "feedback",
    description: "Pesan umpan balik dengan strip aksen kiri tebal 4px: Sukses (Hijau), Info (Biru), Peringatan (Kuning), Bahaya (Merah).",
    source: "BPJS Design System",
    tags: ["Alert", "Peringatan", "Sukses", "Bahaya", "Umpan Balik"],
    prdSection: "PRD §3.4",
    bemClass: "bpjs-alert",
    htmlSample: `<div class="bpjs-alert" role="alert">
  <strong>Sukses:</strong> Berkas pengajuan klaim JKN berhasil dikirim dan diverifikasi.
</div>
<div class="bpjs-alert bpjs-alert--warning" role="alert">
  <strong>Perhatian:</strong> Masa berlaku rujukan faskes tersisa 3 hari kalender.
</div>
<div class="bpjs-alert bpjs-alert--danger" role="alert">
  <strong>Kesalahan:</strong> Nomor Kartu BPJS tidak aktif atau menunggak iuran.
</div>`,
    wcagNote: "Role='alert' dan aria-live='polite' dibacakan langsung oleh screen reader.",
  },
  {
    id: "bpjs-toast",
    name: "bpjs-toast",
    title: "Toast (Notifikasi Mengambang)",
    category: "Umpan Balik (Feedback)",
    categoryKey: "feedback",
    description: "Pemberitahuan mengambang ringan di sudut kanan bawah yang menghilang secara otomatis setelah beberapa detik.",
    source: "BPJS Design System",
    tags: ["Toast", "Notifikasi", "Mengambang", "Feedback"],
    prdSection: "PRD §3.4",
    bemClass: "bpjs-toast",
    htmlSample: `<div class="bpjs-toast" role="status" aria-live="polite">
  <span>✓ Data kepesertaan berhasil diperbarui</span>
</div>`,
    wcagNote: "Role='status' dengan aria-live='polite'.",
  },
  {
    id: "bpjs-modal",
    name: "bpjs-modal",
    title: "Modal / Dialog (Kotak Konfirmasi Kritis)",
    category: "Umpan Balik (Feedback)",
    categoryKey: "feedback",
    description: "Jendela dialog penghenti alur untuk aksi kritis (konfirmasi hapus berkas, persetujuan klaim final) dengan focus trap.",
    source: "BPJS Design System",
    tags: ["Modal", "Dialog", "Konfirmasi", "Popup"],
    prdSection: "PRD §3.4",
    bemClass: "bpjs-modal",
    htmlSample: `<div class="bpjs-modal" role="dialog" aria-modal="true" aria-labelledby="modal-jkn-title">
  <div class="bpjs-card" style="max-width: 440px;">
    <h3 id="modal-jkn-title" class="bpjs-card__title">Konfirmasi Pengiriman Klaim</h3>
    <p class="bpjs-card__body">Apakah Anda yakin seluruh berkas resume medis telah diverifikasi secara benar?</p>
    <div style="display: flex; gap: 0.75rem; margin-top: 1.5rem; justify-content: flex-end;">
      <button type="button" class="bpjs-button bpjs-button--outline">Batal</button>
      <button type="button" class="bpjs-button">Ya, Kirim Klaim</button>
    </div>
  </div>
</div>`,
    wcagNote: "Aria-modal='true', aria-labelledby merujuk ke judul modal, tombol Escape menutup modal.",
  },
  {
    id: "bpjs-drawer",
    name: "bpjs-drawer",
    title: "Drawer (Panel Samping Geser)",
    category: "Umpan Balik (Feedback)",
    categoryKey: "feedback",
    description: "Panel lembar geser dari sisi kanan layar untuk menyajikan filter lanjutan atau rincian cepat dokumen.",
    source: "BPJS Design System",
    tags: ["Drawer", "Panel Geser", "Sidebar Filter"],
    prdSection: "PRD §3.4",
    bemClass: "bpjs-drawer",
    htmlSample: `<aside class="bpjs-drawer" role="dialog" aria-label="Penyaring Data Tingkat Lanjut">
  <header class="bpjs-drawer__header">
    <h3 class="bpjs-card__title">Filter Lanjutan Peserta</h3>
  </header>
  <div class="bpjs-drawer__body">
    <label for="faskes-tipe" class="bpjs-label">Tipe Faskes</label>
    <select id="faskes-tipe" class="bpjs-select">
      <option value="semua">Semua Tipe</option>
      <option value="puskesmas">Puskesmas</option>
      <option value="klinik">Klinik Swasta</option>
    </select>
  </div>
</aside>`,
    wcagNote: "Role='dialog' dengan tombol tutup eksplisit dan fokus terkunci di panel saat terbuka.",
  },
  {
    id: "bpjs-banner",
    name: "bpjs-banner",
    title: "Banner (Spanduk Pengumuman Sistem)",
    category: "Umpan Balik (Feedback)",
    categoryKey: "feedback",
    description: "Spanduk pengumuman pemeliharaan sistem skala nasional atau informasi krusial di bagian teratas aplikasi.",
    source: "BPJS Design System",
    tags: ["Banner", "Spanduk", "Pengumuman", "Pemeliharaan"],
    prdSection: "PRD §3.4",
    bemClass: "bpjs-banner",
    htmlSample: `<aside class="bpjs-banner" role="complementary" aria-label="Pengumuman Sistem">
  <div class="bpjs-banner__content">
    <strong>Pemberitahuan Sistem:</strong> Layanan bridging antrean BPJS akan menjalani pemeliharaan berkala pada Sabtu pukul 23:00 - 02:00 WIB.
  </div>
</aside>`,
    wcagNote: "Role='complementary' dengan latar kontras emas/amber peringatan.",
  },
];
