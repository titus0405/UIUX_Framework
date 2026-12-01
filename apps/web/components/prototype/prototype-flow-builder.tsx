"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Eye,
  EyeOff,
  Flag,
  GitBranch,
  Layers,
  Monitor,
  MousePointerClick,
  Play,
  Plus,
  RotateCcw,
  Sliders,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import {
  PROTOTYPE_PRESETS,
  SCREEN_TEMPLATE_CATALOG,
  loadPrototypeProject,
  savePrototypeProject,
  type PrototypeDeviceMode,
  type PrototypeHotspot,
  type PrototypeProject,
  type PrototypeScreen,
  type PrototypeScreenTemplate,
  type PrototypeTransition,
} from "@/lib/prototype/prototype-store";
import { PrototypeScreenCanvas } from "./prototype-screen-canvas";

export function PrototypeFlowBuilder({ locale = "id" }: { locale?: string }) {
  const [project, setProject] = useState<PrototypeProject>(
    PROTOTYPE_PRESETS["mjkn-rujukan"]
  );
  const [isMounted, setIsMounted] = useState(false);
  const [mode, setMode] = useState<"edit" | "play">("edit");
  const [activeScreenId, setActiveScreenId] = useState<string>("scr-home");
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);

  // Play mode navigation history & transition animation
  const [playHistory, setPlayHistory] = useState<string[]>([]);
  const [showHints, setShowHints] = useState<boolean>(true);
  const [lastTransition, setLastTransition] = useState<PrototypeTransition>("fade");
  const [transitionKey, setTransitionKey] = useState<number>(0);

  // Add screen form state
  const [newScreenTemplate, setNewScreenTemplate] =
    useState<PrototypeScreenTemplate>("mjkn-home");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
    const loaded = loadPrototypeProject();
    setProject(loaded);
    setActiveScreenId(loaded.startScreenId);
    setPlayHistory([loaded.startScreenId]);
  }, []);

  const flashNotice = useCallback((msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  }, []);

  const updateProject = useCallback(
    (updater: (prev: PrototypeProject) => PrototypeProject) => {
      setProject((prev) => {
        const next = updater(prev);
        savePrototypeProject(next);
        return next;
      });
    },
    []
  );

  const activeScreen =
    project.screens.find((s) => s.id === activeScreenId) || project.screens[0];

  const selectedHotspot =
    activeScreen?.hotspots.find((h) => h.id === selectedHotspotId) || null;

  const targetNameLookup = (targetId: string) => {
    if (targetId === "__back__") return "Kembali (Back)";
    return project.screens.find((s) => s.id === targetId)?.name || "Layar Tidak Ditemukan";
  };

  // Switch Preset
  const handleSelectPreset = (presetKey: string) => {
    const preset = PROTOTYPE_PRESETS[presetKey];
    if (!preset) return;
    const cloned: PrototypeProject = JSON.parse(JSON.stringify(preset));
    setProject(cloned);
    savePrototypeProject(cloned);
    setActiveScreenId(cloned.startScreenId);
    setPlayHistory([cloned.startScreenId]);
    setSelectedHotspotId(null);
    setNewScreenTemplate(cloned.device === "mobile" ? "mjkn-home" : "web-dashboard");
    flashNotice(`Preset "${cloned.name}" dimuat!`);
  };

  // Switch Edit vs Play
  const handleToggleMode = (nextMode: "edit" | "play") => {
    setMode(nextMode);
    if (nextMode === "play") {
      setActiveScreenId(project.startScreenId);
      setPlayHistory([project.startScreenId]);
      setSelectedHotspotId(null);
      setTransitionKey((k) => k + 1);
    }
  };

  // Add new screen
  const handleAddScreen = () => {
    const meta = SCREEN_TEMPLATE_CATALOG.find((t) => t.id === newScreenTemplate);
    const newId = `scr-${Date.now()}`;
    const newScreen: PrototypeScreen = {
      id: newId,
      name: `${project.screens.length + 1}. ${meta?.label.replace(/^(MJKN|Web) — /, "") || "Layar Baru"}`,
      template: newScreenTemplate,
      description: "Layar baru — klik area layar untuk memasang hotspot interaktif.",
      hotspots: [],
    };
    updateProject((prev) => ({
      ...prev,
      screens: [...prev.screens, newScreen],
    }));
    setActiveScreenId(newId);
    setSelectedHotspotId(null);
    flashNotice(`Layar "${newScreen.name}" ditambahkan`);
  };

  // Delete screen
  const handleDeleteScreen = (screenId: string) => {
    if (project.screens.length <= 1) {
      flashNotice("Minimal harus ada 1 layar di dalam prototipe");
      return;
    }
    updateProject((prev) => {
      const remaining = prev.screens
        .filter((s) => s.id !== screenId)
        .map((s) => ({
          ...s,
          hotspots: s.hotspots.filter((h) => h.targetScreenId !== screenId),
        }));
      const nextStart =
        prev.startScreenId === screenId ? remaining[0].id : prev.startScreenId;
      return {
        ...prev,
        startScreenId: nextStart,
        screens: remaining,
      };
    });
    if (activeScreenId === screenId) {
      const fallback = project.screens.find((s) => s.id !== screenId);
      if (fallback) setActiveScreenId(fallback.id);
    }
    setSelectedHotspotId(null);
  };

  // Update active screen metadata
  const updateActiveScreen = (patch: Partial<PrototypeScreen>) => {
    if (!activeScreen) return;
    updateProject((prev) => ({
      ...prev,
      screens: prev.screens.map((s) =>
        s.id === activeScreen.id ? { ...s, ...patch } : s
      ),
    }));
  };

  // Add hotspot on canvas click or button
  const handleAddHotspot = (x = 12, y = 40) => {
    if (!activeScreen) return;
    const otherScreen =
      project.screens.find((s) => s.id !== activeScreen.id) || activeScreen;
    const newHs: PrototypeHotspot = {
      id: `hs-${Date.now()}`,
      label: `Ke ${otherScreen.name.replace(/^\d+\.\s*/, "")}`,
      x,
      y,
      w: project.device === "mobile" ? 42 : 24,
      h: 10,
      targetScreenId: otherScreen.id,
      transition: "slide",
    };
    updateActiveScreen({ hotspots: [...activeScreen.hotspots, newHs] });
    setSelectedHotspotId(newHs.id);
    flashNotice("Hotspot baru ditambahkan — atur tujuan di panel kanan");
  };

  const updateHotspot = (hsId: string, patch: Partial<PrototypeHotspot>) => {
    if (!activeScreen) return;
    updateActiveScreen({
      hotspots: activeScreen.hotspots.map((h) =>
        h.id === hsId ? { ...h, ...patch } : h
      ),
    });
  };

  const deleteHotspot = (hsId: string) => {
    if (!activeScreen) return;
    updateActiveScreen({
      hotspots: activeScreen.hotspots.filter((h) => h.id !== hsId),
    });
    if (selectedHotspotId === hsId) setSelectedHotspotId(null);
  };

  // Play mode hotspot trigger
  const handleTriggerHotspot = (hs: PrototypeHotspot) => {
    setLastTransition(hs.transition);
    setTransitionKey((k) => k + 1);

    if (hs.targetScreenId === "__back__") {
      if (playHistory.length > 1) {
        const nextHist = playHistory.slice(0, -1);
        setPlayHistory(nextHist);
        setActiveScreenId(nextHist[nextHist.length - 1]);
      } else {
        flashNotice("Sudah berada di layar awal");
      }
      return;
    }

    const exists = project.screens.some((s) => s.id === hs.targetScreenId);
    if (!exists) {
      flashNotice("Layar tujuan tidak ditemukan");
      return;
    }
    setActiveScreenId(hs.targetScreenId);
    setPlayHistory((prev) => [...prev, hs.targetScreenId]);
  };

  const handlePlayBack = () => {
    if (playHistory.length <= 1) return;
    const nextHist = playHistory.slice(0, -1);
    setPlayHistory(nextHist);
    setActiveScreenId(nextHist[nextHist.length - 1]);
    setLastTransition("fade");
    setTransitionKey((k) => k + 1);
  };

  const handlePlayReset = () => {
    setActiveScreenId(project.startScreenId);
    setPlayHistory([project.startScreenId]);
    setLastTransition("fade");
    setTransitionKey((k) => k + 1);
  };

  // Export & Import JSON
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(project, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.id}-prototype.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice("Berkas JSON prototipe berhasil diunduh");
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((raw) => {
      try {
        const parsed = JSON.parse(raw) as PrototypeProject;
        if (!parsed.screens?.length) throw new Error("invalid");
        setProject(parsed);
        savePrototypeProject(parsed);
        setActiveScreenId(parsed.startScreenId || parsed.screens[0].id);
        setPlayHistory([parsed.startScreenId || parsed.screens[0].id]);
        setSelectedHotspotId(null);
        flashNotice(`Prototipe "${parsed.name}" berhasil diimpor!`);
      } catch {
        flashNotice("Gagal membaca file JSON prototipe");
      }
    });
  };

  const transitionAnimClass =
    lastTransition === "slide"
      ? "animate-in fade-in slide-in-from-right-4 duration-200"
      : lastTransition === "modal"
      ? "animate-in fade-in slide-in-from-bottom-4 duration-200"
      : lastTransition === "fade"
      ? "animate-in fade-in duration-200"
      : "";

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-sm font-semibold">
        Memuat Prototype Flow Builder...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Toast Notice */}
      {notice && (
        <div className="fixed top-16 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg">
          <Sparkles size={15} />
          <span>{notice}</span>
        </div>
      )}

      {/* Top Studio Header */}
      <header className="h-14 border-b border-slate-800 bg-slate-950/95 px-4 flex items-center justify-between gap-3 shrink-0 z-40">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition shrink-0"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Portal</span>
          </Link>

          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <GitBranch size={15} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xs sm:text-sm text-white truncate">
                  Prototype Flow Builder
                </span>
                <span className="hidden md:inline-block text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold">
                  Multi-Screen Interactive
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Preset + Mode Switcher */}
        <div className="flex items-center gap-2">
          <select
            value={PROTOTYPE_PRESETS[project.id] ? project.id : ""}
            onChange={(e) => handleSelectPreset(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 max-w-[190px] sm:max-w-[260px]"
          >
            <option value="" disabled>
              Muat Preset Skenario...
            </option>
            <optgroup label="MJKN Personalisasi (Figma 6 Skenario)">
              <option value="mjkn-all-scenarios">★ Hub Semua 6 Skenario (Figma)</option>
              <option value="mjkn-skenario-1">Skenario 1: Onboarding → Login</option>
              <option value="mjkn-skenario-2">Skenario 2: Atur Menu Pilihanmu</option>
              <option value="mjkn-rujukan">Skenario 3: Rujukan → Tiket</option>
              <option value="mjkn-skenario-4">Skenario 4: Antrean Multi-Peserta</option>
              <option value="mjkn-skenario-5">Skenario 5: Tunggakan &amp; Info Iuran</option>
              <option value="mjkn-skenario-6">Skenario 6: Pengingat Kunjungan</option>
            </optgroup>
            <optgroup label="Web Portal BPJS">
              <option value="web-portal-flow">Web BPJS: Login → Dashboard → Detail</option>
            </optgroup>
          </select>

          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => handleToggleMode("edit")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                mode === "edit"
                  ? "bg-slate-700 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sliders size={13} />
              <span>Edit Flow</span>
            </button>
            <button
              type="button"
              onClick={() => handleToggleMode("play")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                mode === "play"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Play size={13} />
              <span>Play Prototype</span>
            </button>
          </div>
        </div>

        {/* Right: Device & Export/Import */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="hidden sm:flex items-center bg-slate-900 p-0.5 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({ ...p, device: "mobile" as PrototypeDeviceMode }))
              }
              className={`p-1.5 rounded-md cursor-pointer ${
                project.device === "mobile"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Frame Mobile (375×812)"
            >
              <Smartphone size={14} />
            </button>
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({ ...p, device: "desktop" as PrototypeDeviceMode }))
              }
              className={`p-1.5 rounded-md cursor-pointer ${
                project.device === "desktop"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Frame Desktop Web"
            >
              <Monitor size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 cursor-pointer"
            title="Ekspor JSON Prototipe"
          >
            <Download size={13} />
            <span className="hidden md:inline">Ekspor</span>
          </button>

          <label
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 cursor-pointer"
            title="Impor JSON Prototipe"
          >
            <Upload size={13} />
            <span className="hidden md:inline">Impor</span>
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImportJson}
            />
          </label>
        </div>
      </header>

      {/* Quick Scenario Bar (6 Skenario MJKN Personalisasi Figma + Hub) */}
      <div className="px-4 py-2 border-b border-slate-800 bg-slate-900/90 flex items-center gap-1.5 overflow-x-auto shrink-0">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1 shrink-0">
          Skenario MJKN:
        </span>
        {(
          [
            { key: "mjkn-all-scenarios", label: "★ Semua 6 Skenario (Hub)" },
            { key: "mjkn-skenario-1", label: "Skenario 1: Onboarding" },
            { key: "mjkn-skenario-2", label: "Skenario 2: Atur Menu" },
            { key: "mjkn-rujukan", label: "Skenario 3: Rujukan" },
            { key: "mjkn-skenario-4", label: "Skenario 4: Antrean Keluarga" },
            { key: "mjkn-skenario-5", label: "Skenario 5: Info Iuran" },
            { key: "mjkn-skenario-6", label: "Skenario 6: Jadwal Kunjungan" },
            { key: "web-portal-flow", label: "Web Portal BPJS" },
          ] as const
        ).map((item) => {
          const active = project.id === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleSelectPreset(item.key)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition whitespace-nowrap cursor-pointer shrink-0 border ${
                active
                  ? "bg-[#0E64DF] text-white border-blue-400 shadow-xs"
                  : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Main 3-Column Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* LEFT SIDEBAR: Screen List & Flow Connections Map */}
        <aside className="lg:col-span-3 border-r border-slate-800 bg-slate-900/70 p-4 flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-3.5rem)]">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Layers size={14} />
                <span>Daftar Layar ({project.screens.length})</span>
              </h2>
            </div>
            <p className="text-[11px] text-slate-400">
              Pilih layar untuk mengedit hotspot dan melihat koneksi alurnya.
            </p>
          </div>

          {/* Screens & Visual Flow Connections */}
          <div className="space-y-2 flex-1">
            {project.screens.map((scr) => {
              const isActive = scr.id === activeScreen?.id;
              const isStart = scr.id === project.startScreenId;
              return (
                <div
                  key={scr.id}
                  onClick={() => {
                    setActiveScreenId(scr.id);
                    setSelectedHotspotId(null);
                    if (mode === "play") setPlayHistory([scr.id]);
                  }}
                  className={`p-3 rounded-xl border transition cursor-pointer space-y-2 ${
                    isActive
                      ? "bg-slate-800 border-emerald-500/70 ring-1 ring-emerald-500/30"
                      : "bg-slate-900 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {isStart && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-black uppercase">
                            <Flag size={9} /> Start
                          </span>
                        )}
                        <span className="text-xs font-bold text-white truncate">
                          {scr.name}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {scr.hotspots.length} hotspot terhubung
                      </span>
                    </div>

                    {mode === "edit" && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteScreen(scr.id);
                        }}
                        className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        title="Hapus layar"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>

                  {/* Mini Flow Arrows */}
                  {scr.hotspots.length > 0 && (
                    <div className="space-y-1 pt-1 border-t border-slate-800/80">
                      {scr.hotspots.map((hs) => (
                        <div
                          key={hs.id}
                          className="text-[10px] text-slate-300 flex items-center gap-1 truncate"
                        >
                          <ArrowRight size={10} className="text-emerald-400 shrink-0" />
                          <span className="truncate font-medium">{hs.label}</span>
                          <span className="text-slate-500 shrink-0">
                            ({targetNameLookup(hs.targetScreenId)})
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Add Screen Box */}
          {mode === "edit" && (
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 shrink-0">
              <label className="text-[11px] font-bold text-slate-300 block">
                Tambah Layar Baru:
              </label>
              <select
                value={newScreenTemplate}
                onChange={(e) =>
                  setNewScreenTemplate(e.target.value as PrototypeScreenTemplate)
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100"
              >
                <optgroup label="Mobile JKN Personalisasi (DS 1.1)">
                  {SCREEN_TEMPLATE_CATALOG.filter((t) => t.device === "mobile").map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Template Web BPJS Kesehatan">
                  {SCREEN_TEMPLATE_CATALOG.filter((t) => t.device === "desktop").map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </optgroup>
              </select>
              <button
                type="button"
                onClick={handleAddScreen}
                className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <Plus size={14} />
                <span>Tambah Layar</span>
              </button>
            </div>
          )}
        </aside>

        {/* CENTER STAGE: Interactive Canvas (Edit Flow or Play Prototype) */}
        <main
          className={`${
            mode === "edit" ? "lg:col-span-6" : "lg:col-span-9"
          } flex flex-col items-center justify-start p-4 sm:p-6 overflow-y-auto bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]`}
        >
          {/* Stage Toolbar */}
          <div className="w-full max-w-4xl mb-4 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-slate-800">
            {mode === "edit" ? (
              <>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <MousePointerClick size={14} className="text-emerald-400" />
                  <span>
                    Klik area mana saja di layar untuk menaruh <strong>Hotspot</strong> baru
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddHotspot(15, 45)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                >
                  <Plus size={13} />
                  <span>Hotspot Baru</span>
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handlePlayBack}
                    disabled={playHistory.length <= 1}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-white cursor-pointer"
                  >
                    <ArrowLeft size={13} />
                    <span>Kembali</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePlayReset}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    <span>Mulai Ulang</span>
                  </button>
                  <span className="text-[11px] text-slate-400 hidden sm:inline">
                    Jejak:{" "}
                    <strong className="text-emerald-400">
                      {playHistory
                        .map((id) => project.screens.find((s) => s.id === id)?.name)
                        .filter(Boolean)
                        .join(" → ")}
                    </strong>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowHints((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    showHints
                      ? "bg-blue-500/20 text-blue-300 border-blue-500/40"
                      : "bg-slate-800 text-slate-400 border-slate-700"
                  }`}
                >
                  {showHints ? <Eye size={13} /> : <EyeOff size={13} />}
                  <span>{showHints ? "Hint Hotspot: ON" : "Hint Hotspot: OFF"}</span>
                </button>
              </>
            )}
          </div>

          {/* Device Frame */}
          {activeScreen && (
            <div
              key={`${activeScreen.id}-${transitionKey}`}
              className={transitionAnimClass}
            >
              {project.device === "mobile" ? (
                <div className="w-[356px] h-[680px] bg-slate-900 rounded-[46px] p-3 border-4 border-slate-700 shadow-2xl flex flex-col">
                  <div className="w-full h-full rounded-[36px] overflow-hidden bg-white">
                    <PrototypeScreenCanvas
                      screen={activeScreen}
                      mode={mode}
                      showHotspotHints={showHints}
                      selectedHotspotId={selectedHotspotId}
                      onSelectHotspot={(hs) => setSelectedHotspotId(hs.id)}
                      onTriggerHotspot={handleTriggerHotspot}
                      onCanvasClickToAdd={handleAddHotspot}
                      targetNameLookup={targetNameLookup}
                    />
                  </div>
                </div>
              ) : (
                <div className="w-[820px] max-w-[92vw] h-[560px] bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden">
                  {/* Browser Chrome */}
                  <div className="h-9 px-3 bg-slate-800 border-b border-slate-700 flex items-center gap-2 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="ml-2 px-3 py-0.5 rounded bg-slate-900 text-[11px] font-mono text-slate-300 truncate">
                      bpjs-prototype://{activeScreen.id} — {activeScreen.name}
                    </span>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <PrototypeScreenCanvas
                      screen={activeScreen}
                      mode={mode}
                      showHotspotHints={showHints}
                      selectedHotspotId={selectedHotspotId}
                      onSelectHotspot={(hs) => setSelectedHotspotId(hs.id)}
                      onTriggerHotspot={handleTriggerHotspot}
                      onCanvasClickToAdd={handleAddHotspot}
                      targetNameLookup={targetNameLookup}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* RIGHT INSPECTOR PANEL (Edit mode only) */}
        {mode === "edit" && activeScreen && (
          <aside className="lg:col-span-3 border-l border-slate-800 bg-slate-900/70 p-4 space-y-5 overflow-y-auto max-h-[calc(100vh-3.5rem)]">
            {/* Screen Settings */}
            <div className="space-y-3 pb-4 border-b border-slate-800">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-400">
                Properti Layar Aktif
              </h3>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-semibold">Nama Layar</label>
                <input
                  type="text"
                  value={activeScreen.name}
                  onChange={(e) => updateActiveScreen({ name: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-semibold">Template Visual</label>
                <select
                  value={activeScreen.template}
                  onChange={(e) =>
                    updateActiveScreen({
                      template: e.target.value as PrototypeScreenTemplate,
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                >
                  {SCREEN_TEMPLATE_CATALOG.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={project.startScreenId === activeScreen.id}
                onClick={() => {
                  updateProject((p) => ({ ...p, startScreenId: activeScreen.id }));
                  flashNotice(`"${activeScreen.name}" ditetapkan sebagai Layar Awal`);
                }}
                className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-xs font-bold text-emerald-300 border border-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Flag size={13} />
                <span>
                  {project.startScreenId === activeScreen.id
                    ? "Ini adalah Layar Awal (Start)"
                    : "Jadikan Layar Awal (Start)"}
                </span>
              </button>
            </div>

            {/* Hotspot Inspector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  Inspektor Hotspot
                </h3>
                {selectedHotspot && (
                  <button
                    type="button"
                    onClick={() => deleteHotspot(selectedHotspot.id)}
                    className="text-[11px] font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={12} /> Hapus
                  </button>
                )}
              </div>

              {selectedHotspot ? (
                <div className="space-y-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 font-semibold">
                      Label Interaksi
                    </label>
                    <input
                      type="text"
                      value={selectedHotspot.label}
                      onChange={(e) =>
                        updateHotspot(selectedHotspot.id, { label: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 font-semibold">
                      Navigasi ke Layar Tujuan
                    </label>
                    <select
                      value={selectedHotspot.targetScreenId}
                      onChange={(e) =>
                        updateHotspot(selectedHotspot.id, {
                          targetScreenId: e.target.value,
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                    >
                      <option value="__back__">← Kembali ke Layar Sebelumnya (Back)</option>
                      {project.screens.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 font-semibold">
                      Efek Transisi
                    </label>
                    <select
                      value={selectedHotspot.transition}
                      onChange={(e) =>
                        updateHotspot(selectedHotspot.id, {
                          transition: e.target.value as PrototypeTransition,
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                    >
                      <option value="slide">Slide (Geser Kanan → Kiri)</option>
                      <option value="fade">Fade (Halus)</option>
                      <option value="modal">Modal / Bottom Sheet (Naik)</option>
                      <option value="instant">Instant (Langsung)</option>
                    </select>
                  </div>

                  {/* Position & Size sliders */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {(
                      [
                        ["x", "Posisi X (%)"],
                        ["y", "Posisi Y (%)"],
                        ["w", "Lebar (%)"],
                        ["h", "Tinggi (%)"],
                      ] as const
                    ).map(([key, label]) => (
                      <div key={key} className="space-y-1">
                        <label className="text-[10px] text-slate-400 block">
                          {label}: <strong>{selectedHotspot[key]}%</strong>
                        </label>
                        <input
                          type="range"
                          min={key === "w" || key === "h" ? 5 : 0}
                          max={key === "w" || key === "h" ? 96 : 92}
                          value={selectedHotspot[key]}
                          onChange={(e) =>
                            updateHotspot(selectedHotspot.id, {
                              [key]: Number(e.target.value),
                            })
                          }
                          className="w-full accent-emerald-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-950 border border-dashed border-slate-800 text-center space-y-2">
                  <p className="text-xs text-slate-400">
                    Pilih salah satu hotspot di layar atau klik area layar untuk memasang hotspot baru.
                  </p>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
