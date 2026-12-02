export interface ComponentUsageGuide {
  whenToUse: string;
  doText: string;
  dontText: string;
  keyboard: { key: string; action: string }[];
}

export function getComponentUsageGuide(
  componentName: string,
  groupOrCategory: string
): ComponentUsageGuide {
  const hay = `${componentName} ${groupOrCategory}`.toLowerCase();

  if (hay.includes("mjkn") || hay.includes("mobile") || hay.includes("bottom")) {
    return {
      whenToUse:
        "Digunakan pada antarmuka Mobile JKN (390px) untuk navigasi satu tangan, layanan cepat peserta, atau personalisasi beranda.",
      doText:
        "Jaga target sentuh minimal 44×44px, gunakan label ringkas (1–2 kata), dan posisikan BottomNav menempel di dasar layar.",
      dontText:
        "Jangan melebihi 5 slot pada BottomNav atau memotong teks tombol di layar sempit 390px.",
      keyboard: [
        { key: "Tab", action: "Berpindah fokus antar kartu menu / item navigasi" },
        { key: "Enter / Space", action: "Mengaktifkan layanan atau tab yang sedang fokus" },
        { key: "Arrow", action: "Berpindah antar slot tab horizontal" },
      ],
    };
  }

  if (hay.includes("modal") || hay.includes("drawer") || hay.includes("sheet") || hay.includes("overlay") || hay.includes("dialog")) {
    return {
      whenToUse:
        "Digunakan untuk konfirmasi aksi kritis (pembatalan SEP, hapus data) atau formulir samping tanpa meninggalkan konteks halaman utama.",
      doText:
        "Sediakan tombol tutup jelas, fokus otomatis ke dalam dialog (focus trap), dan kata kerja aksi spesifik pada tombol konfirmasi.",
      dontText:
        "Jangan menumpuk modal di atas modal lain atau menutup dialog secara paksa tanpa mengembalikan fokus ke tombol pemicu.",
      keyboard: [
        { key: "Esc", action: "Menutup overlay / membatalkan aksi" },
        { key: "Tab", action: "Siklus fokus di dalam dialog (focus trap)" },
        { key: "Enter", action: "Menjalankan tombol aktif yang menerima fokus" },
      ],
    };
  }

  if (hay.includes("form") || hay.includes("input") || hay.includes("field") || hay.includes("select") || hay.includes("checkbox") || hay.includes("radio") || hay.includes("switch") || hay.includes("code") || hay.includes("password") || hay.includes("date")) {
    return {
      whenToUse:
        "Digunakan untuk menerima masukan data peserta, Faskes, atau parameter filter dengan label eksplisit dan validasi inline yang jelas.",
      doText:
        "Selalu pasangkan <label htmlFor>, tampilkan format contoh (NIK 16 digit), dan beri pesan error spesifik dengan aria-describedby.",
      dontText:
        "Jangan mengandalkan placeholder sebagai pengganti label atau hanya menandai error dengan garis merah tanpa teks penjelasan.",
      keyboard: [
        { key: "Tab", action: "Berpindah ke kolom input berikutnya" },
        { key: "Space", action: "Mencentang checkbox / mengaktifkan switch atau radio" },
        { key: "Arrow ↑↓", action: "Memilih opsi pada Select, Radio Group, atau Combobox" },
      ],
    };
  }

  if (hay.includes("alert") || hay.includes("banner") || hay.includes("toast") || hay.includes("snackbar") || hay.includes("feedback") || hay.includes("lozenge") || hay.includes("badge")) {
    return {
      whenToUse:
        "Digunakan untuk mengomunikasikan status sistem, peringatan audit melewati jadwal, atau konfirmasi keberhasilan penyimpanan data.",
      doText:
        "Pilih warna semantik konsisten (hijau Disetujui, merah Kritis, biru Verifikasi, oranye Peringatan) dengan kontras >= 4.5:1.",
      dontText:
        "Jangan menaruh error kritis yang membutuhkan tindakan panjang di dalam Toast yang menghilang otomatis dalam 3 detik.",
      keyboard: [
        { key: "Esc", action: "Menutup notifikasi sementara yang sedang fokus" },
        { key: "Tab", action: "Menuju tombol aksi / tombol tutup notifikasi" },
      ],
    };
  }

  if (hay.includes("table") || hay.includes("grid") || hay.includes("chart") || hay.includes("metric") || hay.includes("stat") || hay.includes("data") || hay.includes("smki") || hay.includes("audit")) {
    return {
      whenToUse:
        "Digunakan pada dashboard eksekutif (SMKI Admin, VClaim, P-Care) untuk menyajikan KPI, distribusi temuan, dan daftar data tabular.",
      doText:
        "Gunakan font tabular-nums untuk angka/NIK, pasang <th scope='col'>, dan sediakan indikator status ringkas (Lozenge/Badge).",
      dontText:
        "Jangan memadatkan terlalu banyak kolom tanpa overflow-x-auto atau menyembunyikan filter aktif tanpa indikator yang jelas.",
      keyboard: [
        { key: "Tab", action: "Berpindah antar filter, tombol urutkan kolom, dan paginasi" },
        { key: "Space", action: "Memilih baris data untuk aksi massal (bulk action)" },
      ],
    };
  }

  return {
    whenToUse:
      "Digunakan sebagai elemen antarmuka standar BPJS Kesehatan untuk menjaga konsistensi visual, hirarki aksi, dan kepatuhan WCAG 2.1 AA.",
    doText:
      "Gunakan token desain --bpjs-* dan kelipatan grid 8px, serta tulis label tombol yang singkat dan diawali kata kerja.",
    dontText:
      "Jangan menimpa warna korporat dengan hex sembarangan yang menurunkan rasio kontras di bawah 4.5:1.",
    keyboard: [
      { key: "Tab", action: "Menjangkau elemen interaktif secara berurutan" },
      { key: "Enter / Space", action: "Mengaktifkan aksi utama elemen" },
      { key: "Esc", action: "Membatalkan menu dropdown atau popover aktif" },
    ],
  };
}
