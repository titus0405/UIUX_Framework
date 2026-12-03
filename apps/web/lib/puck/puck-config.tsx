import React from "react";
import { type Config, type Data, DropZone } from "@measured/puck";
import { MjknWelcomeSplash } from "@/components/bpjs/mjkn-welcome-splash";
import {
  AlertTriangle,
  BadgeCheck,
  BatteryMedium,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Coins,
  CreditCard,
  Eye,
  FileEdit,
  Flame,
  Footprints,
  Heart,
  History,
  Home,
  Info,
  LayoutGrid,
  MapPin,
  Receipt,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Ticket,
  User,
  UserPlus,
  Video,
  Wifi,
} from "lucide-react";

// ============================================================================
// KOMPONEN BPJS KESEHATAN — KONFIGURASI PUCK VISUAL EDITOR (PRD §3 & §4)
// Total: 46 Komponen Resmi BEM BPJS Kesehatan + Kontainer Tata Letak
// ============================================================================

export type BpjsPuckProps = {
  // --- TATA LETAK & STRUKTUR ---
  Container: {
    maxWidth: "1280px" | "1024px" | "768px" | "100%";
    padding: "sm" | "md" | "lg";
    background: "surface" | "muted" | "transparent";
  };
  Grid2Col: {
    gap: "sm" | "md" | "lg";
    ratio: "1:1" | "1:2" | "2:1";
  };
  Card: {
    title: string;
    subtitle?: string;
    bordered: boolean;
    shadow: "none" | "sm" | "md";
  };
  SectionHeading: {
    badge: string;
    title: string;
    description: string;
  };
  Divider: {
    spacing: "sm" | "md" | "lg";
  };

  // --- 1. AKSI & NAVIGASI (11 Komponen - PRD §3.1) ---
  Button: {
    label: string;
    variant: "primary" | "secondary" | "outline" | "danger" | "success";
    size: "normal" | "compact" | "large";
    fullWidth: boolean;
  };
  IconButton: {
    icon: "search" | "bell" | "settings" | "user" | "download" | "printer" | "arrow-left" | "x";
    label: string;
    variant: "primary" | "secondary" | "outline" | "ghost";
    title: string;
  };
  ButtonGroup: {
    primaryText: string;
    secondaryText: string;
    dangerText: string;
  };
  Link: {
    text: string;
    url: string;
  };
  Breadcrumb: {
    homeText: string;
    sectionText: string;
    currentText: string;
  };
  Pagination: {
    currentPage: number;
    totalPages: number;
  };
  Tabs: {
    tab1: string;
    tab2: string;
    tab3: string;
    activeTab: "1" | "2" | "3";
  };
  Stepper: {
    step1: string;
    step2: string;
    step3: string;
    currentStep: "1" | "2" | "3";
  };
  SidebarMenu: {
    brandTitle: string;
    item1: string;
    item2: string;
    item3: string;
    item4: string;
    activeItem: "1" | "2" | "3" | "4";
  };
  AppBar: {
    title: string;
    subTitle: string;
    userName: string;
    showSearch: boolean;
  };
  DropdownMenu: {
    triggerLabel: string;
    item1: string;
    item2: string;
    item3: string;
  };

  // --- 2. FORMULIR & MASUKAN (16 Komponen - PRD §3.2) ---
  TextField: {
    label: string;
    placeholder: string;
    helperText: string;
    required: boolean;
    hasError: boolean;
    errorMessage: string;
  };
  Textarea: {
    label: string;
    placeholder: string;
    rows: number;
    helperText: string;
  };
  Select: {
    label: string;
    option1: string;
    option2: string;
    option3: string;
    required: boolean;
  };
  MultiSelect: {
    label: string;
    tag1: string;
    tag2: string;
    tag3: string;
    helperText: string;
  };
  Combobox: {
    label: string;
    placeholder: string;
    helperText: string;
  };
  Checkbox: {
    label: string;
    checked: boolean;
    helperText: string;
  };
  RadioGroup: {
    label: string;
    option1: string;
    option2: string;
    selected: "1" | "2";
  };
  Switch: {
    label: string;
    checked: boolean;
    description: string;
  };
  DatePicker: {
    label: string;
    placeholder: string;
    helperText: string;
    required: boolean;
  };
  DateTimePicker: {
    label: string;
    helperText: string;
    required: boolean;
  };
  DatePickerRange: {
    labelAwal: string;
    labelAkhir: string;
    helperText: string;
  };
  TimePicker: {
    label: string;
    placeholder: string;
    helperText: string;
  };
  FileUpload: {
    label: string;
    hint: string;
    accept: string;
  };
  SearchField: {
    placeholder: string;
    buttonLabel: string;
  };
  FormLayout: {
    title: string;
    description: string;
    columns: "1" | "2";
  };
  ValidationMessage: {
    message: string;
    type: "error" | "success" | "warning";
  };

  // --- 3. PENYAJIAN DATA (14 Komponen - PRD §3.3) ---
  Table: {
    title: string;
    col1: string;
    col2: string;
    col3: string;
    col4: string;
  };
  StatCard: {
    title: string;
    value: string;
    trendText: string;
    trendType: "positive" | "neutral" | "negative";
    theme: "green" | "navy" | "blue";
  };
  List: {
    title: string;
    item1: string;
    item2: string;
    item3: string;
    item4: string;
    numbered: boolean;
  };
  Badge: {
    text: string;
    status: "success" | "warning" | "danger" | "info" | "neutral";
  };
  Avatar: {
    name: string;
    role: string;
    status: "online" | "offline" | "busy";
    size: "sm" | "md" | "lg";
  };
  Tooltip: {
    text: string;
    tooltipText: string;
    position: "top" | "bottom";
  };
  Popover: {
    buttonText: string;
    title: string;
    content: string;
  };
  Accordion: {
    title1: string;
    content1: string;
    title2: string;
    content2: string;
  };
  Timeline: {
    step1: string;
    desc1: string;
    step2: string;
    desc2: string;
    step3: string;
    desc3: string;
  };
  EmptyState: {
    title: string;
    description: string;
    actionText: string;
  };
  SkeletonLoader: {
    type: "card" | "table" | "text";
  };
  ProgressBar: {
    label: string;
    percentage: number;
  };
  Spinner: {
    label: string;
    size: "sm" | "md" | "lg";
  };

  // --- 4. UMPAN BALIK & NOTIFIKASI (5 Komponen - PRD §3.4) ---
  Alert: {
    title: string;
    message: string;
    type: "info" | "success" | "warning" | "danger";
  };
  Toast: {
    message: string;
    type: "success" | "info" | "warning" | "error";
  };
  ModalDialog: {
    title: string;
    message: string;
    confirmText: string;
    cancelText: string;
  };
  Drawer: {
    title: string;
    description: string;
    openSide: "right" | "left";
  };
  Banner: {
    text: string;
    ctaText: string;
    type: "info" | "success";
  };

  // --- 5. MOBPERSONA • MJKN PERSONALISASI (DS 1.1 • 7 Komponen) ---
  MjknHeader: {
    greeting: string;
    userName: string;
    badgeText: string;
    contrast: "light" | "high-contrast" | "dark";
    largeFont: boolean;
  };
  MjknBanner: {
    bannerType: "umum" | "rujukanAktif" | "antreanAktif" | "tunggakanIuran" | "jadwalKunjungan";
    badgeLabel: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  MjknMenuGrid: {
    sectionTitle: string;
    item1: string;
    item2: string;
    item3: string;
    item4: string;
    item5: string;
    item6: string;
    showCustomizeBtn: boolean;
    showActivity?: boolean;
    calories?: string;
    steps?: string;
    heartRate?: string;
    largeFont?: boolean;
  };
  MjknMediaSection: {
    sectionTitle: string;
    actionLink: string;
    badge1: string;
    title1: string;
    badge2: string;
    title2: string;
  };
  MjknHealthCard: {
    title: string;
    points: string;
    steps: string;
    calories: string;
    heartRate: string;
  };
  MjknTicketCard: {
    poliName: string;
    faskesName: string;
    doctorName: string;
    queueNumber: string;
    bookingCode: string;
    remainingQueue: string;
    waitEstimate: string;
  };
  MjknInvoiceCard: {
    memberName: string;
    period: string;
    amount: string;
    status: "menunggak" | "lunas";
    ctaLabel: string;
  };
  MjknBottomNav: {
    tab1: string;
    tab2: string;
    tab3: string;
    tab4: string;
    activeTab: "1" | "2" | "3" | "4";
  };
  MjknWelcomeSplash: {
    personaName: string;
    brandTitle: string;
    tagline: string;
    durationSec: number;
    contrastMode: "light" | "high-contrast" | "dark";
    largeFont: boolean;
  };
  MjknPermissionCard: {
    title: string;
    subtitle: string;
    cameraAllowed: boolean;
    locationAllowed: boolean;
    notifAllowed: boolean;
    storageAllowed: boolean;
    ctaLabel: string;
  };
  MjknOnboardingSlide: {
    stepIndex: "1" | "2" | "3" | "4";
    title: string;
    body: string;
    fontScaleLabel: "Normal (100%)" | "Besar (115%)" | "Ekstra Besar (130%)";
    ctaLabel: string;
  };
  MjknAuthWelcome: {
    title: string;
    subtitle: string;
    primaryLabel: string;
    biometricLabel: string;
    registerPrompt: string;
    registerLabel: string;
  };
  MjknMenuCustomizer: {
    title: string;
    helperText: string;
    activeCategory: "Semua (21)" | "Kesehatan (7)" | "Kepesertaan (3)" | "Iuran & Pembayaran (4)" | "Lainnya (7)";
    slot1: string;
    slot2: string;
    slot3: string;
    slot4: string;
    slot5: string;
    slot6: string;
    saveLabel: string;
  };
  MjknNewsFeed: {
    sectionTitle: string;
    seeAllLabel: string;
    news1Title: string;
    news1Meta: string;
    news2Title: string;
    news2Meta: string;
    news3Title: string;
    news3Meta: string;
    news4Title: string;
    news4Meta: string;
    backToTopLabel: string;
  };
  MjknCaptchaField: {
    label: string;
    captchaCode: string;
    placeholder: string;
    helperText: string;
  };
  MjknSecurityWatermark: {
    memberName: string;
    cardNumber: string;
    timestamp: string;
    status: "lunas" | "belum-bayar";
    saldoText: string;
    billText: string;
  };
  MjknDateChoiceTile: {
    label: string;
    opt1Label: string;
    opt1Date: string;
    opt2Label: string;
    opt2Date: string;
    selected: "1" | "2";
  };
  MjknSymptomChips: {
    label: string;
    optionalTag: string;
    chip1: string;
    chip2: string;
    chip3: string;
    chip4: string;
    chip5: string;
    chip6: string;
    selectedCsv: string;
  };
  MjknLoginForm: {
    title: string;
    subtitle: string;
    nikValue: string;
    captchaCode: string;
    rememberMe: boolean;
    submitLabel: string;
  };
  MjknReferralCard: {
    pageTitle: string;
    patientName: string;
    referralNo: string;
    bookingCode: string;
    queueNo: string;
    visitPlan: string;
    hospitalName: string;
    specialtyName: string;
    ctaLabel: string;
  };
  MjknQueueBookingForm: {
    pageTitle: string;
    stepBadge: string;
    faskes1Name: string;
    faskes2Name: string;
    selectedFaskes: "1" | "2";
    selectedDay: "1" | "2";
    patientName: string;
    poliLabel: string;
    doctorLabel: string;
    selectedSymptoms: string;
    ctaLabel: string;
  };
  MjknMultiQueueSheet: {
    title: string;
    subtitle: string;
    item1Name: string;
    item1Meta: string;
    item2Name: string;
    item2Meta: string;
    selected: "1" | "2";
    primaryLabel: string;
    cancelLabel: string;
  };
  MjknVisitReminderSheet: {
    title: string;
    description: string;
    patientName: string;
    faskesName: string;
    scheduleDateTime: string;
    ctaLabel: string;
  };
  MjknFamilyBillingCard: {
    pageTitle: string;
    totalAmount: string;
    period: string;
    memberCount: string;
    paidCount: string;
    unpaidCount: string;
    dueNote: string;
    member1Name: string;
    member2Name: string;
    member2Bill: string;
    member3Name: string;
  };

  // --- 6. AUDIT & MONITORING SMKI (ISO 27001) ---
  SmkiKpiStrip: {
    totalAudit: string;
    totalAuditSub: string;
    conformity: string;
    conformityPct: string;
    nonConformity: string;
    nonConformitySub: string;
    ofiCount: string;
    ofiSub: string;
  };
  AuditDistributionCard: {
    title: string;
    subtitle: string;
    headlineValue: string;
    headlineUnit: string;
    item1Label: string;
    item1Value: string;
    item1Pct: number;
    item1Color: "green" | "red" | "blue" | "amber" | "slate";
    item2Label: string;
    item2Value: string;
    item2Pct: number;
    item2Color: "green" | "red" | "blue" | "amber" | "slate";
    item3Label: string;
    item3Value: string;
    item3Pct: number;
    item3Color: "green" | "red" | "blue" | "amber" | "slate";
    item4Label: string;
    item4Value: string;
    item4Pct: number;
    item4Color: "green" | "red" | "blue" | "amber" | "slate";
    item5Label: string;
    item5Value: string;
    item5Pct: number;
    item5Color: "green" | "red" | "blue" | "amber" | "slate";
  };

  // --- 7. @bpjs/design-system v1.1 OFFICIAL COMPONENTS (10 Komponen) ---
  BpjsMetric: {
    title: string;
    value: string;
    subValue: string;
    footer: string;
    accent: "blue" | "green" | "amber" | "red";
  };
  BpjsBarChart: {
    title: string;
    subtitle: string;
    bar1Label: string;
    bar1Value: number;
    bar2Label: string;
    bar2Value: number;
    bar3Label: string;
    bar3Value: number;
    bar4Label: string;
    bar4Value: number;
    showAccessibleTable: boolean;
  };
  BpjsCodeInput: {
    label: string;
    helperText: string;
    sampleCode: string;
    state: "normal" | "error" | "success";
  };
  BpjsPasswordMeter: {
    label: string;
    strength: "weak" | "fair" | "good" | "strong";
    hint: string;
  };
  BpjsRadioCard: {
    groupTitle: string;
    opt1Title: string;
    opt1Desc: string;
    opt2Title: string;
    opt2Desc: string;
    selected: "1" | "2";
  };
  BpjsSegmented: {
    item1: string;
    item2: string;
    item3: string;
    active: "1" | "2" | "3";
  };
  BpjsPills: {
    pill1: string;
    pill2: string;
    pill3: string;
    pill4: string;
    active: "1" | "2" | "3" | "4";
  };
  BpjsSnackbar: {
    message: string;
    actionLabel: string;
    variant: "info" | "success" | "warning" | "danger";
  };
  BpjsBottomSheet: {
    title: string;
    description: string;
    bodyText: string;
    primaryCta: string;
    secondaryCta: string;
  };
  BpjsDescriptionList: {
    title: string;
    row1Label: string;
    row1Value: string;
    row2Label: string;
    row2Value: string;
    row3Label: string;
    row3Value: string;
    row4Label: string;
    row4Value: string;
  };
  BpjsLozenge: {
    label: string;
    tone: "success" | "danger" | "inprogress" | "warning" | "neutral";
    appearance: "subtle" | "bold";
  };
  BpjsInlineEdit: {
    label: string;
    value: string;
    helperText: string;
    isEditing: boolean;
  };
  BpjsStack: {
    direction: "vertical" | "horizontal";
    gapToken: "8px (space.100)" | "16px (space.200)" | "24px (space.300)" | "32px (space.400)";
    item1: string;
    item2: string;
    item3: string;
  };
};

export type BpjsRootProps = {
  title?: string;
  deviceMode?: "desktop" | "mobile";
};

export type BpjsPuckData = Data<BpjsPuckProps, BpjsRootProps>;

// ============================================================================
// CONFIGURATION PUCK EDITOR
// ============================================================================

export const bpjsPuckConfig: Config<BpjsPuckProps, BpjsRootProps> = {
  categories: {
    "tata-letak": {
      title: "Tata Letak & Kontainer",
      components: ["Container", "Grid2Col", "SectionHeading", "Divider"],
    },
    "aksi-navigasi": {
      title: "Aksi & Navigasi (11 Komponen)",
      components: [
        "Button",
        "IconButton",
        "ButtonGroup",
        "Link",
        "Breadcrumb",
        "Pagination",
        "Tabs",
        "Stepper",
        "SidebarMenu",
        "AppBar",
        "DropdownMenu",
      ],
    },
    "formulir": {
      title: "Formulir & Masukan (16 Komponen)",
      components: [
        "TextField",
        "Textarea",
        "Select",
        "MultiSelect",
        "Combobox",
        "Checkbox",
        "RadioGroup",
        "Switch",
        "DatePicker",
        "DateTimePicker",
        "DatePickerRange",
        "TimePicker",
        "FileUpload",
        "SearchField",
        "FormLayout",
        "ValidationMessage",
      ],
    },
    "data": {
      title: "Penyajian Data (16 Komponen)",
      components: [
        "Table",
        "StatCard",
        "SmkiKpiStrip",
        "AuditDistributionCard",
        "Card",
        "List",
        "Badge",
        "Avatar",
        "Tooltip",
        "Popover",
        "Accordion",
        "Timeline",
        "EmptyState",
        "SkeletonLoader",
        "ProgressBar",
        "Spinner",
      ],
    },
    "feedback": {
      title: "Umpan Balik & Notifikasi (5 Komponen)",
      components: ["Alert", "Toast", "ModalDialog", "Drawer", "Banner"],
    },
    "bpjsds-official": {
      title: "@bpjs/design-system v1.1 (13 Komponen)",
      components: [
        "BpjsMetric",
        "BpjsBarChart",
        "BpjsCodeInput",
        "BpjsPasswordMeter",
        "BpjsRadioCard",
        "BpjsSegmented",
        "BpjsPills",
        "BpjsSnackbar",
        "BpjsBottomSheet",
        "BpjsDescriptionList",
        "BpjsLozenge",
        "BpjsInlineEdit",
        "BpjsStack",
      ],
    },
    "mobpersona": {
      title: "MobPersona • MJKN Personalisasi (DS 1.1 • 24 Komponen)",
      components: [
        "MjknWelcomeSplash",
        "MjknPermissionCard",
        "MjknOnboardingSlide",
        "MjknAuthWelcome",
        "MjknLoginForm",
        "MjknHeader",
        "MjknBanner",
        "MjknMenuGrid",
        "MjknMenuCustomizer",
        "MjknMediaSection",
        "MjknNewsFeed",
        "MjknHealthCard",
        "MjknReferralCard",
        "MjknQueueBookingForm",
        "MjknTicketCard",
        "MjknMultiQueueSheet",
        "MjknVisitReminderSheet",
        "MjknInvoiceCard",
        "MjknFamilyBillingCard",
        "MjknCaptchaField",
        "MjknSecurityWatermark",
        "MjknDateChoiceTile",
        "MjknSymptomChips",
        "MjknBottomNav",
      ],
    },
  },

  root: {
    fields: {
      deviceMode: {
        type: "radio",
        label: "Tampilan Kanvas",
        options: [
          { label: "Desktop (Web)", value: "desktop" },
          { label: "Mobile 390px (MJKN)", value: "mobile" },
        ],
      },
    },
    defaultProps: {
      deviceMode: "desktop",
    },
    render: ({ children, deviceMode }) => {
      const isMobile = deviceMode === "mobile";
      if (isMobile) {
        return (
          <div className="bpjs-canvas font-sans antialiased bg-slate-200/80 min-h-screen text-[#090A0A] py-6 px-3 flex flex-col items-center">
            <link rel="stylesheet" href="/dist/bpjs.css" />
            {/* Exact MobPersona Phone Bezel (375x812 proportion, Dynamic Island + Hardware Buttons) */}
            <div className="relative w-[372px] max-w-full bg-slate-900 rounded-[48px] p-3.5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.45)] border-4 border-slate-800">
              {/* Hardware buttons */}
              <div className="absolute -left-2 top-28 w-1 h-12 bg-slate-700 rounded-l-md" />
              <div className="absolute -left-2 top-44 w-1 h-12 bg-slate-700 rounded-l-md" />
              <div className="absolute -right-2 top-32 w-1 h-16 bg-slate-700 rounded-r-md" />

              {/* Screen Glass */}
              <div className="w-full rounded-[38px] overflow-hidden flex flex-col relative bg-[#F2F9FF]">
                {/* Dynamic Island */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-950 rounded-full z-30 flex items-center justify-center pointer-events-none">
                  <div className="w-2 h-2 rounded-full bg-slate-800 mr-2" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-900/60" />
                </div>

                {/* Mobile Status Bar (exact MobPersona) */}
                <div className="pt-2 px-5 pb-1.5 flex items-center justify-between text-[10px] font-bold text-[#090A0A] bg-[#F2F9FF] z-20 shrink-0 select-none">
                  <span>09:41</span>
                  <div className="flex items-center gap-1">
                    <Wifi size={11} />
                    <span>5G</span>
                    <BatteryMedium size={13} />
                  </div>
                </div>

                {/* Mobile Artboard Body (exact DS 1.1 gradient) */}
                <div
                  className="bpjs-ff-mobile px-4 py-3 space-y-3 min-h-[670px]"
                  style={{ background: "linear-gradient(180deg, #F2F9FF 0%, #FFFFFF 45%)" }}
                >
                  {children}
                </div>

                {/* Home Indicator */}
                <div className="h-5 bg-white flex items-center justify-center shrink-0">
                  <div className="w-28 h-1 rounded-full bg-slate-900/25" />
                </div>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="bpjs-canvas font-sans antialiased bg-slate-50 min-h-screen text-slate-800 p-4 sm:p-6">
          <link rel="stylesheet" href="/dist/bpjs.css" />
          <div className="space-y-4 max-w-7xl mx-auto">{children}</div>
        </div>
      );
    },
  },

  components: {
    // ------------------------------------------------------------------------
    // TATA LETAK & STRUKTUR
    // ------------------------------------------------------------------------
    Container: {
      label: "Container (Wadah Tata Letak)",
      fields: {
        maxWidth: {
          type: "select",
          label: "Lebar Maksimum",
          options: [
            { label: "Lebar Penuh (100%)", value: "100%" },
            { label: "Besar (1280px)", value: "1280px" },
            { label: "Sedang (1024px)", value: "1024px" },
            { label: "Ringkas (768px)", value: "768px" },
          ],
        },
        padding: {
          type: "select",
          label: "Jarak Dalam (Padding)",
          options: [
            { label: "Ringkas (16px)", value: "sm" },
            { label: "Standar (24px)", value: "md" },
            { label: "Lebar (40px)", value: "lg" },
          ],
        },
        background: {
          type: "select",
          label: "Warna Latar",
          options: [
            { label: "Putih Bersih (Surface)", value: "surface" },
            { label: "Abu Terang (Muted)", value: "muted" },
            { label: "Transparan", value: "transparent" },
          ],
        },
      },
      defaultProps: {
        maxWidth: "1280px",
        padding: "md",
        background: "surface",
      },
      render: ({ maxWidth, padding, background }) => {
        const pClass = padding === "sm" ? "p-4" : padding === "lg" ? "p-8 sm:p-10" : "p-6";
        const bgClass =
          background === "surface"
            ? "bg-white shadow-xs border border-slate-200/90"
            : background === "muted"
            ? "bg-slate-100/80 border border-slate-200"
            : "bg-transparent";

        return (
          <div
            className={`bpjs-container mx-auto rounded-3xl transition-all ${pClass} ${bgClass}`}
            style={{ maxWidth }}
          >
            <DropZone zone="container-content" />
          </div>
        );
      },
    },

    Grid2Col: {
      label: "Grid 2 Kolom Seimbang",
      fields: {
        ratio: {
          type: "select",
          label: "Rasio Kolom",
          options: [
            { label: "1 : 1 (50% / 50%)", value: "1:1" },
            { label: "1 : 2 (33% / 66%)", value: "1:2" },
            { label: "2 : 1 (66% / 33%)", value: "2:1" },
          ],
        },
        gap: {
          type: "select",
          label: "Jarak Antar Kolom",
          options: [
            { label: "Kecil (16px)", value: "sm" },
            { label: "Standar (24px)", value: "md" },
            { label: "Besar (32px)", value: "lg" },
          ],
        },
      },
      defaultProps: {
        ratio: "1:1",
        gap: "md",
      },
      render: ({ ratio, gap }) => {
        const gapClass = gap === "sm" ? "gap-4" : gap === "lg" ? "gap-8" : "gap-6";
        const gridCols =
          ratio === "1:2"
            ? "grid-cols-1 lg:grid-cols-3"
            : ratio === "2:1"
            ? "grid-cols-1 lg:grid-cols-3"
            : "grid-cols-1 md:grid-cols-2";

        const leftSpan = ratio === "2:1" ? "lg:col-span-2" : "lg:col-span-1";
        const rightSpan = ratio === "1:2" ? "lg:col-span-2" : "lg:col-span-1";

        return (
          <div className={`grid ${gridCols} ${gapClass} w-full`}>
            <div className={`${leftSpan} min-h-[90px] rounded-2xl border-2 border-dashed border-slate-200/90 p-2.5`}>
              <DropZone zone="col-left" />
            </div>
            <div className={`${rightSpan} min-h-[90px] rounded-2xl border-2 border-dashed border-slate-200/90 p-2.5`}>
              <DropZone zone="col-right" />
            </div>
          </div>
        );
      },
    },

    Card: {
      label: "Card (Kartu Korporat)",
      fields: {
        title: { type: "text", label: "Judul Kartu" },
        subtitle: { type: "text", label: "Subjudul" },
        bordered: {
          type: "select",
          label: "Tampilkan Garis Tepi",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
        shadow: {
          type: "select",
          label: "Bayangan (Shadow)",
          options: [
            { label: "Ringan", value: "sm" },
            { label: "Menengah", value: "md" },
            { label: "Tanpa Bayangan", value: "none" },
          ],
        },
      },
      defaultProps: {
        title: "Informasi Kartu",
        subtitle: "Ringkasan informasi layanan BPJS",
        bordered: true,
        shadow: "sm",
      },
      render: ({ title, subtitle, bordered, shadow }) => {
        const borderClass = bordered ? "border border-slate-200" : "border-0";
        const shadowClass =
          shadow === "md"
            ? "shadow-md"
            : shadow === "sm"
            ? "shadow-xs"
            : "shadow-none";

        return (
          <article className={`bpjs-card bg-white rounded-2xl p-5 sm:p-6 transition ${borderClass} ${shadowClass}`}>
            {(title || subtitle) && (
              <header className="mb-4 pb-3 border-b border-slate-100">
                {title && <h3 className="bpjs-card__title text-base font-bold text-[#003366]">{title}</h3>}
                {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
              </header>
            )}
            <div className="bpjs-card__body">
              <DropZone zone="card-body" />
            </div>
          </article>
        );
      },
    },

    SectionHeading: {
      label: "Section Heading (Judul Bagian)",
      fields: {
        badge: { type: "text", label: "Teks Lencana Kecil" },
        title: { type: "text", label: "Judul Utama" },
        description: { type: "textarea", label: "Deskripsi Penjelas" },
      },
      defaultProps: {
        badge: "Spesifikasi BPJS",
        title: "Judul Bagian Halaman",
        description: "Deskripsi penjelas alur dan tata letak dokumen resmi BPJS Kesehatan.",
      },
      render: ({ badge, title, description }) => (
        <div className="space-y-2 py-2">
          {badge && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-emerald-50 text-[#009b4d] border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-[#009b4d]" />
              {badge}
            </span>
          )}
          {title && <h2 className="text-2xl sm:text-3xl font-extrabold text-[#003366] tracking-tight">{title}</h2>}
          {description && <p className="text-slate-600 text-xs sm:text-sm max-w-3xl leading-relaxed">{description}</p>}
        </div>
      ),
    },

    Divider: {
      label: "Pemisah Horisontal (Divider)",
      fields: {
        spacing: {
          type: "select",
          label: "Jarak",
          options: [
            { label: "Rapat (12px)", value: "sm" },
            { label: "Normal (24px)", value: "md" },
            { label: "Lebar (40px)", value: "lg" },
          ],
        },
      },
      defaultProps: {
        spacing: "md",
      },
      render: ({ spacing }) => {
        const myClass = spacing === "sm" ? "my-3" : spacing === "lg" ? "my-10" : "my-6";
        return <hr className={`border-t border-slate-200 ${myClass}`} />;
      },
    },

    // ------------------------------------------------------------------------
    // 1. AKSI & NAVIGASI (11 KOMPONEN)
    // ------------------------------------------------------------------------
    Button: {
      label: "Button (Tombol Aksi)",
      fields: {
        label: { type: "text", label: "Teks Tombol" },
        variant: {
          type: "select",
          label: "Varian Tombol",
          options: [
            { label: "Utama (Hijau BPJS)", value: "primary" },
            { label: "Sekunder (Biru Navy)", value: "secondary" },
            { label: "Outline (Garis Tepi)", value: "outline" },
            { label: "Bahaya / Hapus (Merah)", value: "danger" },
            { label: "Sukses (Emerald)", value: "success" },
          ],
        },
        size: {
          type: "select",
          label: "Ukuran",
          options: [
            { label: "Standar (Normal)", value: "normal" },
            { label: "Ringkas (Compact)", value: "compact" },
            { label: "Besar (Large)", value: "large" },
          ],
        },
        fullWidth: {
          type: "select",
          label: "Lebar Penuh (100%)",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
      },
      defaultProps: {
        label: "Simpan Data",
        variant: "primary",
        size: "normal",
        fullWidth: false,
      },
      render: ({ label, variant, size, fullWidth }) => {
        let varClass = "bg-[#009b4d] hover:bg-[#00803f] text-white";
        if (variant === "secondary") varClass = "bg-[#003366] hover:bg-[#002244] text-white";
        if (variant === "outline") varClass = "bg-white border-2 border-[#009b4d] text-[#009b4d] hover:bg-emerald-50";
        if (variant === "danger") varClass = "bg-rose-600 hover:bg-rose-700 text-white";
        if (variant === "success") varClass = "bg-emerald-600 hover:bg-emerald-700 text-white";

        const sizeClass =
          size === "compact"
            ? "px-3 py-1.5 text-xs"
            : size === "large"
            ? "px-6 py-3.5 text-base"
            : "px-4 py-2.5 text-sm";

        return (
          <button
            type="button"
            className={`bpjs-button font-bold rounded-xl transition duration-200 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 ${varClass} ${sizeClass} ${
              fullWidth ? "w-full" : "inline-flex items-center justify-center gap-2"
            }`}
          >
            {label}
          </button>
        );
      },
    },

    IconButton: {
      label: "Icon Button (Tombol Ikon)",
      fields: {
        icon: {
          type: "select",
          label: "Ikon",
          options: [
            { label: "Pencarian (Search)", value: "search" },
            { label: "Notifikasi (Bell)", value: "bell" },
            { label: "Pengaturan (Settings)", value: "settings" },
            { label: "Profil (User)", value: "user" },
            { label: "Unduh (Download)", value: "download" },
            { label: "Cetak (Printer)", value: "printer" },
            { label: "Kembali (Arrow Left)", value: "arrow-left" },
            { label: "Tutup (X)", value: "x" },
          ],
        },
        label: { type: "text", label: "Teks Label (Opsional)" },
        variant: {
          type: "select",
          label: "Varian",
          options: [
            { label: "Outline", value: "outline" },
            { label: "Primary (Hijau)", value: "primary" },
            { label: "Secondary (Navy)", value: "secondary" },
            { label: "Ghost / Bersih", value: "ghost" },
          ],
        },
        title: { type: "text", label: "Aria Tooltip Title" },
      },
      defaultProps: {
        icon: "search",
        label: "",
        variant: "outline",
        title: "Tombol Aksi Ikon",
      },
      render: ({ icon, label, variant, title }) => {
        const iconSymbol: Record<string, string> = {
          search: "🔍",
          bell: "🔔",
          settings: "⚙️",
          user: "👤",
          download: "📥",
          printer: "🖨️",
          "arrow-left": "←",
          x: "✕",
        };

        const vClass =
          variant === "primary"
            ? "bg-[#009b4d] text-white hover:bg-[#00803f]"
            : variant === "secondary"
            ? "bg-[#003366] text-white hover:bg-[#002244]"
            : variant === "ghost"
            ? "bg-transparent text-slate-700 hover:bg-slate-100"
            : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50";

        return (
          <button
            type="button"
            className={`bpjs-icon-button inline-flex items-center justify-center gap-1.5 p-2 rounded-xl text-xs font-bold transition ${vClass}`}
            title={title}
            aria-label={title}
          >
            <span>{iconSymbol[icon] || "•"}</span>
            {label && <span>{label}</span>}
          </button>
        );
      },
    },

    ButtonGroup: {
      label: "Button Group (Grup Tombol)",
      fields: {
        primaryText: { type: "text", label: "Tombol Utama" },
        secondaryText: { type: "text", label: "Tombol Sekunder" },
        dangerText: { type: "text", label: "Tombol Ketiga (Batal/Hapus)" },
      },
      defaultProps: {
        primaryText: "Simpan Data",
        secondaryText: "Pratinjau",
        dangerText: "Batal",
      },
      render: ({ primaryText, secondaryText, dangerText }) => (
        <div className="bpjs-button-group flex flex-wrap items-center gap-2">
          {primaryText && (
            <button className="bpjs-button px-4 py-2 rounded-xl text-xs font-bold bg-[#009b4d] hover:bg-[#00803f] text-white transition">
              {primaryText}
            </button>
          )}
          {secondaryText && (
            <button className="bpjs-button bpjs-button--outline px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition">
              {secondaryText}
            </button>
          )}
          {dangerText && (
            <button className="bpjs-button bpjs-button--danger px-4 py-2 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 transition">
              {dangerText}
            </button>
          )}
        </div>
      ),
    },

    Link: {
      label: "Link (Tautan Korporat)",
      fields: {
        text: { type: "text", label: "Teks Tautan" },
        url: { type: "text", label: "URL Tujuan" },
      },
      defaultProps: {
        text: "Pelajari Ketentuan BPJS Kesehatan →",
        url: "#",
      },
      render: ({ text, url }) => (
        <a
          href={url}
          className="bpjs-link text-xs font-bold text-[#0078c8] hover:text-[#0055a4] underline decoration-2 underline-offset-4 transition inline-flex items-center gap-1"
        >
          {text}
        </a>
      ),
    },

    Breadcrumb: {
      label: "Breadcrumb (Navigasi Reremah)",
      fields: {
        homeText: { type: "text", label: "Induk 1" },
        sectionText: { type: "text", label: "Induk 2" },
        currentText: { type: "text", label: "Halaman Aktif" },
      },
      defaultProps: {
        homeText: "Beranda",
        sectionText: "Kepesertaan",
        currentText: "Detail Data Peserta",
      },
      render: ({ homeText, sectionText, currentText }) => (
        <nav aria-label="Breadcrumb" className="py-1">
          <ol className="bpjs-breadcrumb flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <li>
              <a href="#" className="hover:text-[#009b4d] transition">{homeText}</a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="#" className="hover:text-[#009b4d] transition">{sectionText}</a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-bold text-[#003366]">
              {currentText}
            </li>
          </ol>
        </nav>
      ),
    },

    Pagination: {
      label: "Pagination (Paginasi Tabel)",
      fields: {
        currentPage: { type: "number", label: "Halaman Aktif" },
        totalPages: { type: "number", label: "Total Halaman" },
      },
      defaultProps: {
        currentPage: 1,
        totalPages: 5,
      },
      render: ({ currentPage, totalPages }) => (
        <nav className="bpjs-pagination flex items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <div className="text-xs text-slate-500">
            Halaman <span className="font-bold text-slate-800">{currentPage}</span> dari{" "}
            <span className="font-bold text-slate-800">{totalPages}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50">«</button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#009b4d] text-white">1</button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50">2</button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50">3</button>
            <button className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50">»</button>
          </div>
        </nav>
      ),
    },

    Tabs: {
      label: "Tabs (Tabulasi Panel)",
      fields: {
        tab1: { type: "text", label: "Label Tab 1" },
        tab2: { type: "text", label: "Label Tab 2" },
        tab3: { type: "text", label: "Label Tab 3" },
        activeTab: {
          type: "select",
          label: "Tab Aktif",
          options: [
            { label: "Tab 1", value: "1" },
            { label: "Tab 2", value: "2" },
            { label: "Tab 3", value: "3" },
          ],
        },
      },
      defaultProps: {
        tab1: "Data Identitas",
        tab2: "Riwayat Pelayanan",
        tab3: "Tagihan Iuran",
        activeTab: "1",
      },
      render: ({ tab1, tab2, tab3, activeTab }) => (
        <div className="bpjs-tabs border-b border-slate-200 flex gap-2">
          {[
            { id: "1", label: tab1 },
            { id: "2", label: tab2 },
            { id: "3", label: tab3 },
          ].map((t) => (
            <button
              key={t.id}
              className={`px-4 py-2.5 text-xs font-bold border-b-2 transition ${
                activeTab === t.id
                  ? "border-[#009b4d] text-[#009b4d]"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      ),
    },

    Stepper: {
      label: "Stepper (Indikator Langkah)",
      fields: {
        step1: { type: "text", label: "Langkah 1" },
        step2: { type: "text", label: "Langkah 2" },
        step3: { type: "text", label: "Langkah 3" },
        currentStep: {
          type: "select",
          label: "Langkah Aktif",
          options: [
            { label: "Langkah 1", value: "1" },
            { label: "Langkah 2", value: "2" },
            { label: "Langkah 3", value: "3" },
          ],
        },
      },
      defaultProps: {
        step1: "Data Peserta",
        step2: "Pilihan Faskes",
        step3: "Konfirmasi",
        currentStep: "2",
      },
      render: ({ step1, step2, step3, currentStep }) => {
        const steps = [
          { num: "1", label: step1 },
          { num: "2", label: step2 },
          { num: "3", label: step3 },
        ];
        const cur = parseInt(currentStep, 10);

        return (
          <div className="bpjs-stepper flex items-center justify-between w-full py-2 px-3 bg-white rounded-2xl border border-slate-200">
            {steps.map((st, i) => {
              const num = parseInt(st.num, 10);
              const isCompleted = num < cur;
              const isActive = num === cur;

              return (
                <React.Fragment key={st.num}>
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                        isCompleted
                          ? "bg-emerald-100 text-[#009b4d]"
                          : isActive
                          ? "bg-[#009b4d] text-white shadow-xs"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {isCompleted ? "✓" : st.num}
                    </span>
                    <span
                      className={`text-xs ${
                        isActive ? "font-bold text-[#003366]" : "text-slate-500 font-medium"
                      }`}
                    >
                      {st.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="flex-1 h-0.5 mx-3 bg-slate-200" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        );
      },
    },

    SidebarMenu: {
      label: "Sidebar Menu (Navigasi Samping)",
      fields: {
        brandTitle: { type: "text", label: "Judul Modul" },
        item1: { type: "text", label: "Menu 1" },
        item2: { type: "text", label: "Menu 2" },
        item3: { type: "text", label: "Menu 3" },
        item4: { type: "text", label: "Menu 4" },
        activeItem: {
          type: "select",
          label: "Menu Aktif",
          options: [
            { label: "Menu 1", value: "1" },
            { label: "Menu 2", value: "2" },
            { label: "Menu 3", value: "3" },
            { label: "Menu 4", value: "4" },
          ],
        },
      },
      defaultProps: {
        brandTitle: "Menu Portal JKN",
        item1: "Dashboard Utama",
        item2: "Daftar Kepesertaan",
        item3: "Pengajuan Klaim",
        item4: "Pengaturan Akun",
        activeItem: "1",
      },
      render: ({ brandTitle, item1, item2, item3, item4, activeItem }) => {
        const items = [
          { id: "1", label: item1, icon: "📊" },
          { id: "2", label: item2, icon: "👥" },
          { id: "3", label: item3, icon: "📑" },
          { id: "4", label: item4, icon: "⚙️" },
        ];

        return (
          <nav className="bpjs-sidebar-menu bg-white border border-slate-200 rounded-2xl p-3 w-full space-y-1.5 shadow-xs">
            {brandTitle && (
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {brandTitle}
              </div>
            )}
            {items.map((it) => (
              <a
                key={it.id}
                href="#"
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                  activeItem === it.id
                    ? "bg-[#009b4d] text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span>{it.icon}</span>
                <span>{it.label}</span>
              </a>
            ))}
          </nav>
        );
      },
    },

    AppBar: {
      label: "App Bar (Header Korporat BPJS)",
      fields: {
        title: { type: "text", label: "Nama Aplikasi/Portal" },
        subTitle: { type: "text", label: "Sub-Identitas" },
        userName: { type: "text", label: "Nama User / Wilayah" },
        showSearch: {
          type: "select",
          label: "Tampilkan Kolom Pencarian",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
      },
      defaultProps: {
        title: "Portal Eksekutif JKN",
        subTitle: "BPJS Kesehatan Pusat",
        userName: "Direksi Pelayanan • Jakarta",
        showSearch: true,
      },
      render: ({ title, subTitle, userName, showSearch }) => (
        <header className="bpjs-app-bar bg-[#003366] text-white px-5 py-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
              <img src="/BPJS_Kesehatan.svg" alt="BPJS Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="font-extrabold text-sm tracking-tight">{title}</div>
              <div className="text-[11px] text-emerald-300 font-medium">{subTitle}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {showSearch && (
              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="Cari NIK / Nomor BPJS..."
                  className="bg-slate-800/80 text-white placeholder-slate-400 text-xs rounded-xl px-3.5 py-1.5 pl-8 border border-slate-700 focus:outline-none focus:border-emerald-400"
                />
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
              </div>
            )}
            <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-800/80 text-xs font-semibold text-slate-200 border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{userName}</span>
            </div>
          </div>
        </header>
      ),
    },

    DropdownMenu: {
      label: "Dropdown Menu (Pilihan Aksi)",
      fields: {
        triggerLabel: { type: "text", label: "Teks Tombol Pemicu" },
        item1: { type: "text", label: "Aksi 1" },
        item2: { type: "text", label: "Aksi 2" },
        item3: { type: "text", label: "Aksi 3" },
      },
      defaultProps: {
        triggerLabel: "Opsi Ekspor ▼",
        item1: "Unduh Laporan PDF",
        item2: "Ekspor Data Excel (.xlsx)",
        item3: "Cetak Dokumen Langsung",
      },
      render: ({ triggerLabel, item1, item2, item3 }) => (
        <div className="bpjs-dropdown-menu inline-block relative text-left">
          <button className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-[#003366] hover:bg-slate-50 flex items-center gap-2 shadow-xs">
            <span>{triggerLabel}</span>
          </button>
          <div className="mt-1 w-48 rounded-xl bg-white border border-slate-200 shadow-lg p-1.5 space-y-1">
            <a href="#" className="block px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100">{item1}</a>
            <a href="#" className="block px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100">{item2}</a>
            <a href="#" className="block px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100">{item3}</a>
          </div>
        </div>
      ),
    },

    // ------------------------------------------------------------------------
    // 2. FORMULIR & MASUKAN (16 KOMPONEN)
    // ------------------------------------------------------------------------
    TextField: {
      label: "Text Field (Kolom Input Teks)",
      fields: {
        label: { type: "text", label: "Label Field" },
        placeholder: { type: "text", label: "Placeholder" },
        helperText: { type: "text", label: "Teks Bantuan / Hint" },
        required: {
          type: "select",
          label: "Wajib Diisi (Required)",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
        hasError: {
          type: "select",
          label: "Status Validasi Galat (Error)",
          options: [
            { label: "Normal", value: false },
            { label: "Galat (Error)", value: true },
          ],
        },
        errorMessage: { type: "text", label: "Pesan Galat" },
      },
      defaultProps: {
        label: "Nomor Induk Kependudukan (NIK)",
        placeholder: "16 digit NIK terdaftar di e-KTP...",
        helperText: "Wajib sesuai dengan data kependudukan Dukcapil",
        required: true,
        hasError: false,
        errorMessage: "NIK harus berisi tepat 16 angka numerik.",
      },
      render: ({ label, placeholder, helperText, required, hasError, errorMessage }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">
            {label} {required && <span className="text-rose-600">*</span>}
          </label>
          <input
            type="text"
            placeholder={placeholder}
            className={`bpjs-input w-full px-3.5 py-2.5 rounded-xl text-xs bg-white transition border ${
              hasError
                ? "border-rose-500 focus:ring-1 focus:ring-rose-500"
                : "border-slate-300 focus:border-[#009b4d] focus:ring-1 focus:ring-[#009b4d]"
            }`}
          />
          {hasError && errorMessage ? (
            <p className="bpjs-validation-message bpjs-validation-message--error text-[11px] text-rose-600 font-semibold">{errorMessage}</p>
          ) : helperText ? (
            <p className="text-[11px] text-slate-500">{helperText}</p>
          ) : null}
        </div>
      ),
    },

    Textarea: {
      label: "Textarea (Catatan / Alamat)",
      fields: {
        label: { type: "text", label: "Label" },
        placeholder: { type: "text", label: "Placeholder" },
        rows: { type: "number", label: "Jumlah Baris" },
        helperText: { type: "text", label: "Teks Bantuan" },
      },
      defaultProps: {
        label: "Alasan Perubahan Faskes",
        placeholder: "Misal: Pindah domisili tempat tinggal atau tempat kerja...",
        rows: 3,
        helperText: "Jelaskan secara singkat untuk verifikasi administrasi",
      },
      render: ({ label, placeholder, rows, helperText }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">{label}</label>
          <textarea
            rows={rows || 3}
            placeholder={placeholder}
            className="bpjs-textarea w-full px-3.5 py-2.5 rounded-xl text-xs bg-white border border-slate-300 focus:border-[#009b4d] focus:ring-1 focus:ring-[#009b4d] transition"
          />
          {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
        </div>
      ),
    },

    Select: {
      label: "Select (Menu Pilihan)",
      fields: {
        label: { type: "text", label: "Label" },
        option1: { type: "text", label: "Pilihan 1" },
        option2: { type: "text", label: "Pilihan 2" },
        option3: { type: "text", label: "Pilihan 3" },
        required: {
          type: "select",
          label: "Wajib Diisi",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
      },
      defaultProps: {
        label: "Pilih Fasilitas Kesehatan Tingkat Pertama (FKTP) Baru",
        option1: "Puskesmas Gambir — Jakarta Pusat",
        option2: "Klinik Pratama Sehat Mandiri",
        option3: "Dokter Praktik Perorangan dr. Hidayat",
        required: true,
      },
      render: ({ label, option1, option2, option3, required }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">
            {label} {required && <span className="text-rose-600">*</span>}
          </label>
          <select className="bpjs-select w-full px-3.5 py-2.5 rounded-xl text-xs bg-white border border-slate-300 focus:border-[#009b4d] focus:ring-1 focus:ring-[#009b4d] transition cursor-pointer">
            <option value="">-- Silakan Pilih --</option>
            {option1 && <option value="1">{option1}</option>}
            {option2 && <option value="2">{option2}</option>}
            {option3 && <option value="3">{option3}</option>}
          </select>
        </div>
      ),
    },

    MultiSelect: {
      label: "Multi-select (Pilihan Ganda / Tag)",
      fields: {
        label: { type: "text", label: "Label" },
        tag1: { type: "text", label: "Tag Terpilih 1" },
        tag2: { type: "text", label: "Tag Terpilih 2" },
        tag3: { type: "text", label: "Tag Terpilih 3" },
        helperText: { type: "text", label: "Teks Bantuan" },
      },
      defaultProps: {
        label: "Layanan Spesialis Rujukan",
        tag1: "Poli Jantung",
        tag2: "Poli Penyakit Dalam",
        tag3: "Poli Mata",
        helperText: "Dapat memilih lebih dari satu poli rujukan",
      },
      render: ({ label, tag1, tag2, tag3, helperText }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">{label}</label>
          <div className="p-2 rounded-xl bg-white border border-slate-300 flex flex-wrap gap-1.5 items-center">
            {tag1 && <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-[#009b4d] text-[11px] font-bold border border-emerald-200">{tag1} ✕</span>}
            {tag2 && <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-[#009b4d] text-[11px] font-bold border border-emerald-200">{tag2} ✕</span>}
            {tag3 && <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-[#009b4d] text-[11px] font-bold border border-emerald-200">{tag3} ✕</span>}
            <span className="text-[11px] text-slate-400 ml-1">+ Tambah spesialis...</span>
          </div>
          {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
        </div>
      ),
    },

    Combobox: {
      label: "Combobox (Pencarian & Pilihan)",
      fields: {
        label: { type: "text", label: "Label" },
        placeholder: { type: "text", label: "Placeholder" },
        helperText: { type: "text", label: "Teks Bantuan" },
      },
      defaultProps: {
        label: "Cari Diagnosis Medis (ICD-10)",
        placeholder: "Ketik kode atau nama penyakit (misal: I10 Hipertensi)...",
        helperText: "Pencarian real-time terhubung ke basis data BPJS TrustMark",
      },
      render: ({ label, placeholder, helperText }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">{label}</label>
          <div className="relative">
            <input
              type="text"
              placeholder={placeholder}
              className="bpjs-input w-full pl-9 pr-8 py-2.5 rounded-xl text-xs bg-white border border-slate-300 focus:border-[#009b4d]"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</span>
          </div>
          {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
        </div>
      ),
    },

    Checkbox: {
      label: "Checkbox (Kotak Centang)",
      fields: {
        label: { type: "text", label: "Teks Persetujuan" },
        checked: {
          type: "select",
          label: "Centang Awal",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
        helperText: { type: "text", label: "Teks Tambahan" },
      },
      defaultProps: {
        label: "Saya menyatakan bahwa data yang diisikan adalah benar dan dapat dipertanggungjawabkan",
        checked: true,
        helperText: "Data dilindungi oleh kebijakan privasi BPJS Kesehatan",
      },
      render: ({ label, checked, helperText }) => (
        <div className="space-y-1">
          <label className="bpjs-checkbox-wrapper flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked={checked}
              className="bpjs-checkbox mt-0.5 rounded text-[#009b4d] focus:ring-[#009b4d]"
            />
            <span className="font-semibold leading-relaxed">{label}</span>
          </label>
          {helperText && <p className="text-[11px] text-slate-500 pl-6">{helperText}</p>}
        </div>
      ),
    },

    RadioGroup: {
      label: "Radio Group (Pilihan Tunggal)",
      fields: {
        label: { type: "text", label: "Pertanyaan / Kategori" },
        option1: { type: "text", label: "Pilihan 1" },
        option2: { type: "text", label: "Pilihan 2" },
        selected: {
          type: "select",
          label: "Opsi Terpilih",
          options: [
            { label: "Pilihan 1", value: "1" },
            { label: "Pilihan 2", value: "2" },
          ],
        },
      },
      defaultProps: {
        label: "Golongan Kepesertaan JKN",
        option1: "Pekerja Penerima Upah (PPU) Perusahaan / BUMN",
        option2: "Peserta Mandiri / Pekerja Bukan Penerima Upah (PBPU)",
        selected: "1",
      },
      render: ({ label, option1, option2, selected }) => (
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-800">{label}</label>
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
              <input
                type="radio"
                name="bpjs-radio-sample"
                defaultChecked={selected === "1"}
                className="text-[#009b4d] focus:ring-[#009b4d]"
              />
              <span>{option1}</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
              <input
                type="radio"
                name="bpjs-radio-sample"
                defaultChecked={selected === "2"}
                className="text-[#009b4d] focus:ring-[#009b4d]"
              />
              <span>{option2}</span>
            </label>
          </div>
        </div>
      ),
    },

    Switch: {
      label: "Switch (Sakelar Toggle)",
      fields: {
        label: { type: "text", label: "Label Sakelar" },
        description: { type: "text", label: "Keterangan" },
        checked: {
          type: "select",
          label: "Status Aktif",
          options: [
            { label: "Aktif (ON)", value: true },
            { label: "Nonaktif (OFF)", value: false },
          ],
        },
      },
      defaultProps: {
        label: "Kirim Konfirmasi via WhatsApp Resmi BPJS",
        description: "Pemberitahuan perubahan faskes akan dikirim ke nomor HP terdaftar",
        checked: true,
      },
      render: ({ label, description, checked }) => (
        <div className="bpjs-switch-wrapper flex items-center justify-between p-3.5 bg-white rounded-2xl border border-slate-200 shadow-xs">
          <div className="space-y-0.5">
            <span className="font-bold text-xs text-slate-800 block">{label}</span>
            <span className="text-[11px] text-slate-500 block">{description}</span>
          </div>
          <div
            className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${
              checked ? "bg-[#009b4d]" : "bg-slate-300"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                checked ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </div>
        </div>
      ),
    },

    DatePicker: {
      label: "Date Picker (Pemilih Tanggal)",
      fields: {
        label: { type: "text", label: "Label" },
        placeholder: { type: "text", label: "Placeholder" },
        helperText: { type: "text", label: "Teks Bantuan" },
        required: {
          type: "select",
          label: "Wajib Diisi",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
      },
      defaultProps: {
        label: "Tanggal Lahir Sesuai KTP",
        placeholder: "DD/MM/YYYY",
        helperText: "Format: Hari / Bulan / Tahun",
        required: true,
      },
      render: ({ label, placeholder, helperText, required }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">
            {label} {required && <span className="text-rose-600">*</span>}
          </label>
          <div className="relative">
            <input
              type="date"
              placeholder={placeholder}
              className="bpjs-input w-full px-3.5 py-2.5 rounded-xl text-xs bg-white border border-slate-300 focus:border-[#009b4d]"
            />
          </div>
          {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
        </div>
      ),
    },

    DateTimePicker: {
      label: "DateTime Picker (Tanggal & Waktu)",
      fields: {
        label: { type: "text", label: "Label" },
        helperText: { type: "text", label: "Teks Bantuan" },
        required: {
          type: "select",
          label: "Wajib Diisi",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
      },
      defaultProps: {
        label: "Waktu Janji Temu Pelayanan FKTP",
        helperText: "Pilih tanggal dan jam kedatangan yang diinginkan",
        required: true,
      },
      render: ({ label, helperText, required }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">
            {label} {required && <span className="text-rose-600">*</span>}
          </label>
          <input
            type="datetime-local"
            className="bpjs-input w-full px-3.5 py-2.5 rounded-xl text-xs bg-white border border-slate-300 focus:border-[#009b4d]"
          />
          {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
        </div>
      ),
    },

    DatePickerRange: {
      label: "Date Picker Range (Rentang Tanggal)",
      fields: {
        labelAwal: { type: "text", label: "Label Dari Tanggal" },
        labelAkhir: { type: "text", label: "Label Sampai Tanggal" },
        helperText: { type: "text", label: "Teks Bantuan" },
      },
      defaultProps: {
        labelAwal: "Periode Awal",
        labelAkhir: "Periode Akhir",
        helperText: "Rentang tanggal pelaporan klaim (Maksimal 31 hari per periode)",
      },
      render: ({ labelAwal, labelAkhir, helperText }) => (
        <div className="space-y-1.5 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">{labelAwal}</label>
              <input type="date" className="bpjs-input w-full px-3 py-2 rounded-xl text-xs bg-white border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">{labelAkhir}</label>
              <input type="date" className="bpjs-input w-full px-3 py-2 rounded-xl text-xs bg-white border border-slate-300" />
            </div>
          </div>
          {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
        </div>
      ),
    },

    TimePicker: {
      label: "Time Picker (Pemilih Jam/Waktu)",
      fields: {
        label: { type: "text", label: "Label" },
        placeholder: { type: "text", label: "Placeholder" },
        helperText: { type: "text", label: "Teks Bantuan" },
      },
      defaultProps: {
        label: "Jam Praktik Dokter",
        placeholder: "08:00 WIB",
        helperText: "Pilih jam kunjungan konsultasi",
      },
      render: ({ label, helperText }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">{label}</label>
          <input
            type="time"
            defaultValue="09:00"
            className="bpjs-input w-full px-3.5 py-2.5 rounded-xl text-xs bg-white border border-slate-300 focus:border-[#009b4d]"
          />
          {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
        </div>
      ),
    },

    FileUpload: {
      label: "File Upload (Unggah Berkas)",
      fields: {
        label: { type: "text", label: "Label" },
        hint: { type: "text", label: "Keterangan Dokumen" },
        accept: { type: "text", label: "Format File" },
      },
      defaultProps: {
        label: "Unggah Dokumen Pendukung (Surat Rujukan / Kwitansi)",
        hint: "Format PDF, JPG, atau PNG. Ukuran maksimal 5MB.",
        accept: ".pdf,.jpg,.png",
      },
      render: ({ label, hint, accept }) => (
        <div className="space-y-1.5 w-full">
          <label className="block text-xs font-bold text-slate-800">{label}</label>
          <div className="border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl p-4 text-center bg-white transition cursor-pointer">
            <div className="text-2xl mb-1">📁</div>
            <div className="text-xs font-bold text-[#003366]">Pilih Berkas atau Tarik ke Sini</div>
            <p className="text-[11px] text-slate-500 mt-0.5">{hint}</p>
            <input type="file" accept={accept} className="hidden" />
          </div>
        </div>
      ),
    },

    SearchField: {
      label: "Search Field (Kolom Pencarian)",
      fields: {
        placeholder: { type: "text", label: "Placeholder" },
        buttonLabel: { type: "text", label: "Label Tombol" },
      },
      defaultProps: {
        placeholder: "Cari data peserta berdasarkan NIK atau No. Kartu JKN...",
        buttonLabel: "Cari Data",
      },
      render: ({ placeholder, buttonLabel }) => (
        <div className="flex items-center gap-2 w-full">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={placeholder}
              className="bpjs-input w-full pl-9 pr-4 py-2.5 rounded-xl text-xs bg-white border border-slate-300 focus:border-[#009b4d]"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
          </div>
          <button className="px-4 py-2.5 rounded-xl bg-[#009b4d] text-white font-bold text-xs hover:bg-[#00803f] transition shadow-xs">
            {buttonLabel}
          </button>
        </div>
      ),
    },

    FormLayout: {
      label: "Form Layout (Grup Formulir)",
      fields: {
        title: { type: "text", label: "Judul Bagian Formulir" },
        description: { type: "text", label: "Keterangan Alur" },
        columns: {
          type: "select",
          label: "Jumlah Kolom",
          options: [
            { label: "1 Kolom (Vertikal)", value: "1" },
            { label: "2 Kolom (Berdampingan)", value: "2" },
          ],
        },
      },
      defaultProps: {
        title: "Data Pokok Kepesertaan",
        description: "Lengkapi data identitas resmi sesuai KTP dan KK.",
        columns: "1",
      },
      render: ({ title, description, columns }) => (
        <fieldset className="bpjs-form-layout bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
          <legend className="font-extrabold text-sm text-[#003366] px-2">{title}</legend>
          {description && <p className="text-xs text-slate-500 -mt-2 px-2">{description}</p>}
          <div className={`grid gap-4 ${columns === "2" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
            <DropZone zone="form-fields" />
          </div>
        </fieldset>
      ),
    },

    ValidationMessage: {
      label: "Validation Message (Pesan Validasi)",
      fields: {
        message: { type: "text", label: "Teks Pesan" },
        type: {
          type: "select",
          label: "Tipe Validasi",
          options: [
            { label: "Galat (Error)", value: "error" },
            { label: "Sukses (Success)", value: "success" },
            { label: "Peringatan (Warning)", value: "warning" },
          ],
        },
      },
      defaultProps: {
        message: "Data NIK berhasil diverifikasi dan terdaftar aktif.",
        type: "success",
      },
      render: ({ message, type }) => {
        const color =
          type === "error"
            ? "text-rose-600 bg-rose-50 border-rose-200"
            : type === "warning"
            ? "text-amber-700 bg-amber-50 border-amber-200"
            : "text-[#009b4d] bg-emerald-50 border-emerald-200";

        const icon = type === "error" ? "✕" : type === "warning" ? "⚠️" : "✓";

        return (
          <div className={`bpjs-validation-message px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 ${color}`}>
            <span>{icon}</span>
            <span>{message}</span>
          </div>
        );
      },
    },

    // ------------------------------------------------------------------------
    // 3. PENYAJIAN DATA (14 KOMPONEN)
    // ------------------------------------------------------------------------
    Table: {
      label: "Table (Data Grid Peserta)",
      fields: {
        title: { type: "text", label: "Judul Tabel" },
        col1: { type: "text", label: "Kolom 1" },
        col2: { type: "text", label: "Kolom 2" },
        col3: { type: "text", label: "Kolom 3" },
        col4: { type: "text", label: "Kolom 4" },
      },
      defaultProps: {
        title: "Daftar Kepesertaan JKN Aktif",
        col1: "Nomor Kartu JKN",
        col2: "Nama Lengkap",
        col3: "Faskes Terdaftar (FKTP)",
        col4: "Status Kepesertaan",
      },
      render: ({ title, col1, col2, col3, col4 }) => (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          {title && (
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/70 font-bold text-xs text-[#003366]">
              {title}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="bpjs-table w-full text-left text-xs">
              <thead className="bg-slate-100/80 text-slate-700 border-b border-slate-200 font-bold">
                <tr>
                  <th className="px-4 py-3">{col1}</th>
                  <th className="px-4 py-3">{col2}</th>
                  <th className="px-4 py-3">{col3}</th>
                  <th className="px-4 py-3">{col4}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-mono text-[#0078c8] font-bold">0001234567891</td>
                  <td className="px-4 py-3 font-bold text-slate-900">Ahmad Fauzi</td>
                  <td className="px-4 py-3">Puskesmas Kec. Gambir</td>
                  <td className="px-4 py-3">
                    <span className="bpjs-badge bpjs-badge--success px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-[#00803f]">Aktif</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-mono text-[#0078c8] font-bold">0009876543210</td>
                  <td className="px-4 py-3 font-bold text-slate-900">Siti Nurhaliza</td>
                  <td className="px-4 py-3">Klinik Pratama Sehat Sejahtera</td>
                  <td className="px-4 py-3">
                    <span className="bpjs-badge bpjs-badge--success px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-[#00803f]">Aktif</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-mono text-[#0078c8] font-bold">0005544332211</td>
                  <td className="px-4 py-3 font-bold text-slate-900">Budi Santoso</td>
                  <td className="px-4 py-3">Puskesmas Menteng</td>
                  <td className="px-4 py-3">
                    <span className="bpjs-badge bpjs-badge--warning px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">Tertunda</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
    },

    StatCard: {
      label: "Stat Card (Kartu KPI)",
      fields: {
        title: { type: "text", label: "Judul Metrik" },
        value: { type: "text", label: "Angka / Nilai" },
        trendText: { type: "text", label: "Keterangan Tren" },
        trendType: {
          type: "select",
          label: "Arah Tren",
          options: [
            { label: "Positif (Hijau)", value: "positive" },
            { label: "Netral (Abu)", value: "neutral" },
            { label: "Negatif (Merah)", value: "negative" },
          ],
        },
        theme: {
          type: "select",
          label: "Garis Aksen",
          options: [
            { label: "Hijau BPJS", value: "green" },
            { label: "Navy BPJS", value: "navy" },
            { label: "Biru Terang", value: "blue" },
          ],
        },
      },
      defaultProps: {
        title: "Peserta JKN Aktif",
        value: "267.412.890",
        trendText: "+3.2% Triwulan I",
        trendType: "positive",
        theme: "green",
      },
      render: ({ title, value, trendText, trendType, theme }) => {
        const borderAksen =
          theme === "navy"
            ? "border-l-4 border-l-[#003366]"
            : theme === "blue"
            ? "border-l-4 border-l-[#0078c8]"
            : "border-l-4 border-l-[#009b4d]";

        const valColor =
          theme === "navy"
            ? "text-[#003366]"
            : theme === "blue"
            ? "text-[#0078c8]"
            : "text-[#009b4d]";

        return (
          <div className={`bpjs-stat-card p-5 bg-white rounded-2xl border border-slate-200 shadow-xs ${borderAksen}`}>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">{title}</span>
            <div className={`text-3xl font-black mt-2 tracking-tight ${valColor}`}>{value}</div>
            {trendText && (
              <div className="mt-3">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#009b4d]">
                  {trendText}
                </span>
              </div>
            )}
          </div>
        );
      },
    },

    List: {
      label: "List (Daftar Item Data)",
      fields: {
        title: { type: "text", label: "Judul Daftar" },
        item1: { type: "text", label: "Item 1" },
        item2: { type: "text", label: "Item 2" },
        item3: { type: "text", label: "Item 3" },
        item4: { type: "text", label: "Item 4" },
        numbered: {
          type: "select",
          label: "Jenis Penomoran",
          options: [
            { label: "Bullet / Titik", value: false },
            { label: "Angka (1, 2, 3)", value: true },
          ],
        },
      },
      defaultProps: {
        title: "Syarat Berkas Pendaftaran FKTP",
        item1: "Kartu Tanda Penduduk (KTP) Asli yang masih berlaku",
        item2: "Kartu Keluarga (KK) terbaru dari Disdukcapil",
        item3: "Surat Izin Operasional Faskes Tingkat Pertama",
        item4: "Nomor Rekening Bank atas nama Fasilitas Kesehatan",
        numbered: true,
      },
      render: ({ title, item1, item2, item3, item4, numbered }) => {
        const items = [item1, item2, item3, item4].filter(Boolean);
        return (
          <div className="bpjs-list bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2">
            {title && <h4 className="font-bold text-xs text-[#003366]">{title}</h4>}
            {numbered ? (
              <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-700">
                {items.map((it, idx) => <li key={idx} className="leading-relaxed">{it}</li>)}
              </ol>
            ) : (
              <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-700">
                {items.map((it, idx) => <li key={idx} className="leading-relaxed">{it}</li>)}
              </ul>
            )}
          </div>
        );
      },
    },

    Badge: {
      label: "Badge / Chip Status",
      fields: {
        text: { type: "text", label: "Teks Lencana" },
        status: {
          type: "select",
          label: "Status Warna",
          options: [
            { label: "Sukses / Aktif (Hijau)", value: "success" },
            { label: "Peringatan / Tertunda (Kuning)", value: "warning" },
            { label: "Bahaya / Nonaktif (Merah)", value: "danger" },
            { label: "Informasi (Biru)", value: "info" },
            { label: "Netral (Abu)", value: "neutral" },
          ],
        },
      },
      defaultProps: {
        text: "Kepesertaan Aktif",
        status: "success",
      },
      render: ({ text, status }) => {
        let cls = "bg-emerald-100 text-[#00803f] border-emerald-200";
        if (status === "warning") cls = "bg-amber-100 text-amber-800 border-amber-200";
        if (status === "danger") cls = "bg-rose-100 text-rose-700 border-rose-200";
        if (status === "info") cls = "bg-blue-100 text-blue-800 border-blue-200";
        if (status === "neutral") cls = "bg-slate-100 text-slate-700 border-slate-200";

        return (
          <span className={`bpjs-badge inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-xs ${cls}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {text}
          </span>
        );
      },
    },

    Avatar: {
      label: "Avatar (Profil Peserta)",
      fields: {
        name: { type: "text", label: "Nama Lengkap" },
        role: { type: "text", label: "Peran / Keterangan" },
        status: {
          type: "select",
          label: "Status Kehadiran",
          options: [
            { label: "Online", value: "online" },
            { label: "Offline", value: "offline" },
            { label: "Sibuk (Busy)", value: "busy" },
          ],
        },
        size: {
          type: "select",
          label: "Ukuran",
          options: [
            { label: "Sedang (40px)", value: "md" },
            { label: "Besar (56px)", value: "lg" },
            { label: "Ringkas (32px)", value: "sm" },
          ],
        },
      },
      defaultProps: {
        name: "Dr. Bambang Setiawan",
        role: "Verifikator Klaim Medis",
        status: "online",
        size: "md",
      },
      render: ({ name, role, status, size }) => {
        const initials = name
          .split(" ")
          .map((n) => n[0])
          .slice(0, 2)
          .join("")
          .toUpperCase();

        const sClass = size === "lg" ? "w-14 h-14 text-base" : size === "sm" ? "w-8 h-8 text-[11px]" : "w-10 h-10 text-xs";
        const dotColor = status === "busy" ? "bg-rose-500" : status === "offline" ? "bg-slate-400" : "bg-emerald-500";

        return (
          <div className="bpjs-avatar flex items-center gap-3">
            <div className="relative">
              <div className={`${sClass} rounded-full bg-gradient-to-tr from-[#003366] to-[#009b4d] text-white font-bold flex items-center justify-center shadow-xs`}>
                {initials || "BP"}
              </div>
              <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${dotColor}`} />
            </div>
            <div>
              <div className="font-bold text-xs text-[#003366]">{name}</div>
              {role && <div className="text-[11px] text-slate-500">{role}</div>}
            </div>
          </div>
        );
      },
    },

    Tooltip: {
      label: "Tooltip (Petunjuk Melayang)",
      fields: {
        text: { type: "text", label: "Teks Elemen Utama" },
        tooltipText: { type: "text", label: "Pesan Petunjuk" },
        position: {
          type: "select",
          label: "Posisi",
          options: [
            { label: "Atas (Top)", value: "top" },
            { label: "Bawah (Bottom)", value: "bottom" },
          ],
        },
      },
      defaultProps: {
        text: "Klaim CBG Terverifikasi ⓘ",
        tooltipText: "Nomor tarif klaim berbasis tarif INA-CBGs Kemenkes RI",
        position: "top",
      },
      render: ({ text, tooltipText }) => (
        <div className="bpjs-tooltip inline-block relative group cursor-help py-1">
          <span className="text-xs font-bold text-[#0078c8] border-b border-dashed border-[#0078c8]">{text}</span>
          <div className="absolute left-0 bottom-full mb-1.5 hidden group-hover:block z-30 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] shadow-lg whitespace-nowrap">
            {tooltipText}
          </div>
        </div>
      ),
    },

    Popover: {
      label: "Popover (Panel Ringkas)",
      fields: {
        buttonText: { type: "text", label: "Label Pemicu" },
        title: { type: "text", label: "Judul Panel" },
        content: { type: "text", label: "Isi Keterangan" },
      },
      defaultProps: {
        buttonText: "Lihat Rincian Faskes",
        title: "FKTP Pratama Sehat Medika",
        content: "Alamat: Jl. Sudirman No. 45 Jakarta Pusat. Jam Operasional: 08.00 - 21.00 WIB. Telepon: (021) 555-1234.",
      },
      render: ({ buttonText, title, content }) => (
        <div className="bpjs-popover space-y-2 p-3 bg-white border border-slate-200 rounded-2xl shadow-xs max-w-sm">
          <button className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-bold text-slate-800 hover:bg-slate-200 transition">
            {buttonText}
          </button>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <h5 className="font-bold text-xs text-[#003366]">{title}</h5>
            <p className="text-[11px] text-slate-600 leading-relaxed">{content}</p>
          </div>
        </div>
      ),
    },

    Accordion: {
      label: "Accordion (Panel Buka-Tutup)",
      fields: {
        title1: { type: "text", label: "Judul Panel 1" },
        content1: { type: "textarea", label: "Isi Panel 1" },
        title2: { type: "text", label: "Judul Panel 2" },
        content2: { type: "textarea", label: "Isi Panel 2" },
      },
      defaultProps: {
        title1: "Berapa lama proses persetujuan mutasi FKTP?",
        content1: "Proses verifikasi mutasi faskes tingkat pertama membutuhkan waktu maksimal 1x24 jam kerja sejak berkas dinyatakan lengkap.",
        title2: "Apakah rujukan FKTP berlaku untuk semua rumah sakit?",
        content2: "Rujukan berlaku untuk FKRTL (rumah sakit) rujukan berjenjang yang terafiliasi dengan BPJS Kesehatan sesuai wilayah domisili.",
      },
      render: ({ title1, content1, title2, content2 }) => (
        <div className="bpjs-accordion space-y-2 w-full">
          <details className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs" open>
            <summary className="font-bold text-xs text-[#003366] cursor-pointer hover:text-[#009b4d] transition list-none flex items-center justify-between">
              <span>{title1}</span>
              <span className="text-slate-400">▾</span>
            </summary>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">{content1}</p>
          </details>
          <details className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs">
            <summary className="font-bold text-xs text-[#003366] cursor-pointer hover:text-[#009b4d] transition list-none flex items-center justify-between">
              <span>{title2}</span>
              <span className="text-slate-400">▾</span>
            </summary>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">{content2}</p>
          </details>
        </div>
      ),
    },

    Timeline: {
      label: "Timeline (Riwayat Aktivitas)",
      fields: {
        step1: { type: "text", label: "Tahap 1" },
        desc1: { type: "text", label: "Keterangan 1" },
        step2: { type: "text", label: "Tahap 2" },
        desc2: { type: "text", label: "Keterangan 2" },
        step3: { type: "text", label: "Tahap 3" },
        desc3: { type: "text", label: "Keterangan 3" },
      },
      defaultProps: {
        step1: "Pengajuan Klaim Diterima",
        desc1: "12 Oktober 2026 • Loket Online BPJS",
        step2: "Verifikasi Kelengkapan Medis",
        desc2: "13 Oktober 2026 • Tim Verifikator Cabang",
        step3: "Penyelesaian & Pembayaran Klaim",
        desc3: "15 Oktober 2026 • Status Siap Dicairkan",
      },
      render: ({ step1, desc1, step2, desc2, step3, desc3 }) => (
        <div className="bpjs-timeline space-y-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
          {[
            { title: step1, desc: desc1, active: true },
            { title: step2, desc: desc2, active: true },
            { title: step3, desc: desc3, active: false },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-3 relative">
              <div className="flex flex-col items-center">
                <span
                  className={`w-3.5 h-3.5 rounded-full ${
                    item.active ? "bg-[#009b4d] ring-4 ring-emerald-100" : "bg-slate-300"
                  }`}
                />
                {idx < 2 && <span className="w-0.5 h-8 bg-slate-200 mt-1" />}
              </div>
              <div className="-mt-0.5">
                <div className="font-bold text-xs text-slate-900">{item.title}</div>
                <div className="text-[11px] text-slate-500">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      ),
    },

    EmptyState: {
      label: "Empty State (Keadaan Kosong)",
      fields: {
        title: { type: "text", label: "Judul" },
        description: { type: "textarea", label: "Deskripsi" },
        actionText: { type: "text", label: "Teks Tombol Aksi" },
      },
      defaultProps: {
        title: "Belum Ada Pengajuan Klaim",
        description: "Saat ini tidak ada berkas klaim yang tertunda verifikasi pada periode yang dipilih.",
        actionText: "Buat Pengajuan Baru",
      },
      render: ({ title, description, actionText }) => (
        <div className="bpjs-empty-state text-center py-8 px-4 rounded-2xl border border-dashed border-slate-300 bg-white space-y-2">
          <div className="text-3xl">📋</div>
          <h4 className="font-bold text-sm text-[#003366]">{title}</h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">{description}</p>
          {actionText && (
            <button className="px-4 py-2 rounded-xl text-xs font-bold bg-[#009b4d] text-white hover:bg-[#00803f] transition mt-2">
              {actionText}
            </button>
          )}
        </div>
      ),
    },

    SkeletonLoader: {
      label: "Skeleton Loader (Placeholder Memuat)",
      fields: {
        type: {
          type: "select",
          label: "Jenis Kerangka",
          options: [
            { label: "Kartu (Card)", value: "card" },
            { label: "Tabel (Table)", value: "table" },
            { label: "Paragraf Teks", value: "text" },
          ],
        },
      },
      defaultProps: {
        type: "card",
      },
      render: ({ type }) => (
        <div className="bpjs-skeleton w-full bg-white rounded-2xl p-4 border border-slate-200 animate-pulse space-y-3">
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="h-3 bg-slate-200 rounded w-full" />
          <div className="h-3 bg-slate-200 rounded w-4/5" />
          {type === "table" && (
            <div className="space-y-2 pt-2">
              <div className="h-3 bg-slate-200 rounded w-full" />
              <div className="h-3 bg-slate-200 rounded w-full" />
            </div>
          )}
        </div>
      ),
    },

    ProgressBar: {
      label: "Progress Bar (Bilah Kemajuan)",
      fields: {
        label: { type: "text", label: "Label Kemajuan" },
        percentage: { type: "number", label: "Persentase (0-100)" },
      },
      defaultProps: {
        label: "Cakupan Kepesertaan Universal Health Coverage (UHC)",
        percentage: 98,
      },
      render: ({ label, percentage }) => (
        <div className="bpjs-progress-bar space-y-1.5 w-full bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>{label}</span>
            <span className="text-[#009b4d]">{percentage}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#009b4d] to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
            />
          </div>
        </div>
      ),
    },

    Spinner: {
      label: "Spinner (Indikator Loading)",
      fields: {
        label: { type: "text", label: "Teks Keterangan" },
        size: {
          type: "select",
          label: "Ukuran",
          options: [
            { label: "Sedang", value: "md" },
            { label: "Besar", value: "lg" },
            { label: "Kecil", value: "sm" },
          ],
        },
      },
      defaultProps: {
        label: "Memverifikasi data peserta dengan server BPJS...",
        size: "md",
      },
      render: ({ label, size }) => {
        const s = size === "lg" ? "w-8 h-8 border-3" : size === "sm" ? "w-4 h-4 border-2" : "w-6 h-6 border-2";
        return (
          <div className="bpjs-spinner flex items-center gap-3 p-3 bg-white rounded-2xl border border-slate-200">
            <div className={`${s} border-[#009b4d] border-t-transparent rounded-full animate-spin shrink-0`} />
            <span className="text-xs font-semibold text-slate-700">{label}</span>
          </div>
        );
      },
    },

    // ------------------------------------------------------------------------
    // 4. UMPAN BALIK & NOTIFIKASI (5 KOMPONEN)
    // ------------------------------------------------------------------------
    Alert: {
      label: "Alert (Pesan Peringatan)",
      fields: {
        title: { type: "text", label: "Judul Notifikasi" },
        message: { type: "textarea", label: "Isi Pesan" },
        type: {
          type: "select",
          label: "Tipe Alert",
          options: [
            { label: "Informasi (Biru)", value: "info" },
            { label: "Sukses (Hijau)", value: "success" },
            { label: "Peringatan (Kuning)", value: "warning" },
            { label: "Bahaya (Merah)", value: "danger" },
          ],
        },
      },
      defaultProps: {
        title: "Pemberitahuan Sistem BPJS",
        message: "Perubahan data kepesertaan berhasil disimpan dan diteruskan ke database cabang.",
        type: "success",
      },
      render: ({ title, message, type }) => {
        let styles = {
          border: "border-blue-200",
          bg: "bg-blue-50/80",
          text: "text-blue-900",
          title: "text-blue-950",
          icon: "ℹ️",
        };
        if (type === "success") {
          styles = {
            border: "border-emerald-200",
            bg: "bg-emerald-50/80",
            text: "text-emerald-900",
            title: "text-[#00803f]",
            icon: "✓",
          };
        } else if (type === "warning") {
          styles = {
            border: "border-amber-200",
            bg: "bg-amber-50/80",
            text: "text-amber-900",
            title: "text-amber-950",
            icon: "⚠️",
          };
        } else if (type === "danger") {
          styles = {
            border: "border-rose-200",
            bg: "bg-rose-50/80",
            text: "text-rose-900",
            title: "text-rose-950",
            icon: "✕",
          };
        }

        return (
          <div className={`bpjs-alert p-4 rounded-2xl border ${styles.border} ${styles.bg} flex items-start gap-3 w-full shadow-xs`} role="alert">
            <span className="text-base shrink-0 font-bold">{styles.icon}</span>
            <div className="space-y-0.5">
              <h4 className={`font-bold text-xs ${styles.title}`}>{title}</h4>
              <p className={`text-xs ${styles.text} leading-relaxed`}>{message}</p>
            </div>
          </div>
        );
      },
    },

    Toast: {
      label: "Toast (Notifikasi Mengambang)",
      fields: {
        message: { type: "text", label: "Pesan Notifikasi" },
        type: {
          type: "select",
          label: "Jenis",
          options: [
            { label: "Sukses", value: "success" },
            { label: "Informasi", value: "info" },
            { label: "Peringatan", value: "warning" },
            { label: "Galat", value: "error" },
          ],
        },
      },
      defaultProps: {
        message: "Perubahan data berhasil disimpan otomatis ke cloud BPJS.",
        type: "success",
      },
      render: ({ message, type }) => {
        const bg =
          type === "error"
            ? "bg-rose-600"
            : type === "warning"
            ? "bg-amber-600"
            : type === "info"
            ? "bg-[#003366]"
            : "bg-[#009b4d]";

        return (
          <div className={`bpjs-toast inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-white text-xs font-bold shadow-lg ${bg}`}>
            <span>✓</span>
            <span>{message}</span>
          </div>
        );
      },
    },

    ModalDialog: {
      label: "Modal Dialog (Dialog Konfirmasi)",
      fields: {
        title: { type: "text", label: "Judul Modal" },
        message: { type: "textarea", label: "Isi Konfirmasi" },
        confirmText: { type: "text", label: "Label Konfirmasi" },
        cancelText: { type: "text", label: "Label Batal" },
      },
      defaultProps: {
        title: "Konfirmasi Pengiriman Klaim",
        message: "Apakah Anda yakin seluruh berkas pelayanan medis ini telah diverifikasi dan siap diteruskan ke Kantor Cabang BPJS?",
        confirmText: "Ya, Kirim Klaim",
        cancelText: "Periksa Ulang",
      },
      render: ({ title, message, confirmText, cancelText }) => (
        <div className="bpjs-card bg-white border border-slate-300 rounded-3xl p-6 shadow-2xl max-w-lg mx-auto space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-sm text-[#003366]">{title}</h3>
            <span className="text-slate-400 text-xs">✕</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{message}</p>
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50">
              {cancelText}
            </button>
            <button className="px-4 py-2 rounded-xl text-xs font-bold bg-[#009b4d] text-white hover:bg-[#00803f] shadow-xs">
              {confirmText}
            </button>
          </div>
        </div>
      ),
    },

    Drawer: {
      label: "Drawer (Panel Geser Samping)",
      fields: {
        title: { type: "text", label: "Judul Panel" },
        description: { type: "textarea", label: "Deskripsi" },
        openSide: {
          type: "select",
          label: "Posisi Panel",
          options: [
            { label: "Kanan (Right)", value: "right" },
            { label: "Kiri (Left)", value: "left" },
          ],
        },
      },
      defaultProps: {
        title: "Panel Detail Rujukan FKTP",
        description: "Menampilkan riwayat rujukan aktif, tanggal kadaluarsa surat, dan nama dokter penanggung jawab.",
        openSide: "right",
      },
      render: ({ title, description, openSide }) => (
        <div className={`p-4 bg-white border border-slate-200 rounded-2xl shadow-md max-w-md ${openSide === "right" ? "ml-auto" : "mr-auto"} space-y-3`}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h4 className="font-bold text-xs text-[#003366]">{title}</h4>
            <span className="text-slate-400 text-xs">✕</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500">
            Area konten drawer rujukan dapat disesuaikan sesuai kebutuhan alur kerja.
          </div>
        </div>
      ),
    },

    Banner: {
      label: "Banner (Spanduk Pengumuman Korporat)",
      fields: {
        text: { type: "text", label: "Teks Pengumuman" },
        ctaText: { type: "text", label: "Label Tombol Aksi" },
        type: {
          type: "select",
          label: "Tema",
          options: [
            { label: "Hijau Korporat", value: "info" },
            { label: "Navy Terang", value: "success" },
          ],
        },
      },
      defaultProps: {
        text: "Kini pendaftaran skrining riwayat kesehatan dapat diakses langsung oleh peserta mandiri.",
        ctaText: "Mulai Skrining",
        type: "info",
      },
      render: ({ text, ctaText, type }) => {
        const bg = type === "success" ? "bg-[#003366] text-white" : "bg-[#009b4d] text-white";
        return (
          <div className={`bpjs-banner px-5 py-3 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-sm ${bg}`}>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span>📢</span>
              <span>{text}</span>
            </div>
            {ctaText && (
              <button className="px-3.5 py-1.5 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 transition shadow-xs">
                {ctaText}
              </button>
            )}
          </div>
        );
      },
    },

    // ------------------------------------------------------------------------
    // 5. MOBPERSONA • MJKN PERSONALISASI (DESIGN SYSTEM 1.1 — 1:1 MOBPERSONA)
    // ------------------------------------------------------------------------
    MjknHeader: {
      label: "MJKN Header Beranda + Pencarian",
      fields: {
        greeting: { type: "text", label: "Sapaan" },
        userName: { type: "text", label: "Nama Peserta" },
        badgeText: { type: "text", label: "Poin / Status" },
        contrast: {
          type: "select",
          label: "Mode Kontras",
          options: [
            { label: "Light (DS 1.1)", value: "light" },
            { label: "High Contrast (AAA)", value: "high-contrast" },
            { label: "Dark Mode", value: "dark" },
          ],
        },
        largeFont: {
          type: "radio",
          label: "Mode Font Besar (Lansia)",
          options: [
            { label: "Normal", value: false },
            { label: "Besar", value: true },
          ],
        },
      },
      defaultProps: {
        greeting: "Selamat pagi",
        userName: "Bpk. Slamet Riyadi",
        badgeText: "1.240 poin",
        contrast: "light",
        largeFont: false,
      },
      render: ({ greeting, userName, badgeText, contrast, largeFont }) => {
        const isDark = contrast === "dark";
        const isHc = contrast === "high-contrast";
        const textHigh = isDark ? "#F8FAFC" : isHc ? "#000000" : "#090A0A";
        const textMid = isDark ? "#CBD5E1" : isHc ? "#1E293B" : "#737373";
        const surface = isDark ? "#111827" : "#FFFFFF";
        const subtle = isDark ? "#1E293B" : isHc ? "#E2E8F0" : "#F4F4F4";
        const border = isDark ? "#334155" : isHc ? "#0F172A" : "#D6D6D6";
        const brand = isDark ? "#60A5FA" : isHc ? "#073270" : "#0E64DF";
        const initials = String(userName || "JK")
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase();
        return (
          <div
            className="mjkn-native space-y-3 rounded-2xl p-1"
            style={{
              background: isDark
                ? "linear-gradient(180deg, #0F2342 0%, #0B1120 100%)"
                : isHc
                ? "linear-gradient(180deg, #E6F0FF 0%, #FFFFFF 100%)"
                : "transparent",
            }}
          >
            {/* Row 1: Logo Mobile JKN (Figma) + Beranda + Bantuan Pill */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src="/mjkn-icons/mobile-jkn-logo.svg"
                  alt="Logo Mobile JKN"
                  className="w-7 h-7 object-contain"
                />
                <span
                  className="font-semibold"
                  style={{ fontSize: largeFont ? 18 : 16, color: textHigh }}
                >
                  Beranda
                </span>
              </div>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold"
                style={{
                  backgroundColor: subtle,
                  color: textHigh,
                  fontSize: largeFont ? 13 : 12,
                }}
              >
                <span>Bantuan</span>
                <ChevronRight size={14} />
              </span>
            </div>

            {/* Row 2: Avatar + Verified Badge + Greeting + Poin Anda with Figma Progress Ring */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold border"
                    style={{
                      backgroundColor: subtle,
                      borderColor: border,
                      color: textHigh,
                      fontSize: 13,
                    }}
                  >
                    {initials}
                  </div>
                  <span
                    className="absolute -right-0.5 -bottom-0.5 rounded-full p-0.5"
                    style={{ backgroundColor: surface }}
                  >
                    <BadgeCheck size={13} style={{ color: brand }} />
                  </span>
                </div>
                <div className="min-w-0">
                  <div style={{ fontSize: largeFont ? 12 : 11, color: textMid }}>
                    {greeting}
                  </div>
                  <div
                    className="font-semibold truncate"
                    style={{ fontSize: largeFont ? 16 : 14, color: textHigh }}
                  >
                    {userName}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div className="text-right">
                  <div style={{ fontSize: 11, color: textMid }}>Poin Anda</div>
                  <div
                    className="font-bold"
                    style={{ fontSize: largeFont ? 14 : 13, color: textHigh }}
                  >
                    {badgeText}
                  </div>
                </div>
                <div
                  className="w-8 h-8 rounded-full p-[2.5px] flex items-center justify-center shrink-0"
                  style={{
                    background:
                      "conic-gradient(#0E64DF 0deg 105deg, #009736 105deg 235deg, #D6D6D6 235deg 360deg)",
                  }}
                >
                  <div
                    className="w-full h-full rounded-full flex items-center justify-center"
                    style={{ backgroundColor: surface }}
                  >
                    <Coins size={15} style={{ color: "#F0A131" }} />
                  </div>
                </div>
                <ChevronRight size={13} style={{ color: textMid }} />
              </div>
            </div>

            {/* Row 3: AppSearchBar */}
            <div className="relative">
              <div
                className="w-full h-[40px] pl-3 pr-9 rounded-[10px] border flex items-center"
                style={{
                  backgroundColor: surface,
                  borderColor: border,
                  color: textMid,
                  fontSize: largeFont ? 14 : 13,
                }}
              >
                Apa yang Anda butuhkan?
              </div>
              <Search
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: textMid }}
              />
            </div>
          </div>
        );
      },
    },

    MjknBanner: {
      label: "MJKN InfoPadCard (Banner Kontekstual)",
      fields: {
        bannerType: {
          type: "select",
          label: "Jenis Skenario Banner",
          options: [
            { label: "Umum (Layanan Cepat)", value: "umum" },
            { label: "Rujukan Aktif (Skenario 3)", value: "rujukanAktif" },
            { label: "Antrean Aktif (Skenario 4)", value: "antreanAktif" },
            { label: "Tunggakan Iuran (Skenario 5)", value: "tunggakanIuran" },
            { label: "Jadwal Kunjungan (Skenario 6)", value: "jadwalKunjungan" },
          ],
        },
        badgeLabel: { type: "text", label: "Label Skenario (Opsional)" },
        title: { type: "text", label: "Pesan Utama (Baris 1)" },
        subtitle: { type: "textarea", label: "Catatan Tambahan" },
        ctaLabel: { type: "text", label: "Teks Aksi Biru (Baris 2)" },
      },
      defaultProps: {
        bannerType: "rujukanAktif",
        badgeLabel: "Rujukan Aktif",
        title: "Anda memiliki rujukan aktif",
        subtitle: "Poli Jantung • Berlaku s.d. 14 Des 2026",
        ctaLabel: "Buat antrean sekarang",
      },
      render: ({ bannerType, title, ctaLabel }) => {
        const iconColor = bannerType === "tunggakanIuran" ? "#F0A131" : "#0E64DF";
        const IconComp =
          bannerType === "tunggakanIuran"
            ? AlertTriangle
            : bannerType === "jadwalKunjungan"
            ? Calendar
            : Info;

        return (
          <div className="mjkn-native space-y-2">
            <div className="flex items-stretch gap-2 overflow-hidden">
              <div
                className="flex-1 min-w-0 text-left p-3 rounded-[14px] border flex items-center gap-2.5 bg-white"
                style={{ borderColor: "#ADADAD" }}
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: iconColor }}
                >
                  <IconComp size={12} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="truncate text-[12px] text-[#090A0A]">{title}</div>
                  <div className="font-semibold text-[13px] text-[#0E64DF]">
                    {ctaLabel || "Lihat selengkapnya"}
                  </div>
                </div>
                <ChevronRight size={16} className="shrink-0 text-[#090A0A]" />
              </div>
              <div
                className="w-4 rounded-l-[14px] border border-r-0 shrink-0 bg-white flex items-center pl-1"
                style={{ borderColor: "#D6D6D6" }}
              >
                <span className="w-3 h-3 rounded-full bg-[#0E64DF] block" />
              </div>
            </div>
            {/* 5 PaginationDots (exact Figma Main.png) */}
            <div className="flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E64DF]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6D6D6]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6D6D6]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6D6D6]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6D6D6]" />
            </div>
          </div>
        );
      },
    },

    MjknMenuGrid: {
      label: "MJKN Menu Pilihan & Aktivitas Anda",
      fields: {
        sectionTitle: { type: "text", label: "Judul Bagian" },
        item1: { type: "text", label: "Menu 1" },
        item2: { type: "text", label: "Menu 2" },
        item3: { type: "text", label: "Menu 3" },
        item4: { type: "text", label: "Menu 4" },
        item5: { type: "text", label: "Menu 5" },
        item6: { type: "text", label: "Menu 6" },
        showCustomizeBtn: {
          type: "radio",
          label: "Tampilkan Tombol Atur",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
        showActivity: {
          type: "radio",
          label: "Tampilkan Aktivitas Anda (Bugar)",
          options: [
            { label: "Ya (Sama Persis MobPersona)", value: true },
            { label: "Sembunyikan", value: false },
          ],
        },
        calories: { type: "text", label: "Kalori" },
        steps: { type: "text", label: "Langkah" },
        heartRate: { type: "text", label: "Jantung (angka)" },
        largeFont: {
          type: "radio",
          label: "Mode Font Besar (2 Kolom)",
          options: [
            { label: "Normal (3 Kolom)", value: false },
            { label: "Besar (2 Kolom)", value: true },
          ],
        },
      },
      defaultProps: {
        sectionTitle: "Menu Pilihan Anda",
        item1: "Antrean Faskes",
        item2: "Info Riwayat Pelayanan",
        item3: "Info Iuran",
        item4: "Ubah Data",
        item5: "Tambah Peserta",
        item6: "Info Peserta",
        showCustomizeBtn: true,
        showActivity: true,
        calories: "240 kkal",
        steps: "3.240",
        heartRate: "76",
        largeFont: false,
      },
      render: ({
        sectionTitle,
        item1,
        item2,
        item3,
        item4,
        item5,
        item6,
        showCustomizeBtn,
        showActivity = true,
        calories = "240 kkal",
        steps = "3.240",
        heartRate = "76",
        largeFont = false,
      }) => {
        const resolveServiceSvg = (label: string, idx: number): string => {
          const lower = label.toLowerCase();
          if (lower.includes("antrean")) return "/mjkn-icons/antrean-faskes.svg";
          if (lower.includes("riwayat")) return "/mjkn-icons/riwayat-pelayanan.svg";
          if (lower.includes("iuran") || lower.includes("rehab")) return "/mjkn-icons/info-iuran.svg";
          if (lower.includes("ubah")) return "/mjkn-icons/ubah-data.svg";
          if (lower.includes("tambah")) return "/mjkn-icons/tambah-peserta.svg";
          if (lower.includes("peserta")) return "/mjkn-icons/info-peserta.svg";
          if (lower.includes("faskes")) return "/mjkn-icons/cari-faskes.svg";
          if (lower.includes("telehealth")) return "/mjkn-icons/telehealth.svg";
          const fallback = [
            "/mjkn-icons/antrean-faskes.svg",
            "/mjkn-icons/riwayat-pelayanan.svg",
            "/mjkn-icons/info-iuran.svg",
            "/mjkn-icons/ubah-data.svg",
            "/mjkn-icons/tambah-peserta.svg",
            "/mjkn-icons/info-peserta.svg",
          ];
          return fallback[idx % fallback.length];
        };
        const items = [item1, item2, item3, item4, item5, item6].filter(Boolean);
        return (
          <div
            className="mjkn-native p-[2px] rounded-[16px]"
            style={{ background: "linear-gradient(90deg, #367EE4 0%, #2BC161 100%)" }}
          >
            {/* Gradient Header Bar (exact QuickAccessService) */}
            <div className="flex items-center justify-between px-3 py-2">
              <span className="font-semibold text-white text-[13px]">{sectionTitle}</span>
              {showCustomizeBtn && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white font-semibold text-[#0E64DF] text-[12px]">
                  <SlidersHorizontal size={13} />
                  <span>Atur</span>
                </span>
              )}
            </div>

            {/* Inner White Card */}
            <div className="rounded-[14px] p-4 bg-white space-y-3">
              <div
                className={`grid gap-y-3.5 gap-x-2 ${
                  largeFont ? "grid-cols-2" : "grid-cols-3"
                }`}
              >
                {items.map((label, idx) => {
                  const svgSrc = resolveServiceSvg(label, idx);
                  const isNew = /iuran|tambah/i.test(label);
                  return (
                    <div
                      key={`${label}-${idx}`}
                      className="flex flex-col items-center gap-1 p-1 rounded-lg"
                    >
                      <div className="relative flex items-center justify-center w-11 h-11">
                        <img
                          src={svgSrc}
                          alt={label}
                          className="w-11 h-11 object-contain"
                        />
                        {isNew && (
                          <span className="absolute -top-1 -right-2.5 px-1.5 py-0.5 rounded-full font-semibold leading-none bg-[#FDEDED] text-[#E60400] text-[10px]">
                            Baru
                          </span>
                        )}
                      </div>
                      <span
                        className="text-center leading-tight font-medium line-clamp-2 text-[#090A0A]"
                        style={{ fontSize: largeFont ? 13 : 11 }}
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {showActivity !== false && (
                <>
                  {/* Divider */}
                  <div className="h-px w-full bg-[#D6D6D6]" />

                  {/* Aktivitas Anda (Bugar) — exact Figma Main.png */}
                  <div className="space-y-2">
                    <div className="w-full flex items-center justify-between">
                      <span
                        className="font-semibold text-[#090A0A]"
                        style={{ fontSize: largeFont ? 15 : 13 }}
                      >
                        Aktivitas Anda
                      </span>
                      <ChevronRight size={16} className="text-[#090A0A]" />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-[11px] text-[#737373]">Kalori</span>
                          <Flame size={12} style={{ color: "#F0A131" }} />
                        </div>
                        <div className="font-bold text-[15px] text-[#090A0A]">{calories}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-[11px] text-[#737373]">Langkah</span>
                          <Footprints size={12} style={{ color: "#009736" }} />
                        </div>
                        <div className="font-bold text-[15px] text-[#090A0A]">{steps}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-[11px] text-[#737373] truncate">Detak Jantung</span>
                          <Heart size={12} style={{ color: "#E60400" }} />
                        </div>
                        <div className="flex items-baseline gap-0.5">
                          <span className="font-bold text-[15px] text-[#090A0A]">
                            {String(heartRate).replace(/\s*bpm$/i, "")}
                          </span>
                          <span className="text-[10px] text-[#737373]">bpm</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        );
      },
    },

    MjknMediaSection: {
      label: "MJKN Media dan Informasi",
      fields: {
        sectionTitle: { type: "text", label: "Judul Bagian" },
        actionLink: { type: "text", label: "Tautan Kanan" },
        badge1: { type: "text", label: "Badge Kartu 1" },
        title1: { type: "text", label: "Judul Kartu 1" },
        badge2: { type: "text", label: "Badge Kartu 2" },
        title2: { type: "text", label: "Judul Kartu 2" },
      },
      defaultProps: {
        sectionTitle: "Media dan Informasi",
        actionLink: "Pilih Skenario",
        badge1: "Edukasi JKN",
        title1: "Cek Skrining Riwayat Kesehatan Tahunan",
        badge2: "Program REHAB",
        title2: "Cicilan Tunggakan Iuran Lebih Ringan",
      },
      render: ({ sectionTitle, actionLink, badge1, title1, badge2, title2 }) => (
        <div className="mjkn-native space-y-2 pt-0.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[14px] text-[#090A0A]">{sectionTitle}</span>
            <span className="font-semibold text-[11px] text-[#0E64DF]">{actionLink}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div
              className="p-2.5 rounded-[12px] border bg-white text-left space-y-1"
              style={{ borderColor: "#D6D6D6" }}
            >
              <span className="inline-block px-1.5 py-0.5 rounded font-semibold bg-[#EAF7EF] text-[#009736] text-[10px]">
                {badge1}
              </span>
              <div className="font-semibold leading-snug line-clamp-2 text-[12px] text-[#090A0A]">
                {title1}
              </div>
            </div>
            <div
              className="p-2.5 rounded-[12px] border bg-white text-left space-y-1"
              style={{ borderColor: "#D6D6D6" }}
            >
              <span className="inline-block px-1.5 py-0.5 rounded font-semibold bg-[#F3F8FF] text-[#0E64DF] text-[10px]">
                {badge2}
              </span>
              <div className="font-semibold leading-snug line-clamp-2 text-[12px] text-[#090A0A]">
                {title2}
              </div>
            </div>
          </div>
        </div>
      ),
    },

    MjknHealthCard: {
      label: "MJKN Aktivitas Anda (Bugar)",
      fields: {
        title: { type: "text", label: "Judul Bagian" },
        points: { type: "text", label: "Poin Bugar" },
        steps: { type: "text", label: "Langkah" },
        calories: { type: "text", label: "Kalori" },
        heartRate: { type: "text", label: "Jantung" },
      },
      defaultProps: {
        title: "Aktivitas Anda",
        points: "1.240 poin",
        steps: "6.420",
        calories: "310 kkal",
        heartRate: "76 bpm",
      },
      render: ({ title, steps, calories, heartRate }) => (
        <div
          className="mjkn-native bg-white rounded-[14px] border p-4 space-y-2.5"
          style={{ borderColor: "#D6D6D6" }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[13px] text-[#090A0A]">{title}</span>
            <ChevronRight size={16} className="text-[#090A0A]" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[11px] text-[#737373]">Kalori</span>
                <Flame size={12} style={{ color: "#F0A131" }} />
              </div>
              <div className="font-bold text-[15px] text-[#090A0A]">{calories}</div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[11px] text-[#737373]">Langkah</span>
                <Footprints size={12} style={{ color: "#009736" }} />
              </div>
              <div className="font-bold text-[15px] text-[#090A0A]">{steps}</div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[11px] text-[#737373] truncate">Jantung</span>
                <Heart size={12} style={{ color: "#E60400" }} />
              </div>
              <div className="font-bold text-[15px] text-[#090A0A]">{heartRate}</div>
            </div>
          </div>
        </div>
      ),
    },

    MjknTicketCard: {
      label: "MJKN Tiket Antrean Faskes",
      fields: {
        poliName: { type: "text", label: "Nama Poli" },
        faskesName: { type: "text", label: "Nama Faskes" },
        doctorName: { type: "text", label: "Nama Dokter" },
        queueNumber: { type: "text", label: "Nomor Antrean" },
        bookingCode: { type: "text", label: "Kode Booking" },
        remainingQueue: { type: "text", label: "Antrean Tersisa" },
        waitEstimate: { type: "text", label: "Estimasi Waktu Tunggu" },
      },
      defaultProps: {
        poliName: "Poli Jantung & Pembuluh Darah",
        faskesName: "RSUP Dr. Cipto Mangunkusumo",
        doctorName: "dr. Hendra Wijaya, Sp.JP",
        queueNumber: "A-14",
        bookingCode: "MJKN-88291A",
        remainingQueue: "3",
        waitEstimate: "~15 Menit",
      },
      render: ({ poliName, faskesName, queueNumber, bookingCode, remainingQueue, waitEstimate }) => (
        <div
          className="mjkn-native bg-white rounded-[16px] border p-4 space-y-3"
          style={{ borderColor: "#D6D6D6" }}
        >
          <div className="text-center">
            <div className="text-[12px] text-[#737373]">
              Nomor Antrean Fasilitas Kesehatan
            </div>
            <div className="font-bold leading-tight mt-0.5 text-[36px] text-[#0E64DF]">
              {queueNumber}
            </div>
            <div className="text-[11px] font-semibold text-[#090A0A] truncate">
              {poliName} • {faskesName}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div>
              <div className="text-[11px] text-[#737373]">Kode Booking</div>
              <div className="font-semibold text-[13px] text-[#090A0A]">{bookingCode}</div>
            </div>
            <div>
              <div className="text-[11px] text-[#737373]">Antrean tersisa</div>
              <div className="font-semibold text-[13px] text-[#090A0A]">{remainingQueue}</div>
            </div>
          </div>

          <div className="p-2.5 rounded-[10px] text-center bg-[#F4F4F4]">
            <div className="text-[11px] text-[#737373]">Estimasi waktu tunggu</div>
            <div className="font-semibold text-[13px] text-[#090A0A]">{waitEstimate}</div>
          </div>

          <div className="p-3 rounded-[10px] bg-[#F4F4F4] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#737373]">Status Check-In</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F0A131]" />
                <span className="font-semibold text-[12px] text-[#090A0A]">Belum check-in</span>
              </div>
            </div>
            <button
              type="button"
              className="w-full py-2 rounded-[10px] font-semibold text-white bg-[#0E64DF] text-[13px]"
            >
              Check-in sekarang
            </button>
          </div>
        </div>
      ),
    },

    MjknInvoiceCard: {
      label: "MJKN Kartu Info Iuran",
      fields: {
        memberName: { type: "text", label: "Nama Peserta" },
        period: { type: "text", label: "Periode Tagihan" },
        amount: { type: "text", label: "Total Tagihan" },
        status: {
          type: "select",
          label: "Status Pembayaran",
          options: [
            { label: "Menunggak", value: "menunggak" },
            { label: "Lunas", value: "lunas" },
          ],
        },
        ctaLabel: { type: "text", label: "Teks Tautan Detail" },
      },
      defaultProps: {
        memberName: "Bpk. Slamet Riyadi",
        period: "Tunggakan 2 Bulan (Okt–Nov 2026)",
        amount: "Rp 210.000",
        status: "menunggak",
        ctaLabel: "Detail",
      },
      render: ({ memberName, amount, status, ctaLabel }) => {
        const overdue = status === "menunggak";
        return (
          <div
            className="mjkn-native relative overflow-hidden p-3.5 rounded-[16px] border space-y-2 bg-white"
            style={{ borderColor: overdue ? "#E60400" : "#D6D6D6" }}
          >
            <div
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center -rotate-12 opacity-[0.06] font-mono text-[10px] font-bold tracking-widest whitespace-nowrap text-[#090A0A]"
              aria-hidden="true"
            >
              0001234567890 • 25-05-2026 21:42:41
            </div>
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="font-bold truncate text-[13px] text-[#090A0A]">
                {memberName}
              </span>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold shrink-0 bg-white text-[11px]"
                style={{
                  borderColor: overdue ? "#FDEDED" : "#EAF7EF",
                  color: overdue ? "#E60400" : "#009736",
                }}
              >
                {overdue ? (
                  <AlertTriangle size={12} style={{ color: "#E60400" }} />
                ) : (
                  <CheckCircle2 size={12} style={{ color: "#009736" }} />
                )}
                <span>{overdue ? "Belum bayar" : "Sudah bayar"}</span>
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-[#737373]">Tagihan bulan ini</div>
                <div
                  className="font-bold text-[13px]"
                  style={{ color: overdue ? "#090A0A" : "#009736" }}
                >
                  {overdue ? amount : "Lunas"}
                </div>
              </div>
              <span className="inline-flex items-center gap-0.5 font-semibold text-[#0E64DF] text-[12px]">
                <span>{ctaLabel || "Detail"}</span>
                <ChevronRight size={15} />
              </span>
            </div>
          </div>
        );
      },
    },

    MjknWelcomeSplash: {
      label: "MJKN Welcome Motion (Gotong Royong Bloom)",
      fields: {
        personaName: { type: "text", label: "Nama Sapaan Persona" },
        brandTitle: { type: "text", label: "Judul Brand" },
        tagline: { type: "text", label: "Semboyan / Tagline" },
        durationSec: { type: "number", label: "Durasi Animasi (detik)" },
        contrastMode: {
          type: "select",
          label: "Mode Kontras Layar",
          options: [
            { label: "Terang (BPJS DS 1.1)", value: "light" },
            { label: "Kontras AAA (Rasio >= 7:1)", value: "high-contrast" },
            { label: "Mode Gelap (Dark AAA)", value: "dark" },
          ],
        },
        largeFont: {
          type: "radio",
          label: "Skala Font Ekstra Besar (+130%)",
          options: [
            { label: "Normal", value: false },
            { label: "Besar (+130%)", value: true },
          ],
        },
      },
      defaultProps: {
        personaName: "Pak Slamet",
        brandTitle: "BPJS Kesehatan",
        tagline: "Dengan Gotong Royong, Semua Tertolong",
        durationSec: 4,
        contrastMode: "light",
        largeFont: false,
      },
      render: ({
        personaName,
        brandTitle,
        tagline,
        durationSec,
        contrastMode,
        largeFont,
      }) => (
        <div className="mjkn-native relative w-full h-[540px] rounded-[28px] overflow-hidden border border-slate-200 shadow-sm">
          <MjknWelcomeSplash
            key={`${personaName}-${brandTitle}-${tagline}-${durationSec}-${contrastMode}-${String(largeFont)}`}
            personaName={personaName || "Pak Slamet"}
            brandTitle={brandTitle || "BPJS Kesehatan"}
            tagline={tagline || "Dengan Gotong Royong, Semua Tertolong"}
            durationSec={Number(durationSec) || 4}
            contrastMode={contrastMode || "light"}
            largeFont={Boolean(largeFont)}
            stayOpen={true}
            onComplete={() => {}}
          />
        </div>
      ),
    },

    MjknPermissionCard: {
      label: "MJKN Izin Akses Perangkat",
      fields: {
        title: { type: "text", label: "Judul Layar" },
        subtitle: { type: "text", label: "Subjudul" },
        cameraAllowed: {
          type: "radio",
          label: "Izin Kamera",
          options: [
            { label: "Diizinkan", value: true },
            { label: "Tidak diizinkan", value: false },
          ],
        },
        locationAllowed: {
          type: "radio",
          label: "Izin Lokasi",
          options: [
            { label: "Diizinkan", value: true },
            { label: "Tidak diizinkan", value: false },
          ],
        },
        notifAllowed: {
          type: "radio",
          label: "Izin Notifikasi",
          options: [
            { label: "Diizinkan", value: true },
            { label: "Tidak diizinkan", value: false },
          ],
        },
        storageAllowed: {
          type: "radio",
          label: "Media Penyimpanan",
          options: [
            { label: "Diizinkan", value: true },
            { label: "Tidak diizinkan", value: false },
          ],
        },
        ctaLabel: { type: "text", label: "Label Tombol Utama" },
      },
      defaultProps: {
        title: "Izin Akses",
        subtitle: "Sebelum memulai, aktifkan fitur berikut di perangkat Anda.",
        cameraAllowed: true,
        locationAllowed: true,
        notifAllowed: false,
        storageAllowed: true,
        ctaLabel: "Selanjutnya",
      },
      render: ({
        title,
        subtitle,
        cameraAllowed,
        locationAllowed,
        notifAllowed,
        storageAllowed,
        ctaLabel,
      }) => {
        const rows = [
          { label: "Kamera", allowed: Boolean(cameraAllowed) },
          { label: "Lokasi", allowed: Boolean(locationAllowed) },
          { label: "Notifikasi", allowed: Boolean(notifAllowed) },
          { label: "Media Penyimpanan", allowed: Boolean(storageAllowed) },
        ];
        return (
          <section className="mjkn-native bg-[#F2F9FF] rounded-[20px] border border-[#D6D6D6] p-4 space-y-3.5 text-[#090A0A]">
            <div className="space-y-1">
              <h3 className="text-[20px] font-semibold tracking-tight m-0 text-[#090A0A]">
                {title}
              </h3>
              <p className="text-[12px] text-[#475569] m-0 leading-relaxed">{subtitle}</p>
              <div className="text-[11px] text-[#737373] pt-0.5">
                Mengapa izin ini diperlukan?{" "}
                <span className="font-semibold text-[#0E64DF]">Lihat alasan</span>
              </div>
            </div>

            <div className="space-y-2">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="p-3 rounded-[14px] bg-white border border-[#E2E8F0] flex items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="text-[13px] font-semibold text-[#090A0A]">{r.label}</div>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        r.allowed
                          ? "bg-[#EAF8EE] text-[#009736]"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {r.allowed ? "Diizinkan" : "Tidak diizinkan"}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-lg border border-[#D6D6D6] text-[11px] font-semibold text-[#0E64DF] bg-white">
                    Ubah
                  </span>
                </div>
              ))}

              <div className="p-3 rounded-[14px] bg-slate-50 border border-[#E2E8F0] space-y-1">
                <div className="text-[12px] font-semibold text-[#090A0A]">Lainnya</div>
                <p className="text-[11px] text-[#475569] m-0 leading-snug">
                  Kami juga memeriksa aplikasi di perangkat Anda untuk mencegah ancaman berbahaya.
                </p>
                <span className="inline-block text-[11px] font-semibold text-[#0E64DF]">
                  Lihat Kebijakan dan Privasi
                </span>
              </div>
            </div>

            <button
              type="button"
              className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-[13px] font-semibold"
            >
              {ctaLabel}
            </button>
          </section>
        );
      },
    },

    MjknOnboardingSlide: {
      label: "MJKN Onboarding Slide (4 Slide + Skala Font)",
      fields: {
        stepIndex: {
          type: "select",
          label: "Slide Aktif",
          options: [
            { label: "Slide 1 — Layanan Kesehatan", value: "1" },
            { label: "Slide 2 — Menu Pilihan Anda", value: "2" },
            { label: "Slide 3 — Ukuran Tulisan Nyaman", value: "3" },
            { label: "Slide 4 — Pantau Kesehatan Harian", value: "4" },
          ],
        },
        title: { type: "text", label: "Judul Slide" },
        body: { type: "textarea", label: "Deskripsi" },
        fontScaleLabel: {
          type: "select",
          label: "Preview Ukuran Tulisan",
          options: [
            { label: "Normal (100%)", value: "Normal (100%)" },
            { label: "Besar (115%)", value: "Besar (115%)" },
            { label: "Ekstra Besar (130%)", value: "Ekstra Besar (130%)" },
          ],
        },
        ctaLabel: { type: "text", label: "Label Tombol Lanjut" },
      },
      defaultProps: {
        stepIndex: "3",
        title: "Sesuaikan Tampilan Agar Lebih Nyaman",
        body: "Anda dapat mengatur ukuran tulisan sesuai ukuran yang nyaman untuk Anda.",
        fontScaleLabel: "Normal (100%)",
        ctaLabel: "Selanjutnya",
      },
      render: ({ stepIndex, title, body, fontScaleLabel, ctaLabel }) => {
        const activeIdx = Number(stepIndex || "1") - 1;
        return (
          <section className="mjkn-native bg-gradient-to-b from-[#F2F9FF] to-white rounded-[20px] border border-[#D6D6D6] p-5 flex flex-col justify-between gap-4 text-center">
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="px-2 py-0.5 rounded-full bg-white border border-[#CFE0F9] text-[#0E64DF]">
                Langkah {stepIndex}/4
              </span>
              <span className="text-[#737373]">Lewati</span>
            </div>

            <div className="space-y-3 py-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0E64DF] to-[#009736] text-white flex items-center justify-center mx-auto shadow-md text-2xl font-black">
                Aa
              </div>
              <h3 className="text-[17px] font-bold text-[#003366] m-0 leading-snug">{title}</h3>
              <p className="text-[12px] text-[#475569] m-0 leading-relaxed">{body}</p>

              <div className="p-2.5 rounded-xl bg-white border border-[#D6D6D6] flex items-center justify-between text-[11px]">
                <span className="text-[#737373] font-medium">Skala Tulisan</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3F8FF] text-[#0E64DF] font-bold border border-[#CFE0F9]">
                  {fontScaleLabel}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-center gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeIdx ? "w-5 bg-[#0E64DF]" : "w-1.5 bg-[#D6D6D6]"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-[13px] font-semibold"
              >
                {ctaLabel}
              </button>
            </div>
          </section>
        );
      },
    },

    MjknAuthWelcome: {
      label: "MJKN Selamat Datang Kembali (Akun / Biometrik)",
      fields: {
        title: { type: "text", label: "Judul Sambutan" },
        subtitle: { type: "text", label: "Subjudul" },
        primaryLabel: { type: "text", label: "Tombol Masuk Akun" },
        biometricLabel: { type: "text", label: "Tombol Biometrik" },
        registerPrompt: { type: "text", label: "Teks Belum Punya Akun" },
        registerLabel: { type: "text", label: "Tautan Daftar" },
      },
      defaultProps: {
        title: "Selamat Datang Kembali",
        subtitle: "Silakan pilih metode masuk untuk mulai mengakses layanan Mobile JKN Anda.",
        primaryLabel: "Masuk dengan akun",
        biometricLabel: "Masuk dengan biometrik",
        registerPrompt: "Belum punya akun?",
        registerLabel: "Daftar sekarang",
      },
      render: ({
        title,
        subtitle,
        primaryLabel,
        biometricLabel,
        registerPrompt,
        registerLabel,
      }) => (
        <section className="mjkn-native bg-white rounded-[20px] border border-[#D6D6D6] p-5 space-y-4 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#F2F9FF] border border-[#CFE0F9] p-2.5 flex items-center justify-center mx-auto">
            <img
              src="/BPJS_Kesehatan.svg"
              alt="BPJS Kesehatan"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="space-y-1">
            <h3 className="text-[20px] font-semibold text-[#090A0A] m-0">{title}</h3>
            <p className="text-[12px] text-[#475569] m-0 leading-relaxed">{subtitle}</p>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-[13px] font-semibold"
            >
              {primaryLabel}
            </button>
            <div className="flex items-center gap-2 text-[11px] text-[#737373]">
              <span className="flex-1 h-px bg-[#E2E8F0]" />
              <span>atau</span>
              <span className="flex-1 h-px bg-[#E2E8F0]" />
            </div>
            <button
              type="button"
              className="w-full py-2.5 rounded-[10px] bg-white border border-[#0E64DF] text-[#0E64DF] text-[13px] font-semibold"
            >
              {biometricLabel}
            </button>
          </div>

          <div className="text-[12px] text-[#475569] pt-1">
            {registerPrompt}{" "}
            <span className="font-semibold text-[#0E64DF]">{registerLabel}</span>
          </div>
        </section>
      ),
    },

    MjknMenuCustomizer: {
      label: "MJKN Atur Menu Pilihanmu (Bottom Sheet 21 Layanan)",
      fields: {
        title: { type: "text", label: "Judul Sheet" },
        helperText: { type: "textarea", label: "Instruksi Pilihan (3–6 Layanan)" },
        activeCategory: {
          type: "select",
          label: "Tab Kategori Aktif",
          options: [
            { label: "Semua (21)", value: "Semua (21)" },
            { label: "Kesehatan (7)", value: "Kesehatan (7)" },
            { label: "Kepesertaan (3)", value: "Kepesertaan (3)" },
            { label: "Iuran & Pembayaran (4)", value: "Iuran & Pembayaran (4)" },
            { label: "Lainnya (7)", value: "Lainnya (7)" },
          ],
        },
        slot1: { type: "text", label: "Slot 1" },
        slot2: { type: "text", label: "Slot 2" },
        slot3: { type: "text", label: "Slot 3" },
        slot4: { type: "text", label: "Slot 4" },
        slot5: { type: "text", label: "Slot 5" },
        slot6: { type: "text", label: "Slot 6" },
        saveLabel: { type: "text", label: "Tombol Simpan" },
      },
      defaultProps: {
        title: "Atur Menu Pilihanmu",
        helperText:
          "Hapus layanan terlebih dahulu sebelum menambahkan. Anda bisa menambahkan hingga 6 Layanan dan minimal 3 layanan.",
        activeCategory: "Semua (21)",
        slot1: "Antrean Faskes",
        slot2: "Info Peserta",
        slot3: "Info Iuran",
        slot4: "Ubah Data Peserta",
        slot5: "Penambahan Peserta",
        slot6: "Telehealth",
        saveLabel: "Simpan",
      },
      render: ({
        title,
        helperText,
        activeCategory,
        slot1,
        slot2,
        slot3,
        slot4,
        slot5,
        slot6,
        saveLabel,
      }) => {
        const slots = [slot1, slot2, slot3, slot4, slot5, slot6].filter(Boolean);
        const cats = [
          "Semua (21)",
          "Kesehatan (7)",
          "Kepesertaan (3)",
          "Iuran & Pembayaran (4)",
          "Lainnya (7)",
        ];
        const previewCatalog = [
          {
            name: "Pendaftaran Pelayanan (Antrean)",
            desc: "Ambil nomor antrean di fasilitas kesehatan tanpa mengantre panjang.",
            checked: true,
          },
          {
            name: "Telehealth",
            desc: "Konsultasi dengan dokter secara online kapan saja dan di mana saja.",
            checked: true,
          },
          {
            name: "Skrining Riwayat Kesehatan",
            desc: "Ikuti Skrining Riwayat Kesehatan gratis untuk deteksi risiko dini.",
            checked: false,
          },
        ];
        return (
          <section className="mjkn-native bg-white rounded-t-[24px] rounded-b-[16px] border border-[#D6D6D6] p-4 space-y-3 shadow-md text-[#090A0A]">
            <div className="w-10 h-1 rounded-full bg-[#CBD5E1] mx-auto" />
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-bold m-0 text-[#090A0A]">{title}</h3>
              <span className="text-slate-400 text-sm font-bold">✕</span>
            </div>

            <div className="space-y-1.5">
              <div className="text-[12px] font-bold text-[#090A0A]">Pengaturan Layanan Pilihan</div>
              <p className="text-[11px] text-[#737373] m-0 leading-snug">{helperText}</p>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {slots.map((name, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col items-center text-center gap-1 relative"
                  >
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#EA2E2B] text-white text-[10px] font-black flex items-center justify-center">
                      −
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] text-[#0E64DF] flex items-center justify-center text-xs font-extrabold">
                      {idx + 1}
                    </div>
                    <span className="text-[10px] font-semibold text-[#090A0A] line-clamp-2 leading-tight">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-1 bg-slate-100 -mx-4" />

            <div className="space-y-2">
              <div className="text-[12px] font-bold text-[#090A0A]">Pilih Layanan</div>
              <div className="px-3 py-2 rounded-lg border border-[#D6D6D6] text-[11px] text-[#737373] bg-slate-50">
                🔍 Cari layanan...
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {cats.map((c) => {
                  const active = c === activeCategory;
                  return (
                    <span
                      key={c}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border whitespace-nowrap ${
                        active
                          ? "bg-[#F3F8FF] border-[#0E64DF] text-[#0E64DF]"
                          : "bg-white border-[#D6D6D6] text-[#475569]"
                      }`}
                    >
                      {c}
                    </span>
                  );
                })}
              </div>

              <div className="divide-y divide-slate-100">
                {previewCatalog.map((item) => (
                  <div key={item.name} className="py-2 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold text-[#090A0A]">{item.name}</div>
                      <div className="text-[10px] text-[#737373] line-clamp-1">{item.desc}</div>
                    </div>
                    <span
                      className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                        item.checked
                          ? "bg-[#0E64DF] border-[#0E64DF] text-white"
                          : "border-[#94A3B8] text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-[13px] font-semibold"
            >
              {saveLabel}
            </button>
          </section>
        );
      },
    },

    MjknNewsFeed: {
      label: "MJKN Terbaru di Berita & Artikel (+ Kembali ke Atas)",
      fields: {
        sectionTitle: { type: "text", label: "Judul Seksi" },
        seeAllLabel: { type: "text", label: "Tautan Lihat Semua" },
        news1Title: { type: "text", label: "Berita 1 — Judul" },
        news1Meta: { type: "text", label: "Berita 1 — Kategori & Tanggal" },
        news2Title: { type: "text", label: "Berita 2 — Judul" },
        news2Meta: { type: "text", label: "Berita 2 — Kategori & Tanggal" },
        news3Title: { type: "text", label: "Berita 3 — Judul" },
        news3Meta: { type: "text", label: "Berita 3 — Kategori & Tanggal" },
        news4Title: { type: "text", label: "Berita 4 — Judul" },
        news4Meta: { type: "text", label: "Berita 4 — Kategori & Tanggal" },
        backToTopLabel: { type: "text", label: "Tombol Kembali ke Atas" },
      },
      defaultProps: {
        sectionTitle: "Terbaru di Berita dan Artikel",
        seeAllLabel: "Lihat semua",
        news1Title:
          "BPJS Kesehatan Inisiasi Kolaborasi dengan Koperasi Kelurahan Merah Putih",
        news1Meta: "Berita Nasional • 14 May 2026",
        news2Title: "Jangan Tunggu Sakit, BPJS Kesehatan Imbau Jaga Keaktifan JKN",
        news2Meta: "Berita Nasional • 14 May 2026",
        news3Title:
          "BPJS Kesehatan dan Pemkab Gorontalo Perkuat Sinergi Penyelenggaraan Program JKN",
        news3Meta: "Berita Daerah • 14 May 2026",
        news4Title: "BPJS Kesehatan Keliling Permudah Layanan JKN di CFD Kota Palu",
        news4Meta: "Berita Daerah • 14 May 2026",
        backToTopLabel: "Kembali ke atas",
      },
      render: ({
        sectionTitle,
        seeAllLabel,
        news1Title,
        news1Meta,
        news2Title,
        news2Meta,
        news3Title,
        news3Meta,
        news4Title,
        news4Meta,
        backToTopLabel,
      }) => {
        const items = [
          { title: news1Title, meta: news1Meta },
          { title: news2Title, meta: news2Meta },
          { title: news3Title, meta: news3Meta },
          { title: news4Title, meta: news4Meta },
        ].filter((n) => Boolean(n.title));
        return (
          <section className="mjkn-native space-y-2.5 w-full text-[#090A0A]">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-bold text-[#090A0A] m-0">{sectionTitle}</h3>
              <span className="text-[11px] font-semibold text-[#0E64DF]">{seeAllLabel}</span>
            </div>

            <div className="space-y-2">
              {items.map((n, idx) => (
                <article
                  key={idx}
                  className="p-3 rounded-[12px] bg-white border border-[#E2E8F0] space-y-1"
                >
                  <div className="text-[12.5px] font-bold text-[#090A0A] leading-snug">
                    {n.title}
                  </div>
                  <div className="text-[11px] text-[#737373]">{n.meta}</div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="w-full py-2.5 rounded-[10px] bg-white border border-[#D6D6D6] text-[#0E64DF] text-[13px] font-semibold"
            >
              {backToTopLabel}
            </button>
          </section>
        );
      },
    },

    MjknBottomNav: {
      label: "MJKN AppBottomMenu (5 Slot + KIS FAB)",
      fields: {
        tab1: { type: "text", label: "Tab 1" },
        tab2: { type: "text", label: "Tab 2" },
        tab3: { type: "text", label: "Tab 3" },
        tab4: { type: "text", label: "Tab 4" },
        activeTab: {
          type: "select",
          label: "Tab Aktif",
          options: [
            { label: "Beranda (1)", value: "1" },
            { label: "Layanan (2)", value: "2" },
            { label: "Notifikasi (3)", value: "3" },
            { label: "Profil (4)", value: "4" },
          ],
        },
      },
      defaultProps: {
        tab1: "Beranda",
        tab2: "Layanan",
        tab3: "Notifikasi",
        tab4: "Profil",
        activeTab: "1",
      },
      render: ({ tab1, tab2, tab3, tab4, activeTab }) => {
        const cur = String(activeTab || "1");
        return (
          <nav
            className="mjkn-native px-3 py-2 border-t bg-white flex items-center justify-between rounded-b-2xl"
            style={{ borderColor: "#D6D6D6" }}
          >
            <div
              className="flex flex-col items-center gap-0.5 px-1.5 py-1"
              style={{ color: cur === "1" ? "#0E64DF" : "#737373" }}
            >
              <Home size={20} />
              <span className={`text-[10px] ${cur === "1" ? "font-semibold" : "font-normal"}`}>
                {tab1}
              </span>
            </div>

            <div
              className="flex flex-col items-center gap-0.5 px-1.5 py-1"
              style={{ color: cur === "2" ? "#0E64DF" : "#737373" }}
            >
              <LayoutGrid size={20} />
              <span className={`text-[10px] ${cur === "2" ? "font-semibold" : "font-normal"}`}>
                {tab2}
              </span>
            </div>

            {/* Center FAB: Cincin 46px + Lingkaran Gradasi Biru 38px (KIS Digital) */}
            <div
              className="w-[46px] h-[46px] rounded-full flex items-center justify-center shrink-0 border bg-white"
              style={{ borderColor: "#D6D6D6" }}
            >
              <div
                className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-white"
                style={{ background: "linear-gradient(180deg, #367EE4 0%, #0C53BA 100%)" }}
              >
                <CreditCard size={18} />
              </div>
            </div>

            <div
              className="flex flex-col items-center gap-0.5 px-1.5 py-1"
              style={{ color: cur === "3" ? "#0E64DF" : "#737373" }}
            >
              <div className="relative">
                <Bell size={20} />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#E60400]" />
              </div>
              <span className={`text-[10px] ${cur === "3" ? "font-semibold" : "font-normal"}`}>
                {tab3}
              </span>
            </div>

            <div
              className="flex flex-col items-center gap-0.5 px-1.5 py-1"
              style={{ color: cur === "4" ? "#0E64DF" : "#737373" }}
            >
              <User size={20} />
              <span className={`text-[10px] ${cur === "4" ? "font-semibold" : "font-normal"}`}>
                {tab4}
              </span>
            </div>
          </nav>
        );
      },
    },

    MjknCaptchaField: {
      label: "MJKN Atom: Captcha Input + Refresh (1:7473)",
      fields: {
        label: { type: "text", label: "Label Field" },
        captchaCode: { type: "text", label: "Kode Captcha" },
        placeholder: { type: "text", label: "Placeholder Input" },
        helperText: { type: "text", label: "Teks Bantuan" },
      },
      defaultProps: {
        label: "Captcha",
        captchaCode: "5C2QJ",
        placeholder: "Masukkan kode verifikasi",
        helperText: "Ketik 5 karakter di atas untuk verifikasi keamanan akun JKN.",
      },
      render: ({ label, captchaCode, placeholder, helperText }) => (
        <div className="bg-white border border-[#D6D6D6] rounded-[14px] p-3.5 space-y-2.5 w-full">
          <label className="text-xs font-bold text-[#090A0A] block">{label}</label>
          <div className="flex items-center gap-2">
            <div
              className="flex-1 h-11 rounded-[10px] border border-[#BFDBFE] bg-gradient-to-r from-[#EFF6FF] via-[#F8FAFC] to-[#ECFDF5] flex items-center justify-center relative overflow-hidden select-none"
              aria-label={`Kode Captcha ${captchaCode}`}
            >
              <span className="font-mono text-lg font-black tracking-[0.35em] text-[#003366] italic skew-x-[-10deg]">
                {captchaCode}
              </span>
              <span className="pointer-events-none absolute inset-x-3 h-[1.5px] bg-[#0E64DF]/30 rotate-[-6deg]" />
            </div>
            <button
              type="button"
              className="w-11 h-11 rounded-[10px] border border-[#D6D6D6] bg-white text-[#0E64DF] flex items-center justify-center shrink-0 hover:bg-[#F2F9FF]"
              aria-label="Muat ulang captcha"
            >
              <RefreshCw size={16} />
            </button>
          </div>
          <input
            type="text"
            readOnly
            value={captchaCode}
            placeholder={placeholder}
            className="w-full h-10 px-3 rounded-[10px] border border-[#ADADAD] bg-white text-sm font-semibold tracking-wider text-[#090A0A]"
          />
          <p className="text-[11px] text-[#575757] m-0">{helperText}</p>
        </div>
      ),
    },

    MjknSecurityWatermark: {
      label: "MJKN Atom: Security Watermark Card (22:17893)",
      fields: {
        memberName: { type: "text", label: "Nama Peserta" },
        cardNumber: { type: "text", label: "Nomor Kartu JKN" },
        timestamp: { type: "text", label: "Timestamp Watermark" },
        status: {
          type: "radio",
          label: "Status Pembayaran",
          options: [
            { label: "Sudah bayar", value: "lunas" },
            { label: "Belum bayar", value: "belum-bayar" },
          ],
        },
        saldoText: { type: "text", label: "Sisa Saldo" },
        billText: { type: "text", label: "Tagihan Bulan Ini" },
      },
      defaultProps: {
        memberName: "Budiarto Ramdhani",
        cardNumber: "0001234567890",
        timestamp: "25-05-2026 21:42:41",
        status: "lunas",
        saldoText: "Rp 0",
        billText: "Lunas",
      },
      render: ({ memberName, cardNumber, timestamp, status, saldoText, billText }) => {
        const isPaid = status === "lunas";
        const wmText = `${cardNumber} ${timestamp}`;
        return (
          <div className="relative overflow-hidden bg-white border border-[#D6D6D6] rounded-[16px] p-4 w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex flex-col justify-between opacity-[0.08] -rotate-12 scale-125 text-[10px] font-mono font-bold text-[#003366] whitespace-nowrap"
            >
              {[0, 1, 2, 3, 4].map((row) => (
                <div key={row} className="tracking-wider">
                  {wmText} • {wmText}
                </div>
              ))}
            </div>
            <div className="relative z-10 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold mb-1 ${
                      isPaid
                        ? "bg-[#E6F7EC] text-[#009736]"
                        : "bg-[#FEE2E2] text-[#DC2626]"
                    }`}
                  >
                    {isPaid ? "Sudah bayar" : "Belum bayar"}
                  </span>
                  <div className="text-sm font-bold text-[#090A0A]">{memberName}</div>
                  <div className="text-[11px] font-mono text-[#575757]">{cardNumber}</div>
                </div>
                <ShieldCheck size={18} className="text-[#0E64DF] shrink-0" />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F1F5F9]">
                <div>
                  <div className="text-[11px] text-[#575757]">Sisa saldo</div>
                  <div className="text-xs font-bold text-[#090A0A]">{saldoText}</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-[#575757]">Tagihan bulan ini</div>
                  <div
                    className={`text-xs font-bold ${
                      isPaid ? "text-[#009736]" : "text-[#DC2626]"
                    }`}
                  >
                    {billText}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      },
    },

    MjknDateChoiceTile: {
      label: "MJKN Atom: Quick Date Tile Hari Ini/Besok (22:15680)",
      fields: {
        label: { type: "text", label: "Label Jadwal" },
        opt1Label: { type: "text", label: "Opsi 1 Label" },
        opt1Date: { type: "text", label: "Opsi 1 Tanggal" },
        opt2Label: { type: "text", label: "Opsi 2 Label" },
        opt2Date: { type: "text", label: "Opsi 2 Tanggal" },
        selected: {
          type: "radio",
          label: "Pilihan Aktif",
          options: [
            { label: "Hari ini", value: "1" },
            { label: "Besok", value: "2" },
          ],
        },
      },
      defaultProps: {
        label: "Jadwal Kunjungan",
        opt1Label: "Hari ini",
        opt1Date: "20 Jun 2026",
        opt2Label: "Besok",
        opt2Date: "21 Jun 2026",
        selected: "1",
      },
      render: ({ label, opt1Label, opt1Date, opt2Label, opt2Date, selected }) => {
        const items = [
          { id: "1", title: opt1Label, date: opt1Date },
          { id: "2", title: opt2Label, date: opt2Date },
        ];
        return (
          <div className="bg-white border border-[#D6D6D6] rounded-[14px] p-3.5 space-y-2 w-full">
            <span className="text-xs font-bold text-[#090A0A] block">{label}</span>
            <div className="grid grid-cols-2 gap-2.5">
              {items.map((it) => {
                const active = selected === it.id;
                return (
                  <div
                    key={it.id}
                    className={`rounded-[12px] p-3 border transition-colors ${
                      active
                        ? "border-[#0E64DF] bg-[#F2F9FF]"
                        : "border-[#D6D6D6] bg-white"
                    }`}
                  >
                    <div
                      className={`text-[11px] font-medium ${
                        active ? "text-[#0E64DF]" : "text-[#575757]"
                      }`}
                    >
                      {it.title}
                    </div>
                    <div className="text-sm font-bold text-[#090A0A] mt-0.5 flex items-center justify-between">
                      <span>{it.date}</span>
                      <Calendar
                        size={14}
                        className={active ? "text-[#0E64DF]" : "text-[#94A3B8]"}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      },
    },

    MjknSymptomChips: {
      label: "MJKN Atom: Multi-Select Symptom Chips (22:15680)",
      fields: {
        label: { type: "text", label: "Label Keluhan" },
        optionalTag: { type: "text", label: "Tag Opsional" },
        chip1: { type: "text", label: "Chip 1" },
        chip2: { type: "text", label: "Chip 2" },
        chip3: { type: "text", label: "Chip 3" },
        chip4: { type: "text", label: "Chip 4" },
        chip5: { type: "text", label: "Chip 5" },
        chip6: { type: "text", label: "Chip 6" },
        selectedCsv: { type: "text", label: "Keluhan Terpilih (pisahkan koma)" },
      },
      defaultProps: {
        label: "Keluhan",
        optionalTag: "(Opsional)",
        chip1: "Demam",
        chip2: "Batuk",
        chip3: "Pilek",
        chip4: "Sakit Kepala",
        chip5: "Nyeri/pegal",
        chip6: "Mual/muntah",
        selectedCsv: "Demam,Batuk",
      },
      render: ({
        label,
        optionalTag,
        chip1,
        chip2,
        chip3,
        chip4,
        chip5,
        chip6,
        selectedCsv,
      }) => {
        const chips = [chip1, chip2, chip3, chip4, chip5, chip6].filter(Boolean);
        const picked = new Set(
          String(selectedCsv || "")
            .split(",")
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean)
        );
        return (
          <div className="bg-white border border-[#D6D6D6] rounded-[14px] p-3.5 space-y-2.5 w-full">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-bold text-[#090A0A]">{label}</span>
              <span className="text-[#737373]">{optionalTag}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {chips.map((c) => {
                const isSelected = picked.has(c.trim().toLowerCase());
                return (
                  <span
                    key={c}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
                      isSelected
                        ? "bg-[#F2F9FF] border-[#0E64DF] text-[#0E64DF]"
                        : "bg-white border-[#D6D6D6] text-[#334155]"
                    }`}
                  >
                    {isSelected && <CheckCircle2 size={13} />}
                    {c}
                  </span>
                );
              })}
            </div>
          </div>
        );
      },
    },

    MjknLoginForm: {
      label: "MJKN: Form Masuk Akun + Captcha (1:7473)",
      fields: {
        title: { type: "text", label: "Judul Layar" },
        subtitle: { type: "text", label: "Subjudul" },
        nikValue: { type: "text", label: "Contoh NIK / No. JKN" },
        captchaCode: { type: "text", label: "Kode Captcha" },
        rememberMe: {
          type: "radio",
          label: "Centang Ingat Saya",
          options: [
            { label: "Ya", value: true },
            { label: "Tidak", value: false },
          ],
        },
        submitLabel: { type: "text", label: "Teks Tombol Masuk" },
      },
      defaultProps: {
        title: "Masuk Akun",
        subtitle: "Silakan masuk untuk mengakses layanan JKN Anda.",
        nikValue: "5308000505050002",
        captchaCode: "5C2QJ",
        rememberMe: true,
        submitLabel: "Masuk",
      },
      render: ({ title, subtitle, nikValue, captchaCode, rememberMe, submitLabel }) => (
        <section className="bg-white border border-[#D6D6D6] rounded-[18px] p-4 space-y-3.5 w-full">
          <div>
            <h3 className="text-lg font-extrabold text-[#090A0A] m-0">{title}</h3>
            <p className="text-xs text-[#575757] mt-1 m-0">{subtitle}</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#090A0A] block">NIK / No. JKN</label>
            <input
              type="text"
              readOnly
              value={nikValue}
              className="w-full h-10 px-3 rounded-[10px] border border-[#ADADAD] text-xs font-mono text-[#090A0A]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#090A0A] block">Password</label>
            <div className="relative">
              <input
                type="password"
                readOnly
                value="••••••••"
                className="w-full h-10 px-3 pr-9 rounded-[10px] border border-[#ADADAD] text-xs text-[#090A0A]"
              />
              <Eye size={15} className="absolute right-3 top-2.5 text-[#737373]" />
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-[#090A0A]">
              <input type="checkbox" readOnly checked={Boolean(rememberMe)} className="accent-[#0E64DF]" />
              <span>Ingat saya</span>
            </label>
            <span className="font-bold text-[#0E64DF]">Lupa password?</span>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#090A0A] block">Captcha</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-10 rounded-[10px] border border-[#BFDBFE] bg-[#F2F9FF] flex items-center justify-center font-mono text-base font-black tracking-[0.3em] text-[#003366] italic">
                {captchaCode}
              </div>
              <button
                type="button"
                className="w-10 h-10 rounded-[10px] border border-[#D6D6D6] bg-white text-[#0E64DF] flex items-center justify-center"
                aria-label="Refresh captcha"
              >
                <RefreshCw size={15} />
              </button>
            </div>
            <input
              type="text"
              readOnly
              value={captchaCode}
              className="w-full h-10 px-3 rounded-[10px] border border-[#ADADAD] text-xs font-semibold tracking-wider text-[#090A0A]"
            />
          </div>
          <button
            type="button"
            className="w-full h-11 rounded-[12px] bg-[#0E64DF] text-white text-sm font-bold"
          >
            {submitLabel}
          </button>
          <p className="text-[11px] text-center text-[#575757] m-0 leading-relaxed">
            Dengan masuk ke akun, Anda telah menyetujui semua{" "}
            <strong className="text-[#0E64DF]">Syarat Ketentuan dan Kebijakan</strong> kami
          </p>
        </section>
      ),
    },

    MjknReferralCard: {
      label: "MJKN: Rujukan Fasilitas Kesehatan (10:22747)",
      fields: {
        pageTitle: { type: "text", label: "Judul Halaman" },
        patientName: { type: "text", label: "Peserta Rujukan" },
        referralNo: { type: "text", label: "No. Rujukan" },
        bookingCode: { type: "text", label: "Kode Booking" },
        queueNo: { type: "text", label: "No. Antrean" },
        visitPlan: { type: "text", label: "Rencana Kunjungan" },
        hospitalName: { type: "text", label: "Fasilitas Kesehatan Tujuan" },
        specialtyName: { type: "text", label: "Poli Spesialis" },
        ctaLabel: { type: "text", label: "Label Tombol CTA" },
      },
      defaultProps: {
        pageTitle: "Rujukan Fasilitas Kesehatan",
        patientName: "Budiarto Ramdhani",
        referralNo: "090101000825P000001.SRKDXXdPN...",
        bookingCode: "Belum didapat",
        queueNo: "Belum didapat",
        visitPlan: "Belum dipilih",
        hospitalName: "RSUD Kemayoran",
        specialtyName: "Penyakit Dalam",
        ctaLabel: "Buat antrean",
      },
      render: ({
        pageTitle,
        patientName,
        referralNo,
        bookingCode,
        queueNo,
        visitPlan,
        hospitalName,
        specialtyName,
        ctaLabel,
      }) => (
        <section className="bg-white border border-[#D6D6D6] rounded-[18px] p-4 space-y-3.5 w-full">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5">
            <h3 className="text-sm font-bold text-[#090A0A] m-0">{pageTitle}</h3>
            <span className="px-2 py-0.5 rounded-full bg-[#E6F7EC] text-[#009736] text-[10px] font-bold">
              Rujukan Aktif
            </span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-[#575757] block">Peserta Rujukan</span>
            <div className="h-10 px-3 rounded-[10px] border border-[#D6D6D6] bg-[#F8FAFC] flex items-center justify-between text-xs font-semibold text-[#090A0A]">
              <span>{patientName}</span>
              <ChevronRight size={15} className="text-[#737373]" />
            </div>
          </div>
          <div className="rounded-[14px] border border-[#D6D6D6] p-3.5 space-y-2.5 bg-[#FCFDFF]">
            <div>
              <div className="text-[11px] text-[#575757]">No. Rujukan</div>
              <div className="text-xs font-bold font-mono text-[#090A0A] truncate">{referralNo}</div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#F1F5F9]">
              <div>
                <div className="text-[11px] text-[#575757]">Kode Booking</div>
                <div className="text-xs font-semibold text-[#090A0A]">{bookingCode}</div>
              </div>
              <div>
                <div className="text-[11px] text-[#575757]">No. Antrean</div>
                <div className="text-xs font-semibold text-[#090A0A]">{queueNo}</div>
              </div>
              <div className="col-span-2">
                <div className="text-[11px] text-[#575757]">Rencana Kunjungan</div>
                <div className="text-xs font-semibold text-[#090A0A]">{visitPlan}</div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
              <div>
                <div className="text-[11px] text-[#575757]">Fasilitas Kesehatan</div>
                <div className="text-xs font-bold text-[#090A0A] flex items-center gap-1">
                  <Building2 size={13} className="text-[#0E64DF]" />
                  {hospitalName}
                </div>
              </div>
              <span className="text-xs font-bold text-[#0E64DF]">Detail</span>
            </div>
            <div className="pt-2 border-t border-[#F1F5F9]">
              <div className="text-[11px] text-[#575757]">Rujukan Faskes Tingkat Pertama</div>
              <div className="text-xs font-bold text-[#090A0A]">{specialtyName}</div>
            </div>
            <button
              type="button"
              className="w-full h-10 rounded-[10px] bg-[#0E64DF] text-white text-xs font-bold"
            >
              {ctaLabel}
            </button>
          </div>
        </section>
      ),
    },

    MjknQueueBookingForm: {
      label: "MJKN: Form Buat Antrean 1 dari 2 (22:15680)",
      fields: {
        pageTitle: { type: "text", label: "Judul Halaman" },
        stepBadge: { type: "text", label: "Badge Langkah" },
        faskes1Name: { type: "text", label: "Faskes Tingkat Pertama" },
        faskes2Name: { type: "text", label: "Faskes Gigi" },
        selectedFaskes: {
          type: "radio",
          label: "Faskes Terpilih",
          options: [
            { label: "FKTP", value: "1" },
            { label: "Faskes Gigi", value: "2" },
          ],
        },
        selectedDay: {
          type: "radio",
          label: "Jadwal Kunjungan",
          options: [
            { label: "Hari ini (20 Jun 2026)", value: "1" },
            { label: "Besok (21 Jun 2026)", value: "2" },
          ],
        },
        patientName: { type: "text", label: "Peserta Pemeriksaan" },
        poliLabel: { type: "text", label: "Poli Tujuan" },
        doctorLabel: { type: "text", label: "Tenaga Medis" },
        selectedSymptoms: { type: "text", label: "Keluhan Terpilih (koma)" },
        ctaLabel: { type: "text", label: "Label Tombol Lanjut" },
      },
      defaultProps: {
        pageTitle: "Buat Antrean",
        stepBadge: "1 dari 2",
        faskes1Name: "Klinik Meruya Medika",
        faskes2Name: "Drg. Amanda Daria",
        selectedFaskes: "1",
        selectedDay: "1",
        patientName: "Budiarto Ramdhani",
        poliLabel: "Poli Umum",
        doctorLabel: "dr. Ratna Dewi",
        selectedSymptoms: "Demam,Batuk",
        ctaLabel: "Selanjutnya",
      },
      render: ({
        pageTitle,
        stepBadge,
        faskes1Name,
        faskes2Name,
        selectedFaskes,
        selectedDay,
        patientName,
        poliLabel,
        doctorLabel,
        selectedSymptoms,
        ctaLabel,
      }) => {
        const picked = new Set(
          String(selectedSymptoms || "")
            .split(",")
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean)
        );
        const symptoms = ["Demam", "Batuk", "Pilek", "Sakit Kepala", "Nyeri/pegal", "Mual/muntah"];
        return (
          <section className="bg-white border border-[#D6D6D6] rounded-[18px] p-4 space-y-3.5 w-full">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5">
              <h3 className="text-sm font-bold text-[#090A0A] m-0">{pageTitle}</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F2F9FF] text-[#0E64DF] text-[11px] font-bold">
                {stepBadge}
              </span>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-[#575757] block">
                Pilih fasilitas kesehatan.
              </span>
              {[
                { id: "1", type: "Faskes Tingkat Pertama", name: faskes1Name },
                { id: "2", type: "Faskes Gigi", name: faskes2Name },
              ].map((fk) => {
                const active = selectedFaskes === fk.id;
                return (
                  <div
                    key={fk.id}
                    className={`rounded-[12px] p-3 border flex items-center justify-between gap-2 ${
                      active ? "border-[#0E64DF] bg-[#F2F9FF]" : "border-[#D6D6D6] bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          active ? "border-[#0E64DF]" : "border-[#ADADAD]"
                        }`}
                      >
                        {active && <span className="w-2 h-2 rounded-full bg-[#0E64DF]" />}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#575757]">{fk.type}</div>
                        <div className="text-xs font-bold text-[#090A0A] truncate">{fk.name}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#0E64DF] shrink-0">Detail</span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-[#090A0A] block">Jadwal Kunjungan</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "1", t: "Hari ini", d: "20 Jun 2026" },
                  { id: "2", t: "Besok", d: "21 Jun 2026" },
                ].map((day) => {
                  const active = selectedDay === day.id;
                  return (
                    <div
                      key={day.id}
                      className={`rounded-[10px] p-2.5 border ${
                        active ? "border-[#0E64DF] bg-[#F2F9FF]" : "border-[#D6D6D6] bg-white"
                      }`}
                    >
                      <div className="text-[11px] text-[#575757]">{day.t}</div>
                      <div className="text-xs font-bold text-[#090A0A]">{day.d}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {[
                { l: "Siapa yang membutuhkan pemeriksaan?", v: patientName },
                { l: "Poli Tujuan", v: poliLabel },
                { l: "Tenaga Medis", v: doctorLabel },
              ].map((f) => (
                <div key={f.l} className="space-y-1">
                  <span className="text-[11px] font-semibold text-[#090A0A] block">{f.l}</span>
                  <div className="h-9 px-3 rounded-[10px] border border-[#D6D6D6] bg-white flex items-center justify-between text-xs text-[#090A0A]">
                    <span>{f.v}</span>
                    <ChevronRight size={14} className="text-[#737373]" />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs">
                <strong className="text-[#090A0A]">Keluhan</strong>{" "}
                <span className="text-[#737373]">(Opsional)</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {symptoms.map((sym) => {
                  const active = picked.has(sym.toLowerCase());
                  return (
                    <span
                      key={sym}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                        active
                          ? "bg-[#F2F9FF] border-[#0E64DF] text-[#0E64DF]"
                          : "bg-white border-[#D6D6D6] text-[#334155]"
                      }`}
                    >
                      {sym}
                    </span>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className="w-full h-11 rounded-[12px] bg-[#0E64DF] text-white text-xs font-bold"
            >
              {ctaLabel}
            </button>
          </section>
        );
      },
    },

    MjknMultiQueueSheet: {
      label: "MJKN: Bottom Sheet Multi-Antrean (22:10246)",
      fields: {
        title: { type: "text", label: "Judul Bottom Sheet" },
        subtitle: { type: "text", label: "Subjudul" },
        item1Name: { type: "text", label: "Peserta 1" },
        item1Meta: { type: "text", label: "Faskes & Jenis 1" },
        item2Name: { type: "text", label: "Peserta 2" },
        item2Meta: { type: "text", label: "Faskes & Jenis 2" },
        selected: {
          type: "radio",
          label: "Antrean Terpilih",
          options: [
            { label: "Antrean 1", value: "1" },
            { label: "Antrean 2", value: "2" },
          ],
        },
        primaryLabel: { type: "text", label: "Tombol Utama" },
        cancelLabel: { type: "text", label: "Tombol Batal" },
      },
      defaultProps: {
        title: "Anda memiliki 2 antrean terdaftar",
        subtitle: "Pilih antrean yang ingin dilihat.",
        item1Name: "Budiarto Ramdhani (Anda)",
        item1Meta: "RS Fatmawati · Rujukan FKRTL",
        item2Name: "Karlina Maheira",
        item2Meta: "Klinik Medika · FKTP",
        selected: "1",
        primaryLabel: "Lihat tiket antrean",
        cancelLabel: "Batal",
      },
      render: ({
        title,
        subtitle,
        item1Name,
        item1Meta,
        item2Name,
        item2Meta,
        selected,
        primaryLabel,
        cancelLabel,
      }) => (
        <section className="bg-white border border-[#D6D6D6] rounded-t-[20px] rounded-b-[14px] p-4 space-y-3.5 w-full shadow-sm">
          <div className="w-10 h-1 rounded-full bg-[#CBD5E1] mx-auto" />
          <div>
            <h3 className="text-sm font-bold text-[#090A0A] m-0">{title}</h3>
            <p className="text-xs text-[#575757] mt-1 m-0">{subtitle}</p>
          </div>
          <div className="space-y-2">
            {[
              { id: "1", name: item1Name, meta: item1Meta },
              { id: "2", name: item2Name, meta: item2Meta },
            ].map((q) => {
              const active = selected === q.id;
              return (
                <div
                  key={q.id}
                  className={`rounded-[12px] p-3 border flex items-center gap-3 ${
                    active ? "border-[#0E64DF] bg-[#F2F9FF]" : "border-[#D6D6D6] bg-white"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      active ? "border-[#0E64DF]" : "border-[#ADADAD]"
                    }`}
                  >
                    {active && <span className="w-2 h-2 rounded-full bg-[#0E64DF]" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#090A0A]">{q.name}</div>
                    <div className="text-[11px] text-[#575757]">{q.meta}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="space-y-2 pt-1">
            <button
              type="button"
              className="w-full h-11 rounded-[12px] bg-[#0E64DF] text-white text-xs font-bold"
            >
              {primaryLabel}
            </button>
            <button
              type="button"
              className="w-full h-10 rounded-[12px] border border-[#D6D6D6] bg-white text-[#575757] text-xs font-bold"
            >
              {cancelLabel}
            </button>
          </div>
        </section>
      ),
    },

    MjknVisitReminderSheet: {
      label: "MJKN: Bottom Sheet Pengingat Kunjungan (25:19339)",
      fields: {
        title: { type: "text", label: "Judul Pengingat" },
        description: { type: "textarea", label: "Deskripsi Pengingat" },
        patientName: { type: "text", label: "Nama Peserta" },
        faskesName: { type: "text", label: "Nama Faskes" },
        scheduleDateTime: { type: "text", label: "Tanggal & Waktu Kunjungan" },
        ctaLabel: { type: "text", label: "Label Tombol CTA" },
      },
      defaultProps: {
        title: "Pengingat Jadwal Kunjungan",
        description:
          "Anda memiliki jadwal pemeriksaan yang sudah terdaftar. Periksa kembali informasi berikut sebelum berkunjung.",
        patientName: "Budiarto Ramdhani",
        faskesName: "Klinik Medika Meruya",
        scheduleDateTime: "05 Nov 2026 10:00 WIB",
        ctaLabel: "Cek tiket antrean",
      },
      render: ({ title, description, patientName, faskesName, scheduleDateTime, ctaLabel }) => (
        <section className="bg-white border border-[#D6D6D6] rounded-t-[20px] rounded-b-[14px] p-4 space-y-3.5 w-full shadow-sm">
          <div className="w-10 h-1 rounded-full bg-[#CBD5E1] mx-auto" />
          <div className="flex items-start gap-2.5">
            <span className="w-9 h-9 rounded-[10px] bg-[#F2F9FF] text-[#0E64DF] flex items-center justify-center shrink-0">
              <Clock size={18} />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#090A0A] m-0">{title}</h3>
              <p className="text-xs text-[#575757] mt-1 m-0 leading-relaxed">{description}</p>
            </div>
          </div>
          <div className="rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] p-3 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[#575757]">Nama</span>
              <span className="font-bold text-[#090A0A]">{patientName}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[#575757]">Faskes</span>
              <span className="font-bold text-[#090A0A] flex items-center gap-1">
                <MapPin size={12} className="text-[#0E64DF]" />
                {faskesName}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[#575757]">Tanggal & Waktu</span>
              <span className="font-bold text-[#0E64DF]">{scheduleDateTime}</span>
            </div>
          </div>
          <button
            type="button"
            className="w-full h-11 rounded-[12px] bg-[#0E64DF] text-white text-xs font-bold"
          >
            {ctaLabel}
          </button>
        </section>
      ),
    },

    MjknFamilyBillingCard: {
      label: "MJKN: Info Iuran Keluarga Multi-Peserta (22:17893)",
      fields: {
        pageTitle: { type: "text", label: "Judul Layar" },
        totalAmount: { type: "text", label: "Total Tagihan" },
        period: { type: "text", label: "Periode Tagihan" },
        memberCount: { type: "text", label: "Jumlah Peserta" },
        paidCount: { type: "text", label: "Sudah Bayar" },
        unpaidCount: { type: "text", label: "Belum Bayar" },
        dueNote: { type: "text", label: "Catatan Jatuh Tempo" },
        member1Name: { type: "text", label: "Anggota 1 (Lunas)" },
        member2Name: { type: "text", label: "Anggota 2 (Belum Bayar)" },
        member2Bill: { type: "text", label: "Tagihan Anggota 2" },
        member3Name: { type: "text", label: "Anggota 3 (Lunas)" },
      },
      defaultProps: {
        pageTitle: "Info Iuran",
        totalAmount: "Rp 300.000",
        period: "Juni 2026",
        memberCount: "3",
        paidCount: "2",
        unpaidCount: "1",
        dueNote: "Bayar sebelum tanggal 10 setiap bulannya.",
        member1Name: "Budiarto Ramdhani",
        member2Name: "Agustian Radian",
        member2Bill: "Rp 300.000",
        member3Name: "Karlina Maheira",
      },
      render: ({
        pageTitle,
        totalAmount,
        period,
        memberCount,
        paidCount,
        unpaidCount,
        dueNote,
        member1Name,
        member2Name,
        member2Bill,
        member3Name,
      }) => {
        const members = [
          { name: member1Name, paid: true, saldo: "Rp 0", bill: "Lunas" },
          { name: member2Name, paid: false, saldo: "Rp 50.000", bill: member2Bill },
          { name: member3Name, paid: true, saldo: "Rp 0", bill: "Lunas" },
        ];
        return (
          <section className="bg-[#F8FAFC] border border-[#D6D6D6] rounded-[18px] p-4 space-y-3.5 w-full">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#090A0A] m-0">{pageTitle}</h3>
              <span className="text-[11px] font-bold text-[#0E64DF] bg-[#F2F9FF] px-2.5 py-0.5 rounded-full">
                {period}
              </span>
            </div>

            <div className="bg-white border border-[#D6D6D6] rounded-[14px] p-3.5 space-y-3">
              <div>
                <div className="text-[11px] text-[#575757]">Total tagihan</div>
                <div className="text-xl font-extrabold text-[#090A0A]">{totalAmount}</div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center bg-[#F2F9FF] rounded-[10px] p-2.5">
                <div>
                  <div className="text-[10px] text-[#575757]">Jumlah peserta</div>
                  <div className="text-sm font-extrabold text-[#003366]">{memberCount}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#575757]">Sudah bayar</div>
                  <div className="text-sm font-extrabold text-[#009736]">{paidCount}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#575757]">Belum bayar</div>
                  <div className="text-sm font-extrabold text-[#DC2626]">{unpaidCount}</div>
                </div>
              </div>
              <p className="text-[11px] text-[#575757] m-0">{dueNote}</p>
            </div>

            <div className="space-y-2">
              <div>
                <div className="text-xs font-bold text-[#090A0A]">Detail Peserta</div>
                <div className="text-[11px] text-[#575757]">
                  Berikut rincian status dan nominal tagihan tiap anggota.
                </div>
              </div>
              {members.map((m) => (
                <div
                  key={m.name}
                  className="relative overflow-hidden bg-white border border-[#D6D6D6] rounded-[12px] p-3"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 opacity-[0.06] -rotate-12 text-[9px] font-mono font-bold text-[#003366] flex items-center justify-center whitespace-nowrap"
                  >
                    0001234567890 25-05-2026 21:42:41 • 0001234567890
                  </div>
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-0.5 ${
                          m.paid
                            ? "bg-[#E6F7EC] text-[#009736]"
                            : "bg-[#FEE2E2] text-[#DC2626]"
                        }`}
                      >
                        {m.paid ? "Sudah bayar" : "Belum bayar"}
                      </span>
                      <div className="text-xs font-bold text-[#090A0A]">{m.name}</div>
                      <div className="text-[10px] font-mono text-[#575757]">0001234567890</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-[#575757]">Tagihan bulan ini</div>
                      <div
                        className={`text-xs font-bold ${
                          m.paid ? "text-[#009736]" : "text-[#DC2626]"
                        }`}
                      >
                        {m.bill}
                      </div>
                      <div className="text-[10px] text-[#575757]">Sisa saldo: {m.saldo}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      },
    },

    // =========================================================================
    // 6. AUDIT & MONITORING SMKI / ISO 27001 (WCAG 2.1 AA Upgraded)
    // =========================================================================
    SmkiKpiStrip: {
      label: "SMKI: 4 Kartu KPI Audit",
      fields: {
        totalAudit: { type: "text", label: "Total Audit" },
        totalAuditSub: { type: "text", label: "Rincian Total Audit" },
        conformity: { type: "text", label: "Nilai Conformity" },
        conformityPct: { type: "text", label: "Persentase Conformity" },
        nonConformity: { type: "text", label: "Nilai Non-Conformity (NC)" },
        nonConformitySub: { type: "text", label: "Subjudul Non-Conformity" },
        ofiCount: { type: "text", label: "Nilai OFI" },
        ofiSub: { type: "text", label: "Subjudul OFI" },
      },
      defaultProps: {
        totalAudit: "67",
        totalAuditSub: "14 selesai • 13 berjalan • 40 terjadwal",
        conformity: "371",
        conformityPct: "82%",
        nonConformity: "29",
        nonConformitySub: "Tidak terpenuhi / butuh aksi segera",
        ofiCount: "52",
        ofiSub: "Saran peningkatan keamanan",
      },
      render: ({
        totalAudit,
        totalAuditSub,
        conformity,
        conformityPct,
        nonConformity,
        nonConformitySub,
        ofiCount,
        ofiSub,
      }) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 w-full">
          {/* KPI 1: Total Audit */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600">Total Audit</span>
              <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#003366] flex items-center justify-center">
                <ClipboardCheck size={15} />
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-[#003366] tabular-nums">{totalAudit}</span>
              <span className="text-xs font-semibold text-slate-500">Audit</span>
            </div>
            <p className="text-[11px] font-medium text-slate-600 m-0">{totalAuditSub}</p>
          </div>

          {/* KPI 2: Conformity */}
          <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">Conformity</span>
              <span className="w-7 h-7 rounded-lg bg-emerald-50 text-[#009b4d] flex items-center justify-center">
                <CheckCircle2 size={15} />
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#00803f] tabular-nums">{conformity}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-[11px] font-extrabold">
                {conformityPct}
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-600 m-0">Sesuai ketentuan ISO 27001</p>
          </div>

          {/* KPI 3: Non-Conformity (High-salience alert accent) */}
          <div className="bg-rose-50/45 border border-rose-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-rose-900">Non-Conformity (NC)</span>
              <span className="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center">
                <AlertTriangle size={15} />
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-rose-700 tabular-nums">{nonConformity}</span>
              <span className="text-xs font-bold text-rose-700">Temuan</span>
            </div>
            <p className="text-[11px] font-semibold text-rose-800/90 m-0">{nonConformitySub}</p>
          </div>

          {/* KPI 4: OFI */}
          <div className="bg-white border border-blue-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">Opportunity (OFI)</span>
              <span className="w-7 h-7 rounded-lg bg-[#F3F8FF] text-[#0E64DF] flex items-center justify-center">
                <Info size={15} />
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-[#0E64DF] tabular-nums">{ofiCount}</span>
              <span className="text-xs font-semibold text-slate-500">Saran</span>
            </div>
            <p className="text-[11px] font-medium text-slate-600 m-0">{ofiSub}</p>
          </div>
        </div>
      ),
    },

    AuditDistributionCard: {
      label: "SMKI: Distribusi & Tindak Lanjut",
      fields: {
        title: { type: "text", label: "Judul Kartu" },
        subtitle: { type: "text", label: "Subjudul" },
        headlineValue: { type: "text", label: "Angka Utama" },
        headlineUnit: { type: "text", label: "Satuan / Keterangan" },
        item1Label: { type: "text", label: "Baris 1: Label" },
        item1Value: { type: "text", label: "Baris 1: Nilai (mis. 371 • 82,1%)" },
        item1Pct: { type: "number", label: "Baris 1: Persen Bar (0-100)" },
        item1Color: {
          type: "select",
          label: "Baris 1: Warna",
          options: [
            { label: "Hijau (Conformity/Disetujui)", value: "green" },
            { label: "Merah (NC/Ditolak)", value: "red" },
            { label: "Biru (OFI/Verifikasi)", value: "blue" },
            { label: "Oranye (Dikerjakan)", value: "amber" },
            { label: "Abu-abu (Belum PoA)", value: "slate" },
          ],
        },
        item2Label: { type: "text", label: "Baris 2: Label" },
        item2Value: { type: "text", label: "Baris 2: Nilai" },
        item2Pct: { type: "number", label: "Baris 2: Persen Bar (0-100)" },
        item2Color: {
          type: "select",
          label: "Baris 2: Warna",
          options: [
            { label: "Hijau", value: "green" },
            { label: "Merah", value: "red" },
            { label: "Biru", value: "blue" },
            { label: "Oranye", value: "amber" },
            { label: "Abu-abu", value: "slate" },
          ],
        },
        item3Label: { type: "text", label: "Baris 3: Label" },
        item3Value: { type: "text", label: "Baris 3: Nilai" },
        item3Pct: { type: "number", label: "Baris 3: Persen Bar (0-100)" },
        item3Color: {
          type: "select",
          label: "Baris 3: Warna",
          options: [
            { label: "Hijau", value: "green" },
            { label: "Merah", value: "red" },
            { label: "Biru", value: "blue" },
            { label: "Oranye", value: "amber" },
            { label: "Abu-abu", value: "slate" },
          ],
        },
        item4Label: { type: "text", label: "Baris 4: Label (opsional)" },
        item4Value: { type: "text", label: "Baris 4: Nilai" },
        item4Pct: { type: "number", label: "Baris 4: Persen Bar (0-100)" },
        item4Color: {
          type: "select",
          label: "Baris 4: Warna",
          options: [
            { label: "Hijau", value: "green" },
            { label: "Merah", value: "red" },
            { label: "Biru", value: "blue" },
            { label: "Oranye", value: "amber" },
            { label: "Abu-abu", value: "slate" },
          ],
        },
        item5Label: { type: "text", label: "Baris 5: Label (opsional)" },
        item5Value: { type: "text", label: "Baris 5: Nilai" },
        item5Pct: { type: "number", label: "Baris 5: Persen Bar (0-100)" },
        item5Color: {
          type: "select",
          label: "Baris 5: Warna",
          options: [
            { label: "Hijau", value: "green" },
            { label: "Merah", value: "red" },
            { label: "Biru", value: "blue" },
            { label: "Oranye", value: "amber" },
            { label: "Abu-abu", value: "slate" },
          ],
        },
      },
      defaultProps: {
        title: "Distribusi Hasil Audit",
        subtitle: "Proporsi Conformity, Non-Conformity, dan OFI",
        headlineValue: "452",
        headlineUnit: "Penilaian",
        item1Label: "Conformity",
        item1Value: "371 • 82,1%",
        item1Pct: 82,
        item1Color: "green",
        item2Label: "Non-Conformity",
        item2Value: "29 • 6,4%",
        item2Pct: 6.4,
        item2Color: "red",
        item3Label: "Opportunity for Improvement",
        item3Value: "52 • 11,5%",
        item3Pct: 11.6,
        item3Color: "blue",
        item4Label: "",
        item4Value: "",
        item4Pct: 0,
        item4Color: "amber",
        item5Label: "",
        item5Value: "",
        item5Pct: 0,
        item5Color: "slate",
      },
      render: (props) => {
        const colorMap: Record<string, string> = {
          green: "#009b4d",
          red: "#dc2626",
          blue: "#0E64DF",
          amber: "#d97706",
          slate: "#64748b",
        };
        const rows = [
          { label: props.item1Label, value: props.item1Value, pct: Number(props.item1Pct) || 0, color: colorMap[props.item1Color] || "#009b4d" },
          { label: props.item2Label, value: props.item2Value, pct: Number(props.item2Pct) || 0, color: colorMap[props.item2Color] || "#dc2626" },
          { label: props.item3Label, value: props.item3Value, pct: Number(props.item3Pct) || 0, color: colorMap[props.item3Color] || "#0E64DF" },
          { label: props.item4Label, value: props.item4Value, pct: Number(props.item4Pct) || 0, color: colorMap[props.item4Color] || "#d97706" },
          { label: props.item5Label, value: props.item5Value, pct: Number(props.item5Pct) || 0, color: colorMap[props.item5Color] || "#64748b" },
        ].filter((r) => Boolean(r.label && r.label.trim()));

        return (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4 w-full">
            <div>
              <h3 className="text-sm font-extrabold text-[#003366] m-0">{props.title}</h3>
              <p className="text-xs text-slate-600 mt-0.5 m-0">{props.subtitle}</p>
            </div>

            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-3xl font-black text-[#003366] tabular-nums">
                {props.headlineValue}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {props.headlineUnit}
              </span>
            </div>

            {/* Stacked Multi-Segment Progress Bar */}
            <div
              className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex gap-0.5"
              role="img"
              aria-label={`Grafik proporsi ${props.title}`}
            >
              {rows.map((r, i) => (
                <div
                  key={i}
                  style={{ width: `${Math.max(r.pct, 2)}%`, backgroundColor: r.color }}
                  className="h-full first:rounded-l-full last:rounded-r-full transition-all"
                  title={`${r.label}: ${r.value}`}
                />
              ))}
            </div>

            {/* Drill-down Breakdown Rows */}
            <div className="divide-y divide-slate-100">
              {rows.map((r, i) => (
                <div
                  key={i}
                  className="py-2 flex items-center justify-between gap-2 text-xs hover:bg-slate-50 px-1.5 rounded-lg transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-1 h-4 rounded-full shrink-0"
                      style={{ backgroundColor: r.color }}
                    />
                    <span className="font-semibold text-slate-800 truncate">{r.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 font-mono text-[11px] font-bold text-slate-700">
                    <span>{r.value}</span>
                    <ChevronRight size={13} className="text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      },
    },

    // =========================================================================
    // 7. @bpjs/design-system v1.1 OFFICIAL COMPONENTS (10 Komponen)
    // =========================================================================
    BpjsMetric: {
      label: "DS: Metric Card",
      fields: {
        title: { type: "text", label: "Judul Metrik" },
        value: { type: "text", label: "Nilai Utama" },
        subValue: { type: "text", label: "Sub-Nilai (mis. / 1.500)" },
        footer: { type: "text", label: "Catatan Footer" },
        accent: {
          type: "select",
          label: "Warna Aksen",
          options: [
            { label: "Biru Brand (#0E64DF)", value: "blue" },
            { label: "Hijau Sukses (#009736)", value: "green" },
            { label: "Oranye Peringatan (#F0A131)", value: "amber" },
            { label: "Merah Bahaya (#E60400)", value: "red" },
          ],
        },
      },
      defaultProps: {
        title: "Total Peserta Aktif",
        value: "1.240",
        subValue: "/ 1.500",
        footer: "Diperbarui hari ini pukul 08:00 WIB",
        accent: "blue",
      },
      render: ({ title, value, subValue, footer, accent }) => {
        const accentColor =
          accent === "green"
            ? "#009736"
            : accent === "amber"
              ? "#C88629"
              : accent === "red"
                ? "#E60400"
                : "#0E64DF";
        return (
          <article className="bg-white border border-[#D6D6D6] rounded-[12px] p-4 shadow-2xs flex flex-col gap-3 w-full">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                >
                  <User size={15} />
                </span>
                <h3 className="text-xs font-semibold text-[#090A0A] truncate m-0">{title}</h3>
              </div>
              <ChevronRight size={16} className="text-[#737373] shrink-0" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-[#090A0A] tabular-nums">{value}</span>
              {subValue && (
                <span className="text-xs font-medium text-[#737373]">{subValue}</span>
              )}
            </div>
            {footer && (
              <p className="text-[11px] text-[#737373] pt-2 border-t border-[#F4F4F4] m-0">
                {footer}
              </p>
            )}
          </article>
        );
      },
    },

    BpjsBarChart: {
      label: "DS: Bar Chart + Tabel WCAG",
      fields: {
        title: { type: "text", label: "Judul Grafik" },
        subtitle: { type: "text", label: "Subjudul" },
        bar1Label: { type: "text", label: "Batang 1 Label" },
        bar1Value: { type: "number", label: "Batang 1 Persen (0-100)" },
        bar2Label: { type: "text", label: "Batang 2 Label" },
        bar2Value: { type: "number", label: "Batang 2 Persen (0-100)" },
        bar3Label: { type: "text", label: "Batang 3 Label" },
        bar3Value: { type: "number", label: "Batang 3 Persen (0-100)" },
        bar4Label: { type: "text", label: "Batang 4 Label" },
        bar4Value: { type: "number", label: "Batang 4 Persen (0-100)" },
        showAccessibleTable: {
          type: "radio",
          label: "Tabel Data Aksesibel (WCAG)",
          options: [
            { label: "Tampilkan", value: true },
            { label: "Sembunyikan", value: false },
          ],
        },
      },
      defaultProps: {
        title: "Capaian Verifikasi Klaim Triwulan",
        subtitle: "Persentase penyelesaian tepat waktu per regional",
        bar1Label: "Wilayah I",
        bar1Value: 88,
        bar2Label: "Wilayah II",
        bar2Value: 74,
        bar3Label: "Wilayah III",
        bar3Value: 94,
        bar4Label: "Wilayah IV",
        bar4Value: 62,
        showAccessibleTable: true,
      },
      render: ({
        title,
        subtitle,
        bar1Label,
        bar1Value,
        bar2Label,
        bar2Value,
        bar3Label,
        bar3Value,
        bar4Label,
        bar4Value,
        showAccessibleTable,
      }) => {
        const items = [
          { label: bar1Label, val: Math.max(0, Math.min(100, Number(bar1Value) || 0)) },
          { label: bar2Label, val: Math.max(0, Math.min(100, Number(bar2Value) || 0)) },
          { label: bar3Label, val: Math.max(0, Math.min(100, Number(bar3Value) || 0)) },
          { label: bar4Label, val: Math.max(0, Math.min(100, Number(bar4Value) || 0)) },
        ];
        return (
          <section className="bg-white border border-[#D6D6D6] rounded-[12px] p-4 space-y-3 w-full">
            <div>
              <h3 className="text-sm font-bold text-[#090A0A] m-0">{title}</h3>
              <p className="text-xs text-[#737373] m-0 mt-0.5">{subtitle}</p>
            </div>
            <div className="grid grid-cols-4 gap-3 items-end h-32 pt-3 px-2 bg-[#F4F4F4]/60 rounded-xl border border-[#F4F4F4]">
              {items.map((it, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[10px] font-bold text-[#0E64DF]">{it.val}%</span>
                  <div className="w-full max-w-[44px] h-20 bg-[#CFE0F9]/50 rounded-t-md flex items-end overflow-hidden">
                    <div
                      style={{ height: `${it.val}%` }}
                      className="w-full bg-gradient-to-t from-[#0E64DF] to-[#367EE4] rounded-t-md"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-[#575757] truncate max-w-full">
                    {it.label}
                  </span>
                </div>
              ))}
            </div>
            {showAccessibleTable && (
              <table className="w-full text-[11px] border-t border-[#D6D6D6]">
                <thead>
                  <tr className="text-left text-[#737373]">
                    <th className="py-1.5 font-semibold">Kategori</th>
                    <th className="py-1.5 font-semibold text-right">Capaian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4F4F4]">
                  {items.map((it, i) => (
                    <tr key={i}>
                      <td className="py-1 text-[#090A0A] font-medium">{it.label}</td>
                      <td className="py-1 text-right font-mono font-bold text-[#0E64DF]">
                        {it.val}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        );
      },
    },

    BpjsCodeInput: {
      label: "DS: OTP Code Input (6 Digit)",
      fields: {
        label: { type: "text", label: "Label OTP" },
        helperText: { type: "text", label: "Teks Bantuan" },
        sampleCode: { type: "text", label: "Contoh Digit (maks 6)" },
        state: {
          type: "select",
          label: "Status Validasi",
          options: [
            { label: "Normal", value: "normal" },
            { label: "Berhasil", value: "success" },
            { label: "Galat (Kode Salah)", value: "error" },
          ],
        },
      },
      defaultProps: {
        label: "Masukkan Kode Verifikasi (OTP)",
        helperText: "Kode 6 digit telah dikirim melalui SMS/WhatsApp ke nomor terdaftar.",
        sampleCode: "4829",
        state: "normal",
      },
      render: ({ label, helperText, sampleCode, state }) => {
        const chars = String(sampleCode || "").slice(0, 6).split("");
        const borderCls =
          state === "error"
            ? "border-[#E60400] bg-[#FDEDED]/40 text-[#E60400]"
            : state === "success"
              ? "border-[#009736] bg-[#EAF7EF]/40 text-[#00792B]"
              : "border-[#ADADAD] bg-white text-[#090A0A]";
        return (
          <div className="bg-white border border-[#D6D6D6] rounded-[12px] p-4 space-y-2.5 w-full">
            <label className="text-xs font-bold text-[#090A0A] block">{label}</label>
            <div className="flex items-center gap-2">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-10 h-11 rounded-[10px] border-2 flex items-center justify-center text-base font-bold font-mono ${
                    chars[idx] ? borderCls : "border-[#D6D6D6] bg-[#FDFDFD] text-[#ADADAD]"
                  }`}
                >
                  {chars[idx] || "•"}
                </div>
              ))}
            </div>
            <p
              className={`text-[11px] m-0 ${
                state === "error"
                  ? "text-[#E60400] font-semibold"
                  : state === "success"
                    ? "text-[#009736] font-semibold"
                    : "text-[#737373]"
              }`}
            >
              {helperText}
            </p>
          </div>
        );
      },
    },

    BpjsPasswordMeter: {
      label: "DS: Password Meter",
      fields: {
        label: { type: "text", label: "Label Kata Sandi" },
        strength: {
          type: "select",
          label: "Kekuatan Sandi",
          options: [
            { label: "Lemah (1/4)", value: "weak" },
            { label: "Cukup (2/4)", value: "fair" },
            { label: "Baik (3/4)", value: "good" },
            { label: "Sangat Kuat (4/4)", value: "strong" },
          ],
        },
        hint: { type: "text", label: "Keterangan Syarat" },
      },
      defaultProps: {
        label: "Kekuatan Kata Sandi",
        strength: "good",
        hint: "Gunakan minimal 8 karakter dengan kombinasi huruf besar, angka, dan simbol.",
      },
      render: ({ label, strength, hint }) => {
        const meta: Record<string, { score: number; text: string; color: string }> = {
          weak: { score: 1, text: "Lemah", color: "#E60400" },
          fair: { score: 2, text: "Cukup", color: "#F0A131" },
          good: { score: 3, text: "Baik", color: "#0E64DF" },
          strong: { score: 4, text: "Sangat Kuat", color: "#009736" },
        };
        const cur = meta[strength] || meta.good;
        return (
          <div className="bg-white border border-[#D6D6D6] rounded-[12px] p-3.5 space-y-2 w-full">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#090A0A]">{label}</span>
              <span className="font-bold" style={{ color: cur.color }}>
                {cur.text}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className="h-1.5 rounded-full"
                  style={{ backgroundColor: step <= cur.score ? cur.color : "#D6D6D6" }}
                />
              ))}
            </div>
            <p className="text-[11px] text-[#737373] m-0">{hint}</p>
          </div>
        );
      },
    },

    BpjsRadioCard: {
      label: "DS: Radio Card Pilihan",
      fields: {
        groupTitle: { type: "text", label: "Judul Grup" },
        opt1Title: { type: "text", label: "Opsi 1 Judul" },
        opt1Desc: { type: "text", label: "Opsi 1 Deskripsi" },
        opt2Title: { type: "text", label: "Opsi 2 Judul" },
        opt2Desc: { type: "text", label: "Opsi 2 Deskripsi" },
        selected: {
          type: "radio",
          label: "Opsi Terpilih",
          options: [
            { label: "Opsi 1", value: "1" },
            { label: "Opsi 2", value: "2" },
          ],
        },
      },
      defaultProps: {
        groupTitle: "Pilih Metode Pembayaran Iuran JKN",
        opt1Title: "Autodebit Bank / Virtual Account",
        opt1Desc: "Pembayaran otomatis setiap tanggal 5 bulan berjalan tanpa biaya tambahan.",
        opt2Title: "Program Cicilan REHAB",
        opt2Desc: "Rencana pembayaran bertahap bagi peserta PBPU dengan tunggakan > 3 bulan.",
        selected: "1",
      },
      render: ({ groupTitle, opt1Title, opt1Desc, opt2Title, opt2Desc, selected }) => {
        const opts = [
          { id: "1", title: opt1Title, desc: opt1Desc },
          { id: "2", title: opt2Title, desc: opt2Desc },
        ];
        return (
          <div className="space-y-2 w-full">
            <span className="text-xs font-bold text-[#090A0A] block">{groupTitle}</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {opts.map((o) => {
                const active = selected === o.id;
                return (
                  <div
                    key={o.id}
                    className={`p-3.5 rounded-[12px] border flex items-start gap-2.5 transition ${
                      active
                        ? "border-[#0E64DF] bg-[#F3F8FF] ring-1 ring-[#0E64DF]/30"
                        : "border-[#D6D6D6] bg-white"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? "border-[#0E64DF]" : "border-[#ADADAD]"
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-[#0E64DF]" />}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#090A0A]">{o.title}</div>
                      <p className="text-[11px] text-[#737373] mt-0.5 m-0">{o.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      },
    },

    BpjsSegmented: {
      label: "DS: Segmented Control",
      fields: {
        item1: { type: "text", label: "Segmen 1" },
        item2: { type: "text", label: "Segmen 2" },
        item3: { type: "text", label: "Segmen 3" },
        active: {
          type: "radio",
          label: "Segmen Aktif",
          options: [
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3", value: "3" },
          ],
        },
      },
      defaultProps: {
        item1: "Harian",
        item2: "Bulanan",
        item3: "Tahunan",
        active: "2",
      },
      render: ({ item1, item2, item3, active }) => (
        <div className="inline-grid grid-cols-3 gap-1 p-1 rounded-[10px] bg-[#F4F4F4] border border-[#D6D6D6] w-full max-w-md">
          {[
            { id: "1", label: item1 },
            { id: "2", label: item2 },
            { id: "3", label: item3 },
          ].map((s) => (
            <div
              key={s.id}
              className={`py-1.5 px-3 rounded-[8px] text-center text-xs font-semibold ${
                active === s.id
                  ? "bg-white text-[#0E64DF] shadow-2xs"
                  : "text-[#737373]"
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>
      ),
    },

    BpjsPills: {
      label: "DS: Filter Pills",
      fields: {
        pill1: { type: "text", label: "Pill 1" },
        pill2: { type: "text", label: "Pill 2" },
        pill3: { type: "text", label: "Pill 3" },
        pill4: { type: "text", label: "Pill 4" },
        active: {
          type: "select",
          label: "Pill Aktif",
          options: [
            { label: "Pill 1", value: "1" },
            { label: "Pill 2", value: "2" },
            { label: "Pill 3", value: "3" },
            { label: "Pill 4", value: "4" },
          ],
        },
      },
      defaultProps: {
        pill1: "Semua",
        pill2: "Aktif",
        pill3: "Menunggak",
        pill4: "Verifikasi",
        active: "1",
      },
      render: ({ pill1, pill2, pill3, pill4, active }) => (
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "1", label: pill1 },
            { id: "2", label: pill2 },
            { id: "3", label: pill3 },
            { id: "4", label: pill4 },
          ].map((pl) => (
            <span
              key={pl.id}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                active === pl.id
                  ? "bg-[#0E64DF] text-white border-[#0E64DF]"
                  : "bg-white text-[#090A0A] border-[#D6D6D6]"
              }`}
            >
              {pl.label}
            </span>
          ))}
        </div>
      ),
    },

    BpjsSnackbar: {
      label: "DS: Snackbar Notifikasi",
      fields: {
        message: { type: "text", label: "Pesan Snackbar" },
        actionLabel: { type: "text", label: "Tombol Aksi" },
        variant: {
          type: "select",
          label: "Varian",
          options: [
            { label: "Info", value: "info" },
            { label: "Sukses", value: "success" },
            { label: "Peringatan", value: "warning" },
            { label: "Bahaya", value: "danger" },
          ],
        },
      },
      defaultProps: {
        message: "Perubahan data faskes berhasil disimpan ke server BPJS.",
        actionLabel: "Urungkan",
        variant: "success",
      },
      render: ({ message, actionLabel, variant }) => {
        const bg =
          variant === "success"
            ? "#009736"
            : variant === "warning"
              ? "#C88629"
              : variant === "danger"
                ? "#E60400"
                : "#090A0A";
        return (
          <div
            style={{ backgroundColor: bg }}
            className="w-full px-4 py-3 rounded-[10px] text-white shadow-md flex items-center justify-between gap-3 text-xs"
          >
            <span className="font-medium">{message}</span>
            {actionLabel && (
              <span className="px-2.5 py-1 rounded-md bg-white/15 font-bold shrink-0">
                {actionLabel}
              </span>
            )}
          </div>
        );
      },
    },

    BpjsBottomSheet: {
      label: "DS: Bottom Sheet",
      fields: {
        title: { type: "text", label: "Judul Bottom Sheet" },
        description: { type: "text", label: "Deskripsi" },
        bodyText: { type: "textarea", label: "Isi Konten" },
        primaryCta: { type: "text", label: "Tombol Utama" },
        secondaryCta: { type: "text", label: "Tombol Sekunder" },
      },
      defaultProps: {
        title: "Konfirmasi Perubahan Faskes",
        description: "Perubahan FKTP berlaku mulai tanggal 1 bulan berikutnya.",
        bodyText: "Pastikan fasilitas kesehatan tingkat pertama yang dipilih berada dekat dengan domisili Anda saat ini.",
        primaryCta: "Simpan Perubahan",
        secondaryCta: "Batal",
      },
      render: ({ title, description, bodyText, primaryCta, secondaryCta }) => (
        <div className="bg-white border border-[#D6D6D6] rounded-t-[16px] rounded-b-[12px] p-4 shadow-lg space-y-3 w-full">
          <div className="flex justify-center">
            <span className="w-12 h-1.5 rounded-full bg-[#D6D6D6]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#090A0A] m-0">{title}</h3>
            <p className="text-xs text-[#737373] mt-0.5 m-0">{description}</p>
          </div>
          <p className="text-xs text-[#3A3A3A] leading-relaxed m-0 bg-[#F4F4F4] p-3 rounded-lg">
            {bodyText}
          </p>
          <div className="space-y-2 pt-1">
            <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
              {primaryCta}
            </div>
            {secondaryCta && (
              <div className="w-full py-2 rounded-[10px] text-[#0E64DF] text-center text-xs font-semibold">
                {secondaryCta}
              </div>
            )}
          </div>
        </div>
      ),
    },

    BpjsDescriptionList: {
      label: "DS: Description List",
      fields: {
        title: { type: "text", label: "Judul Seksi Detail" },
        row1Label: { type: "text", label: "Baris 1 Label" },
        row1Value: { type: "text", label: "Baris 1 Nilai" },
        row2Label: { type: "text", label: "Baris 2 Label" },
        row2Value: { type: "text", label: "Baris 2 Nilai" },
        row3Label: { type: "text", label: "Baris 3 Label" },
        row3Value: { type: "text", label: "Baris 3 Nilai" },
        row4Label: { type: "text", label: "Baris 4 Label" },
        row4Value: { type: "text", label: "Baris 4 Nilai" },
      },
      defaultProps: {
        title: "Informasi Detail Kepesertaan JKN",
        row1Label: "Nomor Kartu JKN",
        row1Value: "0001234567890",
        row2Label: "Segmen Peserta",
        row2Value: "Pekerja Penerima Upah (PPU)",
        row3Label: "FKTP Terdaftar",
        row3Value: "Klinik Pratama Harapan Sehat — Cirebon",
        row4Label: "Status Kepesertaan",
        row4Value: "Aktif • Kelas I",
      },
      render: ({
        title,
        row1Label,
        row1Value,
        row2Label,
        row2Value,
        row3Label,
        row3Value,
        row4Label,
        row4Value,
      }) => (
        <section className="bg-white border border-[#D6D6D6] rounded-[12px] p-4 space-y-2.5 w-full">
          <h3 className="text-sm font-bold text-[#090A0A] m-0 pb-2 border-b border-[#F4F4F4]">
            {title}
          </h3>
          <dl className="divide-y divide-[#F4F4F4] m-0">
            {[
              [row1Label, row1Value],
              [row2Label, row2Value],
              [row3Label, row3Value],
              [row4Label, row4Value],
            ]
              .filter(([l]) => Boolean(l))
              .map(([l, v], idx) => (
                <div
                  key={idx}
                  className="py-2 grid grid-cols-1 sm:grid-cols-3 gap-1 text-xs"
                >
                  <dt className="text-[#737373] font-medium">{l}</dt>
                  <dd className="sm:col-span-2 text-[#090A0A] font-semibold m-0">{v}</dd>
                </div>
              ))}
          </dl>
        </section>
      ),
    },

    BpjsLozenge: {
      label: "Enterprise: Status Lozenge",
      fields: {
        label: { type: "text", label: "Teks Status" },
        tone: {
          type: "select",
          label: "Nada Semantik",
          options: [
            { label: "Hijau — Disetujui / Aktif", value: "success" },
            { label: "Merah — Melewati Jadwal / NC", value: "danger" },
            { label: "Biru — Verifikasi Asesor", value: "inprogress" },
            { label: "Oranye — Dikerjakan Auditi", value: "warning" },
            { label: "Netral — Draft / Arsip", value: "neutral" },
          ],
        },
        appearance: {
          type: "radio",
          label: "Gaya Tampilan",
          options: [
            { label: "Subtle (Lembut)", value: "subtle" },
            { label: "Bold (Tegas)", value: "bold" },
          ],
        },
      },
      defaultProps: {
        label: "DISETUJUI (APPROVED)",
        tone: "success",
        appearance: "subtle",
      },
      render: ({ label, tone, appearance }) => {
        const isBold = appearance === "bold";
        const styles: Record<string, string> = isBold
          ? {
              success: "bg-[#00803f] text-white border-[#00803f]",
              danger: "bg-[#be123c] text-white border-[#be123c]",
              inprogress: "bg-[#0E64DF] text-white border-[#0E64DF]",
              warning: "bg-[#b45309] text-white border-[#b45309]",
              neutral: "bg-slate-700 text-white border-slate-700",
            }
          : {
              success: "bg-emerald-50 text-[#00803f] border-emerald-300",
              danger: "bg-rose-50 text-rose-800 border-rose-300",
              inprogress: "bg-blue-50 text-[#0E64DF] border-blue-300",
              warning: "bg-amber-50 text-amber-900 border-amber-300",
              neutral: "bg-slate-100 text-slate-700 border-slate-300",
            };
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md border text-[11px] font-extrabold uppercase tracking-wide leading-none ${
              styles[tone] || styles.success
            }`}
          >
            {label}
          </span>
        );
      },
    },

    BpjsInlineEdit: {
      label: "Enterprise: Inline Edit Field",
      fields: {
        label: { type: "text", label: "Label Atribut" },
        value: { type: "text", label: "Nilai Saat Ini" },
        helperText: { type: "text", label: "Keterangan Singkat" },
        isEditing: {
          type: "radio",
          label: "Mode Tampilan",
          options: [
            { label: "Baca (Klik untuk Edit)", value: false },
            { label: "Sedang Diedit (Simpan/Batal)", value: true },
          ],
        },
      },
      defaultProps: {
        label: "Penanggung Jawab Tindak Lanjut (Auditi)",
        value: "dr. Hendra Wijaya — Kepala Bidang PMR KC Cirebon",
        helperText: "Klik nilai untuk mengedit langsung tanpa membuka halaman form terpisah.",
        isEditing: false,
      },
      render: ({ label, value, helperText, isEditing }) => (
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 w-full space-y-1.5">
          <div className="text-[11px] font-bold text-slate-500">{label}</div>
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                readOnly
                value={value}
                className="w-full px-3 py-2 rounded-lg border-2 border-[#0E64DF] bg-white text-xs font-semibold text-slate-900 outline-none"
              />
              <div className="flex items-center justify-end gap-1.5">
                <span className="px-2.5 py-1 rounded-lg bg-[#0E64DF] text-white text-[11px] font-bold">
                  ✓ Simpan
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-300 text-slate-700 text-[11px] font-bold">
                  ✕ Batal
                </span>
              </div>
            </div>
          ) : (
            <div className="px-2.5 py-1.5 -mx-2.5 rounded-lg hover:bg-slate-100 border border-transparent hover:border-slate-200 flex items-center justify-between gap-2 transition">
              <span className="text-xs font-bold text-slate-900">{value}</span>
              <span className="text-[10px] font-bold text-[#0E64DF] px-2 py-0.5 rounded bg-blue-50 border border-blue-200 shrink-0">
                Edit Inline
              </span>
            </div>
          )}
          {helperText && <p className="text-[11px] text-slate-500 m-0">{helperText}</p>}
        </div>
      ),
    },

    BpjsStack: {
      label: "Primitive: Stack / Inline (Grid 8px)",
      fields: {
        direction: {
          type: "radio",
          label: "Arah Susunan",
          options: [
            { label: "Stack (Vertikal)", value: "vertical" },
            { label: "Inline (Horizontal)", value: "horizontal" },
          ],
        },
        gapToken: {
          type: "select",
          label: "Token Spasi (8px Grid)",
          options: [
            { label: "8px (space.100)", value: "8px (space.100)" },
            { label: "16px (space.200)", value: "16px (space.200)" },
            { label: "24px (space.300)", value: "24px (space.300)" },
            { label: "32px (space.400)", value: "32px (space.400)" },
          ],
        },
        item1: { type: "text", label: "Slot 1" },
        item2: { type: "text", label: "Slot 2" },
        item3: { type: "text", label: "Slot 3" },
      },
      defaultProps: {
        direction: "horizontal",
        gapToken: "16px (space.200)",
        item1: "Kartu Informasi Peserta",
        item2: "Riwayat Pelayanan Faskes",
        item3: "Status Iuran Aktif",
      },
      render: ({ direction, gapToken, item1, item2, item3 }) => {
        const px = gapToken.startsWith("32")
          ? 32
          : gapToken.startsWith("24")
          ? 24
          : gapToken.startsWith("8")
          ? 8
          : 16;
        return (
          <div className="bg-white border border-dashed border-[#93C5FD] rounded-xl p-4 w-full space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#0E64DF]">
              <span>{direction === "horizontal" ? "Inline Primitive" : "Stack Primitive"}</span>
              <span className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                gap: {gapToken}
              </span>
            </div>
            <div
              className="flex flex-wrap"
              style={{
                flexDirection: direction === "horizontal" ? "row" : "column",
                gap: `${px}px`,
              }}
            >
              {[item1, item2, item3].filter(Boolean).map((txt, idx) => (
                <div
                  key={idx}
                  className="flex-1 min-w-[140px] px-3.5 py-3 rounded-lg bg-[#F3F8FF] border border-[#CFE0F9] text-xs font-bold text-[#003366]"
                >
                  {txt}
                </div>
              ))}
            </div>
          </div>
        );
      },
    },
  },
};
