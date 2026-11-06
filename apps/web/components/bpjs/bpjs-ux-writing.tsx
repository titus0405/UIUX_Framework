"use client";

import { useState, useMemo } from "react";
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  FileText,
  Check,
  Copy,
  Download,
  Search,
  Scale,
  AlertTriangle,
  Layers,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  Filter,
} from "lucide-react";

export type GlossaryCategoryKey =
  | "all"
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F";

export interface OfficialGlossaryItem {
  category: Exclude<GlossaryCategoryKey, "all">;
  categoryLabel: string;
  istilah: string;
  singkatan: string;
  pengertian: string;
  statusLabel:
    | "Definisi regulatif"
    | "Ringkasan operasional"
    | "Istilah teknis"
    | "Perlu validasi internal";
  sumber: string;
  tidakDisarankan?: string;
}

export const GLOSSARY_CATEGORIES: {
  id: GlossaryCategoryKey;
  code: string;
  label: string;
  shortLabel: string;
}[] = [
  { id: "all", code: "ALL", label: "Semua Domain (A–F)", shortLabel: "Semua" },
  { id: "A", code: "3.A", label: "Kerangka Program & Kelembagaan", shortLabel: "A. Kelembagaan" },
  { id: "B", code: "3.B", label: "Kepesertaan & Iuran", shortLabel: "B. Kepesertaan & Iuran" },
  { id: "C", code: "3.C", label: "Fasilitas Kesehatan & Pelayanan", shortLabel: "C. Faskes & Pelayanan" },
  { id: "D", code: "3.D", label: "Tarif, Pembayaran, & Klaim", shortLabel: "D. Tarif & Klaim" },
  { id: "E", code: "3.E", label: "Pencegahan & Penanganan Fraud", shortLabel: "E. Anti-Fraud" },
  { id: "F", code: "3.F", label: "Sistem, Data, & Integrasi Digital", shortLabel: "F. Sistem & Integrasi" },
];

export const REGULATORY_SOURCES = [
  {
    no: 1,
    title: "Perpres 82 Tahun 2018 jo. Perpres 59 Tahun 2024",
    desc: "Tentang Jaminan Kesehatan (termasuk ketentuan Kebutuhan Dasar Kesehatan / KDK dan Kelas Rawat Inap Standar / KRIS).",
    url: "https://peraturan.bpk.go.id/details/285181/perpres-no-59-tahun-2024",
    publisher: "JDIH BPK RI",
  },
  {
    no: 2,
    title: "Permenkes Nomor 3 Tahun 2023",
    desc: "Standar Tarif Pelayanan Kesehatan dalam Penyelenggaraan Program Jaminan Kesehatan (Kapitasi, Nonkapitasi, INA-CBG, Non-INA-CBG).",
    url: "https://jdih.kemkes.go.id/documents/peraturan-menteri-kesehatan-nomor-3-tahun-2023",
    publisher: "JDIH Kemenkes",
  },
  {
    no: 3,
    title: "Permenkes Nomor 26 Tahun 2021",
    desc: "Pedoman Indonesian Case Base Groups (INA-CBG) dalam Pelaksanaan Jaminan Kesehatan (Casemix, Koding Klinis, Severity Level).",
    url: "https://jdih.kemkes.go.id/documents/peraturan-menteri-kesehatan-nomor-26-tahun-2021",
    publisher: "JDIH Kemenkes",
  },
  {
    no: 4,
    title: "Permenkes Nomor 16 Tahun 2019",
    desc: "Pencegahan dan Penanganan Kecurangan (Fraud) serta Pengenaan Sanksi Administrasi dalam Pelaksanaan Program Jaminan Kesehatan.",
    url: "https://jdih.kemkes.go.id/documents/peraturan-menteri-kesehatan-nomor-16-tahun-2019",
    publisher: "JDIH Kemenkes",
  },
  {
    no: 5,
    title: "Kepmenkes HK.01.07/MENKES/2090/2023",
    desc: "Petunjuk Teknis Pelayanan Skrining Kesehatan dalam rangka implementasi Permenkes 3 Tahun 2023.",
    url: "https://jdih.kemkes.go.id/documents/keputusan-menteri-kesehatan-hk0107menkes20902023",
    publisher: "JDIH Kemenkes",
  },
  {
    no: 6,
    title: "Perdir BPJS Kesehatan Nomor 59 Tahun 2020",
    desc: "Kamus dan Model Kompetensi BPJS Kesehatan (rujukan khusus kompetensi SDM/organisasi, bukan glosarium istilah manfaat JKN).",
    url: "#ux-writing",
    publisher: "Internal BPJS Kesehatan",
  },
];

export const OFFICIAL_GLOSSARY_ITEMS: OfficialGlossaryItem[] = [
  // A. Kerangka program dan kelembagaan
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Jaminan Kesehatan",
    singkatan: "—",
    pengertian:
      "Jaminan berupa perlindungan kesehatan agar peserta memperoleh manfaat pemeliharaan kesehatan dan perlindungan dalam memenuhi kebutuhan dasar kesehatan, sesuai ketentuan program.",
    statusLabel: "Definisi regulatif",
    sumber: "Permenkes 16/2019 Pasal 1; Perpres 82/2018 jo. Perpres 59/2024",
    tidakDisarankan: "Asuransi Kesehatan Bebas",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Jaminan Kesehatan Nasional",
    singkatan: "JKN",
    pengertian:
      "Program jaminan kesehatan dalam kerangka Sistem Jaminan Sosial Nasional yang diselenggarakan secara nasional.",
    statusLabel: "Ringkasan operasional",
    sumber: "UU 40/2004, Perpres 82/2018 jo. Perpres 59/2024",
    tidakDisarankan: "Asuransi BPJS, Proteksi Kesehatan",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Sistem Jaminan Sosial Nasional",
    singkatan: "SJSN",
    pengertian:
      "Sistem penyelenggaraan program negara untuk memberikan perlindungan dan kesejahteraan sosial bagi seluruh rakyat sebagaimana diatur UU 40/2004.",
    statusLabel: "Definisi regulatif",
    sumber: "UU 40/2004",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Badan Penyelenggara Jaminan Sosial Kesehatan",
    singkatan: "BPJS Kesehatan",
    pengertian:
      "Badan hukum publik yang dibentuk untuk menyelenggarakan program Jaminan Kesehatan.",
    statusLabel: "Definisi regulatif",
    sumber: "UU 24/2011 dan Permenkes 16/2019 Pasal 1",
    tidakDisarankan: "PT BPJS, Perusahaan Asuransi BPJS",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Peserta",
    singkatan: "—",
    pengertian:
      "Setiap orang yang memenuhi ketentuan kepesertaan program Jaminan Kesehatan; cakupannya mengikuti Perpres 82/2018 beserta perubahannya.",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 82/2018 jo. Perpres 59/2024",
    tidakDisarankan: "Nasabah, Member, Klien, Tertanggung",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Pemberi Kerja",
    singkatan: "—",
    pengertian:
      "Orang perseorangan, pengusaha, badan hukum, atau badan lainnya yang mempekerjakan tenaga kerja dengan membayar gaji atau upah, serta memiliki kewajiban pendaftaran dan pembayaran iuran pekerja sesuai ketentuan peraturan perundang-undangan.",
    statusLabel: "Definisi regulatif",
    sumber: "UU 40/2004 dan Perpres 82/2018",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Dewan Jaminan Sosial Nasional",
    singkatan: "DJSN",
    pengertian:
      "Dewan yang dibentuk untuk membantu Presiden dalam perumusan kebijakan umum dan sinkronisasi penyelenggaraan SJSN.",
    statusLabel: "Definisi regulatif",
    sumber: "UU 40/2004",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Manfaat Jaminan Kesehatan",
    singkatan: "—",
    pengertian:
      "Manfaat pelayanan kesehatan yang menjadi hak peserta sesuai ketentuan JKN, kebutuhan medis, dan ketentuan manfaat yang dijamin.",
    statusLabel: "Ringkasan operasional",
    sumber: "Perpres 82/2018 jo. Perpres 59/2024",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Kebutuhan Dasar Kesehatan",
    singkatan: "KDK",
    pengertian:
      "Kebutuhan dasar kesehatan yang menjadi dasar pemenuhan manfaat Jaminan Kesehatan sesuai ketentuan yang berlaku.",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 59/2024",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Kelas Rawat Inap Standar",
    singkatan: "KRIS",
    pengertian:
      "Standar minimum fasilitas ruang perawatan rawat inap yang diatur dalam ketentuan JKN.",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 59/2024 dan aturan pelaksana",
    tidakDisarankan: "Menyamakan langsung dengan Kelas Rawat 1/2/3 lama tanpa konteks transisi",
  },
  {
    category: "A",
    categoryLabel: "Kerangka Program & Kelembagaan",
    istilah: "Kendali Mutu dan Kendali Biaya",
    singkatan: "KMKB",
    pengertian:
      "Pendekatan pengelolaan pelayanan untuk menjaga mutu pelayanan sesuai standar sekaligus memastikan pembiayaan berjalan efektif, efisien, dan sesuai ketentuan.",
    statusLabel: "Ringkasan operasional",
    sumber: "Permenkes 16/2019 dan regulasi JKN",
  },

  // B. Kepesertaan dan iuran
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Penerima Bantuan Iuran Jaminan Kesehatan",
    singkatan: "PBI JK",
    pengertian:
      "Fakir miskin dan orang tidak mampu sebagai peserta program Jaminan Kesehatan yang iurannya dibayar oleh Pemerintah Pusat sesuai ketentuan.",
    statusLabel: "Definisi regulatif",
    sumber: "UU SJSN dan Perpres 82/2018 jo. perubahannya",
    tidakDisarankan: "BPJS Gratis, Peserta Subsidi Mandiri",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Pekerja Penerima Upah",
    singkatan: "PPU",
    pengertian:
      "Setiap orang yang bekerja pada pemberi kerja dengan menerima gaji atau upah.",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 82/2018",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Pekerja Bukan Penerima Upah",
    singkatan: "PBPU",
    pengertian:
      "Setiap orang yang bekerja atau berusaha atas risiko sendiri.",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 82/2018",
    tidakDisarankan: "Menyamakan dengan PBI atau PPU",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Bukan Pekerja",
    singkatan: "BP",
    pengertian:
      "Setiap orang yang bukan termasuk kelompok PPU maupun PBPU sesuai klasifikasi peraturan (termasuk investor, pemberi kerja, penerima pensiun, veteran, dan perintis kemerdekaan).",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 82/2018",
    tidakDisarankan: "Menulis Pensiunan sebagai PPU Pensiunan",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Kartu Indonesia Sehat",
    singkatan: "KIS",
    pengertian:
      "Tanda identitas kepesertaan JKN (baik berbentuk fisik maupun KIS Digital pada aplikasi Mobile JKN) yang digunakan peserta untuk mengakses pelayanan kesehatan.",
    statusLabel: "Ringkasan operasional",
    sumber: "Perpres 82/2018 dan pedoman BPJS",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Iuran Jaminan Kesehatan",
    singkatan: "Iuran",
    pengertian:
      "Sejumlah uang yang dibayar secara teratur oleh peserta, pemberi kerja, dan/atau pemerintah sesuai segmen kepesertaan.",
    statusLabel: "Definisi regulatif",
    sumber: "UU 40/2004 dan Perpres 82/2018",
    tidakDisarankan: "Premi, Biaya Langganan, Angsuran Bulanan",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Nomor Induk Kependudukan",
    singkatan: "NIK",
    pengertian:
      "Nomor identitas penduduk yang menjadi elemen penting pemadanan identitas dan administrasi kepesertaan, sekaligus berfungsi sebagai nomor identitas tunggal pelayanan JKN.",
    statusLabel: "Definisi regulatif",
    sumber: "UU Administrasi Kependudukan dan aturan JKN",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Status Kepesertaan",
    singkatan: "—",
    pengertian:
      "Kondisi administratif kepesertaan (aktif atau nonaktif sementara) yang menentukan pemenuhan persyaratan akses manfaat sesuai ketentuan.",
    statusLabel: "Ringkasan operasional",
    sumber: "Perpres 82/2018",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Mutasi Data Peserta",
    singkatan: "—",
    pengertian:
      "Perubahan elemen data kepesertaan, misalnya identitas, segmen, anggota keluarga, atau fasilitas kesehatan terdaftar.",
    statusLabel: "Perlu validasi internal",
    sumber: "Prosedur operasional BPJS Kesehatan",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Tunggakan Iuran",
    singkatan: "—",
    pengertian:
      "Iuran bulanan yang belum dibayar sampai dengan melewati batas periode jatuh tempo (tanggal 10 setiap bulan) yang mengakibatkan status kepesertaan menjadi nonaktif sementara sejak tanggal 1 bulan berikutnya.",
    statusLabel: "Ringkasan operasional",
    sumber: "Perpres 82/2018 jo. Perpres 59/2024",
    tidakDisarankan: "Denda Bulanan, Bunga Keterlambatan",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Denda Pelayanan",
    singkatan: "—",
    pengertian:
      "Konsekuensi pembayaran yang hanya dikenakan apabila peserta memperoleh pelayanan Rawat Inap Tingkat Lanjutan (RITL) dalam kurun waktu 45 hari sejak status kepesertaannya aktif kembali setelah melunasi tunggakan; bukan denda keterlambatan bulanan.",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 82/2018 Pasal 42 jo. Perpres 59/2024",
    tidakDisarankan: "Denda Telat Bayar Iuran",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Rencana Pembayaran Bertahap",
    singkatan: "REHAB",
    pengertian:
      "Program/mekanisme resmi yang disediakan BPJS Kesehatan bagi peserta segmen PBPU dan BP yang memiliki tunggakan iuran lebih dari 3 bulan (4–24 bulan) untuk melunasi tunggakan secara bertahap/cicilan.",
    statusLabel: "Ringkasan operasional",
    sumber: "Panduan layanan resmi BPJS Kesehatan",
  },
  {
    category: "B",
    categoryLabel: "Kepesertaan & Iuran",
    istilah: "Virtual Account",
    singkatan: "VA",
    pengertian:
      "Nomor rekening virtual khusus yang diterbitkan melalui mitra perbankan/kanal pembayaran untuk identifikasi dan penyetoran pembayaran iuran peserta maupun pemberi kerja.",
    statusLabel: "Istilah teknis",
    sumber: "Panduan pembayaran BPJS Kesehatan",
  },

  // C. Fasilitas kesehatan dan pelayanan
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Fasilitas Kesehatan",
    singkatan: "Faskes",
    pengertian:
      "Fasilitas pelayanan kesehatan yang digunakan untuk menyelenggarakan upaya pelayanan kesehatan perorangan, termasuk promotif, preventif, kuratif, dan rehabilitatif.",
    statusLabel: "Definisi regulatif",
    sumber: "Permenkes 16/2019 Pasal 1",
    tidakDisarankan: "Provider, Vendor Medis, Merchant RS",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Fasilitas Kesehatan Tingkat Pertama",
    singkatan: "FKTP",
    pengertian:
      "Fasilitas kesehatan yang memberikan pelayanan kesehatan tingkat pertama nonspesialistik (Puskesmas, Klinik Pratama, Praktik Mandiri Dokter/Dokter Gigi, RS Kelas D Pratama).",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 82/2018 dan Permenkes 3/2023",
    tidakDisarankan: "Faskes Rujukan Lanjutan",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Fasilitas Kesehatan Rujukan Tingkat Lanjutan",
    singkatan: "FKRTL",
    pengertian:
      "Fasilitas kesehatan yang memberikan pelayanan kesehatan rujukan tingkat lanjutan spesialistik/subspesialistik (Klinik Utama, Rumah Sakit Umum, Rumah Sakit Khusus).",
    statusLabel: "Definisi regulatif",
    sumber: "Perpres 82/2018 dan Permenkes 3/2023",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Rawat Jalan Tingkat Pertama / Rawat Inap Tingkat Pertama",
    singkatan: "RJTP / RITP",
    pengertian:
      "Pelayanan rawat jalan (RJTP) dan rawat inap (RITP) yang diberikan pada FKTP sesuai manfaat dan ketentuan pembayaran JKN.",
    statusLabel: "Istilah teknis",
    sumber: "Permenkes 3/2023",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Rawat Jalan Tingkat Lanjutan / Rawat Inap Tingkat Lanjutan",
    singkatan: "RJTL / RITL",
    pengertian:
      "Pelayanan rawat jalan (RJTL) dan rawat inap (RITL) pada FKRTL sesuai indikasi medis dan ketentuan JKN.",
    statusLabel: "Istilah teknis",
    sumber: "Permenkes 3/2023",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Rujukan Berjenjang",
    singkatan: "—",
    pengertian:
      "Mekanisme pelimpahan tugas dan tanggung jawab pelayanan kesehatan berdasarkan kebutuhan medis dan tingkat kemampuan fasilitas kesehatan (dari FKTP ke FKRTL), dengan pengecualian kondisi gawat darurat atau ketentuan khusus.",
    statusLabel: "Ringkasan operasional",
    sumber: "Perpres 82/2018",
    tidakDisarankan: "Surat Pengantar Bebas, Transfer Pasien",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Program Rujuk Balik",
    singkatan: "PRB",
    pengertian:
      "Pelayanan kesehatan yang diberikan kepada peserta penderita penyakit kronis dengan kondisi stabil dan masih memerlukan pengobatan jangka panjang yang dilaksanakan di FKTP atas rekomendasi/rujukan balik dari dokter spesialis di FKRTL.",
    statusLabel: "Ringkasan operasional",
    sumber: "Pedoman PRB BPJS Kesehatan / Kemenkes",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Program Pengelolaan Penyakit Kronis",
    singkatan: "Prolanis",
    pengertian:
      "Sistem pelayanan kesehatan dan pendekatan proaktif terintegrasi yang melibatkan peserta, FKTP, dan BPJS Kesehatan bagi penderita penyakit kronis (khususnya Diabetes Melitus Tipe 2 dan Hipertensi) untuk mencapai kualitas hidup optimal.",
    statusLabel: "Ringkasan operasional",
    sumber: "Panduan Praktis Prolanis BPJS Kesehatan",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Skrining Riwayat Kesehatan",
    singkatan: "SRK",
    pengertian:
      "Layanan deteksi dini faktor risiko penyakit kronis (diabetes melitus, hipertensi, ginjal kronik, jantung koroner) melalui pengisian kuesioner mandiri oleh peserta di Mobile JKN atau kanal resmi sebelum mengakses layanan FKTP.",
    statusLabel: "Istilah teknis",
    sumber: "Kepmenkes HK.01.07/MENKES/2090/2023",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Kapitasi Berbasis Kinerja",
    singkatan: "KBK",
    pengertian:
      "Pengaturan pembayaran kapitasi FKTP yang dikaitkan dengan pencapaian indikator kinerja layanan tingkat pertama sesuai ketentuan.",
    statusLabel: "Perlu validasi internal",
    sumber: "Pedoman KBK BPJS Kesehatan",
  },
  {
    category: "C",
    categoryLabel: "Fasilitas Kesehatan & Pelayanan",
    istilah: "Credentialing & Recredentialing",
    singkatan: "—",
    pengertian:
      "Proses penilaian awal (Credentialing) dan penilaian ulang berkala (Recredentialing) terhadap fasilitas kesehatan untuk memastikan pemenuhan persyaratan kerja sama dengan BPJS Kesehatan.",
    statusLabel: "Ringkasan operasional",
    sumber: "Permenkes 16/2019 dan ketentuan kerja sama BPJS",
  },

  // D. Tarif, pembayaran, dan klaim
  {
    category: "D",
    categoryLabel: "Tarif, Pembayaran, & Klaim",
    istilah: "Kapitasi & Nonkapitasi",
    singkatan: "—",
    pengertian:
      "Kapitasi adalah metode pembayaran praupaya bulanan kepada FKTP berdasarkan jumlah peserta terdaftar; Nonkapitasi adalah pembayaran klaim layanan tertentu di FKTP di luar paket kapitasi.",
    statusLabel: "Istilah teknis",
    sumber: "Permenkes 3/2023",
    tidakDisarankan: "Menyamakan Kapitasi dengan INA-CBG",
  },
  {
    category: "D",
    categoryLabel: "Tarif, Pembayaran, & Klaim",
    istilah: "Indonesian Case Base Groups",
    singkatan: "INA-CBG",
    pengertian:
      "Sistem pembayaran paket berdasarkan pengelompokan kasus untuk pelayanan kesehatan di FKRTL menurut karakteristik klinis dan sumber daya yang digunakan.",
    statusLabel: "Istilah teknis",
    sumber: "Permenkes 26/2021 dan Permenkes 3/2023",
  },
  {
    category: "D",
    categoryLabel: "Tarif, Pembayaran, & Klaim",
    istilah: "Klaim & Verifikasi Klaim",
    singkatan: "—",
    pengertian:
      "Klaim adalah pengajuan biaya pelayanan kesehatan oleh Faskes kepada BPJS Kesehatan; Verifikasi Klaim adalah pemeriksaan kesesuaian klaim terhadap persyaratan administrasi, medis, dan ketentuan pembayaran.",
    statusLabel: "Ringkasan operasional",
    sumber: "Permenkes 3/2023 dan Permenkes 26/2021",
    tidakDisarankan: "Reimbursement Pribadi, Tagihan Bebas",
  },
  {
    category: "D",
    categoryLabel: "Tarif, Pembayaran, & Klaim",
    istilah: "Casemix & Severity Level",
    singkatan: "—",
    pengertian:
      "Casemix adalah pendekatan pengelompokan pasien berdasarkan karakteristik klinis dan sumber daya; Severity Level adalah tingkat keparahan kasus (I, II, III) dalam pengelompokan INA-CBG.",
    statusLabel: "Istilah teknis",
    sumber: "Permenkes 26/2021",
  },
  {
    category: "D",
    categoryLabel: "Tarif, Pembayaran, & Klaim",
    istilah: "Koding Klinis (ICD-10 & ICD-9-CM)",
    singkatan: "—",
    pengertian:
      "Proses menerjemahkan diagnosis utama/sekunder ke standar klasifikasi penyakit internasional (ICD-10) serta prosedur/tindakan medis ke standar klasifikasi prosedur (ICD-9-CM) oleh petugas Coder.",
    statusLabel: "Istilah teknis",
    sumber: "Permenkes 26/2021",
  },
  {
    category: "D",
    categoryLabel: "Tarif, Pembayaran, & Klaim",
    istilah: "Pending Klaim vs Dispute Klaim",
    singkatan: "—",
    pengertian:
      "Pending Klaim adalah status klaim yang belum dapat diputuskan karena memerlukan kelengkapan/klarifikasi; Dispute Klaim adalah perselisihan atas hasil verifikasi atau nilai klaim.",
    statusLabel: "Perlu validasi internal",
    sumber: "Pedoman administrasi klaim BPJS Kesehatan",
  },

  // E. Pencegahan dan penanganan kecurangan (fraud)
  {
    category: "E",
    categoryLabel: "Pencegahan & Penanganan Fraud",
    istilah: "Kecurangan JKN",
    singkatan: "Fraud",
    pengertian:
      "Tindakan yang dilakukan dengan sengaja untuk mendapatkan keuntungan finansial dari program Jaminan Kesehatan melalui perbuatan curang yang tidak sesuai ketentuan peraturan perundang-undangan.",
    statusLabel: "Definisi regulatif",
    sumber: "Permenkes 16/2019 Pasal 1",
    tidakDisarankan: "Menyamakan Error tidak sengaja dengan Fraud",
  },
  {
    category: "E",
    categoryLabel: "Pencegahan & Penanganan Fraud",
    istilah: "Upcoding & Unbundling",
    singkatan: "—",
    pengertian:
      "Upcoding adalah pengubahan kode diagnosis/prosedur ke tingkat yang lebih tinggi tanpa dukungan klinis untuk menaikkan nilai klaim; Unbundling adalah pemecahan paket layanan/prosedur untuk memperoleh pembayaran tidak semestinya.",
    statusLabel: "Istilah teknis",
    sumber: "Lampiran Permenkes 16/2019",
  },
  {
    category: "E",
    categoryLabel: "Pencegahan & Penanganan Fraud",
    istilah: "Phantom Billing, Cloning, & Repeat Billing",
    singkatan: "—",
    pengertian:
      "Phantom Billing adalah klaim fiktif atas layanan yang tidak pernah diberikan; Cloning adalah penjiplakan klaim pasien lain; Repeat Billing adalah penagihan berulang atas kasus yang sudah pernah ditagihkan.",
    statusLabel: "Istilah teknis",
    sumber: "Lampiran Permenkes 16/2019",
  },
  {
    category: "E",
    categoryLabel: "Pencegahan & Penanganan Fraud",
    istilah: "Prolonged Length of Stay",
    singkatan: "PLOS",
    pengertian:
      "Memperpanjang lama hari perawatan rawat inap secara tidak sesuai indikasi medis/ketentuan untuk memperoleh keuntungan finansial.",
    statusLabel: "Istilah teknis",
    sumber: "Lampiran Permenkes 16/2019",
  },
  {
    category: "E",
    categoryLabel: "Pencegahan & Penanganan Fraud",
    istilah: "Tim Kendali Mutu dan Kendali Biaya",
    singkatan: "TKMKB",
    pengertian:
      "Tim independen lintas profesi yang dibentuk untuk melaksanakan fungsi kendali mutu dan kendali biaya pelayanan kesehatan, termasuk audit medis dan pencegahan kecurangan.",
    statusLabel: "Ringkasan operasional",
    sumber: "Permenkes 16/2019 dan regulasi KMKB",
  },

  // F. Sistem, data, dan integrasi (istilah operasional)
  {
    category: "F",
    categoryLabel: "Sistem, Data, & Integrasi Digital",
    istilah: "Mobile JKN",
    singkatan: "—",
    pengertian:
      "Aplikasi layanan digital resmi BPJS Kesehatan bagi peserta untuk mengakses KIS Digital, Status Kepesertaan, Antrean Online, Skrining Riwayat Kesehatan, perubahan data, dan informasi faskes.",
    statusLabel: "Ringkasan operasional",
    sumber: "Produk resmi BPJS Kesehatan",
  },
  {
    category: "F",
    categoryLabel: "Sistem, Data, & Integrasi Digital",
    istilah: "Primary Care BPJS Kesehatan",
    singkatan: "P-Care",
    pengertian:
      "Sistem informasi pelayanan pasien yang digunakan pada Fasilitas Kesehatan Tingkat Pertama (FKTP) untuk entri kunjungan, skrining, rujukan berjenjang, dan administrasi layanan tingkat pertama.",
    statusLabel: "Perlu validasi internal",
    sumber: "Dokumentasi integrasi FKTP BPJS Kesehatan",
    tidakDisarankan: "Menggunakan istilah VClaim untuk layanan FKTP",
  },
  {
    category: "F",
    categoryLabel: "Sistem, Data, & Integrasi Digital",
    istilah: "Virtual Claim",
    singkatan: "VClaim",
    pengertian:
      "Layanan/aplikasi klaim elektronik untuk mendukung proses administrasi pelayanan, penerbitan SEP, dan pengajuan klaim di Fasilitas Kesehatan Rujukan Tingkat Lanjutan (FKRTL).",
    statusLabel: "Perlu validasi internal",
    sumber: "Dokumentasi integrasi FKRTL BPJS Kesehatan",
    tidakDisarankan: "Menggunakan istilah P-Care untuk klaim RS/FKRTL",
  },
  {
    category: "F",
    categoryLabel: "Sistem, Data, & Integrasi Digital",
    istilah: "Innovative Care JKN",
    singkatan: "I-Care JKN",
    pengertian:
      "Layanan informasi riwayat pelayanan kesehatan peserta JKN dalam kurun waktu tertentu untuk membantu dokter (di FKTP maupun FKRTL) memberikan pelayanan yang lebih cepat, tepat, dan terintegrasi.",
    statusLabel: "Perlu validasi internal",
    sumber: "Dokumentasi layanan I-Care BPJS Kesehatan",
  },
  {
    category: "F",
    categoryLabel: "Sistem, Data, & Integrasi Digital",
    istilah: "Surat Eligibilitas Peserta",
    singkatan: "SEP",
    pengertian:
      "Dokumen/nomor eligibilitas yang diterbitkan secara elektronik dan digunakan dalam administrasi pelayanan peserta di FKRTL sesuai ketentuan.",
    statusLabel: "Ringkasan operasional",
    sumber: "Panduan administrasi pelayanan BPJS Kesehatan",
  },
  {
    category: "F",
    categoryLabel: "Sistem, Data, & Integrasi Digital",
    istilah: "Antrean Online & Aplicare",
    singkatan: "—",
    pengertian:
      "Antrean Online adalah sistem pendaftaran/pengambilan nomor antrean elektronik terintegrasi FKTP/FKRTL; Aplicare adalah sarana informasi ketersediaan tempat tidur rumah sakit dalam ekosistem JKN.",
    statusLabel: "Perlu validasi internal",
    sumber: "Dokumentasi aplikasi BPJS Kesehatan",
  },
  {
    category: "F",
    categoryLabel: "Sistem, Data, & Integrasi Digital",
    istilah: "Bridging System, SATUSEHAT, & HL7 FHIR",
    singkatan: "FHIR",
    pengertian:
      "Bridging System menghubungkan SIMRS/SIMPUS dengan sistem BPJS melalui API; SATUSEHAT adalah platform integrasi data kesehatan nasional Kemenkes berbasis standar HL7 FHIR.",
    statusLabel: "Istilah teknis",
    sumber: "Standar interoperabilitas kesehatan nasional",
  },
];

export const DISAMBIGUATION_PAIRS = [
  {
    pair: "PBI vs PBPU",
    diff: "PBI (Penerima Bantuan Iuran) iurannya dibayarkan Pemerintah; PBPU (Pekerja Bukan Penerima Upah) bekerja/berusaha atas risiko sendiri dan membayar iuran mandiri.",
  },
  {
    pair: "PPU vs PBPU",
    diff: "PPU memiliki hubungan kerja dan menerima gaji/upah dari Pemberi Kerja; PBPU bekerja/berusaha atas risiko sendiri.",
  },
  {
    pair: "PPU vs BP (Penerima Pensiun)",
    diff: "PPU adalah pekerja aktif penerima upah; Penerima Pensiun (PNS/TNI/Polri/Swasta) diklasifikasikan ke dalam segmen Bukan Pekerja (BP) sesuai Perpres 82/2018.",
  },
  {
    pair: "Tunggakan Iuran vs Denda Pelayanan",
    diff: "Tunggakan Iuran adalah iuran bulanan yang lewat jatuh tempo (menyebabkan status nonaktif sementara tanpa denda uang bulanan); Denda Pelayanan hanya dikenakan jika peserta menjalani rawat inap (RITL) dalam 45 hari sejak status aktif kembali.",
  },
  {
    pair: "FKTP vs FKRTL",
    diff: "FKTP adalah fasilitas tingkat pertama (Puskesmas, Klinik Pratama, Dokter Praktik); FKRTL adalah fasilitas rujukan tingkat lanjutan (Rumah Sakit, Klinik Utama).",
  },
  {
    pair: "P-Care vs VClaim",
    diff: "P-Care digunakan untuk administrasi pelayanan dan rujukan di FKTP; VClaim digunakan untuk penerbitan SEP dan administrasi klaim di FKRTL.",
  },
  {
    pair: "Kapitasi vs INA-CBG",
    diff: "Kapitasi merupakan metode pembayaran praupaya bulanan di FKTP; INA-CBG merupakan sistem pengelompokan dan pembayaran paket kasus di FKRTL.",
  },
  {
    pair: "Klaim vs Tagihan",
    diff: "Klaim adalah pengajuan pembayaran manfaat oleh faskes sesuai mekanisme JKN; tagihan bersifat umum dan tidak selalu identik dengan klaim yang memenuhi syarat.",
  },
  {
    pair: "Verifikasi vs Audit",
    diff: "Verifikasi adalah pemeriksaan kesesuaian klaim sebelum pembayaran; Audit memiliki ruang lingkup evaluasi klinis/kepatuhan yang lebih luas.",
  },
  {
    pair: "Pending Klaim vs Dispute Klaim",
    diff: "Pending berarti menunggu kelengkapan dokumen atau klarifikasi; Dispute adalah perselisihan atas hasil verifikasi atau nilai klaim.",
  },
  {
    pair: "Fraud vs Error",
    diff: "Fraud mengandung unsur kesengajaan untuk memperoleh keuntungan finansial secara curang; Error dapat terjadi karena kekeliruan administratif tanpa unsur kesengajaan.",
  },
  {
    pair: "Diagnosis vs Kode Diagnosis",
    diff: "Diagnosis adalah penilaian medis oleh dokter; Kode Diagnosis adalah representasi terstandar (ICD-10) untuk dokumentasi dan pengodean klaim.",
  },
  {
    pair: "KRIS vs Kelas Rawat",
    diff: "KRIS adalah standar minimum fasilitas ruang rawat inap sesuai Perpres 59/2024; kelas rawat administratif lama tidak boleh diasumsikan identik dengan standar KRIS.",
  },
];

export const MICROCOPY_ITEMS = [
  {
    komponen: "Button Masuk",
    baku: "Masuk ke Akun",
    penjelasan: "Jelas, tidak menggunakan istilah asing 'Login' atau 'Sign In'.",
  },
  {
    komponen: "Validasi Identitas Tunggal",
    baku: "Nomor Induk Kependudukan (NIK) harus terdiri dari 16 digit angka.",
    penjelasan: "Menyebutkan nama panjang istilah pada penyebutan pertama diikuti singkatannya.",
  },
  {
    komponen: "Informasi Tunggakan vs Denda",
    baku: "Lunasi Tunggakan Iuran atau ikuti Program REHAB untuk mengaktifkan kembali Status Kepesertaan.",
    penjelasan: "Tidak menyamakan tunggakan iuran bulanan dengan Denda Pelayanan Rawat Inap (RITL 45 hari).",
  },
  {
    komponen: "Status Pengajuan Klaim FKRTL",
    baku: "Berkas klaim INA-CBG berhasil dikirim melalui VClaim dan sedang dalam tahap Verifikasi Klaim.",
    penjelasan: "Membedakan sistem VClaim (FKRTL) dari P-Care (FKTP) secara spesifik.",
  },
  {
    komponen: "Alur Pelayanan Kronis FKTP",
    baku: "Jadwal kontrol Prolanis & pengambilan obat Program Rujuk Balik (PRB) di FKTP Anda telah terkonfirmasi.",
    penjelasan: "Menggunakan nomenklatur resmi program pemeliharaan penyakit kronis BPJS Kesehatan.",
  },
  {
    komponen: "Konfirmasi Tindakan Destruktif",
    baku: "Batalkan pendaftaran Antrean Online pada poli ini?",
    penjelasan: "Eksplisit dan menghindari tombol ambigu seperti 'OK' atau 'Yes'.",
  },
];

function getStatusBadgeStyle(status: OfficialGlossaryItem["statusLabel"]) {
  switch (status) {
    case "Definisi regulatif":
      return "bg-emerald-50 text-[#00803f] border-emerald-200";
    case "Ringkasan operasional":
      return "bg-blue-50 text-[#003366] border-blue-200";
    case "Istilah teknis":
      return "bg-purple-50 text-purple-800 border-purple-200";
    case "Perlu validasi internal":
      return "bg-amber-50 text-amber-800 border-amber-200";
  }
}

export function BpjsUxWriting() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<GlossaryCategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeViewTab, setActiveViewTab] = useState<"glosarium" | "disambiguasi" | "regulasi">(
    "glosarium"
  );

  const copyGlossary = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const filteredGlossary = useMemo(() => {
    return OFFICIAL_GLOSSARY_ITEMS.filter((item) => {
      const matchCat = activeCategory === "all" || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchCat;
      const matchSearch =
        item.istilah.toLowerCase().includes(q) ||
        item.singkatan.toLowerCase().includes(q) ||
        item.pengertian.toLowerCase().includes(q) ||
        item.sumber.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="ux-writing" className="scroll-mt-24 space-y-8" aria-label="UX Writing & Glosarium JKN">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009b4d] uppercase tracking-widest mb-2">
            <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-4 h-4 object-contain" />
            <span>Spesifikasi PRD §6 • Glosarium Resmi JKN v1.1 (Perpres 59/2024)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] tracking-tight">
            Pedoman UX Writing & Glosarium Resmi JKN
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg max-w-3xl leading-relaxed">
            Standar kebahasaan dan nomenklatur resmi berbasis regulasi JKN (UU SJSN, Perpres 82/2018 jo. Perpres 59/2024, Permenkes 3/2023, Permenkes 26/2021, & Permenkes 16/2019) untuk menjamin akurasi hukum, konsistensi antarmuka, serta nada suara yang inklusif.
          </p>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <a
            href="/microcopy.json"
            download="bpjs-microcopy.json"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-[#003366] border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-[#009b4d] transition"
          >
            <Download size={14} className="text-[#009b4d]" />
            <span>Pustaka JSON</span>
          </a>
          <a
            href="/microcopy.csv"
            download="bpjs-microcopy.csv"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-[#003366] border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-[#0078c8] transition"
          >
            <Download size={14} className="text-[#0078c8]" />
            <span>Pustaka CSV</span>
          </a>
        </div>
      </div>

      {/* Status & Kaidah Penggunaan Banner (Glosarium §1) */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-[#003366] via-[#004080] to-[#002244] text-white shadow-md border border-blue-400/20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300">
              <Scale size={14} />
              <span>Kaidah Penulisan Nomenklatur Resmi (Glosarium JKN v1.1)</span>
            </div>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Gunakan <strong>nama panjang istilah pada penyebutan pertama</strong>, kemudian diikuti singkatannya di dalam kurung. Jangan menyamakan istilah yang memiliki konsekuensi hukum dan administrasi berbeda (seperti <strong>PBI vs PBPU</strong>, <strong>PPU vs BP Pensiunan</strong>, <strong>Tunggakan Iuran vs Denda Pelayanan</strong>, atau <strong>P-Care vs VClaim</strong>).
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0 text-[11px]">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold">
              ● Definisi Regulatif
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/20 border border-blue-400/40 text-blue-200 font-bold">
              ● Ringkasan Operasional
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-400/40 text-purple-200 font-bold">
              ● Istilah Teknis
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200 font-bold">
              ● Validasi Internal
            </span>
          </div>
        </div>
      </div>

      {/* Sub-navigation Switcher: 1. Glosarium 6 Domain | 2. 13 Istilah Sering Tertukar | 3. 6 Sumber Regulasi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveViewTab("glosarium")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeViewTab === "glosarium"
                ? "bg-[#003366] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <BookOpen size={14} className={activeViewTab === "glosarium" ? "text-emerald-300" : "text-[#009b4d]"} />
            <span>Glosarium Baku 6 Domain ({OFFICIAL_GLOSSARY_ITEMS.length} Istilah)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveViewTab("disambiguasi")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeViewTab === "disambiguasi"
                ? "bg-[#003366] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <AlertTriangle size={14} className={activeViewTab === "disambiguasi" ? "text-amber-300" : "text-amber-600"} />
            <span>Istilah Sering Tertukar ({DISAMBIGUATION_PAIRS.length} Pasangan)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveViewTab("regulasi")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeViewTab === "regulasi"
                ? "bg-[#003366] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Scale size={14} className={activeViewTab === "regulasi" ? "text-sky-300" : "text-[#0078c8]"} />
            <span>Landasan Regulasi Resmi (6 Sumber JDIH)</span>
          </button>
        </div>

        {/* Search Input (when on Glosarium tab) */}
        {activeViewTab === "glosarium" && (
          <div className="relative w-full sm:w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Cari istilah, singkatan (KRIS, PRB, REHAB)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#009b4d] bg-slate-50"
            />
          </div>
        )}
      </div>

      {/* Main Content Grid — Balanced Fixed-Height Side-by-Side Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Columns: Dynamic Explorer (Glosarium / Disambiguasi / Regulasi) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md flex flex-col lg:h-[560px]">
          {activeViewTab === "glosarium" && (
            <div className="flex flex-col h-full space-y-3.5 min-h-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-200 shrink-0">
                <h3 className="text-base sm:text-lg font-bold text-[#003366] flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-[#009b4d]" />
                  <span>Glosarium Istilah Baku JKN (Domain A–F)</span>
                </h3>
                <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200 font-bold">
                  {filteredGlossary.length} / {OFFICIAL_GLOSSARY_ITEMS.length} Istilah
                </span>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mr-1">
                  <Filter size={12} /> Domain:
                </span>
                {GLOSSARY_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      activeCategory === cat.id
                        ? "bg-[#009b4d] text-white shadow-2xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>

              {/* Scrollable Glossary Cards */}
              <div className="space-y-2.5 flex-1 overflow-y-auto pr-1.5 min-h-0">
                {filteredGlossary.length === 0 ? (
                  <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                    Tidak ditemukan istilah yang cocok dengan pencarian <strong>"{searchQuery}"</strong>.
                  </div>
                ) : (
                  filteredGlossary.map((g, i) => (
                    <div
                      key={`${g.category}-${g.istilah}-${i}`}
                      className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200 space-y-1.5 hover:border-emerald-300 transition"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-extrabold text-[#003366] text-xs sm:text-sm">
                              {g.istilah}
                            </span>
                            {g.singkatan !== "—" && (
                              <span className="px-2 py-0.5 rounded-md bg-[#009b4d]/10 text-[#00803f] border border-[#009b4d]/30 font-mono text-[11px] font-extrabold">
                                {g.singkatan}
                              </span>
                            )}
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeStyle(
                                g.statusLabel
                              )}`}
                            >
                              {g.statusLabel}
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">
                            Domain 3.{g.category} • {g.categoryLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            copyGlossary(
                              g.singkatan !== "—" ? `${g.istilah} (${g.singkatan})` : g.istilah,
                              `g-${i}`
                            )
                          }
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#003366] hover:bg-slate-200/60 transition cursor-pointer shrink-0"
                          title="Salin Istilah Baku"
                        >
                          {copiedKey === `g-${i}` ? (
                            <Check size={14} className="text-[#009b4d]" />
                          ) : (
                            <Copy size={14} />
                          )}
                        </button>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed">{g.pengertian}</p>

                      {g.tidakDisarankan && (
                        <div className="text-[11px] text-rose-700 flex items-center gap-1.5 bg-rose-50/80 px-2.5 py-1 rounded-lg border border-rose-200/70">
                          <XCircle size={13} className="text-rose-500 shrink-0" />
                          <span>
                            Hindari: <del className="font-semibold">{g.tidakDisarankan}</del>
                          </span>
                        </div>
                      )}

                      <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-200/70">
                        <span>
                          <strong>Rujukan:</strong> {g.sumber}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeViewTab === "disambiguasi" && (
            <div className="flex flex-col h-full space-y-3.5 min-h-0">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 shrink-0">
                <h3 className="text-base sm:text-lg font-bold text-[#003366] flex items-center gap-2">
                  <AlertTriangle size={18} className="text-amber-600" />
                  <span>13 Pasangan Istilah yang Sering Tertukar</span>
                </h3>
                <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                  Glosarium §4
                </span>
              </div>

              <div className="space-y-2.5 flex-1 overflow-y-auto pr-1.5 min-h-0">
                {DISAMBIGUATION_PAIRS.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-amber-50/40 border border-amber-200/80 space-y-1 hover:border-amber-400 transition"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-xs sm:text-sm text-[#003366]">
                        {idx + 1}. {item.pair}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-amber-800 border border-amber-200">
                        Jangan Disamakan
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{item.diff}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeViewTab === "regulasi" && (
            <div className="flex flex-col h-full space-y-3.5 min-h-0">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 shrink-0">
                <h3 className="text-base sm:text-lg font-bold text-[#003366] flex items-center gap-2">
                  <Scale size={18} className="text-[#0078c8]" />
                  <span>6 Landasan Sumber Utama Regulasi JKN</span>
                </h3>
                <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0078c8] border border-blue-200 font-bold">
                  Glosarium §2 & §7
                </span>
              </div>

              <div className="space-y-2.5 flex-1 overflow-y-auto pr-1.5 min-h-0">
                {REGULATORY_SOURCES.map((reg) => (
                  <div
                    key={reg.no}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 hover:border-blue-300 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-extrabold text-xs sm:text-sm text-[#003366]">
                        {reg.no}. {reg.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#0078c8] border border-blue-200 text-[10px] font-bold shrink-0">
                        {reg.publisher}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{reg.desc}</p>
                    {reg.url.startsWith("http") && (
                      <a
                        href={reg.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#009b4d] hover:underline pt-0.5"
                      >
                        <span>Buka Dokumen JDIH Resmi</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                ))}

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <ShieldAlert size={14} className="text-amber-700" />
                    <span>Catatan Pembaruan Regulasi & Batas Cakupan Kamus Kompetensi</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Perpres 59/2024 mengubah Perpres 82/2018; selalu gunakan naskah konsolidasi terbaru. Adapun Perdir BPJS Kesehatan Nomor 59 Tahun 2020 berorientasi pada kompetensi SDM/jabatan internal, bukan kamus istilah manfaat/klaim JKN.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right 5 Columns: Compact, Non-Stretched Microcopy & Voice Tone Panel */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md flex flex-col lg:h-[560px] space-y-3.5">
          {/* Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 shrink-0">
            <h3 className="text-base sm:text-lg font-bold text-[#003366] flex items-center gap-2">
              <FileText size={18} className="text-[#0078c8]" />
              <span>Kaidah Microcopy & Voice & Tone</span>
            </h3>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold">
              EYD V & KBBI
            </span>
          </div>

          {/* Compact 3-Pillar Voice & Tone Strip */}
          <div className="grid grid-cols-3 gap-2 shrink-0">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
              <span className="text-[11px] font-extrabold text-[#003366] block">1. Lugas & Presisi</span>
              <p className="text-[10px] text-slate-600 leading-snug mt-0.5">
                Bedakan tegas <em>Tunggakan Iuran</em> vs <em>Denda Pelayanan</em>.
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
              <span className="text-[11px] font-extrabold text-[#00803f] block">2. Solutif & Empati</span>
              <p className="text-[10px] text-slate-600 leading-snug mt-0.5">
                Arahkan kendala iuran ke solusi resmi (<em>Program REHAB</em>).
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
              <span className="text-[11px] font-extrabold text-[#0078c8] block">3. Nama Panjang</span>
              <p className="text-[10px] text-slate-600 leading-snug mt-0.5">
                Tulis istilah lengkap sebelum singkatan (<em>FKTP</em>, <em>PRB</em>).
              </p>
            </div>
          </div>

          {/* 2-Column Compact Grid for Microcopy Items (Scrollable if needed, never stretches downward) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1 overflow-y-auto pr-1 min-h-0 content-start">
            {MICROCOPY_ITEMS.map((m, i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-slate-50/90 border border-slate-200 flex flex-col justify-between gap-1.5 hover:border-blue-300 transition"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-1 text-[11px]">
                    <span className="font-extrabold text-[#003366] truncate">{m.komponen}</span>
                    <button
                      type="button"
                      onClick={() => copyGlossary(m.baku, `m-${i}`)}
                      className="text-slate-400 hover:text-[#003366] transition cursor-pointer shrink-0"
                      title="Salin Microcopy"
                    >
                      {copiedKey === `m-${i}` ? (
                        <Check size={12} className="text-[#009b4d]" />
                      ) : (
                        <Copy size={12} />
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-[10px] text-[#00803f] bg-emerald-50/90 border border-emerald-200 px-2 py-1 rounded-lg font-bold leading-snug line-clamp-2">
                    "{m.baku}"
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 leading-snug line-clamp-2">{m.penjelasan}</p>
              </div>
            ))}
          </div>

          {/* Compact Footer Governance Strip */}
          <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-2.5 shrink-0">
            <Sparkles size={15} className="text-[#009b4d] shrink-0" />
            <p className="text-[10px] text-slate-700 leading-snug">
              <strong>Tata Kelola Lintas Sistem (Glosarium §6):</strong> Petakan kode istilah baku pada skema API <em>Mobile JKN, P-Care, VClaim, I-Care JKN, & Antrean Online</em>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
