"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Bell,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Coins,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  FileEdit,
  Fingerprint,
  Flame,
  Footprints,
  Heart,
  HelpCircle,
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
  Type,
  User,
  UserPlus,
  Video,
  X,
} from "lucide-react";
import type {
  MjknContrastMode,
  MjknHomeBannerType,
  MjknScenarioId,
  MobPersona,
} from "./mob-persona-data";
import { MJKN_SCENARIOS } from "./mob-persona-data";

export type MjknRouteScreen =
  | "splash"
  | "scenario-select"
  | "onboarding"
  | "welcome"
  | "login"
  | "home"
  | "referral"
  | "create-queue"
  | "queue-loading"
  | "ticket"
  | "invoice";

export type MjknBottomTab = "home" | "services" | "notifications" | "profile";

export interface MjknServiceItem {
  id: string;
  name: string;
  badgeLabel?: string;
  icon: typeof Ticket;
  targetScreen?: MjknRouteScreen;
}

export const MJKN_ALL_SERVICES: MjknServiceItem[] = [
  { id: "antrean", name: "Antrean Faskes", icon: Ticket, targetScreen: "ticket" },
  { id: "riwayat", name: "Info Riwayat Pelayanan", icon: History },
  { id: "iuran", name: "Info Iuran", badgeLabel: "Baru", icon: Receipt, targetScreen: "invoice" },
  { id: "ubah-data", name: "Ubah Data", icon: FileEdit },
  { id: "tambah-peserta", name: "Tambah Peserta", badgeLabel: "Baru", icon: UserPlus },
  { id: "info-peserta", name: "Info Peserta", icon: ClipboardCheck },
  { id: "cari-faskes", name: "Cari Faskes", icon: Building2 },
  { id: "telehealth", name: "Telehealth", icon: Video },
];

const ONBOARDING_SLIDES = [
  {
    title: "Layanan Kesehatan dalam Genggaman",
    body: "Mulai dari konsultasi dokter (telehealth) hingga cari faskes terdekat, semua ada dalam satu aplikasi.",
    icon: MapPin,
  },
  {
    title: "Informasi Layanan Lebih Mudah Ditemukan",
    body: "Temukan informasi dan aktivitas penting di Beranda, dan sesuaikan menu pilihan Anda dengan mudah.",
    icon: LayoutGrid,
  },
  {
    title: "Sesuaikan Tampilan Agar Lebih Nyaman",
    body: "Anda dapat mengatur ukuran tulisan sesuai ukuran yang nyaman untuk Anda.",
    icon: Type,
  },
  {
    title: "Pantau Kesehatan Anda Setiap Hari",
    body: "Catat aktivitas harian, cek kondisi tubuh, dan hubungi dokter spesialis kapan saja secara online.",
    icon: Activity,
  },
];

const CAPTCHA_POOL = ["5C2QJ", "8K4MN", "3B9PX", "7H2VR", "9D6WT"];

export interface MjknPersonalisasiScreenProps {
  currentPersona: MobPersona;
  scenarioId: MjknScenarioId;
  onScenarioChange?: (id: MjknScenarioId) => void;
  largeFont?: boolean;
  onLargeFontChange?: (value: boolean) => void;
  contrastMode?: MjknContrastMode;
  onContrastModeChange?: (mode: MjknContrastMode) => void;
  routeOverride?: MjknRouteScreen;
  onRouteChange?: (route: MjknRouteScreen) => void;
  selectedServices?: string[];
  onSelectedServicesChange?: (ids: string[]) => void;
}

interface Palette {
  bg: string;
  surface: string;
  surfaceSubtle: string;
  headerGradient: string;
  textHigh: string;
  textMedium: string;
  textLow: string;
  brand: string;
  brandSoft: string;
  green: string;
  greenSoft: string;
  danger: string;
  dangerSoft: string;
  warning: string;
  border: string;
  borderStrong: string;
  quickGradient: string;
  navBg: string;
  pillNeutralBg: string;
  pillNeutralFg: string;
  snackbarBg: string;
  isDark: boolean;
}

function getPalette(mode: MjknContrastMode): Palette {
  if (mode === "dark") {
    return {
      bg: "#0B1120",
      surface: "#111827",
      surfaceSubtle: "#1E293B",
      headerGradient: "linear-gradient(180deg, #0F2342 0%, #0B1120 42%)",
      textHigh: "#F8FAFC",
      textMedium: "#CBD5E1",
      textLow: "#94A3B8",
      brand: "#60A5FA",
      brandSoft: "#172554",
      green: "#34D399",
      greenSoft: "#064E3B",
      danger: "#F87171",
      dangerSoft: "#450A0A",
      warning: "#FBBF24",
      border: "#334155",
      borderStrong: "#475569",
      quickGradient: "linear-gradient(90deg, #1D4ED8 0%, #047857 100%)",
      navBg: "#0F172A",
      pillNeutralBg: "#1E293B",
      pillNeutralFg: "#F8FAFC",
      snackbarBg: "#047857",
      isDark: true,
    };
  }

  if (mode === "high-contrast") {
    return {
      bg: "#FFFFFF",
      surface: "#FFFFFF",
      surfaceSubtle: "#F1F5F9",
      headerGradient: "linear-gradient(180deg, #E6F0FF 0%, #FFFFFF 38%)",
      textHigh: "#000000",
      textMedium: "#1E293B",
      textLow: "#334155",
      brand: "#073270", // Blue-800: contrast > 12:1 on white (WCAG AAA)
      brandSoft: "#DCEAFF",
      green: "#006423", // Contrast > 7.5:1 on white (WCAG AAA)
      greenSoft: "#D6F5E1",
      danger: "#B91C1C",
      dangerSoft: "#FEE2E2",
      warning: "#B45309",
      border: "#0F172A",
      borderStrong: "#000000",
      quickGradient: "linear-gradient(90deg, #094395 0%, #00792B 100%)",
      navBg: "#FFFFFF",
      pillNeutralBg: "#E2E8F0",
      pillNeutralFg: "#000000",
      snackbarBg: "#006423",
      isDark: false,
    };
  }

  // Default: BPJS Design System 1.1 (exact tokens from mjkn_personalisasi/app_colors.dart)
  return {
    bg: "#FFFFFF",
    surface: "#FFFFFF",
    surfaceSubtle: "#F4F4F4",
    headerGradient: "linear-gradient(180deg, #F2F9FF 0%, #FFFFFF 45%)",
    textHigh: "#090A0A",
    textMedium: "#737373",
    textLow: "#737373",
    brand: "#0E64DF",
    brandSoft: "#F3F8FF",
    green: "#009736",
    greenSoft: "#EAF7EF",
    danger: "#E60400",
    dangerSoft: "#FDEDED",
    warning: "#F0A131",
    border: "#D6D6D6",
    borderStrong: "#ADADAD",
    quickGradient: "linear-gradient(90deg, #367EE4 0%, #2BC161 100%)",
    navBg: "#FFFFFF",
    pillNeutralBg: "#F4F4F4",
    pillNeutralFg: "#090A0A",
    snackbarBg: "#009736",
    isDark: false,
  };
}

export function MjknPersonalisasiScreen({
  currentPersona,
  scenarioId,
  onScenarioChange,
  largeFont = false,
  onLargeFontChange,
  contrastMode = "light",
  onContrastModeChange,
  routeOverride,
  onRouteChange,
  selectedServices,
  onSelectedServicesChange,
}: MjknPersonalisasiScreenProps) {
  const palette = getPalette(contrastMode);
  const scenarioMeta = useMemo(
    () => MJKN_SCENARIOS.find((s) => s.id === scenarioId) ?? MJKN_SCENARIOS[2],
    [scenarioId]
  );

  // Navigation & screen state
  const [route, setRoute] = useState<MjknRouteScreen>(routeOverride ?? scenarioMeta.startScreen);
  const [bottomTab, setBottomTab] = useState<MjknBottomTab>("home");

  // Onboarding & Auth state
  const [onboardingIndex, setOnboardingIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [captchaIdx, setCaptchaIdx] = useState(0);
  const [captchaInput, setCaptchaInput] = useState(CAPTCHA_POOL[0]);

  // Queue creation & ticket state
  const [queueStep, setQueueStep] = useState<1 | 2>(1);
  const [checkedIn, setCheckedIn] = useState(false);
  const [activeQueueNumber, setActiveQueueNumber] = useState(currentPersona.sim.queueNumber);
  const [selectedFamilyQueueIdx, setSelectedFamilyQueueIdx] = useState(0);

  // Invoice paid state
  const [paidInvoiceNames, setPaidInvoiceNames] = useState<string[]>([]);

  // Home personalization state (min 3, max 6)
  const [localServiceIds, setLocalServiceIds] = useState<string[]>(
    selectedServices ?? MJKN_ALL_SERVICES.slice(0, 6).map((s) => s.id)
  );
  const activeServiceIds = selectedServices ?? localServiceIds;
  const [searchQuery, setSearchQuery] = useState("");

  // Bottom sheets & snackbar
  const [activeSheet, setActiveSheet] = useState<
    null | "menu-settings" | "select-queue" | "visit-reminder" | "kis-card" | "help"
  >(null);
  const [draftServiceIds, setDraftServiceIds] = useState<string[]>(activeServiceIds);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  // Sync external routeOverride changes (fixes the sync bug from old MedicalAppScreen!)
  useEffect(() => {
    if (routeOverride) {
      setRoute(routeOverride);
      if (routeOverride === "home") {
        setBottomTab("home");
      }
      if (routeOverride === "onboarding") {
        setOnboardingIndex(0);
      }
      if (routeOverride === "create-queue") {
        setQueueStep(1);
      }
    }
  }, [routeOverride]);

  // Sync when scenarioId changes
  useEffect(() => {
    setRoute(scenarioMeta.startScreen);
    setBottomTab("home");
    setOnboardingIndex(0);
    setQueueStep(1);
    setCheckedIn(false);
    setActiveSheet(scenarioMeta.openMenuSheetOnHome ? "menu-settings" : null);
    if (scenarioMeta.openMenuSheetOnHome) {
      setDraftServiceIds(activeServiceIds);
    }
    onRouteChange?.(scenarioMeta.startScreen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenarioId]);

  // Sync persona queue defaults when persona changes
  useEffect(() => {
    setActiveQueueNumber(currentPersona.sim.queueNumber);
    setSelectedFamilyQueueIdx(0);
    setCheckedIn(false);
    setPaidInvoiceNames([]);
  }, [currentPersona.id, currentPersona.sim.queueNumber]);

  // QueueLoadingScreen auto-transition (1.5s)
  useEffect(() => {
    if (route !== "queue-loading") return;
    const timer = setTimeout(() => {
      navigateTo("ticket");
    }, 1500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  const showSnackbar = (msg: string) => {
    setSnackbar(msg);
    setTimeout(() => {
      setSnackbar((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const navigateTo = (next: MjknRouteScreen) => {
    setRoute(next);
    onRouteChange?.(next);
  };

  const openMenuSettings = () => {
    setDraftServiceIds(activeServiceIds);
    setActiveSheet("menu-settings");
  };

  const saveMenuSettings = () => {
    if (draftServiceIds.length < 3) return;
    if (onSelectedServicesChange) {
      onSelectedServicesChange(draftServiceIds);
    } else {
      setLocalServiceIds(draftServiceIds);
    }
    setActiveSheet(null);
    showSnackbar("Menu pilihan Anda berhasil disimpan");
  };

  const toggleDraftService = (id: string) => {
    setDraftServiceIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 6) return prev;
      return [...prev, id];
    });
  };

  const copyText = (label: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    showSnackbar(`${label} berhasil disalin`);
  };

  // Typography helper — genuinely scales every text element when largeFont is ON!
  const fs = (px: number) => `${Math.round(px * (largeFont ? 1.22 : 1))}px`;
  const lh = (px: number) => `${Math.round(px * (largeFont ? 1.24 : 1))}px`;

  // Contextual banner matching mjkn_personalisasi/home_screen.dart
  const bannerConfig = useMemo(() => {
    const type: MjknHomeBannerType = scenarioMeta.bannerType;
    switch (type) {
      case "rujukanAktif":
        return {
          message: "Anda memiliki rujukan aktif",
          action: "Buat antrean sekarang",
          icon: Info,
          iconColor: palette.brand,
          onTap: () => navigateTo("referral"),
        };
      case "antreanAktif":
        return {
          message: "Anda memiliki antrean aktif",
          action: "Lihat antrean",
          icon: Info,
          iconColor: palette.brand,
          onTap: () => setActiveSheet("select-queue"),
        };
      case "tunggakanIuran":
        return {
          message: "Anda memiliki tunggakan iuran",
          action: "Bayar sekarang",
          icon: AlertTriangle,
          iconColor: palette.warning,
          onTap: () => navigateTo("invoice"),
        };
      case "jadwalKunjungan":
        return {
          message: "Jadwal kunjungan Anda segera tiba",
          action: "Lihat jadwal",
          icon: Calendar,
          iconColor: palette.brand,
          onTap: () => setActiveSheet("visit-reminder"),
        };
      default:
        return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenarioMeta.bannerType, palette.brand, palette.warning]);

  // Services displayed in QuickAccessService (with live search filter!)
  const displayedServices = useMemo(() => {
    const selected = activeServiceIds
      .map((id) => MJKN_ALL_SERVICES.find((s) => s.id === id))
      .filter((s): s is MjknServiceItem => Boolean(s));
    if (!searchQuery.trim()) return selected;
    const q = searchQuery.toLowerCase();
    return MJKN_ALL_SERVICES.filter((s) => s.name.toLowerCase().includes(q));
  }, [activeServiceIds, searchQuery]);

  const handleServiceTap = (srv: MjknServiceItem) => {
    if (srv.targetScreen) {
      navigateTo(srv.targetScreen);
    } else {
      showSnackbar(`Membuka layanan ${srv.name}`);
    }
  };

  // ===========================================================================
  // RENDER SUB-SCREENS (FAITHFUL TO mjkn_personalisasi)
  // ===========================================================================
  return (
    <div
      className="w-full h-full flex flex-col relative select-none overflow-hidden"
      style={{
        backgroundColor: palette.bg,
        color: palette.textHigh,
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* ---------------- SCREEN: SPLASH (Versi 2.0) ---------------- */}
      {route === "splash" && (
        <div
          className="flex-1 flex flex-col items-center justify-between py-10 px-6"
          style={{ backgroundColor: palette.bg }}
        >
          <div />
          <div className="flex flex-col items-center gap-3">
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: palette.brandSoft }}
            >
              <img
                src="/BPJS_Kesehatan.svg"
                alt="Logo Mobile JKN"
                className="w-14 h-14 object-contain"
              />
            </div>
            <span style={{ fontSize: fs(16), fontWeight: 700, color: palette.brand }}>
              Mobile JKN
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigateTo("scenario-select")}
            className="px-3.5 py-1 rounded-full cursor-pointer transition"
            style={{
              backgroundColor: palette.surfaceSubtle,
              color: palette.textMedium,
              fontSize: fs(12),
            }}
          >
            Versi 2.0 • Lanjut →
          </button>
        </div>
      )}

      {/* ---------------- SCREEN: SCENARIO SELECTION (Pilih salah satu: 1–6) ---------------- */}
      {route === "scenario-select" && (
        <div
          className="flex-1 overflow-y-auto px-5 py-6 flex flex-col items-center justify-center"
          style={{ background: palette.headerGradient }}
        >
          <h3
            className="font-semibold mb-4 text-center"
            style={{ fontSize: fs(16), lineHeight: lh(24), color: palette.textHigh }}
          >
            Pilih salah satu:
          </h3>
          <div className="w-full max-w-[250px] space-y-2">
            {MJKN_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  onScenarioChange?.(sc.id);
                  navigateTo(sc.startScreen);
                  if (sc.openMenuSheetOnHome) openMenuSettings();
                }}
                className="w-full py-2.5 px-3.5 rounded-[10px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition hover:opacity-95"
                style={{
                  backgroundColor: palette.brand,
                  color: "#FFFFFF",
                  fontSize: fs(14),
                }}
              >
                <span>{sc.shortLabel}</span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- SCREEN: ONBOARDING (4 Slides - Skenario 1) ---------------- */}
      {route === "onboarding" && (
        <div
          className="flex-1 flex flex-col px-4 py-4 overflow-y-auto"
          style={{ background: palette.headerGradient }}
        >
          {/* Progress indicator + Lewati */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {ONBOARDING_SLIDES.map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded-full transition-all"
                  style={{
                    width: i === onboardingIndex ? 16 : 6,
                    backgroundColor: i === onboardingIndex ? palette.brand : palette.border,
                  }}
                />
              ))}
            </div>
            {onboardingIndex < ONBOARDING_SLIDES.length - 1 && (
              <button
                type="button"
                onClick={() => navigateTo("welcome")}
                className="font-semibold cursor-pointer"
                style={{ color: palette.brand, fontSize: fs(13) }}
              >
                Lewati
              </button>
            )}
          </div>

          {/* Slide Content */}
          {(() => {
            const slide = ONBOARDING_SLIDES[onboardingIndex];
            const SlideIcon = slide.icon;
            const isLast = onboardingIndex === ONBOARDING_SLIDES.length - 1;
            return (
              <div className="flex-1 flex flex-col justify-between pt-7">
                <div className="space-y-2">
                  <h3
                    className="font-bold tracking-tight"
                    style={{
                      fontSize: fs(21),
                      lineHeight: lh(28),
                      color: palette.green,
                    }}
                  >
                    {slide.title}
                  </h3>
                  <p style={{ fontSize: fs(13), lineHeight: lh(19), color: palette.textHigh }}>
                    {slide.body}
                  </p>
                </div>

                {/* Illustration Placeholder + Interactive Font Preview on Slide 3 */}
                <div className="my-5 flex flex-col items-center gap-3">
                  <div
                    className="w-36 h-36 rounded-2xl flex items-center justify-center border"
                    style={{
                      backgroundColor: palette.brandSoft,
                      borderColor: palette.border,
                    }}
                  >
                    <SlideIcon size={64} style={{ color: palette.brand }} />
                  </div>

                  {onboardingIndex === 2 && onLargeFontChange && (
                    <button
                      type="button"
                      onClick={() => onLargeFontChange(!largeFont)}
                      className="px-3 py-1.5 rounded-full border font-semibold cursor-pointer transition"
                      style={{
                        backgroundColor: largeFont ? palette.brand : palette.surface,
                        color: largeFont ? "#FFFFFF" : palette.brand,
                        borderColor: palette.brand,
                        fontSize: fs(12),
                      }}
                    >
                      {largeFont ? "Ukuran Tulisan: Besar (+130%)" : "Coba Perbesar Tulisan (+130%)"}
                    </button>
                  )}
                </div>

                {/* Actions */}
                <div className="space-y-2 pb-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (isLast) {
                        navigateTo("welcome");
                      } else {
                        setOnboardingIndex((i) => i + 1);
                      }
                    }}
                    className="w-full min-h-[42px] py-2.5 px-3.5 rounded-[10px] font-semibold text-white cursor-pointer transition hover:opacity-95"
                    style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
                  >
                    {isLast ? "Masuk akun" : "Selanjutnya"}
                  </button>

                  {isLast ? (
                    <p
                      className="text-center pt-1"
                      style={{ fontSize: fs(12), color: palette.textMedium }}
                    >
                      Belum punya akun?{" "}
                      <button
                        type="button"
                        onClick={() => showSnackbar("Membuka alur pendaftaran peserta baru JKN")}
                        className="font-semibold cursor-pointer"
                        style={{ color: palette.brand }}
                      >
                        Daftar sekarang
                      </button>
                    </p>
                  ) : onboardingIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => setOnboardingIndex((i) => Math.max(0, i - 1))}
                      className="w-full py-1.5 font-semibold cursor-pointer"
                      style={{ color: palette.brand, fontSize: fs(13) }}
                    >
                      Sebelumnya
                    </button>
                  ) : (
                    <div className="h-7" />
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ---------------- SCREEN: WELCOME ("Selamat Datang Kembali") ---------------- */}
      {route === "welcome" && (
        <div
          className="flex-1 flex flex-col justify-between px-4 py-4 overflow-y-auto"
          style={{ background: palette.headerGradient }}
        >
          <button
            type="button"
            onClick={() => navigateTo("onboarding")}
            className="w-9 h-9 rounded-lg flex items-center justify-start cursor-pointer"
            style={{ color: palette.textHigh }}
            aria-label="Kembali"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex justify-center my-4">
            <div
              className="w-36 h-36 rounded-2xl flex items-center justify-center border"
              style={{ backgroundColor: palette.brandSoft, borderColor: palette.border }}
            >
              <Fingerprint size={68} style={{ color: palette.brand }} />
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h3
                className="font-bold"
                style={{ fontSize: fs(21), lineHeight: lh(28), color: palette.textHigh }}
              >
                Selamat Datang Kembali
              </h3>
              <p className="mt-1" style={{ fontSize: fs(13), color: palette.textMedium }}>
                Silakan pilih metode masuk untuk mulai mengakses layanan Mobile JKN Anda.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigateTo("login")}
              className="w-full min-h-[42px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
              style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
            >
              Masuk dengan akun
            </button>

            <div className="flex items-center gap-2">
              <div className="flex-1 h-px" style={{ backgroundColor: palette.border }} />
              <span style={{ fontSize: fs(11), color: palette.textLow }}>atau</span>
              <div className="flex-1 h-px" style={{ backgroundColor: palette.border }} />
            </div>

            <button
              type="button"
              onClick={() => {
                showSnackbar("Verifikasi biometrik berhasil");
                navigateTo("home");
              }}
              className="w-full min-h-[42px] py-2.5 rounded-[10px] font-semibold border flex items-center justify-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.borderStrong,
                color: palette.textHigh,
                fontSize: fs(14),
              }}
            >
              <Fingerprint size={17} />
              <span>Masuk dengan biometrik</span>
            </button>

            <p className="text-center pt-1" style={{ fontSize: fs(12), color: palette.textMedium }}>
              Belum punya akun?{" "}
              <button
                type="button"
                onClick={() => showSnackbar("Membuka alur pendaftaran akun JKN")}
                className="font-semibold cursor-pointer"
                style={{ color: palette.brand }}
              >
                Daftar sekarang
              </button>
            </p>
          </div>
        </div>
      )}

      {/* ---------------- SCREEN: LOGIN ("Masuk Akun") ---------------- */}
      {route === "login" && (
        <div
          className="flex-1 flex flex-col justify-between px-4 py-3 overflow-y-auto"
          style={{ backgroundColor: palette.bg }}
        >
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => navigateTo("welcome")}
              className="w-9 h-9 rounded-lg flex items-center justify-start cursor-pointer"
              style={{ color: palette.textHigh }}
              aria-label="Kembali"
            >
              <ArrowLeft size={20} />
            </button>

            <div className="flex items-center justify-between gap-3">
              <div>
                <h3
                  className="font-bold"
                  style={{ fontSize: fs(21), lineHeight: lh(28), color: palette.textHigh }}
                >
                  Masuk Akun
                </h3>
                <p style={{ fontSize: fs(13), color: palette.textMedium }}>
                  Silakan masuk untuk mengakses layanan JKN Anda.
                </p>
              </div>
              <div
                className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center font-bold border"
                style={{
                  backgroundColor: palette.surfaceSubtle,
                  borderColor: palette.border,
                  color: palette.textHigh,
                  fontSize: fs(14),
                }}
              >
                {currentPersona.initials}
              </div>
            </div>

            {/* NIK / No. JKN */}
            <div className="space-y-1">
              <label style={{ fontSize: fs(12), color: palette.textHigh, fontWeight: 500 }}>
                NIK / No. JKN
              </label>
              <input
                type="text"
                defaultValue={currentPersona.sim.nik}
                key={`nik-${currentPersona.id}`}
                className="w-full px-3 py-2.5 rounded-[10px] border outline-none"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  color: palette.textHigh,
                  fontSize: fs(13),
                }}
              />
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label style={{ fontSize: fs(12), color: palette.textHigh, fontWeight: 500 }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  defaultValue="password123"
                  className="w-full px-3 py-2.5 pr-10 rounded-[10px] border outline-none"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    color: palette.textHigh,
                    fontSize: fs(13),
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 cursor-pointer"
                  style={{ color: palette.textMedium }}
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Ingat saya & Lupa password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0E64DF]"
                />
                <span style={{ fontSize: fs(12), color: palette.textMedium }}>Ingat saya</span>
              </label>
              <button
                type="button"
                onClick={() => showSnackbar("Tautan atur ulang kata sandi dikirim ke nomor terdaftar")}
                className="font-semibold cursor-pointer"
                style={{ fontSize: fs(12), color: palette.brand }}
              >
                Lupa password?
              </button>
            </div>

            {/* Captcha */}
            <div className="flex items-end gap-2">
              <div className="flex-1 space-y-1">
                <label style={{ fontSize: fs(12), color: palette.textHigh, fontWeight: 500 }}>
                  Captcha
                </label>
                <input
                  type="text"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-[10px] border outline-none"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    color: palette.textHigh,
                    fontSize: fs(13),
                  }}
                />
              </div>
              <div
                className="h-[40px] px-3 rounded-[10px] flex items-center justify-center font-semibold tracking-widest line-through shrink-0"
                style={{
                  backgroundColor: palette.surfaceSubtle,
                  color: palette.textHigh,
                  fontSize: fs(13),
                }}
              >
                {CAPTCHA_POOL[captchaIdx]}
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = (captchaIdx + 1) % CAPTCHA_POOL.length;
                  setCaptchaIdx(next);
                  setCaptchaInput(CAPTCHA_POOL[next]);
                }}
                className="h-[40px] w-9 flex items-center justify-center rounded-[10px] cursor-pointer"
                style={{ color: palette.brand }}
                aria-label="Muat ulang captcha"
              >
                <RefreshCw size={17} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="w-full min-h-[42px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer mt-1"
              style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
            >
              Masuk
            </button>
          </div>

          <p
            className="text-center pt-3 leading-snug"
            style={{ fontSize: fs(11), color: palette.textLow }}
          >
            Dengan masuk ke akun, Anda telah menyetujui semua{" "}
            <span className="font-semibold" style={{ color: palette.brand }}>
              Syarat Ketentuan dan Kebijakan kami
            </span>
          </p>
        </div>
      )}

      {/* ---------------- SCREEN: HOME (Main + Bottom Tabs) ---------------- */}
      {route === "home" && (
        <>
          <div
            className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
            style={{ background: palette.headerGradient }}
          >
            {/* TAB: BERANDA */}
            {bottomTab === "home" && (
              <>
                {/* HomeHeader */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src="/BPJS_Kesehatan.svg"
                        alt="Logo Mobile JKN"
                        className="w-5 h-5 object-contain"
                      />
                      <span
                        className="font-semibold"
                        style={{ fontSize: fs(16), lineHeight: lh(24), color: palette.textHigh }}
                      >
                        Beranda
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSheet("help")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold cursor-pointer transition"
                      style={{
                        backgroundColor: palette.pillNeutralBg,
                        color: palette.pillNeutralFg,
                        fontSize: fs(12),
                      }}
                    >
                      <span>Bantuan</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* Greeting + Points */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative shrink-0">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center font-bold border"
                          style={{
                            backgroundColor: palette.surfaceSubtle,
                            borderColor: palette.border,
                            color: palette.textHigh,
                            fontSize: fs(13),
                          }}
                        >
                          {currentPersona.initials}
                        </div>
                        <span
                          className="absolute -right-0.5 -bottom-0.5 rounded-full p-0.5"
                          style={{ backgroundColor: palette.bg }}
                        >
                          <BadgeCheck size={13} style={{ color: palette.brand }} />
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div style={{ fontSize: fs(11), color: palette.textMedium }}>
                          Selamat pagi
                        </div>
                        <div
                          className="font-semibold truncate"
                          style={{ fontSize: fs(14), color: palette.textHigh }}
                        >
                          {currentPersona.sim.shortName}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="text-right">
                        <div style={{ fontSize: fs(11), color: palette.textMedium }}>
                          Poin Anda
                        </div>
                        <div
                          className="font-semibold"
                          style={{ fontSize: fs(13), color: palette.textHigh }}
                        >
                          {currentPersona.sim.points} poin
                        </div>
                      </div>
                      <Coins size={20} style={{ color: palette.warning }} />
                    </div>
                  </div>
                </div>

                {/* AppSearchBar */}
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Apa yang Anda butuhkan?"
                    className="w-full h-[40px] pl-3 pr-9 rounded-[10px] border outline-none"
                    style={{
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                      color: palette.textHigh,
                      fontSize: fs(13),
                    }}
                  />
                  <Search
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: palette.textMedium }}
                  />
                </div>

                {/* InfoPadCard (Contextual Banner per Scenario) */}
                {bannerConfig && (
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      onClick={bannerConfig.onTap}
                      className="w-full text-left p-3 rounded-[12px] border flex items-center gap-2.5 cursor-pointer transition hover:opacity-95"
                      style={{
                        backgroundColor: palette.surface,
                        borderColor: palette.borderStrong,
                      }}
                    >
                      <bannerConfig.icon
                        size={18}
                        className="shrink-0"
                        style={{ color: bannerConfig.iconColor }}
                      />
                      <div className="flex-1 min-w-0">
                        <div
                          className="truncate"
                          style={{ fontSize: fs(12), color: palette.textHigh }}
                        >
                          {bannerConfig.message}
                        </div>
                        <div
                          className="font-semibold"
                          style={{ fontSize: fs(13), color: palette.brand }}
                        >
                          {bannerConfig.action}
                        </div>
                      </div>
                      <ChevronRight size={18} style={{ color: palette.textHigh }} />
                    </button>

                    {/* PaginationDots */}
                    <div className="flex items-center justify-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: palette.brand }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: palette.border }}
                      />
                    </div>
                  </div>
                )}

                {/* QuickAccessService ("Menu Pilihan Anda" gradient card + Aktivitas Anda) */}
                <div
                  className="p-[2px] rounded-[16px]"
                  style={{ background: palette.quickGradient }}
                >
                  {/* Card Gradient Header */}
                  <div className="flex items-center justify-between px-3 py-2">
                    <span
                      className="font-semibold text-white"
                      style={{ fontSize: fs(13) }}
                    >
                      Menu Pilihan Anda
                    </span>
                    <button
                      type="button"
                      onClick={openMenuSettings}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white font-semibold cursor-pointer transition hover:opacity-95"
                      style={{ color: palette.isDark ? "#0E64DF" : palette.brand, fontSize: fs(12) }}
                    >
                      <SlidersHorizontal size={13} />
                      <span>Atur</span>
                    </button>
                  </div>

                  {/* Inner White Card */}
                  <div
                    className="rounded-[14px] p-4 space-y-3"
                    style={{ backgroundColor: palette.surface }}
                  >
                    {/* Service Grid (switches to 2 cols when largeFont to guarantee zero overflow!) */}
                    {displayedServices.length === 0 ? (
                      <p
                        className="text-center py-3"
                        style={{ fontSize: fs(12), color: palette.textMedium }}
                      >
                        Layanan tidak ditemukan untuk &ldquo;{searchQuery}&rdquo;
                      </p>
                    ) : (
                      <div
                        className={`grid gap-y-3.5 gap-x-2 ${
                          largeFont ? "grid-cols-2" : "grid-cols-3"
                        }`}
                      >
                        {displayedServices.map((srv) => {
                          const SrvIcon = srv.icon;
                          return (
                            <button
                              key={srv.id}
                              type="button"
                              onClick={() => handleServiceTap(srv)}
                              className="flex flex-col items-center gap-1.5 p-1 rounded-lg cursor-pointer transition hover:opacity-85"
                            >
                              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl" style={{ backgroundColor: palette.brandSoft }}>
                                <SrvIcon size={22} style={{ color: palette.brand }} />
                                {srv.badgeLabel && (
                                  <span
                                    className="absolute -top-1.5 -right-3 px-1.5 py-0.5 rounded-full font-semibold leading-none"
                                    style={{
                                      backgroundColor: palette.dangerSoft,
                                      color: palette.danger,
                                      fontSize: fs(10),
                                    }}
                                  >
                                    {srv.badgeLabel}
                                  </span>
                                )}
                              </div>
                              <span
                                className="text-center leading-tight line-clamp-2"
                                style={{ fontSize: fs(11), color: palette.textHigh }}
                              >
                                {srv.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Divider */}
                    <div className="h-px w-full" style={{ backgroundColor: palette.border }} />

                    {/* Aktivitas Anda (Bugar) */}
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => showSnackbar("Membuka ringkasan Aktivitas Bugar Anda")}
                        className="w-full flex items-center justify-between cursor-pointer"
                      >
                        <span
                          className="font-semibold"
                          style={{ fontSize: fs(13), color: palette.textHigh }}
                        >
                          Aktivitas Anda
                        </span>
                        <ChevronRight size={16} style={{ color: palette.textHigh }} />
                      </button>

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <div className="flex items-center gap-1">
                            <span style={{ fontSize: fs(11), color: palette.textMedium }}>
                              Kalori
                            </span>
                            <Flame size={12} style={{ color: palette.warning }} />
                          </div>
                          <div
                            className="font-bold"
                            style={{ fontSize: fs(15), color: palette.textHigh }}
                          >
                            {currentPersona.sim.calories}
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <span style={{ fontSize: fs(11), color: palette.textMedium }}>
                              Langkah
                            </span>
                            <Footprints size={12} style={{ color: palette.green }} />
                          </div>
                          <div
                            className="font-bold"
                            style={{ fontSize: fs(15), color: palette.textHigh }}
                          >
                            {currentPersona.sim.steps}
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <span
                              className="truncate"
                              style={{ fontSize: fs(11), color: palette.textMedium }}
                            >
                              Jantung
                            </span>
                            <Heart size={12} style={{ color: palette.danger }} />
                          </div>
                          <div className="flex items-baseline gap-0.5">
                            <span
                              className="font-bold"
                              style={{ fontSize: fs(15), color: palette.textHigh }}
                            >
                              {currentPersona.sim.heartRate}
                            </span>
                            <span style={{ fontSize: fs(10), color: palette.textMedium }}>bpm</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Media dan Informasi */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <span
                      className="font-semibold"
                      style={{ fontSize: fs(14), color: palette.textHigh }}
                    >
                      Media dan Informasi
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo("scenario-select")}
                      className="font-semibold cursor-pointer"
                      style={{ fontSize: fs(11), color: palette.brand }}
                    >
                      Pilih Skenario
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => showSnackbar("Membuka artikel Skrining Riwayat Kesehatan")}
                      className="p-2.5 rounded-[12px] border text-left space-y-1 cursor-pointer"
                      style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    >
                      <span
                        className="inline-block px-1.5 py-0.5 rounded font-semibold"
                        style={{
                          backgroundColor: palette.greenSoft,
                          color: palette.green,
                          fontSize: fs(10),
                        }}
                      >
                        Edukasi JKN
                      </span>
                      <div
                        className="font-semibold leading-snug line-clamp-2"
                        style={{ fontSize: fs(12), color: palette.textHigh }}
                      >
                        Cek Skrining Riwayat Kesehatan Tahunan
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo("invoice")}
                      className="p-2.5 rounded-[12px] border text-left space-y-1 cursor-pointer"
                      style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    >
                      <span
                        className="inline-block px-1.5 py-0.5 rounded font-semibold"
                        style={{
                          backgroundColor: palette.brandSoft,
                          color: palette.brand,
                          fontSize: fs(10),
                        }}
                      >
                        Program REHAB
                      </span>
                      <div
                        className="font-semibold leading-snug line-clamp-2"
                        style={{ fontSize: fs(12), color: palette.textHigh }}
                      >
                        Cicilan Tunggakan Iuran Lebih Ringan
                      </div>
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* TAB: LAYANAN */}
            {bottomTab === "services" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold" style={{ fontSize: fs(16), color: palette.textHigh }}>
                    Semua Layanan JKN
                  </h3>
                  <button
                    type="button"
                    onClick={openMenuSettings}
                    className="font-semibold cursor-pointer"
                    style={{ fontSize: fs(12), color: palette.brand }}
                  >
                    Atur Favorit
                  </button>
                </div>
                <div className="space-y-2">
                  {MJKN_ALL_SERVICES.map((srv) => {
                    const SrvIcon = srv.icon;
                    const isFav = activeServiceIds.includes(srv.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => handleServiceTap(srv)}
                        className="w-full p-3 rounded-[12px] border flex items-center justify-between cursor-pointer text-left"
                        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: palette.brandSoft }}
                          >
                            <SrvIcon size={18} style={{ color: palette.brand }} />
                          </div>
                          <div>
                            <div className="font-semibold flex items-center gap-1.5" style={{ fontSize: fs(13), color: palette.textHigh }}>
                              <span>{srv.name}</span>
                              {srv.badgeLabel && (
                                <span
                                  className="px-1.5 py-0.5 rounded-full font-semibold"
                                  style={{
                                    backgroundColor: palette.dangerSoft,
                                    color: palette.danger,
                                    fontSize: fs(10),
                                  }}
                                >
                                  {srv.badgeLabel}
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: fs(11), color: palette.textMedium }}>
                              {isFav ? "Tampil di Menu Pilihan Beranda" : "Layanan Mobile JKN"}
                            </div>
                          </div>
                        </div>
                        <ChevronRight size={16} style={{ color: palette.textMedium }} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB: NOTIFIKASI */}
            {bottomTab === "notifications" && (
              <div className="space-y-3">
                <h3 className="font-semibold" style={{ fontSize: fs(16), color: palette.textHigh }}>
                  Notifikasi
                </h3>
                {[
                  {
                    title: "Rujukan FKRTL Aktif",
                    desc: `Rujukan ke ${currentPersona.sim.fkrtlName} berlaku sampai ${currentPersona.sim.referralValidUntil}.`,
                    action: () => navigateTo("referral"),
                    unread: true,
                  },
                  {
                    title: "Pengingat Jadwal Kunjungan",
                    desc: `${currentPersona.sim.poliName} pada ${currentPersona.sim.visitDate}, ${currentPersona.sim.practiceHours}.`,
                    action: () => setActiveSheet("visit-reminder"),
                    unread: true,
                  },
                  {
                    title: "Informasi Status Iuran",
                    desc: "Cek rincian status iuran peserta keluarga Anda bulan ini.",
                    action: () => navigateTo("invoice"),
                    unread: false,
                  },
                ].map((n, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={n.action}
                    className="w-full p-3 rounded-[12px] border text-left space-y-1 cursor-pointer"
                    style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                        {n.title}
                      </span>
                      {n.unread && (
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: palette.danger }} />
                      )}
                    </div>
                    <p style={{ fontSize: fs(12), color: palette.textMedium }}>{n.desc}</p>
                  </button>
                ))}
              </div>
            )}

            {/* TAB: PROFIL + PENGATURAN AKSESIBILITAS */}
            {bottomTab === "profile" && (
              <div className="space-y-3">
                <h3 className="font-semibold" style={{ fontSize: fs(16), color: palette.textHigh }}>
                  Profil Peserta
                </h3>

                <div
                  className="p-3.5 rounded-[14px] border flex items-center gap-3"
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0"
                    style={{ backgroundColor: palette.brandSoft, color: palette.brand, fontSize: fs(15) }}
                  >
                    {currentPersona.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold truncate" style={{ fontSize: fs(14), color: palette.textHigh }}>
                      {currentPersona.name}
                    </div>
                    <div className="truncate" style={{ fontSize: fs(11), color: palette.textMedium }}>
                      No. JKN: {currentPersona.sim.cardNumber}
                    </div>
                    <div className="truncate" style={{ fontSize: fs(11), color: palette.green, fontWeight: 600 }}>
                      {currentPersona.sim.fktpName}
                    </div>
                  </div>
                </div>

                {/* Pengaturan Tampilan (Mewujudkan Slide 3 Onboarding) */}
                <div
                  className="p-3.5 rounded-[14px] border space-y-2.5"
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                    Personalisasi Tampilan
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span style={{ fontSize: fs(12), color: palette.textMedium }}>
                      Ukuran Tulisan (+130%)
                    </span>
                    <button
                      type="button"
                      onClick={() => onLargeFontChange?.(!largeFont)}
                      className="px-3 py-1 rounded-full font-semibold cursor-pointer border"
                      style={{
                        backgroundColor: largeFont ? palette.brand : palette.surfaceSubtle,
                        color: largeFont ? "#FFFFFF" : palette.textHigh,
                        borderColor: palette.border,
                        fontSize: fs(11),
                      }}
                    >
                      {largeFont ? "Aktif" : "Normal"}
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block" style={{ fontSize: fs(12), color: palette.textMedium }}>
                      Mode Kontras Layar
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: "light", label: "Terang" },
                          { id: "high-contrast", label: "AAA" },
                          { id: "dark", label: "Gelap" },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => onContrastModeChange?.(m.id)}
                          className="py-1.5 rounded-lg font-semibold border cursor-pointer"
                          style={{
                            backgroundColor: contrastMode === m.id ? palette.brand : palette.surfaceSubtle,
                            color: contrastMode === m.id ? "#FFFFFF" : palette.textHigh,
                            borderColor: contrastMode === m.id ? palette.brand : palette.border,
                            fontSize: fs(11),
                          }}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigateTo("scenario-select")}
                  className="w-full py-2.5 rounded-[10px] font-semibold border cursor-pointer"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.brand,
                    color: palette.brand,
                    fontSize: fs(13),
                  }}
                >
                  Pilih Skenario 1–6
                </button>
              </div>
            )}
          </div>

          {/* AppBottomMenu (exact 5-slot structure with Center FAB) */}
          <div
            className="px-3 py-2 border-t flex items-center justify-between shrink-0"
            style={{ backgroundColor: palette.navBg, borderColor: palette.border }}
          >
            <button
              type="button"
              onClick={() => setBottomTab("home")}
              className="flex flex-col items-center gap-0.5 px-1.5 py-1 cursor-pointer"
              style={{ color: bottomTab === "home" ? palette.brand : palette.textMedium }}
            >
              <Home size={20} />
              <span style={{ fontSize: fs(10), fontWeight: bottomTab === "home" ? 600 : 400 }}>
                Beranda
              </span>
            </button>

            <button
              type="button"
              onClick={() => setBottomTab("services")}
              className="flex flex-col items-center gap-0.5 px-1.5 py-1 cursor-pointer"
              style={{ color: bottomTab === "services" ? palette.brand : palette.textMedium }}
            >
              <LayoutGrid size={20} />
              <span style={{ fontSize: fs(10), fontWeight: bottomTab === "services" ? 600 : 400 }}>
                Layanan
              </span>
            </button>

            {/* Center FAB: Cincin 46px + Lingkaran Gradasi Biru 40px */}
            <button
              type="button"
              onClick={() => setActiveSheet("kis-card")}
              className="w-[46px] h-[46px] rounded-full flex items-center justify-center cursor-pointer shrink-0 border"
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.border,
              }}
              aria-label="Buka Kartu KIS Digital"
              title="Kartu Indonesia Sehat (KIS) Digital"
            >
              <div
                className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-white"
                style={{ background: "linear-gradient(180deg, #367EE4 0%, #0C53BA 100%)" }}
              >
                <CreditCard size={18} />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setBottomTab("notifications")}
              className="flex flex-col items-center gap-0.5 px-1.5 py-1 cursor-pointer relative"
              style={{ color: bottomTab === "notifications" ? palette.brand : palette.textMedium }}
            >
              <div className="relative">
                <Bell size={20} />
                <span
                  className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                  style={{ backgroundColor: palette.danger }}
                />
              </div>
              <span
                style={{ fontSize: fs(10), fontWeight: bottomTab === "notifications" ? 600 : 400 }}
              >
                Notifikasi
              </span>
            </button>

            <button
              type="button"
              onClick={() => setBottomTab("profile")}
              className="flex flex-col items-center gap-0.5 px-1.5 py-1 cursor-pointer"
              style={{ color: bottomTab === "profile" ? palette.brand : palette.textMedium }}
            >
              <User size={20} />
              <span style={{ fontSize: fs(10), fontWeight: bottomTab === "profile" ? 600 : 400 }}>
                Profil
              </span>
            </button>
          </div>
        </>
      )}

      {/* ---------------- SCREEN: REFERRAL ("Rujukan Aktif" - Skenario 3) ---------------- */}
      {route === "referral" && (
        <div className="flex-1 flex flex-col" style={{ backgroundColor: palette.bg }}>
          <div
            className="h-12 px-3 border-b flex items-center justify-between shrink-0"
            style={{ backgroundColor: palette.surface, borderColor: palette.border }}
          >
            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="w-9 h-9 flex items-center justify-start cursor-pointer"
              style={{ color: palette.textHigh }}
              aria-label="Kembali ke Beranda"
            >
              <ArrowLeft size={19} />
            </button>
            <span className="font-semibold" style={{ fontSize: fs(14), color: palette.textHigh }}>
              Rujukan Aktif
            </span>
            <div className="w-9" />
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div
              className="p-4 rounded-[16px] border space-y-3"
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <div className="font-semibold" style={{ fontSize: fs(15), color: palette.textHigh }}>
                {currentPersona.sim.fullName}
              </div>
              <div>
                <div style={{ fontSize: fs(11), color: palette.textLow }}>Faskes Tujuan</div>
                <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                  {currentPersona.sim.fkrtlName}
                </div>
              </div>
              <div>
                <div style={{ fontSize: fs(11), color: palette.textLow }}>Jenis Rujukan</div>
                <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                  Rujukan FKRTL
                </div>
              </div>
              <div>
                <div style={{ fontSize: fs(11), color: palette.textLow }}>Berlaku Sampai</div>
                <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                  {currentPersona.sim.referralValidUntil}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4">
            <button
              type="button"
              onClick={() => {
                setQueueStep(1);
                navigateTo("create-queue");
              }}
              className="w-full min-h-[42px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
              style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
            >
              Buat antrean
            </button>
          </div>
        </div>
      )}

      {/* ---------------- SCREEN: CREATE QUEUE ("Buat Antrean" 1/2 & 2/2 - Skenario 3) ---------------- */}
      {route === "create-queue" && (
        <div className="flex-1 flex flex-col" style={{ backgroundColor: palette.bg }}>
          <div
            className="h-12 px-3 border-b flex items-center justify-between shrink-0"
            style={{ backgroundColor: palette.surface, borderColor: palette.border }}
          >
            <button
              type="button"
              onClick={() => {
                if (queueStep === 2) {
                  setQueueStep(1);
                } else {
                  navigateTo("referral");
                }
              }}
              className="w-12 h-9 flex items-center justify-start cursor-pointer"
              style={{ color: palette.textHigh }}
              aria-label="Kembali"
            >
              <ArrowLeft size={19} />
            </button>
            <span className="font-semibold" style={{ fontSize: fs(14), color: palette.textHigh }}>
              Buat Antrean
            </span>
            <span
              className="px-2 py-0.5 rounded-full border font-semibold whitespace-nowrap"
              style={{ borderColor: palette.borderStrong, color: palette.textHigh, fontSize: fs(11) }}
            >
              {queueStep} dari 2
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {queueStep === 1 ? (
              <>
                {[
                  { label: "Faskes Tujuan", value: currentPersona.sim.fkrtlName },
                  { label: "Poli Tujuan", value: currentPersona.sim.poliName },
                  { label: "Tanggal Kunjungan", value: currentPersona.sim.visitDate },
                ].map((f) => (
                  <div key={`step1-${f.label}`} className="space-y-1">
                    <label style={{ fontSize: fs(12), color: palette.textHigh }}>{f.label}</label>
                    <input
                      type="text"
                      readOnly
                      value={f.value}
                      className="w-full px-3 py-2.5 rounded-[10px] border outline-none"
                      style={{
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                        color: palette.textHigh,
                        fontSize: fs(13),
                      }}
                    />
                  </div>
                ))}
              </>
            ) : (
              <>
                {[
                  { label: "Dokter", value: currentPersona.sim.doctorName },
                  { label: "Jam Praktik", value: currentPersona.sim.practiceHours },
                ].map((f) => (
                  <div key={`step2-${f.label}`} className="space-y-1">
                    <label style={{ fontSize: fs(12), color: palette.textHigh }}>{f.label}</label>
                    <input
                      type="text"
                      readOnly
                      value={f.value}
                      className="w-full px-3 py-2.5 rounded-[10px] border outline-none"
                      style={{
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                        color: palette.textHigh,
                        fontSize: fs(13),
                      }}
                    />
                  </div>
                ))}

                <div
                  className="p-3 rounded-[12px] border flex items-start gap-2"
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <Info size={16} className="shrink-0 mt-0.5" style={{ color: palette.brand }} />
                  <span style={{ fontSize: fs(12), color: palette.textHigh }}>
                    Harap datang 60 menit lebih awal.
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="p-4">
            <button
              type="button"
              onClick={() => {
                if (queueStep === 1) {
                  setQueueStep(2);
                } else {
                  navigateTo("queue-loading");
                }
              }}
              className="w-full min-h-[42px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
              style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
            >
              {queueStep === 1 ? "Selanjutnya" : "Buat antrean"}
            </button>
          </div>
        </div>
      )}

      {/* ---------------- SCREEN: QUEUE LOADING ---------------- */}
      {route === "queue-loading" && (
        <div
          className="flex-1 flex flex-col items-center justify-center gap-3 p-6"
          style={{ backgroundColor: palette.bg }}
        >
          <div
            className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin"
            style={{ borderColor: `${palette.brand} transparent ${palette.brand} ${palette.brand}` }}
          />
          <span className="font-semibold" style={{ fontSize: fs(14), color: palette.textHigh }}>
            Membuat antrean...
          </span>
        </div>
      )}

      {/* ---------------- SCREEN: TICKET ("Antrean Faskes" - QueueTicketCard) ---------------- */}
      {route === "ticket" && (
        <div className="flex-1 flex flex-col" style={{ backgroundColor: palette.bg }}>
          <div
            className="h-12 px-3 border-b flex items-center justify-between shrink-0"
            style={{ backgroundColor: palette.surface, borderColor: palette.border }}
          >
            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="w-9 h-9 flex items-center justify-start cursor-pointer"
              style={{ color: palette.textHigh }}
              aria-label="Kembali ke Beranda"
            >
              <ArrowLeft size={19} />
            </button>
            <span className="font-semibold" style={{ fontSize: fs(14), color: palette.textHigh }}>
              Antrean Faskes
            </span>
            <div className="w-9" />
          </div>

          <div className="flex-1 overflow-y-auto p-3.5">
            <div
              className="p-4 rounded-[16px] border space-y-3"
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              <div className="text-center">
                <div style={{ fontSize: fs(12), color: palette.textMedium }}>
                  Nomor Antrean Fasilitas Kesehatan
                </div>
                <div
                  className="font-bold leading-tight mt-0.5"
                  style={{ fontSize: fs(42), color: palette.brand }}
                >
                  {activeQueueNumber}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center">
                <div>
                  <div style={{ fontSize: fs(11), color: palette.textMedium }}>Sedang dilayani</div>
                  <div className="font-semibold" style={{ fontSize: fs(14), color: palette.textHigh }}>
                    {currentPersona.sim.servingNumber}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: fs(11), color: palette.textMedium }}>Antrean tersisa</div>
                  <div className="font-semibold" style={{ fontSize: fs(14), color: palette.textHigh }}>
                    {currentPersona.sim.remainingQueue}
                  </div>
                </div>
              </div>

              <div
                className="p-2.5 rounded-[10px] text-center"
                style={{ backgroundColor: palette.surfaceSubtle }}
              >
                <div style={{ fontSize: fs(11), color: palette.textMedium }}>
                  Estimasi waktu tunggu
                </div>
                <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                  {currentPersona.sim.waitEstimate}
                </div>
              </div>

              <div
                className="p-2.5 rounded-[12px] border flex items-start gap-2"
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
              >
                <Info size={15} className="shrink-0 mt-0.5" style={{ color: palette.brand }} />
                <span style={{ fontSize: fs(12), color: palette.textHigh }}>
                  Harap datang 60 menit lebih awal.
                </span>
              </div>

              <button
                type="button"
                onClick={() => showSnackbar("Data antrean diperbarui")}
                className="w-full min-h-[40px] py-2 rounded-[10px] border font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                style={{
                  borderColor: palette.brand,
                  color: palette.brand,
                  backgroundColor: palette.surface,
                  fontSize: fs(13),
                }}
              >
                <RefreshCw size={15} />
                <span>Muat ulang</span>
              </button>

              <div className="h-px w-full" style={{ backgroundColor: palette.border }} />

              {/* Status Check-In Box */}
              <div
                className="p-3 rounded-[10px] space-y-2.5"
                style={{ backgroundColor: palette.surfaceSubtle }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span style={{ fontSize: fs(11), color: palette.textMedium }}>
                    Status Check-In
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: checkedIn ? palette.green : palette.warning }}
                    />
                    <span className="font-semibold" style={{ fontSize: fs(12), color: palette.textHigh }}>
                      {checkedIn ? "Sudah check-in" : "Belum check-in"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCheckedIn(true);
                    showSnackbar("Check-in berhasil");
                  }}
                  disabled={checkedIn}
                  className="w-full min-h-[40px] py-2 rounded-[10px] font-semibold text-white cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: checkedIn ? palette.green : palette.brand,
                    fontSize: fs(13),
                  }}
                >
                  {checkedIn ? "Check-in Terkonfirmasi" : "Check-in sekarang"}
                </button>
              </div>

              <div
                className="p-2.5 rounded-[12px] border flex items-start gap-2"
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
              >
                <Info size={15} className="shrink-0 mt-0.5" style={{ color: palette.brand }} />
                <span style={{ fontSize: fs(11), color: palette.textHigh }}>
                  Silakan rekam dan validasi sidik jari terlebih dahulu sebelum menuju ke Poli.
                </span>
              </div>

              {/* No. Rujukan & Kode Booking with Copy */}
              <div className="space-y-2 pt-0.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div style={{ fontSize: fs(11), color: palette.textLow }}>No. Rujukan</div>
                    <div
                      className="font-semibold truncate"
                      style={{ fontSize: fs(12), color: palette.textHigh }}
                    >
                      {currentPersona.sim.referralNumber}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("No. Rujukan", currentPersona.sim.referralNumber)}
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{ color: palette.brand }}
                    aria-label="Salin nomor rujukan"
                  >
                    <Copy size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div style={{ fontSize: fs(11), color: palette.textLow }}>Kode Booking</div>
                    <div
                      className="font-semibold truncate"
                      style={{ fontSize: fs(12), color: palette.textHigh }}
                    >
                      {currentPersona.sim.bookingCode}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("Kode Booking", currentPersona.sim.bookingCode)}
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{ color: palette.brand }}
                    aria-label="Salin kode booking"
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- SCREEN: INVOICE ("Info Iuran" - Skenario 5) ---------------- */}
      {route === "invoice" && (
        <div className="flex-1 flex flex-col" style={{ backgroundColor: palette.bg }}>
          <div
            className="h-12 px-3 border-b flex items-center justify-between shrink-0"
            style={{ backgroundColor: palette.surface, borderColor: palette.border }}
          >
            <button
              type="button"
              onClick={() => navigateTo("home")}
              className="w-9 h-9 flex items-center justify-start cursor-pointer"
              style={{ color: palette.textHigh }}
              aria-label="Kembali ke Beranda"
            >
              <ArrowLeft size={19} />
            </button>
            <span className="font-semibold" style={{ fontSize: fs(14), color: palette.textHigh }}>
              Info Iuran
            </span>
            <div className="w-9" />
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
            {currentPersona.sim.invoices.map((inv) => {
              const isOverdue = inv.overdue && !paidInvoiceNames.includes(inv.name);
              return (
                <div
                  key={inv.name}
                  className="p-3.5 rounded-[16px] border space-y-2"
                  style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-semibold truncate"
                      style={{ fontSize: fs(13), color: palette.textHigh }}
                    >
                      {inv.name}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold shrink-0"
                      style={{
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                        color: palette.textHigh,
                        fontSize: fs(11),
                      }}
                    >
                      {isOverdue ? (
                        <AlertTriangle size={12} style={{ color: palette.danger }} />
                      ) : (
                        <CheckCircle2 size={12} style={{ color: palette.green }} />
                      )}
                      <span>{isOverdue ? "Menunggak" : "Lunas"}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div style={{ fontSize: fs(11), color: palette.textLow }}>Total tagihan</div>
                      <div
                        className="font-semibold"
                        style={{ fontSize: fs(13), color: palette.textHigh }}
                      >
                        {isOverdue ? inv.amount : "Rp 0"}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        showSnackbar(`Detail iuran ${inv.name}: ${inv.period}`)
                      }
                      className="inline-flex items-center gap-0.5 font-semibold cursor-pointer"
                      style={{ color: palette.brand, fontSize: fs(12) }}
                    >
                      <span>Detail</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3.5">
            <button
              type="button"
              onClick={() => {
                setPaidInvoiceNames(currentPersona.sim.invoices.map((i) => i.name));
                showSnackbar("Pembayaran iuran keluarga berhasil disimulasikan");
              }}
              className="w-full min-h-[42px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
              style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
            >
              Bayar sekarang
            </button>
          </div>
        </div>
      )}

      {/* =====================================================================
          BOTTOM SHEET OVERLAY (Scrim 45%, Top Radius 16px — exact Figma token)
          ===================================================================== */}
      {activeSheet && (
        <div
          className="absolute inset-0 z-40 flex items-end"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.45)" }}
          onClick={() => setActiveSheet(null)}
        >
          <div
            className="w-full max-h-[88%] rounded-t-[16px] flex flex-col px-4 pt-3 pb-4"
            style={{ backgroundColor: palette.surface }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle 40x4 */}
            <div
              className="w-10 h-1 rounded-full mx-auto mb-3 shrink-0"
              style={{ backgroundColor: palette.borderStrong }}
            />

            {/* SHEET 1: ATUR MENU PILIHAN (Skenario 2: min 3, maks 6) */}
            {activeSheet === "menu-settings" && (
              <>
                <div className="flex items-start justify-between gap-2 mb-3 shrink-0">
                  <div>
                    <h4 className="font-semibold" style={{ fontSize: fs(15), color: palette.textHigh }}>
                      Atur Menu Pilihan
                    </h4>
                    <p style={{ fontSize: fs(12), color: palette.textLow }}>
                      Pilih 3 sampai 6 layanan favorit Anda.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="p-1 cursor-pointer"
                    style={{ color: palette.textHigh }}
                    aria-label="Tutup"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-0.5">
                  <div>
                    <div className="font-semibold mb-2" style={{ fontSize: fs(12), color: palette.textHigh }}>
                      Menu terpilih ({draftServiceIds.length}/6)
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {Array.from({ length: 6 }).map((_, idx) => {
                        const srvId = draftServiceIds[idx];
                        const srv = srvId
                          ? MJKN_ALL_SERVICES.find((s) => s.id === srvId)
                          : null;
                        const SrvIcon = srv?.icon;
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={!srv}
                            onClick={() => srv && toggleDraftService(srv.id)}
                            className="p-2 rounded-[10px] border flex flex-col items-center gap-1 text-center cursor-pointer disabled:cursor-default"
                            style={{
                              backgroundColor: srv ? palette.surface : palette.surfaceSubtle,
                              borderColor: palette.border,
                            }}
                            title={srv ? "Ketuk untuk melepas" : "Slot kosong"}
                          >
                            {SrvIcon ? (
                              <SrvIcon size={16} style={{ color: palette.brand }} />
                            ) : (
                              <span style={{ color: palette.textLow, fontSize: fs(14) }}>+</span>
                            )}
                            <span
                              className="line-clamp-1 leading-tight"
                              style={{
                                fontSize: fs(10),
                                color: srv ? palette.textHigh : palette.textLow,
                              }}
                            >
                              {srv ? srv.name : "Kosong"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold mb-1.5" style={{ fontSize: fs(12), color: palette.textHigh }}>
                      Semua layanan
                    </div>
                    <div className="divide-y" style={{ borderColor: palette.border }}>
                      {MJKN_ALL_SERVICES.map((srv) => {
                        const checked = draftServiceIds.includes(srv.id);
                        const disabled = !checked && draftServiceIds.length >= 6;
                        const SrvIcon = srv.icon;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            disabled={disabled}
                            onClick={() => toggleDraftService(srv.id)}
                            className="w-full py-2 flex items-center justify-between gap-2 text-left cursor-pointer disabled:opacity-40"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <SrvIcon size={17} style={{ color: palette.brand }} />
                              <span
                                className="truncate"
                                style={{ fontSize: fs(13), color: palette.textHigh }}
                              >
                                {srv.name}
                              </span>
                            </div>
                            <span
                              className="w-5 h-5 rounded border flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: checked ? palette.brand : "transparent",
                                borderColor: checked ? palette.brand : palette.borderStrong,
                              }}
                            >
                              {checked && <Check size={13} color="#FFFFFF" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-3 shrink-0">
                  <button
                    type="button"
                    disabled={draftServiceIds.length < 3}
                    onClick={saveMenuSettings}
                    className="w-full min-h-[40px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer disabled:opacity-50"
                    style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
                  >
                    Simpan
                  </button>
                </div>
              </>
            )}

            {/* SHEET 2: PILIH ANTREAN (Skenario 4) */}
            {activeSheet === "select-queue" && (
              <>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-semibold" style={{ fontSize: fs(15), color: palette.textHigh }}>
                      Pilih Antrean
                    </h4>
                    <p style={{ fontSize: fs(12), color: palette.textLow }}>
                      Pilih antrean yang ingin Anda lihat.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="p-1 cursor-pointer"
                    style={{ color: palette.textHigh }}
                    aria-label="Tutup"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="divide-y mb-3" style={{ borderColor: palette.border }}>
                  {currentPersona.sim.familyQueues.map((q, idx) => {
                    const selected = selectedFamilyQueueIdx === idx;
                    return (
                      <button
                        key={q.name}
                        type="button"
                        onClick={() => setSelectedFamilyQueueIdx(idx)}
                        className="w-full py-3 flex items-center justify-between gap-2 text-left cursor-pointer"
                      >
                        <div>
                          <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                            {q.name}
                          </div>
                          <div style={{ fontSize: fs(11), color: palette.textLow }}>{q.detail}</div>
                        </div>
                        <span
                          className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
                          style={{ borderColor: selected ? palette.brand : palette.borderStrong }}
                        >
                          {selected && (
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: palette.brand }}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const chosen = currentPersona.sim.familyQueues[selectedFamilyQueueIdx];
                    if (chosen) setActiveQueueNumber(chosen.queueNumber);
                    setActiveSheet(null);
                    navigateTo("ticket");
                  }}
                  className="w-full min-h-[40px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
                >
                  Lihat antrean
                </button>
              </>
            )}

            {/* SHEET 3: PENGINGAT KUNJUNGAN (Skenario 6) */}
            {activeSheet === "visit-reminder" && (
              <>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h4 className="font-semibold" style={{ fontSize: fs(15), color: palette.textHigh }}>
                      Pengingat Kunjungan
                    </h4>
                    <p style={{ fontSize: fs(12), color: palette.textLow }}>
                      Jadwal kunjungan Anda segera tiba.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="p-1 cursor-pointer"
                    style={{ color: palette.textHigh }}
                    aria-label="Tutup"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex justify-center mb-3">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: palette.brandSoft }}
                  >
                    <Calendar size={36} style={{ color: palette.brand }} />
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div>
                    <div style={{ fontSize: fs(11), color: palette.textLow }}>Faskes</div>
                    <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                      {currentPersona.sim.fkrtlName}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: fs(11), color: palette.textLow }}>Jadwal</div>
                    <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                      {currentPersona.sim.visitDate}, {currentPersona.sim.practiceHours}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSheet(null);
                      navigateTo("ticket");
                    }}
                    className="w-full min-h-[40px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
                    style={{ backgroundColor: palette.brand, fontSize: fs(14) }}
                  >
                    Lihat antrean
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="w-full py-2 font-semibold cursor-pointer"
                    style={{ color: palette.brand, fontSize: fs(13) }}
                  >
                    Nanti saja
                  </button>
                </div>
              </>
            )}

            {/* SHEET 4: KARTU KIS DIGITAL (FAB Tengah) */}
            {activeSheet === "kis-card" && (
              <>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h4 className="font-semibold" style={{ fontSize: fs(15), color: palette.textHigh }}>
                      Kartu Indonesia Sehat (KIS) Digital
                    </h4>
                    <p style={{ fontSize: fs(12), color: palette.textLow }}>
                      Tunjukkan kartu ini saat registrasi di faskes.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="p-1 cursor-pointer"
                    style={{ color: palette.textHigh }}
                    aria-label="Tutup"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div
                  className="p-4 rounded-[16px] text-white space-y-3 mb-3"
                  style={{ background: "linear-gradient(135deg, #009736 0%, #0E64DF 100%)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold tracking-tight" style={{ fontSize: fs(13) }}>
                      BPJS Kesehatan • KIS
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/20 font-semibold" style={{ fontSize: fs(10) }}>
                      AKTIF
                    </span>
                  </div>
                  <div>
                    <div className="text-white/80" style={{ fontSize: fs(10) }}>
                      Nomor Kartu
                    </div>
                    <div className="font-mono font-bold tracking-wider" style={{ fontSize: fs(15) }}>
                      {currentPersona.sim.cardNumber}
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="font-bold" style={{ fontSize: fs(13) }}>
                        {currentPersona.name}
                      </div>
                      <div className="text-white/85" style={{ fontSize: fs(11) }}>
                        {currentPersona.sim.fktpName}
                      </div>
                    </div>
                    <ShieldCheck size={24} className="text-white/90 shrink-0" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyText("Nomor Kartu KIS", currentPersona.sim.cardNumber)}
                  className="w-full min-h-[40px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: palette.brand, fontSize: fs(13) }}
                >
                  Salin Nomor Kartu
                </button>
              </>
            )}

            {/* SHEET 5: BANTUAN */}
            {activeSheet === "help" && (
              <>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h4 className="font-semibold" style={{ fontSize: fs(15), color: palette.textHigh }}>
                      Pusat Bantuan JKN
                    </h4>
                    <p style={{ fontSize: fs(12), color: palette.textLow }}>
                      Layanan informasi dan pengaduan peserta 24 jam.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="p-1 cursor-pointer"
                    style={{ color: palette.textHigh }}
                    aria-label="Tutup"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-2 mb-3">
                  <div
                    className="p-3 rounded-[12px] border flex items-center gap-2.5"
                    style={{ backgroundColor: palette.surfaceSubtle, borderColor: palette.border }}
                  >
                    <HelpCircle size={18} style={{ color: palette.brand }} />
                    <div>
                      <div className="font-semibold" style={{ fontSize: fs(13), color: palette.textHigh }}>
                        Care Center BPJS Kesehatan 165
                      </div>
                      <div style={{ fontSize: fs(11), color: palette.textMedium }}>
                        Tersedia 24 jam untuk bantuan rujukan, antrean, dan iuran.
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveSheet(null);
                    showSnackbar("Menghubungkan ke Care Center 165...");
                  }}
                  className="w-full min-h-[40px] py-2.5 rounded-[10px] font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: palette.brand, fontSize: fs(13) }}
                >
                  Hubungi 165
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          FLOATING SNACKBAR (exact green-600 style from app_snackbar.dart)
          ===================================================================== */}
      {snackbar && (
        <div className="absolute bottom-16 left-3 right-3 z-50 pointer-events-none">
          <div
            className="px-3.5 py-2.5 rounded-[12px] text-white flex items-center gap-2 shadow-md"
            style={{ backgroundColor: palette.snackbarBg, fontSize: fs(12) }}
          >
            <CheckCircle2 size={16} className="shrink-0" />
            <span className="leading-snug">{snackbar}</span>
          </div>
        </div>
      )}
    </div>
  );
}
