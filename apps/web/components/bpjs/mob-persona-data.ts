// =============================================================================
// DATA & TYPES FOR MOBPERSONA + MJKN PERSONALISASI (BPJS KESEHATAN)
// =============================================================================

export type MjknScenarioId = 1 | 2 | 3 | 4 | 5 | 6;

export type MjknHomeBannerType =
  | "umum"
  | "rujukanAktif"
  | "antreanAktif"
  | "tunggakanIuran"
  | "jadwalKunjungan";

export type MjknContrastMode = "light" | "high-contrast" | "dark";

export interface MjknScenarioMeta {
  id: MjknScenarioId;
  shortLabel: string;
  title: string;
  flowSummary: string;
  bannerType: MjknHomeBannerType;
  startScreen: "onboarding" | "welcome" | "home";
  openMenuSheetOnHome?: boolean;
}

export const MJKN_SCENARIOS: MjknScenarioMeta[] = [
  {
    id: 1,
    shortLabel: "Skenario 1",
    title: "Onboarding & Masuk Akun",
    flowSummary: "Onboarding 4 slide → Welcome → Login (NIK & Captcha) → Beranda",
    bannerType: "umum",
    startScreen: "onboarding",
  },
  {
    id: 2,
    shortLabel: "Skenario 2",
    title: "Atur Menu Pilihan (3–6)",
    flowSummary: "Beranda → Atur Menu Pilihan (min 3, maks 6) → Simpan → Snackbar sukses",
    bannerType: "umum",
    startScreen: "home",
    openMenuSheetOnHome: true,
  },
  {
    id: 3,
    shortLabel: "Skenario 3",
    title: "Rujukan Aktif → Buat Antrean",
    flowSummary: "Beranda (Banner Rujukan) → Rujukan Aktif → Buat Antrean 1/2 & 2/2 → Loading → Tiket",
    bannerType: "rujukanAktif",
    startScreen: "home",
  },
  {
    id: 4,
    shortLabel: "Skenario 4",
    title: "Antrean Aktif Multi-Peserta",
    flowSummary: "Beranda (Banner Antrean) → Sheet Pilih Antrean Keluarga → Tiket Antrean",
    bannerType: "antreanAktif",
    startScreen: "home",
  },
  {
    id: 5,
    shortLabel: "Skenario 5",
    title: "Tunggakan & Info Iuran",
    flowSummary: "Beranda (Banner Tunggakan) → Info Iuran (Kartu Peserta Menunggak/Lunas)",
    bannerType: "tunggakanIuran",
    startScreen: "home",
  },
  {
    id: 6,
    shortLabel: "Skenario 6",
    title: "Pengingat Jadwal Kunjungan",
    flowSummary: "Beranda (Banner Jadwal) → Sheet Pengingat Kunjungan → Tiket Antrean",
    bannerType: "jadwalKunjungan",
    startScreen: "home",
  },
];

export interface MjknPersonaSimData {
  shortName: string;
  fullName: string;
  cardNumber: string;
  nik: string;
  fktpName: string;
  fkrtlName: string;
  poliName: string;
  doctorName: string;
  practiceHours: string;
  visitDate: string;
  referralValidUntil: string;
  referralNumber: string;
  bookingCode: string;
  queueNumber: string;
  servingNumber: string;
  remainingQueue: string;
  waitEstimate: string;
  points: string;
  calories: string;
  steps: string;
  heartRate: string;
  defaultScenario: MjknScenarioId;
  defaultLargeFont: boolean;
  defaultContrast: MjknContrastMode;
  familyQueues: { name: string; detail: string; queueNumber: string }[];
  invoices: { name: string; amount: string; overdue: boolean; period: string }[];
}

export interface MobPersona {
  id: string;
  name: string;
  role: string;
  category: "lansia" | "urban" | "klinis" | "mandiri";
  categoryLabel: string;
  age: number;
  location: string;
  occupation: string;
  membershipType: string;
  healthProfile: string;
  quote: string;
  avatarColor: string;
  initials: string;
  device: {
    model: string;
    os: string;
    screenSize: string;
    connectivity: string;
    fontScale: string;
    usagePosture: string;
  };
  empathy: {
    says: string;
    thinks: string;
    does: string;
    feels: string;
  };
  painPoints: string[];
  gainPoints: string[];
  designRequirements: string[];
  sim: MjknPersonaSimData;
}

export const MOB_PERSONAS: MobPersona[] = [
  {
    id: "slamet",
    name: "Pak Slamet Raharjo",
    role: "Pasien Kronis Lansia (High Accessibility)",
    category: "lansia",
    categoryLabel: "Lansia & Aksesibilitas Tinggi",
    age: 62,
    location: "Sleman, D.I. Yogyakarta (Sub-urban)",
    occupation: "Pensiunan PNS Guru",
    membershipType: "Bukan Pekerja (BP) — Penerima Pensiun (Standar KRIS / Kelas 1)",
    healthProfile: "Hipertensi & Diabetes Melitus Tipe 2 (Peserta Aktif Prolanis & PRB di FKTP)",
    quote:
      "Saya sering bingung kalau tulisannya terlalu kecil dan tombolnya mepet-mepet. Saya takut salah pencet nomor antrean.",
    avatarColor: "from-amber-600 to-amber-800",
    initials: "SR",
    device: {
      model: "Samsung Galaxy A14",
      os: "Android 13 (One UI Core)",
      screenSize: '6.6" FHD+ (392 x 872 px)',
      connectivity: "3G / 4G Terbatas di FKTP Puskesmas",
      fontScale: "Extra Large (+130% System Font)",
      usagePosture: "Dua Tangan dengan Kacamata Baca (+2.50)",
    },
    empathy: {
      says: "Saya butuh tahu kapan nomor Antrean Online saya dipanggil tanpa harus berdiri lama di depan loket FKTP.",
      thinks:
        "Apakah surat Rujukan Berjenjang FKTP saya masih berlaku sampai akhir bulan ini? Jangan sampai ditolak rumah sakit (FKRTL).",
      does: "Membawa fotokopi KIS fisik, datang 1 jam sebelum poli buka, dan meminta bantuan petugas sekuriti faskes.",
      feels:
        "Cemas jika nomor antrean terlewat saat ke toilet, namun sangat bersyukur saat dokter memeriksa dengan ramah.",
    },
    painPoints: [
      "Label form dan teks antrean berukuran kecil (< 14px) sulit dibaca tanpa zoom.",
      "Target sentuh tombol navigasi yang berdekatan rentan salah ketuk (fat-finger problem).",
      "Sesi login otomatis keluar (timeout) terlalu cepat saat membaca syarat rujukan berjenjang.",
    ],
    gainPoints: [
      "Ukuran font dinamis (Dynamic Type) membesar otomatis sesuai preferensi sistem ponsel.",
      "Notifikasi suara dan haptic saat antrean tersisa 3 orang lagi.",
      "Fitur akses cepat khusus Lansia, Prolanis, dan Program Rujuk Balik (PRB) langsung di halaman Beranda.",
    ],
    designRequirements: [
      "Target sentuh tombol minimal 56 x 56 dp (melebihi standar WCAG 48x48dp).",
      "Rasio kontras teks minimal 7.0:1 (WCAG AAA) pada semua informasi rujukan dan SEP kritis.",
      "Gunakan kombinasi Ikon + Label Teks eksplisit (hindari ikon tanpa teks).",
    ],
    sim: {
      shortName: "Pak Slamet",
      fullName: "Slamet Raharjo (Anda)",
      cardNumber: "0001428910032",
      nik: "3404071204640001",
      fktpName: "Puskesmas Depok II Sleman",
      fkrtlName: "RSUP Dr. Sardjito",
      poliName: "Poli Penyakit Dalam (PRB)",
      doctorName: "dr. Andi Wijaya, Sp.PD",
      practiceHours: "08.00 - 12.00 WIB",
      visitDate: "26 November 2026",
      referralValidUntil: "30 Desember 2026",
      referralNumber: "090101000825P000001",
      bookingCode: "17544787231",
      queueNumber: "A-23",
      servingNumber: "A-21",
      remainingQueue: "2",
      waitEstimate: "00 Jam 25 Mnt",
      points: "4.820",
      calories: "340",
      steps: "3.240",
      heartRate: "76",
      defaultScenario: 3,
      defaultLargeFont: false,
      defaultContrast: "high-contrast",
      familyQueues: [
        { name: "Slamet Raharjo (Anda)", detail: "RSUP Dr. Sardjito • Rujukan FKRTL", queueNumber: "A-23" },
        { name: "Suhartini (Istri)", detail: "Puskesmas Depok II • Poli Umum", queueNumber: "B-08" },
      ],
      invoices: [
        { name: "Slamet Raharjo (Anda)", amount: "Rp 0", overdue: false, period: "Potongan Pensiun" },
        { name: "Suhartini (Istri)", amount: "Rp 0", overdue: false, period: "Potongan Pensiun" },
      ],
    },
  },
  {
    id: "rina",
    name: "Rina Wulandari",
    role: "Ibu Muda & Pekerja Urban (Mobile-First)",
    category: "urban",
    categoryLabel: "Pekerja Urban & Mobile-First",
    age: 28,
    location: "Jakarta Selatan (Metropolitan)",
    occupation: "Senior Product Designer di Startup FinTech",
    membershipType: "Pekerja Penerima Upah (PPU) Swasta (Standar KRIS / Kelas 1)",
    healthProfile: "Sehat, Ibu 1 Balita (Rutin Imunisasi & Pemantauan Tumbuh Kembang di FKTP)",
    quote:
      "Saya butuh daftar Antrean Online FKTP untuk imunisasi anak dalam kurang dari 2 menit sebelum rapat kantor dimulai.",
    avatarColor: "from-emerald-600 to-teal-800",
    initials: "RW",
    device: {
      model: "Apple iPhone 14 Pro",
      os: "iOS 17.4",
      screenSize: '6.1" OLED (393 x 852 px, Dynamic Island)',
      connectivity: "5G High Speed / Wi-Fi Kantor",
      fontScale: "Default 100% (Plus Jakarta Sans)",
      usagePosture: "Satu Tangan (One-Handed Thumb Reachability)",
    },
    empathy: {
      says: "Kenapa harus antre dari subuh di FKTP kalau tiket Antrean Online bisa diambil dari rumah?",
      thinks: "Jangan sampai server Antrean Online lambat di jam 07.00 pagi saat kuota poli FKTP dibuka.",
      does: "Ambil tiket Antrean Online jam 07.01 WIB, isi Skrining Riwayat Kesehatan (SRK), lalu cek jadwal dokter anak.",
      feels: "Sangat tidak sabar dengan loading lambat, namun antusias jika aplikasi terasa modern dan seamless.",
    },
    painPoints: [
      "Tombol aksi penting diletakkan di sudut kiri atas layar yang sulit dijangkau satu tangan (Thumb Stretch).",
      "Formulir mutasi data anggota keluarga (bayi baru lahir) yang berbelit dan meminta unggah berkas PDF besar di ponsel.",
      "Status antrean tidak real-time sehingga harus manual swipe-to-refresh berkali-kali.",
    ],
    gainPoints: [
      "Bottom Sheet Navigation yang menempatkan tombol konfirmasi di zona jangkauan jempol bawah.",
      "Integrasi Kartu Indonesia Sehat (KIS) Digital yang cepat dibuka dari tombol tengah navigasi bawah.",
      "Notifikasi pengingat dan status sisa antrean secara real-time di Beranda.",
    ],
    designRequirements: [
      "Terapkan Thumb Zone Ergonomics: Area interaksi primer berada di 40% bagian bawah layar.",
      "Alur formulir bertahap (multi-step wizard 1 dari 2, 2 dari 2) yang ringkas dan jelas.",
      "Personalisasi Menu Pilihan (3–6 layanan favorit) agar akses fitur harian lebih cepat.",
    ],
    sim: {
      shortName: "Rina",
      fullName: "Rina Wulandari (Anda)",
      cardNumber: "0002087451904",
      nik: "3174095807980004",
      fktpName: "Klinik Pratama Kemang Sehat",
      fkrtlName: "RS Fatmawati",
      poliName: "Poli Anak & Imunisasi",
      doctorName: "dr. Nadia Kusuma, Sp.A",
      practiceHours: "09.00 - 13.00 WIB",
      visitDate: "26 November 2026",
      referralValidUntil: "15 Desember 2026",
      referralNumber: "090101000825P000118",
      bookingCode: "17544790814",
      queueNumber: "C-07",
      servingNumber: "C-05",
      remainingQueue: "2",
      waitEstimate: "00 Jam 20 Mnt",
      points: "9.999",
      calories: "480",
      steps: "6.420",
      heartRate: "72",
      defaultScenario: 4,
      defaultLargeFont: false,
      defaultContrast: "light",
      familyQueues: [
        { name: "Alvaro Pratama (Anak)", detail: "Klinik Kemang Sehat • Poli Imunisasi", queueNumber: "C-07" },
        { name: "Rina Wulandari (Anda)", detail: "RS Fatmawati • Poli Umum", queueNumber: "A-14" },
      ],
      invoices: [
        { name: "Rina Wulandari (Anda)", amount: "Rp 0", overdue: false, period: "Ditanggung PPU" },
        { name: "Alvaro Pratama (Anak)", amount: "Rp 0", overdue: false, period: "Ditanggung PPU" },
      ],
    },
  },
  {
    id: "farhan",
    name: "dr. Farhan Malik",
    role: "Dokter FKTP Companion (Clinical Operator)",
    category: "klinis",
    categoryLabel: "Operator Klinis FKTP",
    age: 34,
    location: "Bandung, Jawa Barat (Urban)",
    occupation: "Dokter Umum di Klinik Pratama Rawat Inap (FKTP)",
    membershipType: "Tenaga Medis Mitra FKTP BPJS Kesehatan",
    healthProfile: "Sehat, Jam Kerja Shift Panjang & Mobilitas Tinggi",
    quote:
      "Saya butuh melihat riwayat pelayanan I-Care JKN, obat PRB, dan jadwal kunjungan pasien dalam hitungan detik di sela memeriksa antrean.",
    avatarColor: "from-blue-600 to-indigo-900",
    initials: "FM",
    device: {
      model: "Apple iPad Mini 6 / Samsung Galaxy S23",
      os: "iPadOS 17 / Android 14",
      screenSize: '8.3" / 6.1" (Resolusi Tinggi)',
      connectivity: "Wi-Fi Terdedikasi Klinik / Bridging SIMKLINIK",
      fontScale: "Normal Compact 100%",
      usagePosture: "Satu Tangan Memegang Device, Satu Tangan Menginput Data Pasien",
    },
    empathy: {
      says: "Bridging System antara aplikasi klinik dan layanan P-Care BPJS Kesehatan harus instan, tidak boleh ada jeda verifikasi.",
      thinks:
        "Pasien ini sudah ambil obat kronis PRB apa saja di faskes sebelumnya? Riwayat pelayanan di I-Care JKN harus transparan.",
      does: "Memindai QR KIS Digital pasien, memvalidasi Status Kepesertaan & rujukan di P-Care, serta menginput kode diagnosis ICD-10.",
      feels:
        "Fokus tinggi, cepat lelah mata jika tampilan terlalu silau, butuh antarmuka yang bersih dan informatif.",
    },
    painPoints: [
      "Antarmuka yang terlalu banyak animasi lambat memperlambat alur pemeriksaan RJTP/RITP di poli.",
      "Kegagalan bridging koneksi P-Care & Antrean Online FKTP tanpa pesan kesalahan yang jelas.",
      "Layar terlalu silau saat shift malam apabila tidak tersedia mode gelap yang nyaman.",
    ],
    gainPoints: [
      "Pemindai QR KIS Digital/NIK kamera instan dengan respons < 500ms.",
      "Indikator status antrean dan jadwal kunjungan yang ringkas dan dapat disegarkan cepat.",
      "Mode gelap berkontras tinggi yang mengurangi kelelahan mata operator medis.",
    ],
    designRequirements: [
      "Sediakan tata letak terstruktur tanpa bayangan berlebih (flat border tipis 0,5–0,65px).",
      "Pilihan tema gelap (Dark Mode) berkontras tinggi untuk mengurangi kelelahan mata.",
      "Umpan balik aksi instan melalui snackbar konfirmasi dan indikator status berwarna jelas.",
    ],
    sim: {
      shortName: "dr. Farhan",
      fullName: "dr. Farhan Malik (Anda)",
      cardNumber: "0001889023411",
      nik: "3273110903920003",
      fktpName: "Klinik Pratama Dago Medika",
      fkrtlName: "RSUP Dr. Hasan Sadikin",
      poliName: "Poli Penyakit Dalam",
      doctorName: "dr. Hendra Gunawan, Sp.PD",
      practiceHours: "08.00 - 12.00 WIB",
      visitDate: "26 November 2026",
      referralValidUntil: "20 Desember 2026",
      referralNumber: "090101000825P000412",
      bookingCode: "17544812099",
      queueNumber: "A-11",
      servingNumber: "A-09",
      remainingQueue: "2",
      waitEstimate: "00 Jam 15 Mnt",
      points: "7.450",
      calories: "520",
      steps: "5.890",
      heartRate: "78",
      defaultScenario: 6,
      defaultLargeFont: false,
      defaultContrast: "dark",
      familyQueues: [
        { name: "dr. Farhan Malik (Anda)", detail: "RSUP Dr. Hasan Sadikin • Jadwal Kontrol", queueNumber: "A-11" },
        { name: "Aulia Malik (Istri)", detail: "Klinik Dago Medika • Poli Gigi", queueNumber: "G-04" },
      ],
      invoices: [
        { name: "dr. Farhan Malik (Anda)", amount: "Rp 0", overdue: false, period: "Lunas Nov 2026" },
        { name: "Aulia Malik (Istri)", amount: "Rp 0", overdue: false, period: "Lunas Nov 2026" },
      ],
    },
  },
  {
    id: "budi",
    name: "Budi Santoso",
    role: "Peserta PBPU / Mandiri (Financial & Status Minded)",
    category: "mandiri",
    categoryLabel: "Peserta PBPU (Mandiri)",
    age: 45,
    location: "Surabaya, Jawa Timur",
    occupation: "Pedagang Toko Kelontong / Wiraswasta",
    membershipType: "Pekerja Bukan Penerima Upah (PBPU) — Standar KRIS / Kelas 3 (4 Anggota Keluarga)",
    healthProfile: "Sehat, Mengutamakan Jaminan Kesehatan Preventif untuk Keluarga",
    quote:
      "Saya mau kepastian KIS sekeluarga selalu aktif tanpa tunggakan iuran, dan paham bedanya tunggakan bulanan dengan denda pelayanan rawat inap.",
    avatarColor: "from-cyan-700 to-blue-800",
    initials: "BS",
    device: {
      model: "Xiaomi Redmi Note 12",
      os: "MIUI 14 (Android 12)",
      screenSize: '6.67" AMOLED (393 x 873 px)',
      connectivity: "4G Hemat Kuota",
      fontScale: "Default 100%",
      usagePosture: "Satu Tangan di sela melayani pembeli",
    },
    empathy: {
      says: "Berapa total Iuran Jaminan Kesehatan untuk 4 anggota keluarga saya sebelum jatuh tempo tanggal 10 bulan ini?",
      thinks:
        "Kalau lewat tanggal 10 apakah status langsung nonaktif sementara? Bagaimana cara ikut Program REHAB jika ada tunggakan?",
      does: "Mengecek Status Kepesertaan tiap awal bulan, membayar iuran via Virtual Account (VA)/autodebet, dan mengunduh bukti bayar.",
      feels:
        "Khawatir status nonaktif sementara saat kondisi darurat, sangat lega jika ada penanda jelas status lunas/aktif.",
    },
    painPoints: [
      "Informasi tagihan iuran dan simulasi Program REHAB tersembunyi di sub-menu tingkat 3 yang sulit dicari.",
      "Bahasa regulasi yang rumit dan sering membuat peserta salah paham antara Tunggakan Iuran bulanan vs Denda Pelayanan (RITL 45 hari).",
      "Ukuran unduhan aset aplikasi terlalu berat yang menghabiskan kuota internet prabayar.",
    ],
    gainPoints: [
      "Banner peringatan tunggakan langsung di Beranda atas dengan aksi satu ketuk ke Info Iuran.",
      "Rincian iuran per anggota keluarga (Menunggak / Lunas) yang transparan dan mudah dipahami.",
      "Tampilan ringan berbasis komponen flat yang cepat dimuat di jaringan 4G hemat kuota.",
    ],
    designRequirements: [
      "Banner kontekstual (Information Pad) menampilkan status tunggakan secara proaktif di Beranda.",
      "Chip status kontras tinggi (Menunggak merah / Lunas hijau) untuk setiap peserta keluarga.",
      "Gunakan mikro-kopi ramah orang awam sesuai Panduan UX Writing BPJS Kesehatan.",
    ],
    sim: {
      shortName: "Budi",
      fullName: "Budiarto Ramdhani (Anda)",
      cardNumber: "0001928374650",
      nik: "3578041505810002",
      fktpName: "Puskesmas Gubeng Surabaya",
      fkrtlName: "RSUD Dr. Soetomo",
      poliName: "Poli Penyakit Dalam",
      doctorName: "dr. Andi Wijaya, Sp.PD",
      practiceHours: "08.00 - 12.00 WIB",
      visitDate: "26 November 2026",
      referralValidUntil: "30 Desember 2026",
      referralNumber: "090101000825P000001",
      bookingCode: "17544787231",
      queueNumber: "A-23",
      servingNumber: "A-21",
      remainingQueue: "2",
      waitEstimate: "02 Jam 45 Mnt",
      points: "9.999",
      calories: "480",
      steps: "4.160",
      heartRate: "80",
      defaultScenario: 5,
      defaultLargeFont: false,
      defaultContrast: "light",
      familyQueues: [
        { name: "Budiarto Ramdhani (Anda)", detail: "RSUD Dr. Soetomo • Rujukan FKRTL", queueNumber: "A-23" },
        { name: "Siti Ramdhani", detail: "RSUD Dr. Soetomo • Rujukan FKRTL", queueNumber: "A-24" },
      ],
      invoices: [
        { name: "Budiarto Ramdhani (Anda)", amount: "Rp 42.000", overdue: true, period: "Tunggakan 1 Bulan" },
        { name: "Siti Ramdhani (Istri)", amount: "Rp 42.000", overdue: true, period: "Tunggakan 1 Bulan" },
        { name: "Dina Ramdhani (Anak)", amount: "Rp 0", overdue: false, period: "Lunas Nov 2026" },
      ],
    },
  },
];

export const OPEN_UX_PILLARS = [
  {
    num: "01",
    folder: "01-thumbnail-track",
    name: "Cover & Version Tracking",
    desc: "Standarisasi cover dokumen Figma, status sprint, changelog, dan target rilis versi aplikasi mobile BPJS.",
    deliverable: "Cover template, tag status rilis (v2.0 Personalisasi), identitas pemilik modul.",
  },
  {
    num: "02",
    folder: "02-feature-list",
    name: "Feature List & Scoping",
    desc: "Matriks prioritas fitur mobile (P0 Wajib, P1 Penting, P2 Nice-to-have) untuk Mobile JKN Personalisasi (Skenario 1–6).",
    deliverable: "Tabel cakupan modul mobile, dependensi API bridging, estimasi bobot UX.",
  },
  {
    num: "03",
    folder: "03-branding",
    name: "Branding & Mobile Tokens",
    desc: "Token warna BPJS Design System 1.1 (#0E64DF, #009736, #367EE4 → #2BC161) dan tipografi Plus Jakarta Sans (16/24, 14/20, 12/18).",
    deliverable: "Color tokens, typography scale mobile, radius (10/12/14/16/999), dan stroke tipis (0.5/0.65).",
  },
  {
    num: "04",
    folder: "04-design-system",
    name: "Mobile Design System (Atomic)",
    desc: "Hierarki Atom, Molekul, Organisme (AppPillButton, InfoPadCard, QuickAccessService, QueueTicketCard, AppBottomMenu, BottomSheet).",
    deliverable: "26+ komponen Atomic Design Flutter & Web dengan target sentuh minimum 48x48dp.",
  },
  {
    num: "05",
    folder: "05-iconography",
    name: "Mobile Iconography",
    desc: "Ikon layanan konsisten 24dp/40dp dengan badge status (Baru) untuk menu pilihan dan navigasi bawah.",
    deliverable: "Pustaka ikon layanan JKN (Antrean Faskes, Riwayat Pelayanan, Info Iuran, Ubah Data, Cari Faskes, Telehealth).",
  },
  {
    num: "06",
    folder: "06-user-empathy-mapping",
    name: "User Empathy Mapping",
    desc: "Pemetaan visual empat kuadran (Says, Thinks, Does, Feels) serta Pains & Gains dari peserta BPJS di faskes.",
    deliverable: "Matriks empati peserta lansia, pekerja urban, operator medis, dan peserta mandiri.",
  },
  {
    num: "07",
    folder: "07-user-personas",
    name: "MobPersona Archetypes",
    desc: "Profil persona berbasis riset lapangan nyata yang mewakili keragaman demografi dan literasi teknologi peserta JKN.",
    deliverable: "4 arketipe MobPersona terperinci yang terhubung langsung ke Skenario 1–6 MJKN Personalisasi.",
  },
  {
    num: "08",
    folder: "08-user-flow-diagram",
    name: "Mobile User Flow Diagrams",
    desc: "Alur perjalanan pengguna (User Journey) untuk 6 skenario personalisasi mulai dari Onboarding hingga Tiket Antrean & Info Iuran.",
    deliverable: "Diagram logika alir layar, validasi min 3 maks 6 menu, dan alur buat antrean 2 langkah.",
  },
  {
    num: "09",
    folder: "09-designs",
    name: "UX Wireframes & UI Screens",
    desc: "Rancangan antarmuka mobile 375x812 (Main, Sub, Blank) hingga prototipe interaktif siap uji pengguna.",
    deliverable: "Layar interaktif Personalisasi MJKN (Onboarding, Welcome, Login, Beranda, Rujukan, Antrean, Tiket, Info Iuran).",
  },
  {
    num: "10",
    folder: "10-store-branding",
    name: "Store Branding & Guidelines",
    desc: "Standarisasi aset visual Google Play Store & Apple App Store untuk peluncuran resmi aplikasi Mobile JKN.",
    deliverable: "App icon (512x512 adaptive), feature graphic (1024x500), tangkapan layar promosi dengan narasi manfaat.",
  },
];

export const WCAG_MOBILE_GUIDELINES = [
  {
    title: "1. Target Sentuh Minimum 48 x 48 dp (WCAG 2.5.5 / 2.5.8)",
    desc: "Semua elemen interaktif tombol dan tautan memiliki area sentuh memadai dengan jarak pemisah minimal 8dp guna mencegah salah pencet (fat-finger error).",
    status: "Wajib (Level AA)",
  },
  {
    title: "2. Skalabilitas Font Dinamis (Dynamic Type Support)",
    desc: "Teks antarmuka mendukung pembesaran hingga 130%–200% tanpa teks terpotong (clipping), tumpang-tindih (overlap), atau hilangnya fungsionalitas tombol — sejalan dengan Slide 3 Onboarding MJKN Personalisasi.",
    status: "Wajib (Level AA)",
  },
  {
    title: "3. Rasio Kontras Warna Minimum 4.5:1 & Mode AAA 7.0:1 (WCAG 1.4.3 / 1.4.6)",
    desc: "Teks informasi penting (nomor antrean A-23, status rujukan, chip Menunggak/Lunas) memiliki kontras tinggi pada mode Terang, Kontras Tinggi AAA, maupun Mode Gelap.",
    status: "Wajib (Level AA)",
  },
  {
    title: "4. Kompatibilitas Pembaca Layar (TalkBack & VoiceOver)",
    desc: "Setiap ikon, badge, dan tombol memiliki label aksesibilitas (aria-label / Semantics) informatif agar pengguna tunanetra dapat menavigasi seluruh 6 skenario dengan lancar.",
    status: "Wajib (Level AA)",
  },
  {
    title: "5. Zona Jangkauan Jempol (One-Handed Thumb Reachability)",
    desc: "Navigasi bawah (Beranda, Layanan, Kartu JKN, Notifikasi, Profil) serta tombol CTA Bottom Sheet ditempatkan di area bawah layar agar mudah dioperasikan satu tangan.",
    status: "Rekomendasi Utama",
  },
  {
    title: "6. Umpan Balik Multi-Modal & Konsistensi Sapaan",
    desc: "Konfirmasi aksi (simpan menu pilihan, salin kode booking, check-in berhasil) disertai snackbar kontras tinggi dan bahasa Indonesia formal baku (sapaan Anda sesuai EYD V).",
    status: "Rekomendasi Utama",
  },
];
