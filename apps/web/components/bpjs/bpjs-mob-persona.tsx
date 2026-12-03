"use client";

import { useState, useEffect } from "react";
import {
  Smartphone,
  Users,
  Layers,
  HeartHandshake,
  Activity,
  Check,
  Copy,
  X,
  Sparkles,
  ShieldCheck,
  Search,
  Filter,
  ArrowRight,
  Info,
  CheckCircle2,
  BatteryMedium,
  Wifi,
  Sliders,
  Contrast,
  Maximize2,
  Minimize2,
  Move,
  GitBranch,
  RotateCcw,
  Code2,
  Play,
} from "lucide-react";
import {
  buildFreeformStateFromMobPersona,
  saveFreeformCanvas,
} from "@/lib/puck/freeform-utils";
import { generateCodeFromPuckData } from "@/lib/puck/code-generator";
import { CodeGeneratorModal } from "@/components/puck/code-generator-modal";
import {
  MOB_PERSONAS,
  MJKN_SCENARIOS,
  OPEN_UX_PILLARS,
  WCAG_MOBILE_GUIDELINES,
  type MjknContrastMode,
  type MjknScenarioId,
  type MobPersona,
} from "./mob-persona-data";
import {
  MJKN_ALL_SERVICES,
  MjknPersonalisasiScreen,
  type MjknRouteScreen,
} from "./mjkn-personalisasi-screen";
import { MjknWelcomeSplash } from "./mjkn-welcome-splash";

// Re-export for compatibility with existing imports
export { MOB_PERSONAS, OPEN_UX_PILLARS, MJKN_SCENARIOS };
export type { MobPersona, MjknScenarioId, MjknContrastMode };

export interface MobPersonaFreeformPayload {
  persona: MobPersona;
  scenarioId: MjknScenarioId;
  contrastMode: MjknContrastMode;
  largeFont: boolean;
  selectedServiceNames?: string[];
  activeRoute?: MjknRouteScreen;
}

export interface BpjsMobPersonaProps {
  defaultOpen?: boolean;
  standalone?: boolean;
  studioEmbedded?: boolean;
  onEditInFreeform?: (payload: MobPersonaFreeformPayload) => void;
  onGenerateFlutter?: (payload: MobPersonaFreeformPayload) => void;
  onStateChange?: (payload: MobPersonaFreeformPayload) => void;
}

const QUICK_ROUTES: { id: MjknRouteScreen; label: string }[] = [
  { id: "scenario-select", label: "Pemilih Skenario" },
  { id: "permissions", label: "Izin Akses" },
  { id: "onboarding", label: "Onboarding" },
  { id: "login", label: "Login" },
  { id: "home", label: "Beranda" },
  { id: "referral", label: "Rujukan" },
  { id: "create-queue", label: "Buat Antrean" },
  { id: "ticket", label: "Tiket" },
  { id: "invoice", label: "Info Iuran" },
];

export function BpjsMobPersona({
  defaultOpen = false,
  standalone = false,
  studioEmbedded = false,
  onEditInFreeform,
  onGenerateFlutter,
  onStateChange,
}: BpjsMobPersonaProps = {}) {
  const [isOpen, setIsOpen] = useState(defaultOpen || standalone);
  const [activeTab, setActiveTab] = useState<
    "simulator" | "personas" | "empathy" | "pillars" | "accessibility"
  >("simulator");

  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("slamet");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Simulator controls synced to MJKN Personalisasi
  const initialPersona = MOB_PERSONAS[0];
  const [scenarioId, setScenarioId] = useState<MjknScenarioId>(
    initialPersona.sim.defaultScenario
  );
  const [activeRoute, setActiveRoute] = useState<MjknRouteScreen>("home");
  const [simLargeFont, setSimLargeFont] = useState<boolean>(false);
  const [contrastMode, setContrastMode] = useState<MjknContrastMode>(
    initialPersona.sim.defaultContrast
  );
  const [viewMode, setViewMode] = useState<"phone" | "expanded">("phone");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    MJKN_ALL_SERVICES.slice(0, 6).map((s) => s.id)
  );
  const [showLocalFlutterModal, setShowLocalFlutterModal] = useState(false);
  const [showWelcomeCodeModal, setShowWelcomeCodeModal] = useState(false);
  const [guestMode, setGuestMode] = useState(false);
  const [showWelcome, setShowWelcome] = useState<boolean>(defaultOpen || standalone);
  const [welcomeRunKey, setWelcomeRunKey] = useState<number>(0);

  // Auto-play Konsep A Welcome Motion whenever the MobPersona simulator opens
  useEffect(() => {
    if (isOpen) {
      setShowWelcome(true);
      setWelcomeRunKey((k) => k + 1);
    }
  }, [isOpen]);

  const replayWelcome = () => {
    setShowWelcome(true);
    setWelcomeRunKey((k) => k + 1);
  };

  const currentPersona =
    MOB_PERSONAS.find((p) => p.id === selectedPersonaId) || MOB_PERSONAS[0];
  const currentScenario =
    MJKN_SCENARIOS.find((s) => s.id === scenarioId) || MJKN_SCENARIOS[2];

  // Keep parent Studio synced with active MobPersona payload for instant Auto-Flutter Code Generation
  useEffect(() => {
    if (!onStateChange) return;
    const selectedServiceNames = selectedServices
      .map((id) => MJKN_ALL_SERVICES.find((s) => s.id === id)?.name)
      .filter((name): name is string => Boolean(name));
    onStateChange({
      persona: currentPersona,
      scenarioId,
      contrastMode,
      largeFont: simLargeFont,
      selectedServiceNames,
      activeRoute,
    });
  }, [
    onStateChange,
    currentPersona,
    scenarioId,
    contrastMode,
    simLargeFont,
    selectedServices,
    activeRoute,
  ]);

  // Phone bezel status bar colors (strictly matching WCAG-compliant discrete modes)
  const phoneStatusBg = contrastMode === "dark" ? "#0F2342" : "#F2F9FF";
  const phoneStatusColor = contrastMode === "dark" ? "#F8FAFC" : "#090A0A";
  const phoneHomeBarBg = contrastMode === "dark" ? "#0F172A" : "#FFFFFF";
  const phoneHomePill =
    contrastMode === "dark" ? "rgba(255,255,255,0.35)" : "rgba(15,23,42,0.28)";

  // Listen for programmatic event & '#mobpersona' clicks when mounted in modal mode
  useEffect(() => {
    if (standalone) return;
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-bpjs-mobpersona-modal", handleOpen);
    return () =>
      window.removeEventListener("open-bpjs-mobpersona-modal", handleOpen);
  }, [standalone]);

  useEffect(() => {
    if (standalone) return;
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (target && target.getAttribute("href") === "#mobpersona") {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, [standalone]);

  // Escape key closes modal only when not standalone
  useEffect(() => {
    if (standalone || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, standalone]);

  // Apply persona defaults cleanly when user switches persona
  const handleSelectPersona = (personaId: string) => {
    setSelectedPersonaId(personaId);
    const p = MOB_PERSONAS.find((item) => item.id === personaId);
    if (!p) return;
    setContrastMode(p.sim.defaultContrast);
    setScenarioId(p.sim.defaultScenario);
    const sc = MJKN_SCENARIOS.find((s) => s.id === p.sim.defaultScenario);
    if (sc) setActiveRoute(sc.startScreen);
  };

  const handleSelectScenario = (id: MjknScenarioId) => {
    setScenarioId(id);
    const sc = MJKN_SCENARIOS.find((s) => s.id === id);
    if (sc) setActiveRoute(sc.startScreen);
  };

  const filteredPersonas = MOB_PERSONAS.filter((p) => {
    const matchCategory = filterCategory === "all" || p.category === filterCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      p.name.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.device.model.toLowerCase().includes(q) ||
      p.occupation.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  const handleCopyPersona = (persona: MobPersona) => {
    navigator.clipboard.writeText(JSON.stringify(persona, null, 2));
    setCopiedId(persona.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleGenerateFlutterCode = () => {
    const selectedServiceNames = selectedServices
      .map((id) => MJKN_ALL_SERVICES.find((s) => s.id === id)?.name)
      .filter((name): name is string => Boolean(name));
    const payload: MobPersonaFreeformPayload = {
      persona: currentPersona,
      scenarioId,
      contrastMode,
      largeFont: simLargeFont,
      selectedServiceNames,
      activeRoute,
    };
    if (onGenerateFlutter) {
      onGenerateFlutter(payload);
      return;
    }
    setShowLocalFlutterModal(true);
  };

  const handleOpenInFreeformCanvas = () => {
    const selectedServiceNames = selectedServices
      .map((id) => MJKN_ALL_SERVICES.find((s) => s.id === id)?.name)
      .filter((name): name is string => Boolean(name));
    const payload: MobPersonaFreeformPayload = {
      persona: currentPersona,
      scenarioId,
      contrastMode,
      largeFont: simLargeFont,
      selectedServiceNames,
      activeRoute,
    };
    if (onEditInFreeform) {
      onEditInFreeform(payload);
      return;
    }
    // Standalone / modal fallback: persist Freeform Mobile 390px canvas & open BPJS Visual Studio
    const { data, freeform } = buildFreeformStateFromMobPersona(
      currentPersona,
      scenarioId,
      contrastMode,
      simLargeFont,
      selectedServiceNames,
      activeRoute
    );
    saveFreeformCanvas(freeform);
    try {
      localStorage.setItem("bpjs-puck-studio-data-v1", JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
    window.location.href = "/builder?mode=freeform";
  };

  // ===========================================================================
  // SHARED WORKSPACE CONTENT (Used inline for standalone AND inside modal)
  // ===========================================================================
  const explorerWorkspace = (
    <div
      className={
        standalone
          ? "w-full bg-white rounded-3xl shadow-[0_20px_50px_-15px_rgba(0,51,102,0.14)] border border-slate-200 flex flex-col overflow-hidden"
          : "relative w-full max-w-6xl max-h-[92vh] bg-white rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,51,102,0.35)] border border-slate-200 flex flex-col overflow-hidden z-10 animate-in zoom-in-95 duration-200"
      }
    >
      {/* Workspace / Dialog Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#003366] via-[#004080] to-[#003366] text-white border-b border-blue-900/30 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-emerald-300 shrink-0">
            <Smartphone size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2
                id="mobpersona-dialog-title"
                className="text-base sm:text-xl font-extrabold tracking-tight"
              >
                MobPersona • Simulator MJKN Personalisasi
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-[#009b4d] text-white text-[10px] font-black uppercase tracking-wider">
                DS 1.1 • v2.0
              </span>
            </div>
            <p className="text-xs text-blue-200/90 font-medium line-clamp-1">
              6 Skenario Personalisasi Mobile JKN (Figma + Flutter) • 4 Core Personas • WCAG 2.1 AA/AAA
            </p>
          </div>
        </div>

        {!standalone && (
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/15 transition cursor-pointer"
            aria-label="Tutup Dialog MobPersona"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation Tabs Bar (5 distinct tabs, zero duplication) */}
      <div className="flex items-center justify-between px-6 py-2.5 bg-slate-50 border-b border-slate-200 shrink-0 overflow-x-auto gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("simulator")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "simulator"
                ? "bg-gradient-to-r from-[#0E64DF] to-[#009736] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
            }`}
          >
            <Smartphone size={14} />
            <span>Simulator MJKN Personalisasi</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("personas")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "personas"
                ? "bg-[#003366] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
            }`}
          >
            <Users size={14} />
            <span>4 Core MobPersonas</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("empathy")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "empathy"
                ? "bg-[#003366] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
            }`}
          >
            <HeartHandshake size={14} />
            <span>Peta Empati Matriks</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pillars")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "pillars"
                ? "bg-[#003366] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
            }`}
          >
            <Layers size={14} />
            <span>10-Pilar OpenUX Kit</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("accessibility")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "accessibility"
                ? "bg-[#003366] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
            }`}
          >
            <ShieldCheck size={14} />
            <span>WCAG Mobile (48x48dp)</span>
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 font-medium shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#009736]" />
          <span>Selaras mjkn_personalisasi</span>
        </div>
      </div>

      {/* Body Area */}
      <div
        className={
          standalone
            ? "p-4 sm:p-6 bg-slate-100/60 space-y-6"
            : "flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100/60 space-y-6"
        }
      >
        {/* =================================================================
            TAB 1: SIMULATOR MJKN PERSONALISASI (6 SKENARIO + 4 PERSONA)
            ================================================================= */}
        {activeTab === "simulator" && (
          <div className="space-y-5">
            {/* Top Bar: Persona Picker + View Mode Toggle */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Users size={13} /> Persona Aktif:
                </span>
                {MOB_PERSONAS.map((p) => {
                  const isSelected = p.id === selectedPersonaId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPersona(p.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#003366] text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: isSelected ? "#2BC161" : "#94a3b8",
                        }}
                      />
                      <span>{p.sim.shortName}</span>
                      <span className="text-[10px] opacity-75">
                        ({p.categoryLabel.split(" ")[0]})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={handleGenerateFlutterCode}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#027DFD] to-[#0553B1] hover:brightness-110 text-white text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
                  title="Otomatis menghasilkan kode Flutter (.dart) siap pakai dari layar MobPersona aktif"
                >
                  <Code2 size={14} />
                  <span>Generate Flutter (.dart)</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenInFreeformCanvas}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0E64DF] to-[#003366] hover:brightness-110 text-white text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
                  title="Kirim layar Persona & Skenario aktif ke Mode Kanvas Bebas Mobile (390px) untuk drag X/Y, resize & Generate Kode"
                >
                  <Move size={14} />
                  <span>Edit di Kanvas Bebas (390px)</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setViewMode(viewMode === "phone" ? "expanded" : "phone")
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#009736] hover:bg-[#00792B] text-white text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
                >
                  {viewMode === "phone" ? (
                    <Maximize2 size={14} />
                  ) : (
                    <Minimize2 size={14} />
                  )}
                  <span>
                    {viewMode === "phone"
                      ? "Bandingkan 2 Layar"
                      : "Kembali ke Mode HP"}
                  </span>
                </button>
              </div>
            </div>

            {viewMode === "phone" ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Scenario Switcher + Quick Screen Jump + A11y Controls */}
                <div className="lg:col-span-5 space-y-4">
                  {/* 6 Scenarios from mjkn_personalisasi/ALUR_SKENARIO.md */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-[#003366] text-sm flex items-center gap-2">
                        <GitBranch size={15} className="text-[#0E64DF]" />
                        <span>6 Skenario MJKN Personalisasi</span>
                      </h3>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={replayWelcome}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00803f] hover:underline cursor-pointer"
                          title="Putar ulang animasi Welcome Logo BPJS (4 detik)"
                        >
                          <Play size={11} />
                          <span>Welcome</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowWelcomeCodeModal(true)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#003366] hover:text-[#0E64DF] hover:underline cursor-pointer"
                          title="Generate Kode Welcome Motion (Flutter Dart, HTML5, React, Vue, Laravel Blade, JSON)"
                        >
                          <Code2 size={12} />
                          <span>Kode Welcome</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectScenario(scenarioId)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0E64DF] hover:underline cursor-pointer"
                          title="Ulangi skenario aktif dari awal"
                        >
                          <RotateCcw size={12} />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {MJKN_SCENARIOS.map((sc) => {
                        const active = sc.id === scenarioId;
                        return (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={() => handleSelectScenario(sc.id)}
                            className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                              active
                                ? "bg-[#F3F8FF] border-[#0E64DF] ring-1 ring-[#0E64DF]/30"
                                : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            <div
                              className={`text-[10px] font-extrabold uppercase ${
                                active ? "text-[#0E64DF]" : "text-slate-500"
                              }`}
                            >
                              {sc.shortLabel}
                            </div>
                            <div className="text-xs font-bold text-slate-800 leading-snug mt-0.5">
                              {sc.title}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="p-3 rounded-xl bg-[#F3F8FF] border border-[#AFCBF4] text-xs space-y-1">
                      <span className="font-bold text-[#094395] block">
                        Alur {currentScenario.shortLabel}: {currentScenario.title}
                      </span>
                      <p className="text-slate-700 leading-relaxed">
                        {currentScenario.flowSummary}
                      </p>
                    </div>
                  </div>

                  {/* Quick Jump to Any Screen (Bidirectionally Synced!) */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                    <span className="text-xs font-bold text-slate-700 block">
                      Lompat Langsung ke Layar (Sinkron 2 Arah):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_ROUTES.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveRoute(item.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                            activeRoute === item.id
                              ? "bg-[#0E64DF] text-white shadow-xs"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* WCAG Accessibility Controls (Fixed Font Scaling + Discrete AAA Modes) */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <h4 className="font-extrabold text-[#003366] text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Sliders size={14} className="text-[#009736]" />
                      <span>Kontrol Aksesibilitas & Tampilan</span>
                    </h4>

                    <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          Skala Font Ekstra Besar (+130%)
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Membesarkan seluruh teks & mengubah grid 3 → 2 kolom agar bebas overflow
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        checked={simLargeFont}
                        onChange={(e) => setSimLargeFont(e.target.checked)}
                        className="w-4 h-4 accent-[#0E64DF] cursor-pointer shrink-0 ml-2"
                      />
                    </label>

                    <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          Mode Tamu / Pra-Login (Guest Beranda)
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Menampilkan state Beranda sebelum masuk akun sesuai Figma Personalisasi MJKN
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        checked={guestMode}
                        onChange={(e) => setGuestMode(e.target.checked)}
                        className="w-4 h-4 accent-[#0E64DF] cursor-pointer shrink-0 ml-2"
                      />
                    </label>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <Contrast size={14} className="text-[#003366]" />
                        <span>Mode Kontras Layar (Terjamin Lulus WCAG):</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            {
                              id: "light",
                              label: "Terang",
                              sub: "BPJS DS 1.1",
                            },
                            {
                              id: "high-contrast",
                              label: "Kontras AAA",
                              sub: "Rasio ≥ 7:1",
                            },
                            {
                              id: "dark",
                              label: "Mode Gelap",
                              sub: "Dark AAA",
                            },
                          ] as const
                        ).map((mode) => {
                          const active = contrastMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setContrastMode(mode.id)}
                              className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                                active
                                  ? "bg-[#003366] text-white border-[#003366] shadow-xs"
                                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              <div className="text-xs font-bold">{mode.label}</div>
                              <div
                                className={`text-[10px] ${
                                  active ? "text-blue-200" : "text-slate-500"
                                }`}
                              >
                                {mode.sub}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Persona Active Context */}
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-0.5">
                      <span className="font-bold text-[#00792B] block">
                        Konteks Persona: {currentPersona.name}
                      </span>
                      <p className="text-slate-600 text-[11px]">
                        {currentPersona.device.model} • {currentPersona.sim.fktpName} • Menu aktif:{" "}
                        <strong>{selectedServices.length}/6</strong>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive Phone Frame (375 x 812 proportion) */}
                <div className="lg:col-span-7 flex flex-col items-center gap-3">
                  <div className="relative w-[360px] max-w-full h-[720px] bg-slate-900 rounded-[48px] p-3.5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.45)] border-4 border-slate-800">
                    {/* Hardware buttons */}
                    <div className="absolute -left-2 top-28 w-1 h-12 bg-slate-700 rounded-l-md" />
                    <div className="absolute -left-2 top-44 w-1 h-12 bg-slate-700 rounded-l-md" />
                    <div className="absolute -right-2 top-32 w-1 h-16 bg-slate-700 rounded-r-md" />

                    {/* Screen Glass */}
                    <div
                      className="w-full h-full rounded-[38px] overflow-hidden flex flex-col relative"
                      style={{ backgroundColor: phoneStatusBg }}
                    >
                      {/* Dynamic Island */}
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-950 rounded-full z-30 flex items-center justify-center pointer-events-none">
                        <div className="w-2 h-2 rounded-full bg-slate-800 mr-2" />
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-900/60" />
                      </div>

                      {/* Mobile Status Bar */}
                      <div
                        className="pt-2 px-5 pb-1.5 flex items-center justify-between text-[10px] font-bold z-20 shrink-0"
                        style={{
                          backgroundColor: phoneStatusBg,
                          color: phoneStatusColor,
                        }}
                      >
                        <span>09:41</span>
                        <div className="flex items-center gap-1">
                          <Wifi size={11} />
                          <span>5G</span>
                          <BatteryMedium size={13} />
                        </div>
                      </div>

                      {/* Faithful MJKN Personalisasi App Screen */}
                      <div className="flex-1 overflow-hidden relative">
                        {showWelcome && (
                          <MjknWelcomeSplash
                            key={welcomeRunKey}
                            personaName={currentPersona.sim.shortName}
                            contrastMode={contrastMode}
                            largeFont={simLargeFont}
                            onComplete={() => setShowWelcome(false)}
                          />
                        )}
                        <MjknPersonalisasiScreen
                          currentPersona={currentPersona}
                          scenarioId={scenarioId}
                          onScenarioChange={handleSelectScenario}
                          largeFont={simLargeFont}
                          onLargeFontChange={setSimLargeFont}
                          contrastMode={contrastMode}
                          onContrastModeChange={setContrastMode}
                          routeOverride={activeRoute}
                          onRouteChange={setActiveRoute}
                          selectedServices={selectedServices}
                          onSelectedServicesChange={setSelectedServices}
                          guestMode={guestMode}
                        />
                      </div>

                      {/* iOS Home Indicator */}
                      <div
                        className="py-1.5 flex justify-center shrink-0"
                        style={{ backgroundColor: phoneHomeBarBg }}
                      >
                        <div
                          className="w-24 h-1 rounded-full"
                          style={{ backgroundColor: phoneHomePill }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center max-w-md">
                    Tip: Ketuk <strong>Atur</strong> di kartu <em>Menu Pilihan Anda</em> (min 3, maks 6), klik banner kontekstual, atau ketuk tombol kartu biru di tengah navigasi bawah untuk melihat KIS Digital.
                  </p>
                </div>
              </div>
            ) : (
              /* Expanded Side-by-Side Comparison Mode */
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <h4 className="font-extrabold text-sm text-[#003366]">
                      Layar Utama: Beranda & Menu Pilihan Anda
                    </h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F3F8FF] text-[#0E64DF] font-bold border border-[#AFCBF4]">
                      Main (375×812)
                    </span>
                  </div>
                  <div className="h-[640px] rounded-2xl overflow-hidden border border-slate-200">
                    <MjknPersonalisasiScreen
                      currentPersona={currentPersona}
                      scenarioId={scenarioId}
                      onScenarioChange={handleSelectScenario}
                      largeFont={simLargeFont}
                      onLargeFontChange={setSimLargeFont}
                      contrastMode={contrastMode}
                      onContrastModeChange={setContrastMode}
                      routeOverride="home"
                      selectedServices={selectedServices}
                      onSelectedServicesChange={setSelectedServices}
                    />
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <h4 className="font-extrabold text-sm text-[#003366]">
                      Layar Turunan:{" "}
                      {scenarioId === 5 ? "Info Iuran Keluarga" : "Tiket Antrean Faskes"}
                    </h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EAF7EF] text-[#009736] font-bold border border-[#CCF0D9]">
                      Sub-Screen ({currentScenario.shortLabel})
                    </span>
                  </div>
                  <div className="h-[640px] rounded-2xl overflow-hidden border border-slate-200">
                    <MjknPersonalisasiScreen
                      currentPersona={currentPersona}
                      scenarioId={scenarioId}
                      onScenarioChange={handleSelectScenario}
                      largeFont={simLargeFont}
                      onLargeFontChange={setSimLargeFont}
                      contrastMode={contrastMode}
                      onContrastModeChange={setContrastMode}
                      routeOverride={scenarioId === 5 ? "invoice" : "ticket"}
                      selectedServices={selectedServices}
                      onSelectedServicesChange={setSelectedServices}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =================================================================
            TAB 2: 4 CORE MOBPERSONAS
            ================================================================= */}
        {activeTab === "personas" && (
          <div className="space-y-6">
            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Filter size={13} /> Filter:
                </span>
                {[
                  { id: "all", label: "Semua Kategori" },
                  { id: "lansia", label: "Lansia & Aksesibilitas" },
                  { id: "urban", label: "Pekerja Urban" },
                  { id: "klinis", label: "Operator Klinis" },
                  { id: "mandiri", label: "Mandiri PBPU" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilterCategory(item.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      filterCategory === item.id
                        ? "bg-[#009b4d] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="search"
                  placeholder="Cari persona, perangkat..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#009b4d] bg-slate-50"
                />
              </div>
            </div>

            {/* Persona Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredPersonas.map((persona) => {
                const isSelected = persona.id === selectedPersonaId;
                return (
                  <button
                    key={persona.id}
                    type="button"
                    onClick={() => handleSelectPersona(persona.id)}
                    className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between h-full relative ${
                      isSelected
                        ? "bg-white border-[#009b4d] ring-2 ring-[#009b4d]/20 shadow-md"
                        : "bg-white hover:bg-slate-50 border-slate-200 shadow-xs"
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-[#009b4d]" />
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${persona.avatarColor} text-white font-extrabold flex items-center justify-center text-sm shadow-xs shrink-0`}
                        >
                          {persona.initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-extrabold text-slate-900 text-sm truncate">
                            {persona.name}
                          </h3>
                          <p className="text-[11px] text-slate-500 font-medium truncate">
                            {persona.age} th • {persona.occupation}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold border border-slate-200">
                          {persona.categoryLabel}
                        </span>
                        <span className="inline-block px-2 py-0.5 rounded-md bg-[#F3F8FF] text-[#0E64DF] text-[10px] font-bold border border-[#AFCBF4]">
                          Skenario {persona.sim.defaultScenario}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 italic">
                        &ldquo;{persona.quote}&rdquo;
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-mono text-[10px] truncate">
                        {persona.device.model}
                      </span>
                      <span className="text-[#009b4d] font-bold shrink-0">
                        {isSelected ? "Aktif" : "Pilih"} →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detailed Persona Inspector */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${currentPersona.avatarColor} text-white font-black text-2xl flex items-center justify-center shadow-md shrink-0`}
                  >
                    {currentPersona.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl font-extrabold text-[#003366]">
                        {currentPersona.name}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-xs font-bold">
                        {currentPersona.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {currentPersona.age} Tahun • {currentPersona.occupation} •{" "}
                      {currentPersona.location}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 mt-1">
                      Status:{" "}
                      <span className="text-[#003366]">
                        {currentPersona.membershipType}
                      </span>{" "}
                      • Profil:{" "}
                      <span className="text-slate-600">
                        {currentPersona.healthProfile}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyPersona(currentPersona)}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedId === currentPersona.id ? (
                      <Check size={13} className="text-[#009b4d]" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>
                      {copiedId === currentPersona.id
                        ? "JSON Tersalin!"
                        : "Salin Data Persona"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("simulator")}
                    className="px-3.5 py-2 rounded-xl bg-[#0E64DF] hover:bg-[#0C53BA] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                  >
                    <Smartphone size={13} />
                    <span>Uji di Simulator MJKN</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-blue-50/50 border border-emerald-100 text-sm font-medium text-slate-800 italic flex items-start gap-3">
                <span className="text-2xl text-[#009b4d] font-serif leading-none">
                  “
                </span>
                <p className="flex-1">{currentPersona.quote}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Hardware Context */}
                <div className="space-y-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <Smartphone size={14} className="text-[#003366]" />
                    <span>Karakteristik Perangkat (Hardware)</span>
                  </h4>

                  <div className="space-y-2 text-xs">
                    {[
                      ["Model Ponsel", currentPersona.device.model],
                      ["Sistem Operasi", currentPersona.device.os],
                      ["Dimensi Layar", currentPersona.device.screenSize],
                      ["Skala Font HP", currentPersona.device.fontScale],
                      ["Kondisi Jaringan", currentPersona.device.connectivity],
                      ["Postur Penggunaan", currentPersona.device.usagePosture],
                    ].map(([k, v], i) => (
                      <div
                        key={k}
                        className={`flex justify-between gap-2 py-1 ${
                          i < 5 ? "border-b border-slate-200" : ""
                        }`}
                      >
                        <span className="text-slate-500 shrink-0">{k}:</span>
                        <span className="font-semibold text-slate-800 text-right">
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pains & Gains */}
                <div className="space-y-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <Activity size={14} className="text-[#0E64DF]" />
                    <span>Hambatan & Manfaat (Pains & Gains)</span>
                  </h4>

                  <div className="space-y-3">
                    <div>
                      <span className="text-[11px] font-bold text-red-600 block mb-1">
                        Hambatan Utama (Pains):
                      </span>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {currentPersona.painPoints.map((pain, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-red-500 font-bold">•</span>
                            <span>{pain}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-slate-200">
                      <span className="text-[11px] font-bold text-[#009b4d] block mb-1">
                        Manfaat yang Diharapkan (Gains):
                      </span>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {currentPersona.gainPoints.map((gain, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-[#009b4d] font-bold">✓</span>
                            <span>{gain}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Design Requirements */}
                <div className="space-y-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#009b4d]" />
                    <span>Implikasi Desain BPJS Kesehatan</span>
                  </h4>

                  <div className="space-y-2">
                    {currentPersona.designRequirements.map((req, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 flex items-start gap-2 shadow-xs"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#009b4d] font-bold flex items-center justify-center shrink-0 text-[10px]">
                          {idx + 1}
                        </span>
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Empathy Map Snapshot */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <HeartHandshake size={14} className="text-[#009b4d]" />
                  <span>Peta Empati 4-Kuadran ({currentPersona.name})</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs space-y-1">
                    <span className="font-extrabold text-[#003366] block">
                      SAYS (Mengatakan):
                    </span>
                    <p className="text-slate-700 leading-relaxed italic">
                      &ldquo;{currentPersona.empathy.says}&rdquo;
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs space-y-1">
                    <span className="font-extrabold text-[#00803f] block">
                      THINKS (Memikirkan):
                    </span>
                    <p className="text-slate-700 leading-relaxed italic">
                      &ldquo;{currentPersona.empathy.thinks}&rdquo;
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100 text-xs space-y-1">
                    <span className="font-extrabold text-amber-800 block">
                      DOES (Melakukan):
                    </span>
                    <p className="text-slate-700 leading-relaxed">
                      {currentPersona.empathy.does}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-100 text-xs space-y-1">
                    <span className="font-extrabold text-purple-800 block">
                      FEELS (Merasakan):
                    </span>
                    <p className="text-slate-700 leading-relaxed">
                      {currentPersona.empathy.feels}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 3: EMPATHY MAP MATRIX
            ================================================================= */}
        {activeTab === "empathy" && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <h3 className="font-extrabold text-[#003366] text-base">
                Matriks Empati Komparatif (Says, Thinks, Does, Feels)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Membandingkan empat kuadran empati peserta lintas demografi untuk memastikan desain Mobile JKN Personalisasi inklusif.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#003366] text-white">
                      <th className="p-3.5 font-bold">Persona</th>
                      <th className="p-3.5 font-bold">SAYS (Kata-kata)</th>
                      <th className="p-3.5 font-bold">THINKS (Pikiran)</th>
                      <th className="p-3.5 font-bold">DOES (Tindakan)</th>
                      <th className="p-3.5 font-bold">FEELS (Perasaan)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {MOB_PERSONAS.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50 transition">
                        <td className="p-3.5 font-bold align-top">
                          <div className="text-slate-900">{p.name}</div>
                          <span className="text-[10px] text-slate-500 font-medium block">
                            {p.role}
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-700 italic align-top">
                          &ldquo;{p.empathy.says}&rdquo;
                        </td>
                        <td className="p-3.5 text-slate-700 italic align-top">
                          &ldquo;{p.empathy.thinks}&rdquo;
                        </td>
                        <td className="p-3.5 text-slate-700 align-top">
                          {p.empathy.does}
                        </td>
                        <td className="p-3.5 text-slate-700 align-top">
                          {p.empathy.feels}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 4: 10-PILLAR OPENUX KIT
            ================================================================= */}
        {activeTab === "pillars" && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <h3 className="font-extrabold text-[#003366] text-base">
                Arsitektur 10-Pilar MobPersona & MJKN Personalisasi
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Struktur fondasi UX/UI mobile terpadu berbasis Atomic Design BPJS Design System 1.1.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {OPEN_UX_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5 hover:border-emerald-300 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-emerald-50 text-[#009b4d] font-black text-xs flex items-center justify-center border border-emerald-200">
                      {pillar.num}
                    </span>
                    <code className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-[#003366] font-bold border border-slate-200">
                      {pillar.folder}
                    </code>
                  </div>

                  <h4 className="font-extrabold text-slate-900 text-sm">
                    {pillar.name}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                    <strong className="text-slate-700">Deliverable BPJS:</strong>{" "}
                    {pillar.deliverable}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 5: WCAG MOBILE GUIDELINES
            ================================================================= */}
        {activeTab === "accessibility" && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <h3 className="font-extrabold text-[#003366] text-base">
                Pedoman Aksesibilitas Mobile BPJS (WCAG 2.1 AA/AAA & OpenUX Kit)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Standar teknis untuk memastikan aplikasi Mobile JKN Personalisasi ramah disabilitas, lansia, dan pencahayaan luar ruangan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {WCAG_MOBILE_GUIDELINES.map((item, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-extrabold text-slate-900 text-xs">
                      {item.title}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-[10px] font-bold shrink-0">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Info size={14} className="text-[#009736] shrink-0" />
          <span>
            Selaras dengan BPJS Design System 1.1, proyek Flutter{" "}
            <code className="font-mono text-[#003366]">mjkn_personalisasi</code>, dan WCAG 2.1 AA/AAA.
          </span>
        </div>

        {!standalone && (
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition cursor-pointer shrink-0"
          >
            Tutup Dialog
          </button>
        )}
      </div>
    </div>
  );

  const localFlutterModal = (
    <CodeGeneratorModal
      open={showLocalFlutterModal}
      onClose={() => setShowLocalFlutterModal(false)}
      defaultFormat="flutter"
      title={`MobPersona — ${currentPersona.sim.shortName} (Skenario ${scenarioId})`}
      fileSlug={`mjkn_${currentPersona.id}_skenario_${scenarioId}`}
      generate={(fmt) => {
        const selectedServiceNames = selectedServices
          .map((id) => MJKN_ALL_SERVICES.find((s) => s.id === id)?.name)
          .filter((name): name is string => Boolean(name));
        const { data } = buildFreeformStateFromMobPersona(
          currentPersona,
          scenarioId,
          contrastMode,
          simLargeFont,
          selectedServiceNames,
          activeRoute
        );
        return generateCodeFromPuckData(
          data,
          fmt,
          `MobPersona ${currentPersona.sim.shortName} Skenario ${scenarioId}`
        );
      }}
    />
  );

  const localWelcomeCodeModal = (
    <CodeGeneratorModal
      open={showWelcomeCodeModal}
      onClose={() => setShowWelcomeCodeModal(false)}
      defaultFormat="flutter"
      title={`Welcome Motion (Gotong Royong Bloom) — ${currentPersona.sim.shortName}`}
      fileSlug={`mjkn_welcome_motion_${currentPersona.id}`}
      generate={(fmt) =>
        generateCodeFromPuckData(
          {
            root: {
              props: {
                title: "MjknWelcomeSplash",
                deviceMode: "mobile",
              },
            },
            content: [
              {
                type: "MjknWelcomeSplash",
                props: {
                  id: "mjkn-welcome-splash-export",
                  personaName: currentPersona.sim.shortName,
                  brandTitle: "BPJS Kesehatan",
                  tagline: "Dengan Gotong Royong, Semua Tertolong",
                  durationSec: 4,
                  contrastMode,
                  largeFont: simLargeFont,
                },
              },
            ],
          },
          fmt,
          "MjknWelcomeSplash"
        )
      }
    />
  );

  // When standalone={true} (e.g. /mobpersona page), render inline without modal overlay or duplicate spotlight card
  if (standalone) {
    return (
      <>
        {explorerWorkspace}
        {localFlutterModal}
        {localWelcomeCodeModal}
      </>
    );
  }

  return (
    <>
      {localFlutterModal}
      {localWelcomeCodeModal}
      {/* HOMEPAGE SECTION: MobPersona Spotlight Card */}
      <section
        id="mobpersona"
        className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24"
        aria-label="MobPersona OpenUX Kit"
      >
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#003366] via-[#004080] to-[#002244] text-white p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,51,102,0.2)] border border-blue-400/20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#009b4d]/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/15 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-300">
                <Sparkles size={14} className="text-[#2BC161]" />
                <span>Terintegrasi dengan Prototipe MJKN Personalisasi (DS 1.1)</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                UIUX Mobile JKN Persona — Simulator Personalisasi
              </h2>

              <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                Simulator antarmuka <strong className="text-emerald-300 font-bold">Mobile JKN Personalisasi</strong> berbasis BPJS Design System 1.1 yang menghadirkan 6 skenario lengkap (Onboarding 4 slide, Atur Menu Pilihan 3–6 layanan, Rujukan & Buat Antrean 2 langkah, Pilih Antrean multi-peserta, Info Iuran keluarga, dan Pengingat Kunjungan) terhubung ke 4 arketipe persona dan standar WCAG 2.1 AA/AAA.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold flex items-center gap-1.5">
                  <Sparkles size={13} /> 6 Skenario MJKN Personalisasi
                </span>
                <span className="px-3 py-1 rounded-lg bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-bold flex items-center gap-1.5">
                  <CheckCircle2 size={13} /> 4 Core MobPersonas
                </span>
                <span className="px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold flex items-center gap-1.5">
                  <ShieldCheck size={13} /> WCAG Mobile AA/AAA
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("simulator");
                  setIsOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#0E64DF] to-[#009736] hover:brightness-110 text-white font-extrabold text-sm shadow-[0_10px_25px_rgba(14,100,223,0.35)] transition-all cursor-pointer group hover:scale-[1.02]"
              >
                <Smartphone size={18} />
                <span>Buka Simulator MJKN Personalisasi</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("personas");
                  setIsOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-all cursor-pointer"
              >
                <Users size={15} />
                <span>4 Arketipe Persona & Peta Empati</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-SCREEN INTERACTIVE MODAL DIALOG (Homepage only) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobpersona-dialog-title"
        >
          <div
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity cursor-pointer"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          {explorerWorkspace}
        </div>
      )}
    </>
  );
}
