"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Puck, type Data } from "@measured/puck";
import "@measured/puck/dist/index.css";
import { bpjsPuckConfig, type BpjsPuckProps } from "@/lib/puck/puck-config";
import { BPJS_PUCK_TEMPLATES } from "@/lib/puck/initial-data";
import {
  generateCodeFromFreeformNodes,
  generateCodeFromPuckData,
} from "@/lib/puck/code-generator";
import {
  convertPuckDataToFreeform,
  loadFreeformCanvas,
  saveFreeformCanvas,
  type FreeformCanvasState,
} from "@/lib/puck/freeform-utils";
import {
  AI_PROMPT_SUGGESTIONS,
  loadAiProviderSettings,
  type AiUiGenerationResult,
} from "@/lib/ai/bpjs-ai-generator";
import { CodeGeneratorModal } from "./code-generator-modal";
import { FreeformCanvasEditor } from "./freeform-canvas-editor";
import {
  ArrowLeft,
  Sparkles,
  Download,
  RotateCcw,
  Code2,
  Wand2,
  Loader2,
  X,
  LayoutGrid,
  Move,
} from "lucide-react";

const PUCK_STORAGE_KEY = "bpjs-puck-studio-data-v1";

export function PuckStudioEditor() {
  const [data, setData] = useState<Data<BpjsPuckProps>>(BPJS_PUCK_TEMPLATES.dashboard.data);
  const [isMounted, setIsMounted] = useState(false);
  const [editorMode, setEditorMode] = useState<"block" | "freeform">("block");
  const [freeformState, setFreeformState] = useState<FreeformCanvasState>({
    canvasWidth: 1120,
    canvasHeight: 900,
    preset: "desktop",
    nodes: [],
  });
  const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>("dashboard");
  const [notice, setNotice] = useState<string | null>(null);
  const [showCodeGenModal, setShowCodeGenModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const [puckVersion, setPuckVersion] = useState(0);

  // Restore saved layout from localStorage if available
  useEffect(() => {
    setIsMounted(true);
    let restoredPuck: Data<BpjsPuckProps> = BPJS_PUCK_TEMPLATES.dashboard.data;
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

    const savedFreeform = loadFreeformCanvas();
    if (savedFreeform && savedFreeform.nodes.length > 0) {
      setFreeformState(savedFreeform);
    } else {
      const nodes = convertPuckDataToFreeform(restoredPuck, 1120);
      const maxBottom = nodes.reduce((m, n) => Math.max(m, n.y + n.h + 80), 900);
      setFreeformState({
        canvasWidth: 1120,
        canvasHeight: maxBottom,
        preset: "desktop",
        nodes,
      });
    }
  }, []);

  const updateFreeform = useCallback((next: FreeformCanvasState) => {
    setFreeformState(next);
    saveFreeformCanvas(next);
  }, []);

  const syncPuckToFreeform = useCallback(
    (sourceData: Data<BpjsPuckProps>, notify = true) => {
      const w = freeformState.canvasWidth || 1120;
      const nodes = convertPuckDataToFreeform(sourceData, w);
      const maxBottom = nodes.reduce((m, n) => Math.max(m, n.y + n.h + 80), 900);
      const next: FreeformCanvasState = {
        ...freeformState,
        canvasHeight: maxBottom,
        nodes,
      };
      setFreeformState(next);
      saveFreeformCanvas(next);
      if (notify) {
        setNotice(`${nodes.length} komponen disinkronkan ke Kanvas Bebas!`);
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
    setSelectedTemplateKey(key);
    setData(tmpl.data);
    setPuckVersion((v) => v + 1);
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(tmpl.data));
    } catch {}
    if (editorMode === "freeform") {
      syncPuckToFreeform(tmpl.data, false);
    }
    showNotification(`Template "${tmpl.name}" berhasil dimuat ke kanvas BPJS Studio!`);
  };

  // Save changes
  const handlePublish = async (newData: Data<BpjsPuckProps>) => {
    setData(newData);
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(newData));
    } catch {}
    showNotification("Tata letak berhasil disimpan ke penyimpanan lokal!");
  };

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
      const tmpl = BPJS_PUCK_TEMPLATES[selectedTemplateKey] || BPJS_PUCK_TEMPLATES.dashboard;
      setData(tmpl.data);
      setPuckVersion((v) => v + 1);
      try {
        localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(tmpl.data));
      } catch {}
      showNotification(`Kanvas berhasil direset ke template ${tmpl.name}!`);
    }
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-semibold">Memuat BPJS Visual Studio...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      {/* Toast Notification */}
      {notice && (
        <div className="fixed top-16 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg animate-bounce">
          <Sparkles size={16} />
          <span>{notice}</span>
        </div>
      )}

      {/* Top Studio Control Bar */}
      <header className="h-14 border-b border-slate-800 bg-slate-950/95 backdrop-blur px-4 flex items-center justify-between shrink-0 z-40">
        {/* Left: Brand & Back */}
        <div className="flex items-center gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition"
            title="Kembali ke Portal Dokumentasi"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Kembali</span>
          </a>

          <div className="h-4 w-px bg-slate-800 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0">
              <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xs sm:text-sm tracking-tight text-white">
                  BPJS Visual Studio
                </span>
                <span className="text-[10px] px-2 py-0.2 rounded-full font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  BPJS BEM
                </span>
              </div>
              <span className="text-[10px] text-slate-400 hidden md:block">
                Drag-and-Drop Page Builder & WYSIWYG Editor
              </span>
            </div>
          </div>
        </div>

        {/* Center: Mode Switcher (Block vs Freeform) + Template Selector */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-slate-700">
            <button
              type="button"
              onClick={() => setEditorMode("block")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                editorMode === "block"
                  ? "bg-slate-700 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Mode susun blok responsif (Puck)"
            >
              <LayoutGrid size={13} />
              <span className="hidden md:inline">Block</span>
            </button>
            <button
              type="button"
              onClick={() => setEditorMode("freeform")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                editorMode === "freeform"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Mode Kanvas Bebas: geser X/Y & tarik sudut resize seperti Figma"
            >
              <Move size={13} />
              <span className="hidden md:inline">Kanvas Bebas</span>
            </button>
          </div>

          <select
            value={selectedTemplateKey}
            onChange={(e) => handleSelectTemplate(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 transition cursor-pointer max-w-[200px] sm:max-w-xs md:max-w-sm"
          >
            <optgroup label="Autentikasi (2 Template)">
              <option value="login">1. Halaman Masuk (Login)</option>
              <option value="lupa-password">2. Halaman Lupa Kata Sandi</option>
            </optgroup>
            <optgroup label="Dashboard & Penyajian Data (4 Template)">
              <option value="dashboard">3. Dashboard Utama JKN</option>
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

        {/* Right Actions: Export, Download & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title="Reset ke Default"
          >
            <RotateCcw size={15} />
          </button>

          <button
            onClick={() => setShowAiModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 hover:brightness-110 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            title="Buat Tata Letak Otomatis dengan AI UI Generator"
          >
            <Wand2 size={14} />
            <span className="hidden sm:inline">AI Generator</span>
          </button>

          <button
            onClick={handleOpenCodeGen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            title="Generate Kode HTML5, React TSX, Vue 3, Laravel Blade & JSON"
          >
            <Code2 size={14} />
            <span className="hidden sm:inline">Generate Kode</span>
          </button>

          <button
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer"
            title="Unduh Berkas JSON"
          >
            <Download size={14} />
            <span className="hidden sm:inline">JSON</span>
          </button>
        </div>
      </header>

      {/* Workspace: Block Editor (Puck) OR Freeform Canvas (Drag X/Y + 8-Way Resize) */}
      {editorMode === "block" ? (
        <div className="flex-1 overflow-hidden relative">
          <Puck
            key={`${selectedTemplateKey}-${puckVersion}`}
            config={bpjsPuckConfig}
            data={data}
            onChange={(newData) => setData(newData as Data<BpjsPuckProps>)}
            onPublish={handlePublish}
            iframe={{ enabled: false }}
            headerTitle="BPJS Design System Editor"
          />
        </div>
      ) : (
        <FreeformCanvasEditor
          state={freeformState}
          onChange={updateFreeform}
          onSyncFromPuck={() => syncPuckToFreeform(data, true)}
        />
      )}

      {/* Multi-Framework Code Generator Modal */}
      <CodeGeneratorModal
        open={showCodeGenModal}
        onClose={() => setShowCodeGenModal(false)}
        title={
          editorMode === "freeform"
            ? `Kanvas Bebas — ${BPJS_PUCK_TEMPLATES[selectedTemplateKey]?.name || "BPJS Studio"}`
            : BPJS_PUCK_TEMPLATES[selectedTemplateKey]?.name || "Kanvas BPJS Studio"
        }
        fileSlug={`bpjs-${editorMode}-${selectedTemplateKey}`}
        generate={(fmt) =>
          editorMode === "freeform"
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
              )
        }
      />

      {/* AI UI Generator Modal inside BPJS Visual Studio */}
      {showAiModal && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setShowAiModal(false)}
        >
          <div
            className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Wand2 size={18} className="text-indigo-400" />
                <h3 className="font-extrabold text-sm text-white">
                  AI UI Generator → Kanvas BPJS Studio
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <textarea
              rows={3}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Deskripsikan halaman BPJS yang ingin dibuat (mis. Dashboard klaim FKRTL dengan 3 KPI dan tabel filter)..."
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 outline-none text-xs text-white"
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
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 border border-slate-700 cursor-pointer"
                >
                  ✨ {s.label}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={aiLoading || !aiPrompt.trim()}
                onClick={() => handleAiGenerateIntoCanvas()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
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
