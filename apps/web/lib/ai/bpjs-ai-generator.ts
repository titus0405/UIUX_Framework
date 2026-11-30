import type { Data } from "@measured/puck";
import type { BpjsPuckProps } from "@/lib/puck/puck-config";

export type AiUiStylePreset = "auto" | "dashboard" | "form" | "portal";

export type AiProviderOption =
  | "auto"
  | "openrouter"
  | "local-ai"
  | "gemini"
  | "openai"
  | "bpjs-smart-engine";

export interface AiUiGenerationResult {
  title: string;
  summary: string;
  engine: "openrouter" | "local-ai" | "gemini" | "openai" | "bpjs-smart-engine";
  model?: string;
  fallbackReason?: string;
  componentsUsed: string[];
  data: Data<BpjsPuckProps>;
}

export const OPENROUTER_MODEL_PRESETS: { id: string; label: string }[] = [
  { id: "openrouter/free", label: "OpenRouter Free Router (Gratis Otomatis — Tanpa Kredit)" },
  { id: "meta-llama/llama-3.3-70b-instruct:free", label: "Llama 3.3 70B Instruct (Free)" },
  { id: "google/gemma-3-27b-it:free", label: "Google Gemma 3 27B (Free)" },
  { id: "qwen/qwen3-coder:free", label: "Qwen3 Coder (Free)" },
  { id: "mistralai/mistral-small-3.1-24b-instruct:free", label: "Mistral Small 3.1 24B (Free)" },
  { id: "openrouter/auto", label: "OpenRouter Auto (Berbayar — Butuh Kredit)" },
  { id: "google/gemini-2.5-flash", label: "Google Gemini 2.5 Flash (Berbayar)" },
  { id: "openai/gpt-4o-mini", label: "OpenAI GPT-4o Mini (Berbayar)" },
  { id: "anthropic/claude-3.5-sonnet", label: "Anthropic Claude 3.5 Sonnet (Berbayar)" },
];

export const LOCAL_AI_MODEL_PRESETS: { id: string; label: string }[] = [
  { id: "qwen2.5:7b", label: "Qwen 2.5 7B (Ollama)" },
  { id: "qwen2.5-coder:7b", label: "Qwen 2.5 Coder 7B (Ollama)" },
  { id: "gemma3:4b", label: "Gemma 3 4B (Ringan)" },
  { id: "llama3.1:8b", label: "Llama 3.1 8B" },
];

export interface AiProviderSettings {
  provider: AiProviderOption;
  openRouterModel: string;
  openRouterKey: string;
  localBaseUrl: string;
  localModel: string;
  stylePreset: AiUiStylePreset;
}

export const AI_SETTINGS_STORAGE_KEY = "bpjs-ai-provider-settings-v1";

export function loadAiProviderSettings(): AiProviderSettings | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AI_SETTINGS_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AiProviderSettings;
  } catch {
    return null;
  }
}

export function saveAiProviderSettings(settings: AiProviderSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(AI_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function clearAiProviderSettings(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(AI_SETTINGS_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

type PuckContentItem = {
  type: keyof BpjsPuckProps;
  props: Record<string, unknown>;
};

export const AI_PROMPT_SUGGESTIONS: { label: string; prompt: string }[] = [
  {
    label: "Dashboard Klaim FKRTL",
    prompt:
      "Buatkan dashboard monitoring klaim FKRTL dengan 3 kartu KPI statistik, pencarian faskes, tabel status pengajuan klaim, dan progress verifikasi.",
  },
  {
    label: "Form Pendaftaran PBPU + Upload KTP",
    prompt:
      "Buatkan formulir pendaftaran peserta mandiri PBPU baru dengan stepper 3 tahap, input NIK, nama lengkap, pilihan kelas KRIS, tanggal lahir, upload berkas KTP & KK, serta tombol simpan.",
  },
  {
    label: "Halaman Rujukan & Antrean Online",
    prompt:
      "Buatkan halaman pembuatan rujukan FKRTL dan antrean poli dengan alert informasi, filter tanggal kunjungan, pilih faskes tujuan, jadwal dokter, dan timeline alur layanan.",
  },
  {
    label: "Portal Cek & Cicilan Iuran (REHAB)",
    prompt:
      "Buatkan halaman cek tunggakan iuran JKN dan simulasi Program REHAB dengan banner informasi, 3 metrik tagihan, tabel rincian peserta keluarga, dan accordion FAQ.",
  },
  {
    label: "Halaman Pengaduan Layanan 165",
    prompt:
      "Buatkan halaman pengaduan layanan peserta JKN dengan form keluhan (kategori, deskripsi textarea, lampiran bukti), switch notifikasi WA, dan FAQ accordion.",
  },
  {
    label: "Halaman Login Petugas FKTP",
    prompt:
      "Buatkan halaman login petugas P-Care FKTP dengan alert keamanan, input kode faskes/NIK, kata sandi, checkbox ingat perangkat, dan tautan lupa password.",
  },
];

function uid(prefix: string, idx: number): string {
  return `ai-${prefix}-${Date.now().toString(36)}-${idx}`;
}

function extractTitle(prompt: string): string {
  const clean = prompt
    .replace(/^(tolong|mohon|buatkan|buat|bikinkan|generate|create|build)\s+/i, "")
    .replace(/^(halaman|page|ui|tampilan|layar|menu)\s+/i, "")
    .split(/\s+(dengan|yang|berisi|untuk|menggunakan|with)\s+/i)[0]
    .trim();

  if (!clean) return "Portal Layanan BPJS Kesehatan";
  const words = clean.split(/\s+/).slice(0, 6).join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * Deterministic, domain-aware BPJS UI Composer.
 * Produces rich, valid Puck `Data<BpjsPuckProps>` JSON tailored to Indonesian/English prompts
 * using official BPJS BEM components (PRD §3 & §4) with zero external dependencies.
 */
export function generateBpjsUiFromPrompt(
  rawPrompt: string,
  stylePreset: AiUiStylePreset = "auto"
): AiUiGenerationResult {
  const prompt = rawPrompt.trim() || "Dashboard Layanan Peserta BPJS Kesehatan";
  const lower = prompt.toLowerCase();
  const title = extractTitle(prompt);

  let seq = 1;
  const content: PuckContentItem[] = [];
  const zones: Record<string, PuckContentItem[]> = {};

  const push = (type: keyof BpjsPuckProps, props: Record<string, unknown>) => {
    const id = uid(type.toLowerCase(), seq++);
    content.push({ type, props: { ...props, id } });
    return id;
  };

  // Detect domain intents
  const isLogin = /\b(login|masuk|sign\s*in|autentikasi|password|kata sandi)\b/i.test(lower);
  const isDashboard =
    stylePreset === "dashboard" ||
    /\b(dashboard|monitoring|analitik|kpi|statistik|metrik|rekap|laporan|eksekutif)\b/i.test(lower);
  const isForm =
    stylePreset === "form" ||
    /\b(form|formulir|daftar|pendaftaran|registrasi|pengajuan|pengaduan|keluhan|input|mutasi|ubah data|buat antrean)\b/i.test(
      lower
    );
  const isTable = /\b(tabel|table|daftar|list|data|peserta|klaim|riwayat|rincian|filter|pencarian)\b/i.test(
    lower
  );
  const isIuran = /\b(iuran|tagihan|tunggakan|rehab|bayar|pembayaran|pbpu|mandiri)\b/i.test(lower);
  const isRujukan = /\b(rujukan|antrean|faskes|fkrtl|fktp|poli|dokter|kunjungan|jadwal)\b/i.test(lower);
  const isKlaim = /\b(klaim|verifikasi|inacbg|vclaim|rumah sakit)\b/i.test(lower);
  const isPengaduan = /\b(pengaduan|keluhan|aduan|tiket bantuan|165|cs)\b/i.test(lower);
  const wantsUpload = /\b(upload|unggah|berkas|dokumen|ktp|kk|lampiran|foto|pdf)\b/i.test(lower);
  const wantsDate = /\b(tanggal|jadwal|periode|lahir|kunjungan|date|waktu)\b/i.test(lower);
  const wantsStepper = /\b(stepper|tahap|langkah|wizard|bertahap|multi-step)\b/i.test(lower);
  const wantsFaq = /\b(faq|accordion|pertanyaan|bantuan|panduan)\b/i.test(lower);
  const wantsTimeline = /\b(timeline|alur|proses|riwayat|tracking|status)\b/i.test(lower);
  const wantsTabs = /\b(tab|tabs|kategori|segmen)\b/i.test(lower);
  const wantsProgress = /\b(progress|progres|persentase|capaian|verifikasi)\b/i.test(lower);
  const wantsModal = /\b(modal|dialog|konfirmasi|popup)\b/i.test(lower);
  const wantsBanner = /\b(banner|pengumuman|info penting|rehab)\b/i.test(lower);
  const wantsSwitch = /\b(switch|toggle|notifikasi|wa|whatsapp|pengaturan|setting)\b/i.test(lower);

  // 1. Always start with Corporate AppBar
  push("AppBar", {
    title: title.length > 42 ? `${title.slice(0, 42)}...` : title,
    subTitle: isKlaim
      ? "Sistem Informasi Verifikasi Klaim BPJS Kesehatan"
      : isIuran
      ? "Layanan Informasi Iuran & Program REHAB JKN"
      : isRujukan
      ? "Sistem Rujukan Berjenjang & Antrean Online JKN"
      : isLogin
      ? "Autentikasi Terintegrasi BPJS Kesehatan"
      : "Portal Layanan Digital BPJS Kesehatan",
    userName: isLogin ? "Tamu" : isKlaim ? "Verifikator KC" : "Peserta JKN",
    showSearch: !isLogin,
  });

  // 2. Breadcrumb (except Login)
  if (!isLogin) {
    push("Breadcrumb", {
      homeText: "Beranda",
      sectionText: isKlaim
        ? "Klaim FKRTL"
        : isIuran
        ? "Iuran & REHAB"
        : isRujukan
        ? "Rujukan & Antrean"
        : isPengaduan
        ? "Layanan 165"
        : "Layanan JKN",
      currentText: title,
    });
  }

  // 3. Banner / Alert context
  if (wantsBanner || isIuran) {
    push("Banner", {
      text: isIuran
        ? "Program REHAB (Rencana Pembayaran Bertahap) tersedia untuk mencicil tunggakan iuran hingga 12 bulan."
        : `Informasi Layanan: ${title} — pastikan data kepesertaan JKN Anda aktif.`,
      ctaText: isIuran ? "Simulasi REHAB" : "Pelajari Selengkapnya",
      type: "info",
    });
  }

  if (isLogin || /\b(alert|peringatan|keamanan|informasi|catatan)\b/i.test(lower)) {
    push("Alert", {
      title: isLogin ? "Keamanan Akun BPJS Kesehatan" : `Petunjuk ${title}`,
      message: isLogin
        ? "Gunakan kredensial resmi terdaftar. Jangan bagikan kata sandi atau kode OTP Anda kepada pihak mana pun."
        : "Pastikan seluruh data diisi sesuai identitas KTP / Kartu Indonesia Sehat (KIS) yang berlaku.",
      type: isLogin ? "warning" : "info",
    });
  }

  // 4. LOGIN FLOW
  if (isLogin) {
    const cardId = push("Card", {
      title,
      subtitle: "Masuk menggunakan NIK, Nomor Kartu JKN, atau Kode Faskes terdaftar.",
      bordered: true,
      shadow: "md",
    });

    zones[`${cardId}:card-body`] = [
      {
        type: "TextField",
        props: {
          id: uid("field", seq++),
          label: /\bfktp|petugas|faskes\b/i.test(lower)
            ? "Kode Faskes / Username Petugas"
            : "NIK / Nomor Kartu JKN",
          placeholder: /\bfktp|petugas|faskes\b/i.test(lower)
            ? "Contoh: 0124B001 atau nama@bpjs-kesehatan.go.id"
            : "Masukkan 16 digit NIK atau 13 digit No. JKN",
          helperText: "Data terenkripsi sesuai standar keamanan informasi BPJS Kesehatan",
          required: true,
          hasError: false,
          errorMessage: "",
        },
      },
      {
        type: "TextField",
        props: {
          id: uid("field", seq++),
          label: "Kata Sandi",
          placeholder: "Masukkan kata sandi Anda...",
          helperText: "Minimal 8 karakter kombinasi huruf dan angka",
          required: true,
          hasError: false,
          errorMessage: "",
        },
      },
      {
        type: "Checkbox",
        props: {
          id: uid("chk", seq++),
          label: "Ingat saya pada perangkat ini",
          checked: true,
          helperText: "Nonaktifkan bila menggunakan komputer bersama di loket faskes",
        },
      },
      {
        type: "Button",
        props: {
          id: uid("btn", seq++),
          label: "Masuk ke Layanan",
          variant: "primary",
          size: "normal",
          fullWidth: true,
        },
      },
      {
        type: "Link",
        props: {
          id: uid("lnk", seq++),
          text: "Lupa kata sandi? Klik untuk pemulihan akun →",
          url: "#",
        },
      },
    ];
  } else {
    // 5. Section Heading
    push("SectionHeading", {
      badge: isKlaim
        ? "Monitoring FKRTL"
        : isIuran
        ? "Keuangan & Iuran"
        : isRujukan
        ? "Pelayanan Faskes"
        : isForm
        ? "Formulir Digital"
        : "BPJS Design System",
      title,
      description: `Antarmuka dihasilkan otomatis dari prompt Anda menggunakan standar komponen BEM BPJS Kesehatan dan kepatuhan WCAG 2.1 AA.`,
    });

    // 6. Stepper if multi-step
    if (wantsStepper) {
      push("Stepper", {
        step1: isRujukan ? "Pilih Faskes & Poli" : "Data Identitas Peserta",
        step2: isRujukan ? "Jadwal Dokter" : wantsUpload ? "Unggah Dokumen" : "Detail Layanan",
        step3: "Verifikasi & Konfirmasi",
        currentStep: "1",
      });
    }

    // 7. Tabs if requested or dashboard
    if (wantsTabs) {
      push("Tabs", {
        tab1: isKlaim ? "Menunggu Verifikasi" : isIuran ? "Tagihan Aktif" : "Ringkasan",
        tab2: isKlaim ? "Disetujui" : isIuran ? "Riwayat Bayar" : "Daftar Data",
        tab3: isKlaim ? "Pending / Perbaikan" : isIuran ? "Program REHAB" : "Pengaturan",
        activeTab: "1",
      });
    }

    // 8. KPI StatCards Grid (Dashboard / Iuran / Klaim)
    if (isDashboard || isIuran || isKlaim) {
      const gridId = push("Grid2Col", { gap: "md", ratio: "1:1" });
      zones[`${gridId}:col-left`] = [
        {
          type: "StatCard",
          props: {
            id: uid("stat", seq++),
            title: isKlaim
              ? "Total Klaim FKRTL Bulan Ini"
              : isIuran
              ? "Total Tagihan Keluarga"
              : "Total Peserta Aktif",
            value: isKlaim ? "1.428 Berkas" : isIuran ? "Rp 84.000" : "24.850",
            trendText: isKlaim
              ? "+12,4% dari bulan lalu"
              : isIuran
              ? "2 peserta menunggak • Jatuh tempo tgl 10"
              : "+4,8% kepesertaan aktif",
            trendType: isIuran ? "negative" : "positive",
            theme: "green",
          },
        },
      ];
      zones[`${gridId}:col-right`] = [
        {
          type: "StatCard",
          props: {
            id: uid("stat", seq++),
            title: isKlaim
              ? "Klaim Terverifikasi Layak"
              : isIuran
              ? "Status Kepesertaan JKN"
              : "Tingkat Kepatuhan SLA",
            value: isKlaim ? "94,2%" : isIuran ? "Aktif (KRIS)" : "98,6%",
            trendText: isKlaim
              ? "Rata-rata verifikasi 4 hari kerja"
              : isIuran
              ? "Autodebet tersedia"
              : "Sesuai standar pelayanan BPJS",
            trendType: "positive",
            theme: "navy",
          },
        },
      ];

      if (wantsProgress || isKlaim) {
        push("ProgressBar", {
          label: isKlaim
            ? "Progres Verifikasi Klaim Periode Berjalan"
            : "Kelengkapan Verifikasi Data",
          percentage: isKlaim ? 84 : 75,
        });
      }
    }

    // 9. Form Layout (when form/registration/complaint/referral requested)
    if (isForm || isPengaduan || isRujukan) {
      const formId = push("FormLayout", {
        title: isPengaduan
          ? "Formulir Pengaduan Layanan JKN (Care Center 165)"
          : isRujukan
          ? "Formulir Rujukan & Pendaftaran Antrean Faskes"
          : `Formulir ${title}`,
        description: "Lengkapi kolom bertanda bintang (*) dengan data yang valid.",
        columns: "2",
      });

      const fields: PuckContentItem[] = [
        {
          type: "TextField",
          props: {
            id: uid("tf", seq++),
            label: "NIK / Nomor Kartu JKN",
            placeholder: "Masukkan 16 digit NIK atau 13 digit No. JKN",
            helperText: "Otomatis tervalidasi dengan Dukcapil & Master Peserta",
            required: true,
            hasError: false,
            errorMessage: "",
          },
        },
        {
          type: "TextField",
          props: {
            id: uid("tf", seq++),
            label: "Nama Lengkap Peserta",
            placeholder: "Sesuai KTP / Kartu Keluarga",
            helperText: "",
            required: true,
            hasError: false,
            errorMessage: "",
          },
        },
        {
          type: "Select",
          props: {
            id: uid("sel", seq++),
            label: isRujukan
              ? "Faskes / Poli Tujuan"
              : isPengaduan
              ? "Kategori Pengaduan"
              : "Segmen / Kelas Kepesertaan",
            option1: isRujukan
              ? "RS Fatmawati — Poli Penyakit Dalam"
              : isPengaduan
              ? "Pelayanan Fasilitas Kesehatan (FKTP/FKRTL)"
              : "PBPU Mandiri — Standar KRIS",
            option2: isRujukan
              ? "RSUP Dr. Sardjito — Poli Jantung"
              : isPengaduan
              ? "Administrasi Kepesertaan & Mutasi Data"
              : "PPU Swasta / Badan Usaha",
            option3: isRujukan
              ? "RSUD Dr. Soetomo — Poli Anak"
              : isPengaduan
              ? "Kendala Pembayaran Iuran / Program REHAB"
              : "PBI Jaminan Kesehatan",
            required: true,
          },
        },
      ];

      if (wantsDate || isRujukan) {
        fields.push({
          type: "DatePicker",
          props: {
            id: uid("dt", seq++),
            label: isRujukan ? "Tanggal Rencana Kunjungan" : "Tanggal Lahir / Efektif",
            placeholder: "DD/MM/YYYY",
            helperText: "Pilih tanggal operasional layanan faskes",
            required: true,
          },
        });
      }

      if (isPengaduan || /\b(deskripsi|catatan|keluhan|alamat|textarea|keterangan)\b/i.test(lower)) {
        fields.push({
          type: "Textarea",
          props: {
            id: uid("ta", seq++),
            label: isPengaduan ? "Uraian Keluhan / Kronologi" : "Catatan Tambahan",
            placeholder: "Tuliskan detail informasi secara jelas dan ringkas...",
            rows: 4,
            helperText: "Maksimal 500 karakter",
          },
        });
      }

      if (wantsUpload) {
        fields.push({
          type: "FileUpload",
          props: {
            id: uid("up", seq++),
            label: isPengaduan
              ? "Lampiran Bukti Pendukung"
              : "Unggah Berkas KTP / KK / Surat Rujukan",
            hint: "Format PDF, JPG, atau PNG maksimal 2 MB",
            accept: ".pdf,.jpg,.jpeg,.png",
          },
        });
      }

      if (wantsSwitch) {
        fields.push({
          type: "Switch",
          props: {
            id: uid("sw", seq++),
            label: "Aktifkan Notifikasi Status via WhatsApp & Aplikasi",
            checked: true,
            description: "Kirim pembaruan otomatis setiap ada perubahan status pengajuan.",
          },
        });
      }

      fields.push({
        type: "ButtonGroup",
        props: {
          id: uid("bg", seq++),
          primaryText: isRujukan ? "Buat Antrean Sekarang" : "Kirim & Simpan",
          secondaryText: "Simpan Draf",
          dangerText: "Batal",
        },
      });

      zones[`${formId}:form-fields`] = fields;
    }

    // 10. Search + Data Table (Dashboard / Table / Klaim / Iuran)
    if (isTable || isDashboard || isKlaim || isIuran) {
      push("SearchField", {
        placeholder: isKlaim
          ? "Cari nomor SEP, kode FKRTL, atau nama pasien..."
          : isIuran
          ? "Cari nama anggota keluarga atau nomor kartu JKN..."
          : "Cari nomor kartu JKN, NIK, atau nama faskes...",
        buttonLabel: "Cari Data",
      });

      push("Table", {
        title: isKlaim
          ? "Daftar Pengajuan Klaim FKRTL"
          : isIuran
          ? "Rincian Status Iuran Peserta Keluarga"
          : isRujukan
          ? "Daftar Rujukan & Antrean Aktif"
          : `Tabel Data ${title}`,
        col1: isKlaim ? "No. SEP" : "No. Kartu JKN",
        col2: isKlaim ? "Fasilitas Kesehatan" : "Nama Peserta",
        col3: isKlaim ? "Nominal Klaim" : isIuran ? "Total Tagihan" : "Faskes Tk. 1",
        col4: "Status",
      });

      push("Pagination", {
        currentPage: 1,
        totalPages: 5,
      });
    }

    // 11. Timeline if requested or rujukan
    if (wantsTimeline || isRujukan) {
      push("Timeline", {
        step1: "1. Verifikasi Rujukan FKTP",
        desc1: "Surat rujukan berjenjang diverifikasi otomatis melalui sistem P-Care & VClaim.",
        step2: "2. Pendaftaran Antrean Poli",
        desc2: "Peserta memilih tanggal kunjungan dan dokter spesialis tujuan.",
        step3: "3. Check-In & Pelayanan Poli",
        desc3: "Validasi biometrik sidik jari di faskes sebelum masuk ruang pemeriksaan.",
      });
    }

    // 12. FAQ Accordion if requested or iuran/pengaduan
    if (wantsFaq || isIuran || isPengaduan) {
      push("Accordion", {
        title1: isIuran
          ? "Bagaimana cara mendaftar Program REHAB untuk tunggakan iuran?"
          : "Bagaimana cara memastikan status kepesertaan JKN aktif?",
        content1: isIuran
          ? "Peserta PBPU dengan tunggakan 4–24 bulan dapat mendaftar cicilan REHAB melalui menu Info Iuran di Mobile JKN atau Care Center 165."
          : "Status kepesertaan dapat diperiksa langsung pada Beranda Mobile JKN, kanal CHIKA, atau tombol KIS Digital.",
        title2: isIuran
          ? "Apa perbedaan tunggakan iuran bulanan dengan denda pelayanan?"
          : "Berapa lama waktu penyelesaian tindak lanjut laporan?",
        content2: isIuran
          ? "Tunggakan iuran adalah akumulasi iuran bulanan yang belum dibayar, sedangkan denda pelayanan hanya dikenakan bila peserta menjalani rawat inap (RITL) dalam 45 hari sejak status aktif kembali."
          : "Pengaduan akan diverifikasi dan ditindaklanjuti sesuai SLA pelayanan maksimal 3 hari kerja.",
      });
    }

    if (wantsModal) {
      push("ModalDialog", {
        title: `Konfirmasi ${title}`,
        message: "Apakah Anda yakin data yang dimasukkan sudah benar dan siap dikirim?",
        confirmText: "Ya, Lanjutkan",
        cancelText: "Periksa Kembali",
      });
    }
  }

  // Collect unique component types used (including inside zones)
  const usedSet = new Set<string>();
  content.forEach((c) => usedSet.add(c.type));
  Object.values(zones).forEach((arr) => arr.forEach((c) => usedSet.add(c.type)));

  return {
    title,
    summary: `Berhasil menyusun ${usedSet.size} jenis komponen BEM BPJS Kesehatan (${content.length} blok utama) sesuai prompt Anda.`,
    engine: "bpjs-smart-engine",
    componentsUsed: Array.from(usedSet),
    data: {
      root: {},
      content,
      zones,
    } as unknown as Data<BpjsPuckProps>,
  };
}
