"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Puck } from "@measured/puck";
import "@measured/puck/dist/index.css";
import { bpjsPuckConfig, type BpjsPuckData } from "@/lib/puck/puck-config";
import { BPJS_PUCK_TEMPLATES } from "@/lib/puck/initial-data";
import {
  generateCodeFromFreeformNodes,
  generateCodeFromPuckData,
} from "@/lib/puck/code-generator";
import {
  buildFreeformStateFromMobPersona,
  convertPuckDataToFreeform,
  finalizeFreeformMobileLayout,
  loadFreeformCanvas,
  saveFreeformCanvas,
  type FreeformCanvasState,
} from "@/lib/puck/freeform-utils";
import {
  BpjsMobPersona,
  type MobPersonaFreeformPayload,
} from "@/components/bpjs/bpjs-mob-persona";
import {
  AI_PROMPT_SUGGESTIONS,
  loadAiProviderSettings,
  type AiUiGenerationResult,
} from "@/lib/ai/bpjs-ai-generator";
import { CodeGeneratorModal } from "./code-generator-modal";
import { FreeformCanvasEditor } from "./freeform-canvas-editor";
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  Download,
  GitBranch,
  RotateCcw,
  Code2,
  Wand2,
  Loader2,
  X,
  LayoutGrid,
  Move,
  Save,
  Smartphone,
} from "lucide-react";

const PUCK_STORAGE_KEY = "bpjs-puck-studio-data-v1";
const TEMPLATE_KEY_STORAGE = "bpjs-puck-template-key-v1";

function inferTemplateKeyFromStorage(
  puckData: BpjsPuckData,
  ffState: FreeformCanvasState | null
): string {
  const entries = Object.entries(BPJS_PUCK_TEMPLATES);

  // 1. If freeform nodes exist, match by component types + distinctive props first
  if (ffState && ffState.nodes.length > 0) {
    const ffTypes = ffState.nodes.map((n) => String(n.type));
    const ffKeySig = ffTypes.join("|");
    let bestKey: string | null = null;
    let bestScore = -1;

    for (const [key, tmpl] of entries) {
      const content = tmpl.data.content || [];
      const tmplTypes = content.map((c) => String(c.type));
      let score = 0;

      if (tmplTypes.join("|") === ffKeySig) score += 10;
      const isMjknTmpl = key.startsWith("mjkn-");
      if (isMjknTmpl === (ffState.preset === "mobile")) score += 3;

      for (const node of ffState.nodes) {
        const matchItem = content.find((c) => String(c.type) === String(node.type));
        if (matchItem) {
          score += 2;
          const mProps = (matchItem.props || {}) as Record<string, unknown>;
          const nProps = (node.props || {}) as Record<string, unknown>;
          for (const field of [
            "title",
            "heading",
            "userName",
            "sectionTitle",
            "actionLabel",
            "menuCount",
            "slot1",
            "bannerTitle",
          ]) {
            if (mProps[field] !== undefined && mProps[field] === nProps[field]) {
              score += 4;
            }
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestKey = key;
      }
    }

    if (bestKey && bestScore >= 6) {
      return bestKey;
    }
  }

  // 2. Fallback: exact match on Puck root.props.title
  const savedTitle = (puckData.root as { props?: { title?: string } })?.props?.title;
  if (savedTitle) {
    const byTitle = entries.find(
      ([, tmpl]) =>
        (tmpl.data.root as { props?: { title?: string } })?.props?.title === savedTitle
    );
    if (byTitle) return byTitle[0];
  }

  return "dashboard";
}

export function PuckStudioEditor() {
  const [data, setData] = useState<BpjsPuckData>(BPJS_PUCK_TEMPLATES.dashboard.data);
  const [isMounted, setIsMounted] = useState(false);
  const [editorMode, setEditorMode] = useState<"block" | "freeform" | "mobpersona">("freeform");
  const [freeformState, setFreeformState] = useState<FreeformCanvasState>({
    canvasWidth: 1120,
    canvasHeight: 900,
    preset: "desktop",
    nodes: [],
  });
  const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>("dashboard");
  const [notice, setNotice] = useState<string | null>(null);
  const [showCodeGenModal, setShowCodeGenModal] = useState(false);
  const [mobPersonaSnapshot, setMobPersonaSnapshot] =
    useState<MobPersonaFreeformPayload | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const [puckVersion, setPuckVersion] = useState(0);

  // Restore saved layout from localStorage if available & honor ?mode= URL param
  useEffect(() => {
    setIsMounted(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const requestedMode = params.get("mode");
      if (requestedMode === "freeform" || requestedMode === "mobpersona" || requestedMode === "block") {
        setEditorMode(requestedMode);
      }
    } catch {
      // ignore URL parsing errors
    }
    let restoredPuck: BpjsPuckData = BPJS_PUCK_TEMPLATES.dashboard.data;
    try {
      const saved = localStorage.getItem(PUCK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.content) {
          restoredPuck = parsed;
          setData(parsed);
        }
      }
    } catch {
      // Fallback to default
    }

    let restoredFreeform: FreeformCanvasState | null = null;
    const savedFreeform = loadFreeformCanvas();
    if (savedFreeform && savedFreeform.nodes.length > 0) {
      const hasTrailingBottomGap =
        savedFreeform.preset === "mobile" &&
        savedFreeform.nodes.some(
          (n) =>
            n.type === "MjknBottomNav" &&
            (savedFreeform.canvasHeight - (n.y + n.h) > 20 || n.w < savedFreeform.canvasWidth)
        );
      if (hasTrailingBottomGap) {
        const finalized = finalizeFreeformMobileLayout(
          savedFreeform.nodes,
          savedFreeform.canvasWidth,
          "mobile"
        );
        const normalized: FreeformCanvasState = {
          ...savedFreeform,
          canvasHeight: finalized.canvasHeight,
          nodes: finalized.nodes,
        };
        restoredFreeform = normalized;
        setFreeformState(normalized);
        saveFreeformCanvas(normalized);
      } else {
        restoredFreeform = savedFreeform;
        setFreeformState(savedFreeform);
      }
    } else {
      const nodes = convertPuckDataToFreeform(restoredPuck, 1120);
      const maxBottom = nodes.reduce((m, n) => Math.max(m, n.y + n.h + 80), 900);
      const initialFf: FreeformCanvasState = {
        canvasWidth: 1120,
        canvasHeight: maxBottom,
        preset: "desktop",
        nodes,
      };
      restoredFreeform = initialFf;
      setFreeformState(initialFf);
    }

    // Restore active template key so dropdown & page tab always match the restored canvas
    try {
      const savedKey = localStorage.getItem(TEMPLATE_KEY_STORAGE);
      if (savedKey && BPJS_PUCK_TEMPLATES[savedKey]) {
        setSelectedTemplateKey(savedKey);
      } else {
        const inferred = inferTemplateKeyFromStorage(restoredPuck, restoredFreeform);
        setSelectedTemplateKey(inferred);
        localStorage.setItem(TEMPLATE_KEY_STORAGE, inferred);
      }
    } catch {
      setSelectedTemplateKey(inferTemplateKeyFromStorage(restoredPuck, restoredFreeform));
    }
  }, []);

  const updateFreeform = useCallback((next: FreeformCanvasState) => {
    setFreeformState(next);
    saveFreeformCanvas(next);
  }, []);

  const syncPuckToFreeform = useCallback(
    (sourceData: BpjsPuckData, notify = true) => {
      const hasMjkn =
        (sourceData.root as { props?: { deviceMode?: string } })?.props?.deviceMode ===
          "mobile" ||
        (sourceData.content || []).some((item) => String(item.type).startsWith("Mjkn"));
      const targetPreset: "desktop" | "mobile" = hasMjkn ? "mobile" : freeformState.preset;
      const w = targetPreset === "mobile" ? 390 : 1120;
      const rawNodes = convertPuckDataToFreeform(sourceData, w, targetPreset);
      const { nodes, canvasHeight } = finalizeFreeformMobileLayout(rawNodes, w, targetPreset);
      const next: FreeformCanvasState = {
        preset: targetPreset,
        canvasWidth: w,
        canvasHeight,
        nodes,
      };
      setFreeformState(next);
      saveFreeformCanvas(next);
      if (notify) {
        setNotice(`${nodes.length} komponen disinkronkan ke Kanvas Bebas (${targetPreset === "mobile" ? "Mobile 390px" : "Desktop 1120px"})!`);
        setTimeout(() => setNotice(null), 2600);
      }
    },
    [freeformState]
  );

  const showNotification = useCallback((msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3000);
  }, []);

  // Handle template switch
  const handleSelectTemplate = (key: string) => {
    if (!BPJS_PUCK_TEMPLATES[key]) return;
    const tmpl = BPJS_PUCK_TEMPLATES[key];
    const isMjknTemplate = key.startsWith("mjkn-");
    const nextData: BpjsPuckData = {
      ...tmpl.data,
      root: {
        ...(tmpl.data.root || {}),
        props: {
          ...((tmpl.data.root as { props?: Record<string, unknown> })?.props || {}),
          deviceMode: isMjknTemplate ? "mobile" : "desktop",
        },
      },
    };
    setSelectedTemplateKey(key);
    setData(nextData);
    setPuckVersion((v) => v + 1);
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(nextData));
      localStorage.setItem(TEMPLATE_KEY_STORAGE, key);
    } catch {}
    if (isMjknTemplate) {
      const rawNodes = convertPuckDataToFreeform(nextData, 390, "mobile");
      const { nodes, canvasHeight } = finalizeFreeformMobileLayout(rawNodes, 390, "mobile");
      const nextFf: FreeformCanvasState = {
        canvasWidth: 390,
        canvasHeight,
        preset: "mobile",
        nodes,
      };
      setFreeformState(nextFf);
      saveFreeformCanvas(nextFf);
      if (editorMode === "mobpersona") {
        setEditorMode("freeform");
      }
    } else if (editorMode === "freeform") {
      const nodes = convertPuckDataToFreeform(nextData, 1120, "desktop");
      const maxBottom = nodes.reduce((m, n) => Math.max(m, n.y + n.h + 80), 900);
      const nextFf: FreeformCanvasState = {
        canvasWidth: 1120,
        canvasHeight: maxBottom,
        preset: "desktop",
        nodes,
      };
      setFreeformState(nextFf);
      saveFreeformCanvas(nextFf);
    }
    showNotification(
      isMjknTemplate
        ? `Template MJKN "${tmpl.name}" otomatis disesuaikan ke tampilan Mobile (390px)!`
        : `Template "${tmpl.name}" berhasil dimuat ke kanvas BPJS Studio!`
    );
  };

  // Auto-adapt Block mode canvas to Mobile 390px whenever an MJKN component is dropped onto a Desktop canvas
  const handlePuckDataChange = useCallback(
    (newData: BpjsPuckData) => {
      const prevHadMjkn = (data.content || []).some((item) =>
        String(item.type).startsWith("Mjkn")
      );
      const nextHasMjkn = (newData.content || []).some((item) =>
        String(item.type).startsWith("Mjkn")
      );
      const currentMode = newData.root?.props?.deviceMode;

      if (!prevHadMjkn && nextHasMjkn && currentMode !== "mobile") {
        const mobileData: BpjsPuckData = {
          ...newData,
          root: {
            ...(newData.root || {}),
            props: {
              ...(newData.root?.props || {}),
              deviceMode: "mobile",
            },
          },
        };
        setData(mobileData);
        setPuckVersion((v) => v + 1);
        showNotification("Komponen MJKN terdeteksi — kanvas otomatis disesuaikan ke Mobile (390px)!");
        return;
      }

      setData(newData);
    },
    [data.content, showNotification]
  );

  // Convert active MobPersona Simulator state directly into Freeform Canvas (Mobile 390px)
  const handleEditMobPersonaInFreeform = useCallback(
    (payload: MobPersonaFreeformPayload) => {
      const { data: nextData, freeform } = buildFreeformStateFromMobPersona(
        payload.persona,
        payload.scenarioId,
        payload.contrastMode,
        payload.largeFont,
        payload.selectedServiceNames,
        payload.activeRoute
      );
      setData(nextData);
      setPuckVersion((v) => v + 1);
      const scenarioTemplateKey = `mjkn-skenario-${payload.scenarioId}`;
      setSelectedTemplateKey(scenarioTemplateKey);
      setFreeformState(freeform);
      saveFreeformCanvas(freeform);
      try {
        localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(nextData));
        localStorage.setItem(TEMPLATE_KEY_STORAGE, scenarioTemplateKey);
      } catch {}
      setEditorMode("freeform");
      showNotification(
        `MobPersona (${payload.persona.sim.shortName} • Skenario ${payload.scenarioId}) dibuka di Kanvas Bebas Mobile 390px!`
      );
    },
    [showNotification]
  );

  // Save changes
  const handlePublish = async (newData: BpjsPuckData) => {
    setData(newData);
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(newData));
    } catch {}
    showNotification("Tata letak berhasil disimpan ke penyimpanan lokal!");
  };

  // Open Flutter Code Generator directly from MobPersona Simulator
  const handleGenerateMobPersonaFlutter = useCallback(
    (payload: MobPersonaFreeformPayload) => {
      setMobPersonaSnapshot(payload);
      setShowCodeGenModal(true);
    },
    []
  );

  // Detect whether current studio design targets MobPersona / Mobile (390px) -> auto-select Flutter Dart
  const isMobileDesign =
    editorMode === "mobpersona" ||
    (editorMode === "freeform"
      ? freeformState.preset === "mobile" ||
        freeformState.canvasWidth <= 480 ||
        freeformState.nodes.some((n) => n.type.startsWith("Mjkn"))
      : selectedTemplateKey.startsWith("mjkn-") ||
        data.root?.props?.deviceMode === "mobile" ||
        (data.content || []).some((item) => String(item.type).startsWith("Mjkn")));

  // Open Multi-Framework Code Generator Modal
  const handleOpenCodeGen = () => {
    setShowCodeGenModal(true);
  };

  // Generate UI from prompt directly into Puck canvas
  const handleAiGenerateIntoCanvas = async (overridePrompt?: string) => {
    const promptText = (overridePrompt ?? aiPrompt).trim();
    if (!promptText) return;
    setAiLoading(true);
    const savedAi = loadAiProviderSettings();
    try {
      const res = await fetch("/api/ai-ui", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptText,
          style: savedAi?.stylePreset || "auto",
          provider: savedAi?.provider || "auto",
          model:
            savedAi?.provider === "local-ai"
              ? savedAi.localModel
              : savedAi?.openRouterModel || undefined,
          apiKey: savedAi?.openRouterKey || undefined,
          localBaseUrl:
            savedAi?.provider === "local-ai" ? savedAi.localBaseUrl : undefined,
        }),
      });
      if (!res.ok) throw new Error("failed");
      const generated = (await res.json()) as AiUiGenerationResult;
      setData(generated.data);
      setPuckVersion((v) => v + 1);
      try {
        localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(generated.data));
      } catch {}
      if (editorMode === "freeform") {
        syncPuckToFreeform(generated.data, false);
      }
      setShowAiModal(false);
      showNotification(`AI UI "${generated.title}" dimuat ke kanvas!`);
    } catch {
      showNotification("Gagal menghasilkan UI dari prompt.");
    } finally {
      setAiLoading(false);
    }
  };

  // Download JSON file
  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bpjs-studio-layout-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification("Berkas JSON tata letak berhasil diunduh!");
  };

  // Reset to default
  const handleReset = () => {
    if (confirm("Reset kanvas kembali ke template default?")) {
      const key = BPJS_PUCK_TEMPLATES[selectedTemplateKey] ? selectedTemplateKey : "dashboard";
      const tmpl = BPJS_PUCK_TEMPLATES[key];
      const isMjkn = key.startsWith("mjkn-");
      setData(tmpl.data);
      setPuckVersion((v) => v + 1);
      try {
        localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(tmpl.data));
        localStorage.setItem(TEMPLATE_KEY_STORAGE, key);
      } catch {}
      const targetPreset: "desktop" | "mobile" = isMjkn ? "mobile" : "desktop";
      const w = targetPreset === "mobile" ? 390 : 1120;
      const rawNodes = convertPuckDataToFreeform(tmpl.data, w, targetPreset);
      const { nodes, canvasHeight } = finalizeFreeformMobileLayout(rawNodes, w, targetPreset);
      const nextFf: FreeformCanvasState = {
        canvasWidth: w,
        canvasHeight,
        preset: targetPreset,
        nodes,
      };
      setFreeformState(nextFf);
      saveFreeformCanvas(nextFf);
      showNotification(`Kanvas berhasil direset ke template ${tmpl.name}!`);
    }
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-[#003366]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-[#0E64DF] border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-semibold">Memuat BPJS Visual Studio...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#EEF2F7] text-slate-900">
      {/* Toast Notification */}
      {notice && (
        <div className="fixed top-16 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#009b4d] text-white font-bold text-xs shadow-lg">
          <Sparkles size={15} />
          <span>{notice}</span>
        </div>
      )}

      {/* LEFT VERTICAL ICON RAIL (Codex-style Dark Navy Rail) */}
      <nav
        aria-label="Navigasi Cepat BPJS Visual Studio"
        className="w-14 bg-[#182238] text-slate-300 flex flex-col items-center justify-between py-3 shrink-0 z-50 border-r border-slate-800/80"
      >
        <div className="flex flex-col items-center gap-2">
          {/* Brand Logo */}
          <a
            href="/"
            className="w-9 h-9 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm hover:scale-105 transition mb-2"
            title="Kembali ke Portal BPJS Design System"
          >
            <img
              src="/BPJS_Kesehatan.svg"
              alt="BPJS Kesehatan"
              className="w-full h-full object-contain"
            />
          </a>

          {/* Mode Rail Buttons */}
          <button
            type="button"
            onClick={() => setEditorMode("freeform")}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition cursor-pointer ${
              editorMode === "freeform"
                ? "bg-[#2563EB] text-white shadow-md"
                : "text-slate-400 hover:text-white hover:bg-white/10"
            }`}
            title="Kanvas Bebas (Drag X/Y & Resize seperti Figma/Codex)"
          >
            <Move size={18} />
          </button>

          <button
            type="button"
            onClick={() => setEditorMode("block")}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition cursor-pointer ${
              editorMode === "block"
                ? "bg-[#2563EB] text-white shadow-md"
                : "text-slate-400 hover:text-white hover:bg-white/10"
            }`}
            title="Mode Block (Puck Drag & Drop Builder)"
          >
            <LayoutGrid size={18} />
          </button>

          <button
            type="button"
            onClick={() => setEditorMode("mobpersona")}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition cursor-pointer ${
              editorMode === "mobpersona"
                ? "bg-[#009b4d] text-white shadow-md"
                : "text-slate-400 hover:text-white hover:bg-white/10"
            }`}
            title="MobPersona (MJKN Personalisasi 6 Skenario & Auto-Flutter)"
          >
            <Smartphone size={18} />
          </button>

          <div className="w-6 h-px bg-white/15 my-1" />

          {/* Studio Tools Shortcuts */}
          <button
            type="button"
            onClick={() => setShowAiModal(true)}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            title="AI UI Generator → Kanvas"
          >
            <Wand2 size={18} />
          </button>

          <button
            type="button"
            onClick={handleOpenCodeGen}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            title={isMobileDesign ? "Generate Kode Flutter (.dart)" : "Generate Kode Multi-Framework"}
          >
            <Code2 size={18} />
          </button>

          <a
            href="/en/prototype"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition"
            title="Prototype Flow Builder"
          >
            <GitBranch size={18} />
          </a>

          <a
            href="/en/storybook"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition"
            title="BPJS Storybook Workbench"
          >
            <BookOpen size={18} />
          </a>
        </div>

        {/* Bottom Utility Icons */}
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            title="Reset Kanvas ke Template Default"
          >
            <RotateCcw size={17} />
          </button>
          <a
            href="/"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition"
            title="Keluar ke Portal Utama"
          >
            <ArrowLeft size={17} />
          </a>
        </div>
      </nav>

      {/* RIGHT MAIN SHELL: Clean White Codex Header + Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Clean White Studio Header */}
        <header className="h-14 border-b border-slate-200 bg-white px-4 flex items-center justify-between gap-3 shrink-0 z-40">
          {/* Left: Studio Name & Mode Pill */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-tight text-[#003366] truncate">
                  BPJS Visual Studio
                </span>
                <span className="hidden xl:inline-block text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-50 text-[#00803f] border border-emerald-200">
                  DS 1.1 • BEM
                </span>
              </div>
            </div>

            <div className="hidden sm:flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setEditorMode("block")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  editorMode === "block"
                    ? "bg-white text-[#003366] shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Mode susun blok responsif (Puck)"
              >
                <LayoutGrid size={13} />
                <span className="hidden md:inline">Block</span>
              </button>
              <button
                type="button"
                onClick={() => setEditorMode("freeform")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  editorMode === "freeform"
                    ? "bg-[#2563EB] text-white shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Mode Kanvas Bebas: geser X/Y & tarik sudut resize seperti Figma"
              >
                <Move size={13} />
                <span className="hidden md:inline">Kanvas Bebas</span>
              </button>
              <button
                type="button"
                onClick={() => setEditorMode("mobpersona")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  editorMode === "mobpersona"
                    ? "bg-[#009b4d] text-white shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Simulator MobPersona (MJKN Personalisasi 6 Skenario & 4 Persona)"
              >
                <Smartphone size={13} />
                <span className="hidden md:inline">MobPersona</span>
              </button>
            </div>
          </div>

          {/* Center: Template Picker */}
          <div className="flex items-center gap-2">
            <select
              value={selectedTemplateKey}
              onChange={(e) => handleSelectTemplate(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#2563EB] transition cursor-pointer max-w-[170px] sm:max-w-[230px] md:max-w-xs"
            >
              <optgroup label="MobPersona • MJKN Personalisasi (6 Skenario)">
                <option value="mjkn-skenario-1">MJKN 1: Onboarding & Masuk Akun</option>
                <option value="mjkn-skenario-2">MJKN 2: Atur Menu Pilihan (3–6)</option>
                <option value="mjkn-skenario-3">MJKN 3: Rujukan Aktif → Antrean</option>
                <option value="mjkn-skenario-4">MJKN 4: Antrean Aktif Multi-Peserta</option>
                <option value="mjkn-skenario-5">MJKN 5: Tunggakan & Info Iuran</option>
                <option value="mjkn-skenario-6">MJKN 6: Pengingat Jadwal Kunjungan</option>
              </optgroup>
              <optgroup label="@bpjs/design-system SaaS Pages (6 Template)">
                <option value="saas-app-shell">SaaS 1: App Shell (Sidebar & Metric)</option>
                <option value="saas-data-grid">SaaS 2: Data Grid & Filter Pills</option>
                <option value="saas-details">SaaS 3: Detail Peserta (Description List)</option>
                <option value="saas-form">SaaS 4: Formulir Modern (Radio Card & OTP)</option>
                <option value="saas-login">SaaS 5: Login Modern (@bpjs/ds)</option>
                <option value="saas-signup">SaaS 6: Daftar Akun (Password Meter & OTP)</option>
              </optgroup>
              <optgroup label="Autentikasi (2 Template)">
                <option value="login">1. Halaman Masuk (Login)</option>
                <option value="lupa-password">2. Halaman Lupa Kata Sandi</option>
              </optgroup>
              <optgroup label="Dashboard & Penyajian Data (4 Template)">
                <option value="dashboard">3. Dashboard Utama JKN (Audit SMKI)</option>
                <option value="data-list-filter">4. Daftar Data (Filter & Paginasi)</option>
                <option value="detail-page">8. Detail Data Peserta</option>
                <option value="report">11. Cetak & Rekapitulasi Laporan</option>
              </optgroup>
              <optgroup label="Formulir & Masukan (4 Template)">
                <option value="form-single-col">5. Formulir Satu Kolom</option>
                <option value="form-two-col">6. Formulir Dua Kolom</option>
                <option value="wizard-form">7. Formulir Bertahap (Wizard Form)</option>
                <option value="upload-file">9. Unggah Berkas & Dokumen</option>
              </optgroup>
              <optgroup label="Pengaturan & Shell (2 Template)">
                <option value="settings">10. Pengaturan Aplikasi (Settings)</option>
                <option value="app-shell">15. Kerangka Aplikasi (App Shell)</option>
              </optgroup>
              <optgroup label="Galat / Error HTTP (3 Template)">
                <option value="error-403">12. Galat 403 (Akses Ditolak)</option>
                <option value="error-404">13. Galat 404 (Halaman Tidak Ditemukan)</option>
                <option value="error-500">14. Galat 500 (Gangguan Server)</option>
              </optgroup>
              <optgroup label="Kanvas Desain">
                <option value="blank">⬜ Kanvas Kosong (Mulai dari Nol)</option>
              </optgroup>
            </select>
          </div>

          {/* Right Actions: AI, JSON, Save & Primary CTA */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowAiModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition cursor-pointer"
              title="Buat Tata Letak Otomatis dengan AI UI Generator"
            >
              <Wand2 size={14} />
              <span className="hidden lg:inline">AI UI</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition cursor-pointer"
              title="Unduh Berkas JSON"
            >
              <Download size={14} />
              <span className="hidden xl:inline">JSON</span>
            </button>

            <button
              type="button"
              onClick={() => handlePublish(data)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#00803f] border border-emerald-200 text-xs font-bold transition cursor-pointer"
              title="Simpan tata letak ke penyimpanan lokal"
            >
              <Save size={14} />
              <span className="hidden md:inline">Simpan</span>
            </button>

            <button
              type="button"
              onClick={handleOpenCodeGen}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-white text-xs font-bold shadow-xs transition cursor-pointer ${
                isMobileDesign
                  ? "bg-[#2563EB] hover:bg-[#1D4ED8]"
                  : "bg-[#2563EB] hover:bg-[#1D4ED8]"
              }`}
              title={
                isMobileDesign
                  ? "Otomatis Generate Kode Flutter (.dart) untuk MobPersona / Mobile JKN"
                  : "Generate Kode HTML5, React TSX, Vue 3, Laravel Blade, Flutter Dart & JSON"
              }
            >
              <Code2 size={14} />
              <span className="hidden sm:inline">
                {isMobileDesign ? "Generate Flutter" : "Generate Kode"}
              </span>
            </button>
          </div>
        </header>

        {/* Workspace: Block Editor (Puck) OR Freeform Canvas OR MobPersona Simulator */}
        {editorMode === "block" ? (
          <div className="flex-1 overflow-hidden relative">
            <Puck
              key={`${selectedTemplateKey}-${puckVersion}`}
              config={bpjsPuckConfig}
              data={data}
              onChange={(newData) => handlePuckDataChange(newData as BpjsPuckData)}
              onPublish={handlePublish}
              iframe={{ enabled: false }}
              headerTitle="BPJS Design System Editor"
            />
          </div>
        ) : editorMode === "freeform" ? (
          <FreeformCanvasEditor
            state={freeformState}
            onChange={updateFreeform}
            onSyncFromPuck={() => syncPuckToFreeform(data, true)}
            pageName={BPJS_PUCK_TEMPLATES[selectedTemplateKey]?.name || "Kanvas BPJS Studio"}
            selectedTemplateKey={selectedTemplateKey}
            onSelectTemplate={handleSelectTemplate}
          />
        ) : (
          <div className="flex-1 overflow-y-auto bg-[#EEF2F7] p-3 sm:p-5 text-slate-900">
            <div className="max-w-7xl mx-auto">
              <BpjsMobPersona
                standalone
                studioEmbedded
                onEditInFreeform={handleEditMobPersonaInFreeform}
                onGenerateFlutter={handleGenerateMobPersonaFlutter}
                onStateChange={setMobPersonaSnapshot}
              />
            </div>
          </div>
        )}
      </div>

      {/* Multi-Framework Code Generator Modal (Auto-Flutter for MobPersona / Mobile) */}
      <CodeGeneratorModal
        open={showCodeGenModal}
        onClose={() => setShowCodeGenModal(false)}
        defaultFormat={isMobileDesign ? "flutter" : "html"}
        title={
          editorMode === "mobpersona" && mobPersonaSnapshot
            ? `MobPersona (${mobPersonaSnapshot.persona.sim.shortName} • Skenario ${mobPersonaSnapshot.scenarioId})`
            : editorMode === "freeform"
              ? `Kanvas Bebas — ${BPJS_PUCK_TEMPLATES[selectedTemplateKey]?.name || "BPJS Studio"}`
              : BPJS_PUCK_TEMPLATES[selectedTemplateKey]?.name || "Kanvas BPJS Studio"
        }
        fileSlug={
          editorMode === "mobpersona" && mobPersonaSnapshot
            ? `mjkn_${mobPersonaSnapshot.persona.id}_skenario_${mobPersonaSnapshot.scenarioId}`
            : isMobileDesign
              ? `mjkn_${selectedTemplateKey.replace(/-/g, "_")}`
              : `bpjs-${editorMode}-${selectedTemplateKey}`
        }
        generate={(fmt) => {
          if (editorMode === "mobpersona" && mobPersonaSnapshot) {
            const { data: mpData } = buildFreeformStateFromMobPersona(
              mobPersonaSnapshot.persona,
              mobPersonaSnapshot.scenarioId,
              mobPersonaSnapshot.contrastMode,
              mobPersonaSnapshot.largeFont,
              mobPersonaSnapshot.selectedServiceNames,
              mobPersonaSnapshot.activeRoute
            );
            return generateCodeFromPuckData(
              mpData,
              fmt,
              `MobPersona ${mobPersonaSnapshot.persona.sim.shortName} Skenario ${mobPersonaSnapshot.scenarioId}`
            );
          }
          return editorMode === "freeform"
            ? generateCodeFromFreeformNodes(
                freeformState.nodes,
                freeformState.canvasWidth,
                freeformState.canvasHeight,
                fmt,
                BPJS_PUCK_TEMPLATES[selectedTemplateKey]?.name || "Kanvas Bebas BPJS Kesehatan"
              )
            : generateCodeFromPuckData(
                data,
                fmt,
                BPJS_PUCK_TEMPLATES[selectedTemplateKey]?.name || "Halaman BPJS Kesehatan"
              );
        }}
      />

      {/* AI UI Generator Modal inside BPJS Visual Studio (Light Mode) */}
      {showAiModal && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
          onClick={() => setShowAiModal(false)}
        >
          <div
            className="w-full max-w-xl bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xl text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Wand2 size={18} className="text-[#2563EB]" />
                <h3 className="font-extrabold text-sm text-[#003366]">
                  AI UI Generator → Kanvas BPJS Studio
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <textarea
              rows={3}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Deskripsikan halaman BPJS yang ingin dibuat (mis. Dashboard klaim FKRTL dengan 3 KPI dan tabel filter)..."
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-[#2563EB] focus:bg-white outline-none text-xs text-slate-900"
            />

            <div className="flex flex-wrap gap-1.5">
              {AI_PROMPT_SUGGESTIONS.slice(0, 4).map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setAiPrompt(s.prompt);
                    handleAiGenerateIntoCanvas(s.prompt);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#F3F8FF] text-[11px] font-semibold text-slate-700 hover:text-[#2563EB] border border-slate-200 cursor-pointer transition"
                >
                  ✨ {s.label}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={aiLoading || !aiPrompt.trim()}
                onClick={() => handleAiGenerateIntoCanvas()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
              >
                {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
                <span>{aiLoading ? "Menyusun..." : "Generate ke Kanvas"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
