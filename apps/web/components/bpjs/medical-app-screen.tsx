"use client";

import { useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Heart,
  Search,
  SlidersHorizontal,
  Bell,
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  FileText,
  User,
  ShieldCheck,
  Download,
  Share2,
  Phone,
  Bookmark,
  Activity,
  ArrowLeft,
  Sparkles,
  CalendarCheck,
  Building2,
  MapPin,
  Pill,
  Syringe,
  Stethoscope,
  Microscope,
} from "lucide-react";
import type { MobPersona } from "./bpjs-mob-persona";

export interface MedicalAppScreenProps {
  currentPersona?: MobPersona;
  largeFont?: boolean;
  highContrast?: boolean;
  contrastLevel?: number; // 100 (terang) to 150 (gelap)
  onScreenChange?: (screen: "home" | "schedule" | "report" | "profile") => void;
  initialScreen?: "home" | "schedule" | "report" | "profile";
  embeddedMode?: boolean; // if true, fits tightly inside phone frame emulator
}

// 4 Medical Services data Mobile JKN
export const MEDICAL_SERVICES = [
  {
    id: "doctor",
    title: "Dokter",
    label: "Konsultasi Poli",
    icon: "/medical-app/icons/doctor-Icon.svg",
    fallbackIcon: Stethoscope,
    bg: "#DCEDF9",
    border: "#BAE6FD",
    textColor: "#0369A1",
    tag: "Tersedia 24 Jam",
  },
  {
    id: "pill",
    title: "Obat & Resep",
    label: "Apotek, PRB & Prolanis",
    icon: "/medical-app/icons/noun-pill.svg",
    fallbackIcon: Pill,
    bg: "#FAF0DB",
    border: "#FDE68A",
    textColor: "#B45309",
    tag: "Antar ke Rumah",
  },
  {
    id: "lab",
    title: "Tes Medis",
    label: "Lab & Skrining (SRK)",
    icon: "/medical-app/icons/noun-medical-test.svg",
    fallbackIcon: Microscope,
    bg: "#D6F6FF",
    border: "#A5F3FC",
    textColor: "#0E7490",
    tag: "Hasil Digital",
  },
  {
    id: "vaccine",
    title: "Vaksinasi",
    label: "Imunisasi JKN",
    icon: "/medical-app/icons/noun-corona.svg",
    fallbackIcon: Syringe,
    bg: "#F2E3E9",
    border: "#FBCFE8",
    textColor: "#BE185D",
    tag: "Gratis BPJS",
  },
];

// Upcoming Appointments data Mobile JKN
export const UPCOMING_APPOINTMENTS = [
  {
    id: "app-1",
    date: "12",
    day: "Sel",
    time: "09:30 WIB",
    doctor: "dr. John Richard, Sp.BS",
    specialty: "Brain Specialist (Spesialis Saraf)",
    faskes: "RSUP Dr. Sardjito",
    color: "#1C6BA4",
    avatar: "/medical-app/images/d2.jpeg",
    queueNumber: "A-012",
    status: "Terkonfirmasi",
  },
  {
    id: "app-2",
    date: "30",
    day: "Jum",
    time: "14:00 WIB",
    doctor: "dr. Sarah Ahmed, Sp.JP",
    specialty: "Cardiologist (Spesialis Jantung)",
    faskes: "Klinik Utama Jantung Sehat",
    color: "#004080",
    avatar: "/medical-app/images/d1.jpeg",
    queueNumber: "B-008",
    status: "Rujukan Aktif",
  },
  {
    id: "app-3",
    date: "05",
    day: "Sen",
    time: "10:15 WIB",
    doctor: "dr. Ali Reza, Sp.A",
    specialty: "Pediatrician (Dokter Spesialis Anak)",
    faskes: "Puskesmas Sleman",
    color: "#00803f",
    avatar: "/medical-app/images/d3.jpeg",
    queueNumber: "C-003",
    status: "Imunisasi Rutin",
  },
];

// Calendar days for ScheduleView (schedule.dart)
export const SCHEDULE_DAYS = [
  { date: "01", day: "Mon", dayId: "Sen" },
  { date: "02", day: "Tue", dayId: "Sel" },
  { date: "03", day: "Wed", dayId: "Rab" },
  { date: "04", day: "Thu", dayId: "Kam" },
  { date: "05", day: "Fri", dayId: "Jum" },
  { date: "06", day: "Sat", dayId: "Sab" },
  { date: "07", day: "Sun", dayId: "Min" },
];

// Scheduled timeline appointments (schedule_widget.dart)
export const TIMELINE_SCHEDULES = [
  {
    time: "12:00 WIB",
    bookedTime: "12:30 WIB",
    doctor: "dr. Fateha",
    specialty: "Cardiologist (Spesialis Jantung)",
    img: "/medical-app/images/d1.jpeg",
    color: "bg-[#003366] text-white",
    cardTextColor: "text-white",
    subTextColor: "text-blue-100",
    status: "Konsultasi Pertama",
  },
  {
    time: "13:00 WIB",
    bookedTime: "13:30 WIB",
    doctor: "dr. John",
    specialty: "Spesialis Bedah Saraf",
    img: "/medical-app/images/d2.jpeg",
    color: "bg-[#FECDD3] text-slate-900 border border-rose-200",
    cardTextColor: "text-slate-900",
    subTextColor: "text-rose-900/80",
    status: "Pemeriksaan Lanjutan",
  },
  {
    time: "16:00 WIB",
    bookedTime: "16:30 WIB",
    doctor: "dr. Ali",
    specialty: "Spesialis Penyakit Dalam",
    img: "/medical-app/images/d3.jpeg",
    color: "bg-[#FDE68A] text-slate-900 border border-amber-200",
    cardTextColor: "text-slate-900",
    subTextColor: "text-amber-900/80",
    status: "Evaluasi Obat Rutin",
  },
];

function lerp(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function lerpColor(c1: [number, number, number], c2: [number, number, number], t: number): string {
  const r = lerp(c1[0], c2[0], t);
  const g = lerp(c1[1], c2[1], t);
  const b = lerp(c1[2], c2[2], t);
  return `rgb(${r}, ${g}, ${b})`;
}

function lerpRgba(c1: [number, number, number, number], c2: [number, number, number, number], t: number): string {
  const r = lerp(c1[0], c2[0], t);
  const g = lerp(c1[1], c2[1], t);
  const b = lerp(c1[2], c2[2], t);
  const a = (c1[3] + (c2[3] - c1[3]) * t).toFixed(2);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export function MedicalAppScreen({
  currentPersona,
  largeFont = false,
  highContrast = false,
  contrastLevel,
  onScreenChange,
  initialScreen = "home",
  embeddedMode = true,
}: MedicalAppScreenProps) {
  const [currentScreen, setCurrentScreen] = useState<"home" | "schedule" | "report" | "profile">(initialScreen);
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDoctorModal, setActiveDoctorModal] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const personaName = currentPersona?.name || "John Doe";
  const personaRole = currentPersona?.role || "Peserta JKN";
  const personaMembership = currentPersona?.membershipType || "Kelas 1 (Aktif)";
  const personaInitials = currentPersona?.initials || "JD";

  // Smooth continuous contrast ratio from 0.0 (100% Terang) to 1.0 (150% Maksimal Gelap)
  const actualContrast = contrastLevel ?? (highContrast ? 150 : 100);
  const darkRatio = Math.max(0, Math.min(1, (actualContrast - 100) / 50));

  // Dynamic interpolated theme colors across 100% -> 150%
  const screenBg = lerpColor([248, 250, 252], [3, 7, 18], darkRatio); // #f8fafc to #030712
  const cardBg = lerpColor([255, 255, 255], [15, 23, 42], darkRatio); // #ffffff to #0f172a
  const cardBorder = lerpColor([226, 232, 240], [51, 65, 85], darkRatio); // #e2e8f0 to #334155
  const inputBg = lerpColor([238, 246, 252], [30, 41, 59], darkRatio); // #eef6fc to #1e293b
  const inputBorder = lerpColor([186, 230, 253], [71, 85, 105], darkRatio); // #bae6fd to #475569
  const navBg = lerpRgba([255, 255, 255, 0.95], [15, 23, 42, 0.95], darkRatio);
  const dividerColor = lerpColor([241, 245, 249], [30, 41, 59], darkRatio);

  // Accessible text colors (always high WCAG contrast against background)
  const textPrimary =
    darkRatio < 0.45
      ? lerpColor([15, 23, 42], [0, 0, 0], darkRatio / 0.45)
      : lerpColor([226, 232, 240], [255, 255, 255], (darkRatio - 0.45) / 0.55);

  const textSecondary =
    darkRatio < 0.45
      ? lerpColor([100, 116, 139], [51, 65, 85], darkRatio / 0.45)
      : lerpColor([148, 163, 184], [203, 213, 225], (darkRatio - 0.45) / 0.55);

  // Gradient themes for banners and vitals
  const bannerFrom = lerpColor([220, 237, 249], [13, 40, 66], darkRatio);
  const bannerVia = lerpColor([232, 244, 253], [18, 54, 88], darkRatio);
  const bannerTo = lerpColor([213, 237, 255], [10, 32, 54], darkRatio);
  const bannerBorder = lerpColor([191, 219, 254], [30, 64, 110], darkRatio);

  const hrFrom = lerpColor([219, 234, 254], [15, 31, 56], darkRatio);
  const hrVia = lerpColor([224, 242, 254], [16, 42, 74], darkRatio);
  const hrTo = lerpColor([191, 219, 254], [12, 26, 48], darkRatio);
  const hrBorder = lerpColor([191, 219, 254], [30, 58, 95], darkRatio);

  const bloodBg = lerpColor([253, 209, 214], [76, 5, 25], darkRatio);
  const bloodBorder = lerpColor([254, 205, 211], [136, 19, 55], darkRatio);
  const bloodLabel = darkRatio < 0.45 ? "#9f1239" : "#fda4af";

  const weightBg = lerpColor([253, 235, 180], [69, 26, 3], darkRatio);
  const weightBorder = lerpColor([253, 230, 138], [146, 64, 14], darkRatio);
  const weightLabel = darkRatio < 0.45 ? "#92400e" : "#fcd34d";

  // Service tiles background
  const getSrvBg = (id: string, defaultLightBg: string) => {
    switch (id) {
      case "doctor":
        return lerpColor([220, 237, 249], [12, 74, 110], darkRatio);
      case "pill":
        return lerpColor([250, 240, 219], [120, 53, 15], darkRatio);
      case "lab":
        return lerpColor([214, 246, 255], [22, 78, 99], darkRatio);
      case "vaccine":
        return lerpColor([242, 227, 233], [131, 24, 67], darkRatio);
      default:
        return defaultLightBg;
    }
  };

  // Helper to show momentary feedback toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const switchScreen = (screen: "home" | "schedule" | "report" | "profile") => {
    setCurrentScreen(screen);
    if (onScreenChange) onScreenChange(screen);
  };

  return (
    <div
      style={{
        backgroundColor: screenBg,
        color: textPrimary,
        transition: "background-color 150ms ease, color 150ms ease",
      }}
      className={`w-full h-full flex flex-col justify-between relative select-none ${
        largeFont ? "text-[15px]" : "text-xs"
      }`}
    >
      {/* Toast Notification Overlay */}
      {toastMessage && (
        <div className="absolute top-12 left-4 right-4 z-50 animate-in fade-in slide-in-from-top duration-200">
          <div className="bg-[#003366] text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-lg border border-emerald-400/30 flex items-center gap-2">
            <CheckCircle2 size={14} className="text-[#009b4d] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* =====================================================================
          MAIN SCROLLABLE CONTENT BODY
          ===================================================================== */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {/* -------------------------------------------------------------------
            SCREEN 1: HOME VIEW (Mobile JKN)
            ------------------------------------------------------------------- */}
        {currentScreen === "home" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* User Info Bar (widgets/user_info.dart) */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2.5">
                <div className="w-11 h-11 rounded-full border-2 border-white shadow-xs overflow-hidden shrink-0 bg-gradient-to-br from-[#009b4d] to-[#003366] flex items-center justify-center text-white font-bold text-xs">
                  {personaInitials}
                </div>
                <div>
                  <div className="text-[11px] font-semibold flex items-center gap-1" style={{ color: textSecondary }}>
                    <span>👋 Halo!</span>
                  </div>
                  <h3 className="font-extrabold leading-tight text-sm tracking-tight line-clamp-1" style={{ color: textPrimary }}>
                    {personaName}
                  </h3>
                  <p className="text-[10px] font-bold flex items-center gap-1" style={{ color: darkRatio > 0.45 ? "#34d399" : "#059669" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{personaMembership}</span>
                  </p>
                </div>
              </div>

              {/* Notification Button */}
              <button
                type="button"
                onClick={() => showToast("Tidak ada notifikasi darurat baru.")}
                className="relative p-2.5 rounded-2xl border shadow-2xs transition-colors duration-150 cursor-pointer"
                style={{ backgroundColor: cardBg, borderColor: cardBorder, color: textPrimary }}
                aria-label="Lihat Notifikasi"
              >
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
              </button>
            </div>

            {/* Search Medical Bar (views/home.dart - SearchMedical) */}
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none" style={{ color: textSecondary }}>
                <img src="/medical-app/icons/search.svg" alt="Search" className="w-4 h-4 opacity-75" />
              </div>
              <input
                type="text"
                placeholder="Cari Dokter, Rumah Sakit, Poli..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  backgroundColor: inputBg,
                  borderColor: inputBorder,
                  color: textPrimary,
                }}
                className="w-full pl-9 pr-10 py-2.5 rounded-2xl border text-xs focus:outline-none focus:ring-2 focus:ring-[#009b4d] transition-colors duration-150 placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => showToast("Filter faskes aktif: Wilayah Terdekat & Buka 24 Jam")}
                className="absolute inset-y-0 right-2 flex items-center px-1.5 hover:opacity-100 transition cursor-pointer"
                style={{ color: textSecondary }}
                title="Filter Pencarian"
              >
                <img src="/medical-app/icons/adjust-horizontal-alt.svg" alt="Filter" className="w-4 h-4 opacity-75" />
              </button>
            </div>

            {/* Medical Services Grid (views/home.dart - Services) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-xs tracking-tight" style={{ color: textPrimary }}>
                  Layanan Medis (Services)
                </h4>
                <span
                  className="text-[10px] font-bold cursor-pointer hover:underline"
                  style={{ color: darkRatio > 0.45 ? "#34d399" : "#009b4d" }}
                >
                  Lihat Semua
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {MEDICAL_SERVICES.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      showToast(`Membuka modul layanan: ${srv.title} (${srv.label})`);
                    }}
                    className="flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <div
                      style={{ backgroundColor: getSrvBg(srv.id, srv.bg) }}
                      className="w-13 h-13 rounded-2xl flex items-center justify-center p-2.5 border border-black/5 shadow-2xs group-hover:scale-105 group-active:scale-95 transition-all duration-150"
                    >
                      <img src={srv.icon} alt={srv.title} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-[10px] font-bold leading-tight text-center transition-colors duration-150" style={{ color: textPrimary }}>
                      {srv.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Banner: Get Best Medical Service (widgets/medical_service.dart) */}
            <div
              className="relative overflow-hidden rounded-3xl border p-4 shadow-sm transition-all duration-150"
              style={{
                background: `linear-gradient(to right, ${bannerFrom}, ${bannerVia}, ${bannerTo})`,
                borderColor: bannerBorder,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1.5 max-w-[62%]">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-600/15 text-blue-700 dark:text-blue-300 text-[9px] font-extrabold uppercase tracking-wider" style={{ color: darkRatio > 0.45 ? "#93c5fd" : "#1e40af" }}>
                    <Sparkles size={10} className="text-blue-500" /> JKN Prioritas
                  </div>
                  <h4 className="font-extrabold text-xs sm:text-sm leading-snug" style={{ color: textPrimary }}>
                    Dapatkan Layanan Medis Terbaik
                  </h4>
                  <p className="text-[10px] line-clamp-2 leading-relaxed" style={{ color: textSecondary }}>
                    Konsultasi dokter spesialis faskes rujukan BPJS & monitoring antrean otomatis tanpa antre di loket.
                  </p>
                  <button
                    type="button"
                    onClick={() => switchScreen("schedule")}
                    className="mt-1 h-7 px-3 text-[10px] font-bold rounded-xl bg-[#1C6BA4] hover:bg-[#155380] text-white shadow-xs cursor-pointer flex items-center gap-1 transition"
                  >
                    <span>Konsul Sekarang</span>
                    <ChevronRight size={12} />
                  </button>
                </div>

                <div className="shrink-0 w-24 h-28 relative flex items-end justify-center">
                  <img
                    src="/medical-app/images/doctor.png"
                    alt="Doctor Illustration"
                    className="w-full h-full object-contain object-bottom drop-shadow-md hover:scale-105 transition-transform"
                  />
                </div>
              </div>
            </div>

            {/* Upcoming Appointments (widgets/upcoming_appointments.dart) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-xs tracking-tight" style={{ color: textPrimary }}>
                  Janji Temu Mendatang (Appointments)
                </h4>
                <button
                  type="button"
                  onClick={() => switchScreen("schedule")}
                  className="text-[10px] font-bold hover:underline cursor-pointer"
                  style={{ color: darkRatio > 0.45 ? "#34d399" : "#009b4d" }}
                >
                  Kelola Jadwal →
                </button>
              </div>

              {/* Horizontal Scroll Cards */}
              <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none snap-x">
                {UPCOMING_APPOINTMENTS.map((app) => (
                  <div
                    key={app.id}
                    onClick={() => setActiveDoctorModal(app)}
                    style={{ backgroundColor: app.color }}
                    className="shrink-0 w-[240px] rounded-3xl p-3.5 text-white shadow-md cursor-pointer hover:brightness-105 transition-all snap-start flex items-center gap-3 relative overflow-hidden"
                  >
                    {/* Date Block */}
                    <div className="w-13 h-16 rounded-2xl bg-white/15 backdrop-blur-xs flex flex-col items-center justify-center shrink-0 border border-white/20">
                      <span className="text-base font-black leading-none">{app.date}</span>
                      <span className="text-[10px] font-semibold text-white/80 uppercase mt-0.5">
                        {app.day}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="space-y-1 min-w-0 flex-1">
                      <span className="text-[9px] font-semibold tracking-wider text-emerald-200 block uppercase">
                        {app.time}
                      </span>
                      <h5 className="font-extrabold text-xs text-white truncate leading-tight">
                        {app.doctor}
                      </h5>
                      <p className="text-[10px] text-white/80 truncate">
                        {app.specialty}
                      </p>
                      <div className="pt-0.5 flex items-center justify-between text-[9px] text-white/70">
                        <span>Antrean: <strong className="text-white">{app.queueNumber}</strong></span>
                        <span className="text-emerald-300 font-bold underline">Detail</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            SCREEN 2: SCHEDULE VIEW (Mobile JKN)
            ------------------------------------------------------------------- */}
        {currentScreen === "schedule" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* Header Title Bar */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <h3 className="text-base font-extrabold tracking-tight" style={{ color: textPrimary }}>
                  Jadwal & Janji Temu (Schedule)
                </h3>
                <p className="text-[11px] font-medium" style={{ color: textSecondary }}>
                  Oktober 2026 • FKTP & Rujukan Berjenjang FKRTL
                </p>
              </div>

              <button
                type="button"
                onClick={() => showToast("Membuka formulir pendaftaran antrean poli...")}
                className="h-8 px-2.5 text-[10px] font-bold rounded-xl border cursor-pointer transition hover:opacity-80"
                style={{
                  borderColor: "#009b4d",
                  color: darkRatio > 0.45 ? "#34d399" : "#009b4d",
                }}
              >
                + Ambil Antrean
              </button>
            </div>

            {/* Horizontal Interactive Calendar Strip (widgets/calander_widget.dart) */}
            <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none">
              {SCHEDULE_DAYS.map((dayItem, index) => {
                const isSelected = selectedCalendarDay === index;
                return (
                  <button
                    key={dayItem.date}
                    type="button"
                    onClick={() => {
                      setSelectedCalendarDay(index);
                      showToast(`Memfilter jadwal: ${dayItem.dayId}, ${dayItem.date} Oktober 2026`);
                    }}
                    style={
                      isSelected
                        ? undefined
                        : {
                            backgroundColor: cardBg,
                            borderColor: cardBorder,
                            color: textPrimary,
                          }
                    }
                    className={`shrink-0 w-12 py-2.5 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#009b4d] text-white shadow-md scale-105 ring-2 ring-emerald-300 border-[#009b4d]"
                        : "hover:opacity-90"
                    }`}
                  >
                    <span className="text-[10px] font-semibold uppercase">{dayItem.day}</span>
                    <span className="text-sm font-black mt-0.5">{dayItem.date}</span>
                  </button>
                );
              })}
            </div>

            {/* Dotted Timeline Appointments List (widgets/schedule_widget.dart) */}
            <div className="space-y-3 pt-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider block" style={{ color: textSecondary }}>
                Janji Temu Terjadwal Hari Ini:
              </span>

              {TIMELINE_SCHEDULES.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  {/* Timeline Header Row with Dotted Line (CustomPainter equivalent) */}
                  <div className="flex items-center gap-2 px-1">
                    <span className="text-[11px] font-mono font-bold shrink-0" style={{ color: textPrimary }}>
                      {item.time}
                    </span>
                    <div className="flex-1 border-t-2 border-dashed" style={{ borderColor: cardBorder }} />
                    <span className="text-[9px] font-semibold shrink-0" style={{ color: textSecondary }}>
                      Est. 30 mnt
                    </span>
                  </div>

                  {/* Doctor Card */}
                  <div
                    onClick={() => setActiveDoctorModal(item)}
                    className={`rounded-3xl p-3.5 shadow-sm transition-all hover:scale-[1.01] cursor-pointer flex items-center justify-between gap-3 ${item.color}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-xs border border-white/20">
                        <img
                          src={item.img}
                          alt={item.doctor}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="space-y-0.5">
                        <span className={`text-[10px] font-semibold tracking-wider block ${item.subTextColor}`}>
                          {item.bookedTime} • {item.status}
                        </span>
                        <h4 className={`text-xs font-black leading-tight ${item.cardTextColor}`}>
                          {item.doctor}
                        </h4>
                        <p className={`text-[10px] ${item.subTextColor}`}>
                          {item.specialty}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="p-1.5 rounded-full hover:bg-black/10 transition cursor-pointer"
                      title="Opsi Janji Temu"
                    >
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            SCREEN 3: REPORT VIEW (Mobile JKN)
            ------------------------------------------------------------------- */}
        {currentScreen === "report" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* Header Title */}
            <div className="pt-1">
              <h3 className="text-base font-extrabold tracking-tight" style={{ color: textPrimary }}>
                Laporan & Rekam Medis (Report)
              </h3>
              <p className="text-[11px] font-medium" style={{ color: textSecondary }}>
                Data Vitals Terkini & Dokumen Hasil Laboratorium
              </p>
            </div>

            {/* Heart Rate Card with Wave (views/report.dart) */}
            <div
              className="rounded-3xl p-4 border shadow-sm space-y-2 transition-all duration-150"
              style={{
                background: `linear-gradient(to bottom right, ${hrFrom}, ${hrVia}, ${hrTo})`,
                borderColor: hrBorder,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold flex items-center gap-1.5" style={{ color: textPrimary }}>
                  <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
                  <span>Denyut Jantung (Heart Rate)</span>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-400/40">
                  Normal • 60-100 bpm
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-black tracking-tight" style={{ color: textPrimary }}>
                    96
                  </span>
                  <span className="text-sm font-bold" style={{ color: textSecondary }}>bpm</span>
                </div>

                {/* Heart Rate Image / Waveform */}
                <div className="h-12 w-32 relative flex items-center justify-end">
                  <img
                    src="/medical-app/images/heartBeat.png"
                    alt="Heart Rate Waveform"
                    className="h-full object-contain filter drop-shadow-xs"
                  />
                </div>
              </div>

              <p className="text-[10px] border-t pt-1.5 transition-colors" style={{ color: textSecondary, borderTopColor: dividerColor }}>
                Pembaruan terakhir: 10 menit lalu melalui integrasi perangkat pintar & riwayat I-Care JKN.
              </p>
            </div>

            {/* Body Mass & Vitals Row (views/report.dart - BodyMassWidget) */}
            <div className="grid grid-cols-2 gap-3">
              {/* Blood Group Widget */}
              <div
                className="rounded-3xl p-3.5 border shadow-2xs space-y-2 flex flex-col justify-between transition-all duration-150"
                style={{
                  backgroundColor: bloodBg,
                  borderColor: bloodBorder,
                }}
              >
                <div className="flex items-center justify-between">
                  <img
                    src="/medical-app/icons/blood.png"
                    alt="Blood Group"
                    className="w-7 h-7 object-contain"
                  />
                  <MoreVertical size={14} className="opacity-60" />
                </div>
                <div>
                  <span className="text-[10px] font-bold block" style={{ color: bloodLabel }}>
                    Golongan Darah
                  </span>
                  <span className="text-xl font-black" style={{ color: textPrimary }}>
                    A+
                  </span>
                </div>
              </div>

              {/* Weight Widget */}
              <div
                className="rounded-3xl p-3.5 border shadow-2xs space-y-2 flex flex-col justify-between transition-all duration-150"
                style={{
                  backgroundColor: weightBg,
                  borderColor: weightBorder,
                }}
              >
                <div className="flex items-center justify-between">
                  <img
                    src="/medical-app/icons/weight.png"
                    alt="Weight"
                    className="w-7 h-7 object-contain"
                  />
                  <MoreVertical size={14} className="opacity-60" />
                </div>
                <div>
                  <span className="text-[10px] font-bold block" style={{ color: weightLabel }}>
                    Berat Badan (Weight)
                  </span>
                  <span className="text-xl font-black" style={{ color: textPrimary }}>
                    {currentPersona?.age && currentPersona.age > 50 ? "68 kg" : "80 kg"}
                  </span>
                </div>
              </div>
            </div>

            {/* Test Reports List (views/report.dart - _testReportWidget) */}
            <div className="space-y-2.5 pt-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider block" style={{ color: textSecondary }}>
                Berkas Laporan Lab (Test Reports):
              </span>

              {/* Report 1 */}
              <div
                className="rounded-3xl p-3 border shadow-2xs transition-all duration-150"
                style={{ backgroundColor: cardBg, borderColor: cardBorder }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-900 flex items-center justify-center p-2.5 shrink-0">
                      <img
                        src="/medical-app/icons/report.svg"
                        alt="Report Icon"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold" style={{ color: textPrimary }}>
                        Pemeriksaan Umum (General Health)
                      </h4>
                      <p className="text-[10px] font-medium" style={{ color: textSecondary }}>
                        8 Dokumen • Lab Hematologi & Gula Darah
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => showToast("Mengunduh 8 Berkas General Health PDF...")}
                    className="h-8 w-8 p-0 rounded-xl hover:opacity-80 cursor-pointer flex items-center justify-center transition"
                    style={{ color: textSecondary }}
                    title="Unduh Berkas"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>

              {/* Report 2 */}
              <div
                className="rounded-3xl p-3 border shadow-2xs transition-all duration-150"
                style={{ backgroundColor: cardBg, borderColor: cardBorder }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-900/40 text-teal-900 flex items-center justify-center p-2.5 shrink-0">
                      <img
                        src="/medical-app/icons/report.svg"
                        alt="Report Icon"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold" style={{ color: textPrimary }}>
                        Hasil Skrining Riwayat Kesehatan (SRK)
                      </h4>
                      <p className="text-[10px] font-medium" style={{ color: textSecondary }}>
                        2 Dokumen • Evaluasi Ginjal & Jantung
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => showToast("Mengunduh 2 Berkas Skrining PDF...")}
                    className="h-8 w-8 p-0 rounded-xl hover:opacity-80 cursor-pointer flex items-center justify-center transition"
                    style={{ color: textSecondary }}
                    title="Unduh Berkas"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            SCREEN 4: PROFILE VIEW (Mobile JKN)
            ------------------------------------------------------------------- */}
        {currentScreen === "profile" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* Header Title */}
            <div className="pt-1">
              <h3 className="text-base font-extrabold tracking-tight" style={{ color: textPrimary }}>
                Profil Peserta (Profile)
              </h3>
              <p className="text-[11px] font-medium" style={{ color: textSecondary }}>
                Data Pribadi & Manajemen Kepesertaan JKN
              </p>
            </div>

            {/* Profile Avatar & Info Card (views/profile.dart) */}
            <div
              className="rounded-3xl border p-4 shadow-sm flex items-center gap-3.5 transition-all duration-150"
              style={{ backgroundColor: cardBg, borderColor: cardBorder }}
            >
              <div className="w-16 h-16 rounded-full border-2 border-emerald-400 shadow-sm shrink-0 overflow-hidden bg-gradient-to-br from-[#009b4d] to-[#003366] flex items-center justify-center text-white font-black text-lg">
                {personaInitials}
              </div>

              <div className="space-y-0.5 min-w-0">
                <h4 className="text-sm font-black truncate" style={{ color: textPrimary }}>
                  {personaName}
                </h4>
                <p className="text-[11px] font-medium truncate" style={{ color: textSecondary }}>
                  +62 812-3456-7890
                </p>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <span className="bpjs-badge bpjs-badge--success text-[9px] font-bold py-0.5 px-2 rounded-full">
                    {personaMembership}
                  </span>
                  <span className="text-[9px] font-mono" style={{ color: textSecondary }}>0001234567890</span>
                </div>
              </div>
            </div>

            {/* Profile Menu Actions List (data.dart & views/profile.dart) */}
            <div
              className="rounded-3xl border overflow-hidden shadow-2xs divide-y text-xs transition-all duration-150"
              style={{
                backgroundColor: cardBg,
                borderColor: cardBorder,
              }}
            >
              {[
                { title: "Edit Profile (Mutasi Data & FKTP)", icon: "👤", note: "FKTP Sleman" },
                { title: "Favorite (Dokter & Faskes Favorit)", icon: "❤️", note: "3 Faskes Disimpan" },
                { title: "Notifications (Notifikasi Pengingat)", icon: "🔔", note: "Aktif" },
                { title: "Settings (Pengaturan Aksesibilitas)", icon: "⚙️", note: "Font Dinamis" },
                { title: "Help and Support (Call Center 165)", icon: "💬", note: "24 Jam" },
                { title: "Terms and Conditions (Syarat & Ketentuan)", icon: "📄", note: "Versi 2026" },
              ].map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => showToast(`Membuka: ${item.title}`)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:opacity-80 transition cursor-pointer"
                  style={{ borderBottomColor: dividerColor }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{item.icon}</span>
                    <span className="font-semibold" style={{ color: textPrimary }}>{item.title}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px]" style={{ color: textSecondary }}>
                    <span>{item.note}</span>
                    <ChevronRight size={14} />
                  </div>
                </button>
              ))}

              {/* Logout Action */}
              <button
                type="button"
                onClick={() => showToast("Persona sesi diatur ulang ke default.")}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-red-500/10 text-red-500 transition cursor-pointer font-bold"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">🚪</span>
                  <span>Keluar / Ganti Akun Peserta</span>
                </div>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          BOTTOM NAVIGATION BAR (Mobile JKN)
          ===================================================================== */}
      <div
        className="pt-2 pb-2.5 px-4 border-t flex items-center justify-around shrink-0 backdrop-blur-md transition-colors duration-150"
        style={{
          backgroundColor: navBg,
          borderColor: cardBorder,
          boxShadow: darkRatio < 0.45 ? "0 -4px 16px rgba(0,0,0,0.03)" : "0 -4px 16px rgba(0,0,0,0.4)",
        }}
      >
        {/* Tab 1: Home */}
        <button
          type="button"
          onClick={() => switchScreen("home")}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold transition-all cursor-pointer ${
            currentScreen === "home" ? "scale-105" : "hover:opacity-80"
          }`}
          style={{
            color: currentScreen === "home" ? (darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4") : textSecondary,
          }}
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <img
              src="/medical-app/icons/home.svg"
              alt="Home"
              style={{
                filter:
                  currentScreen === "home"
                    ? "invert(36%) sepia(85%) saturate(543%) hue-rotate(162deg) brightness(92%) contrast(92%)"
                    : "grayscale(100%) opacity(60%)",
              }}
              className="w-4 h-4 object-contain"
            />
          </div>
          <span>Home</span>
          {currentScreen === "home" && (
            <span
              className="w-1 h-1 rounded-full -mt-0.5"
              style={{ backgroundColor: darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4" }}
            />
          )}
        </button>

        {/* Tab 2: Schedule */}
        <button
          type="button"
          onClick={() => switchScreen("schedule")}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold transition-all cursor-pointer ${
            currentScreen === "schedule" ? "scale-105" : "hover:opacity-80"
          }`}
          style={{
            color: currentScreen === "schedule" ? (darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4") : textSecondary,
          }}
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <img
              src="/medical-app/icons/event_note.svg"
              alt="Schedule"
              style={{
                filter:
                  currentScreen === "schedule"
                    ? "invert(36%) sepia(85%) saturate(543%) hue-rotate(162deg) brightness(92%) contrast(92%)"
                    : "grayscale(100%) opacity(60%)",
              }}
              className="w-4 h-4 object-contain"
            />
          </div>
          <span>Schedule</span>
          {currentScreen === "schedule" && (
            <span
              className="w-1 h-1 rounded-full -mt-0.5"
              style={{ backgroundColor: darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4" }}
            />
          )}
        </button>

        {/* Tab 3: Report */}
        <button
          type="button"
          onClick={() => switchScreen("report")}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold transition-all cursor-pointer ${
            currentScreen === "report" ? "scale-105" : "hover:opacity-80"
          }`}
          style={{
            color: currentScreen === "report" ? (darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4") : textSecondary,
          }}
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <img
              src="/medical-app/icons/report.svg"
              alt="Report"
              style={{
                filter:
                  currentScreen === "report"
                    ? "invert(36%) sepia(85%) saturate(543%) hue-rotate(162deg) brightness(92%) contrast(92%)"
                    : "grayscale(100%) opacity(60%)",
              }}
              className="w-4 h-4 object-contain"
            />
          </div>
          <span>Report</span>
          {currentScreen === "report" && (
            <span
              className="w-1 h-1 rounded-full -mt-0.5"
              style={{ backgroundColor: darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4" }}
            />
          )}
        </button>

        {/* Tab 4: Account / Profile */}
        <button
          type="button"
          onClick={() => switchScreen("profile")}
          className={`flex flex-col items-center gap-1 text-[9px] font-bold transition-all cursor-pointer ${
            currentScreen === "profile" ? "scale-105" : "hover:opacity-80"
          }`}
          style={{
            color: currentScreen === "profile" ? (darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4") : textSecondary,
          }}
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <img
              src="/medical-app/icons/profile.svg"
              alt="Account"
              style={{
                filter:
                  currentScreen === "profile"
                    ? "invert(36%) sepia(85%) saturate(543%) hue-rotate(162deg) brightness(92%) contrast(92%)"
                    : "grayscale(100%) opacity(60%)",
              }}
              className="w-4 h-4 object-contain"
            />
          </div>
          <span>Account</span>
          {currentScreen === "profile" && (
            <span
              className="w-1 h-1 rounded-full -mt-0.5"
              style={{ backgroundColor: darkRatio > 0.45 ? "#38bdf8" : "#1C6BA4" }}
            />
          )}
        </button>
      </div>

      {/* Doctor / Appointment Detail Modal */}
      {activeDoctorModal && (
        <div
          className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-end animate-in fade-in duration-150"
          onClick={() => setActiveDoctorModal(null)}
        >
          <div
            className="w-full rounded-t-3xl p-4 space-y-3 animate-in slide-in-from-bottom duration-200 border-t transition-all duration-150"
            style={{
              backgroundColor: cardBg,
              borderColor: cardBorder,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-slate-400/40 rounded-full mx-auto -mt-1 mb-2" />
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-xs shrink-0">
                <img
                  src={activeDoctorModal.avatar || activeDoctorModal.img || "/medical-app/images/d1.jpeg"}
                  alt={activeDoctorModal.doctor}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-extrabold text-sm" style={{ color: textPrimary }}>
                  {activeDoctorModal.doctor}
                </h4>
                <p className="text-[11px] font-semibold" style={{ color: darkRatio > 0.45 ? "#34d399" : "#009b4d" }}>
                  {activeDoctorModal.specialty}
                </p>
                <p className="text-[10px]" style={{ color: textSecondary }}>
                  Status: <strong style={{ color: textPrimary }}>Terkonfirmasi BPJS JKN</strong>
                </p>
              </div>
            </div>

            <div
              className="p-2.5 rounded-xl border text-[11px] space-y-1 transition-all duration-150"
              style={{
                backgroundColor: inputBg,
                borderColor: cardBorder,
              }}
            >
              <div className="flex justify-between">
                <span style={{ color: textSecondary }}>Waktu Janji Temu:</span>
                <span className="font-bold" style={{ color: textPrimary }}>{activeDoctorModal.time || activeDoctorModal.bookedTime}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: textSecondary }}>Nomor Antrean:</span>
                <span className="font-bold text-[#009b4d]">{activeDoctorModal.queueNumber || "A-012"}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                className="flex-1 py-2 rounded-xl text-xs font-bold border transition cursor-pointer hover:opacity-80"
                style={{
                  backgroundColor: inputBg,
                  borderColor: cardBorder,
                  color: textPrimary,
                }}
                onClick={() => setActiveDoctorModal(null)}
              >
                Tutup
              </button>
              <button
                type="button"
                className="flex-1 py-2 rounded-xl text-xs font-bold bg-[#009b4d] hover:bg-[#00803f] text-white shadow-xs transition cursor-pointer"
                onClick={() => {
                  showToast("Antrean berhasil dikonfirmasi ke faskes.");
                  setActiveDoctorModal(null);
                }}
              >
                Konfirmasi Hadir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
