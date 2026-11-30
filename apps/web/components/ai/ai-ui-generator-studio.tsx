"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  History,
  KeyRound,
  Laptop,
  Layers,
  Loader2,
  RotateCcw,
  Save,
  Server,
  Smartphone,
  Sparkles,
  Tablet,
  Wand2,
} from "lucide-react";
import {
  AI_PROMPT_SUGGESTIONS,
  LOCAL_AI_MODEL_PRESETS,
  OPENROUTER_MODEL_PRESETS,
  clearAiProviderSettings,
  generateBpjsUiFromPrompt,
  loadAiProviderSettings,
  saveAiProviderSettings,
  type AiProviderOption,
  type AiUiGenerationResult,
  type AiUiStylePreset,
} from "@/lib/ai/bpjs-ai-generator";
import {
  CODE_GEN_FORMATS,
  generateCodeFromPuckData,
  type CodeGenFormat,
} from "@/lib/puck/code-generator";

const PUCK_STORAGE_KEY = "bpjs-puck-studio-data-v1";

interface HistoryEntry {
  id: string;
  prompt: string;
  result: AiUiGenerationResult;
  createdAt: string;
}

interface ServerProvidersStatus {
  openrouter: { configured: boolean; defaultModel: string };
  localAi: { configured: boolean; defaultBaseUrl: string; defaultModel: string };
  gemini: { configured: boolean; defaultModel: string };
  openai: { configured: boolean; defaultModel: string };
}

export function AiUiGeneratorStudio({ locale = "id" }: { locale?: string }) {
  const router = useRouter();
  const [prompt, setPrompt] = useState(AI_PROMPT_SUGGESTIONS[0].prompt);
  const [stylePreset, setStylePreset] = useState<AiUiStylePreset>("auto");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Provider & Model state (OpenRouter + Local AI + Smart Engine)
  const [provider, setProvider] = useState<AiProviderOption>("openrouter");
  const [openRouterModel, setOpenRouterModel] = useState("openrouter/free");
  const [openRouterKey, setOpenRouterKey] = useState("");
  const [localBaseUrl, setLocalBaseUrl] = useState("http://127.0.0.1:11434/v1");
  const [localModel, setLocalModel] = useState("qwen2.5:7b");
  const [serverStatus, setServerStatus] = useState<ServerProvidersStatus | null>(null);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [settingsSavedBadge, setSettingsSavedBadge] = useState(false);

  const [result, setResult] = useState<AiUiGenerationResult>(() =>
    generateBpjsUiFromPrompt(AI_PROMPT_SUGGESTIONS[0].prompt, "auto")
  );
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [codeFormat, setCodeFormat] = useState<CodeGenFormat>("html");
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Restore saved provider settings from localStorage first, then read server .env.local defaults
  useEffect(() => {
    const saved = loadAiProviderSettings();
    if (saved) {
      setProvider(saved.provider || "openrouter");
      if (saved.openRouterModel) setOpenRouterModel(saved.openRouterModel);
      if (typeof saved.openRouterKey === "string") setOpenRouterKey(saved.openRouterKey);
      if (saved.localBaseUrl) setLocalBaseUrl(saved.localBaseUrl);
      if (saved.localModel) setLocalModel(saved.localModel);
      if (saved.stylePreset) setStylePreset(saved.stylePreset);
    }
    setSettingsLoaded(true);

    fetch("/api/ai-ui")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { providers?: ServerProvidersStatus } | null) => {
        if (!data?.providers) return;
        setServerStatus(data.providers);
        // Only apply server defaults when user has not saved custom settings yet
        if (!saved) {
          setOpenRouterModel(data.providers.openrouter.defaultModel);
          setLocalBaseUrl(data.providers.localAi.defaultBaseUrl);
          setLocalModel(data.providers.localAi.defaultModel);
          if (data.providers.openrouter.configured) {
            setProvider("openrouter");
          } else if (data.providers.localAi.configured) {
            setProvider("local-ai");
          } else {
            setProvider("auto");
          }
        }
      })
      .catch(() => {});
  }, []);

  // Auto-persist provider settings whenever changed after initial hydration
  useEffect(() => {
    if (!settingsLoaded) return;
    saveAiProviderSettings({
      provider,
      openRouterModel,
      openRouterKey,
      localBaseUrl,
      localModel,
      stylePreset,
    });
  }, [
    settingsLoaded,
    provider,
    openRouterModel,
    openRouterKey,
    localBaseUrl,
    localModel,
    stylePreset,
  ]);

  const handleSaveSettingsManual = () => {
    saveAiProviderSettings({
      provider,
      openRouterModel,
      openRouterKey,
      localBaseUrl,
      localModel,
      stylePreset,
    });
    setSettingsSavedBadge(true);
    setNotice("Pengaturan Provider Model AI berhasil disimpan di browser!");
    setTimeout(() => setSettingsSavedBadge(false), 2000);
    setTimeout(() => setNotice(null), 2800);
  };

  const handleResetSettings = () => {
    clearAiProviderSettings();
    setProvider(serverStatus?.openrouter.configured ? "openrouter" : "openrouter");
    setOpenRouterModel(serverStatus?.openrouter.defaultModel || "openrouter/free");
    setOpenRouterKey("");
    setLocalBaseUrl(serverStatus?.localAi.defaultBaseUrl || "http://127.0.0.1:11434/v1");
    setLocalModel(serverStatus?.localAi.defaultModel || "qwen2.5:7b");
    setStylePreset("auto");
    setNotice("Pengaturan Provider Model AI direset ke default.");
    setTimeout(() => setNotice(null), 2500);
  };

  const htmlPreview = useMemo(
    () => generateCodeFromPuckData(result.data, "html", result.title),
    [result]
  );

  const generatedCode = useMemo(
    () => generateCodeFromPuckData(result.data, codeFormat, result.title),
    [result, codeFormat]
  );

  const currentFormatMeta =
    CODE_GEN_FORMATS.find((f) => f.id === codeFormat) ?? CODE_GEN_FORMATS[0];

  const handleGenerate = async (customPrompt?: string) => {
    const activePrompt = (customPrompt ?? prompt).trim();
    if (!activePrompt) return;
    setLoading(true);
    setErrorMsg(null);

    const activeModel =
      provider === "openrouter"
        ? openRouterModel.trim()
        : provider === "local-ai"
        ? localModel.trim()
        : openRouterKey.trim()
        ? openRouterModel.trim()
        : undefined;

    try {
      const res = await fetch("/api/ai-ui", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: activePrompt,
          style: stylePreset,
          provider,
          model: activeModel,
          apiKey:
            provider === "openrouter" || provider === "auto"
              ? openRouterKey.trim() || undefined
              : undefined,
          localBaseUrl: provider === "local-ai" ? localBaseUrl.trim() : undefined,
        }),
      });

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Gagal menghasilkan UI");
      }

      const generated = (await res.json()) as AiUiGenerationResult;
      setResult(generated);
      setHistory((prev) => [
        {
          id: `hist-${Date.now()}`,
          prompt: activePrompt,
          result: generated,
          createdAt: new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
        ...prev.slice(0, 9),
      ]);
      setNotice(
        `UI "${generated.title}" dibuat via ${
          generated.engine === "openrouter"
            ? `OpenRouter (${generated.model})`
            : generated.engine === "local-ai"
            ? `AI Lokal (${generated.model})`
            : generated.engine
        }!`
      );
      setTimeout(() => setNotice(null), 3500);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Terjadi kesalahan saat generate UI.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenInPuckStudio = () => {
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(result.data));
    } catch {
      // ignore storage errors
    }
    router.push(`/${locale}/builder`);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCode = () => {
    const slug =
      result.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "bpjs-ai-ui";
    const blob = new Blob([generatedCode], { type: currentFormatMeta.mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.${currentFormatMeta.extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const engineBadge =
    result.engine === "openrouter"
      ? `OpenRouter • ${result.model || "auto"}`
      : result.engine === "local-ai"
      ? `AI Lokal • ${result.model || "ollama"}`
      : result.engine === "gemini"
      ? `Gemini AI • ${result.model || "flash"}`
      : result.engine === "openai"
      ? `OpenAI • ${result.model || "gpt-4o-mini"}`
      : "BPJS Smart Engine (Instant)";

  const viewportWidth =
    viewport === "mobile" ? "390px" : viewport === "tablet" ? "768px" : "100%";

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Toast Notice */}
      {notice && (
        <div className="fixed top-16 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg">
          <Sparkles size={15} />
          <span>{notice}</span>
        </div>
      )}

      {/* Header */}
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
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center text-white shrink-0">
              <Wand2 size={16} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xs sm:text-sm text-white truncate">
                  BPJS AI UI Generator
                </span>
                <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold truncate max-w-[260px]">
                  {engineBadge}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 hidden md:block">
                Mendukung OpenRouter, AI Lokal (Ollama / LM Studio), & BPJS Smart Engine
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleOpenInPuckStudio}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#009b4d] to-[#0E64DF] hover:brightness-110 text-white text-xs font-bold shadow-xs transition cursor-pointer"
          >
            <ExternalLink size={13} />
            <span>Edit di BPJS Studio</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* LEFT PANEL: Provider Config + Prompt Composer */}
        <aside className="lg:col-span-4 border-r border-slate-800 bg-slate-900/70 p-4 sm:p-5 flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-3.5rem)]">
          {/* Provider & Model Selector Box */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                <Cpu size={13} />
                <span>Provider Model AI</span>
              </span>
              {serverStatus?.openrouter.configured && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                  .env.local aktif
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "openrouter", label: "OpenRouter" },
                  { id: "local-ai", label: "AI Lokal" },
                  { id: "auto", label: "Otomatis" },
                  { id: "bpjs-smart-engine", label: "Smart Engine" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setProvider(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    provider === opt.id
                      ? "bg-blue-600 border-blue-500 text-white"
                      : "bg-slate-900 border-slate-800 text-slate-300 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* OpenRouter Settings */}
            {provider === "openrouter" && (
              <div className="space-y-2 pt-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 block">
                    Pilih Model OpenRouter:
                  </label>
                  <select
                    value={
                      OPENROUTER_MODEL_PRESETS.some((m) => m.id === openRouterModel)
                        ? openRouterModel
                        : "__custom__"
                    }
                    onChange={(e) => {
                      if (e.target.value !== "__custom__") {
                        setOpenRouterModel(e.target.value);
                      }
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                  >
                    {OPENROUTER_MODEL_PRESETS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                    <option value="__custom__">Model Kustom (ketik slug di bawah)</option>
                  </select>
                </div>

                <input
                  type="text"
                  value={openRouterModel}
                  onChange={(e) => setOpenRouterModel(e.target.value)}
                  placeholder="Slug model, mis. google/gemini-2.5-flash"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-mono text-emerald-300 outline-none focus:border-blue-500"
                />

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                    <KeyRound size={11} />
                    <span>
                      OpenRouter API Key{" "}
                      {serverStatus?.openrouter.configured
                        ? "(opsional — sudah ada di .env.local)"
                        : "(atau simpan di apps/web/.env.local)"}
                    </span>
                  </label>
                  <input
                    type="password"
                    value={openRouterKey}
                    onChange={(e) => setOpenRouterKey(e.target.value)}
                    placeholder={
                      serverStatus?.openrouter.configured
                        ? "Kosongkan untuk pakai OPENROUTER_API_KEY .env.local"
                        : "sk-or-v1-..."
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            {/* Local AI (Ollama / LM Studio) Settings */}
            {provider === "local-ai" && (
              <div className="space-y-2 pt-1">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLocalBaseUrl("http://127.0.0.1:11434/v1")}
                    className="flex-1 py-1 px-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-200 cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Server size={11} /> Ollama (:11434)
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocalBaseUrl("http://127.0.0.1:1234/v1")}
                    className="flex-1 py-1 px-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-200 cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Server size={11} /> LM Studio (:1234)
                  </button>
                </div>

                <input
                  type="text"
                  value={localBaseUrl}
                  onChange={(e) => setLocalBaseUrl(e.target.value)}
                  placeholder="http://127.0.0.1:11434/v1"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-mono text-slate-200"
                />

                <div className="space-y-1">
                  <select
                    value={
                      LOCAL_AI_MODEL_PRESETS.some((m) => m.id === localModel)
                        ? localModel
                        : "__custom__"
                    }
                    onChange={(e) => {
                      if (e.target.value !== "__custom__") setLocalModel(e.target.value);
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                  >
                    {LOCAL_AI_MODEL_PRESETS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                    <option value="__custom__">Model Lokal Kustom</option>
                  </select>
                  <input
                    type="text"
                    value={localModel}
                    onChange={(e) => setLocalModel(e.target.value)}
                    placeholder="Nama model lokal, mis. qwen2.5:7b"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-mono text-emerald-300"
                  />
                </div>
              </div>
            )}

            {/* Save & Reset Settings Actions */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
              <span className="text-[10px] text-slate-400">
                Tersimpan otomatis di browser
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResetSettings}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer"
                  title="Hapus pengaturan & API key tersimpan"
                >
                  <RotateCcw size={11} />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveSettingsManual}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-[10px] font-bold text-white cursor-pointer"
                >
                  {settingsSavedBadge ? <Check size={11} /> : <Save size={11} />}
                  <span>{settingsSavedBadge ? "Tersimpan" : "Simpan"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Prompt Box */}
          <div className="space-y-2">
            <label
              htmlFor="ai-ui-prompt"
              className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5"
            >
              <Sparkles size={14} />
              <span>Deskripsikan Halaman BPJS / JKN</span>
            </label>

            <textarea
              id="ai-ui-prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Contoh: Buatkan halaman pendaftaran peserta PBPU baru dengan stepper 3 tahap, upload KTP, pilihan kelas KRIS, dan tabel riwayat..."
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-emerald-500 outline-none text-xs text-white leading-relaxed resize-none"
            />

            {/* Style Preset */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: "auto", label: "Otomatis" },
                  { id: "dashboard", label: "Dashboard" },
                  { id: "form", label: "Formulir" },
                  { id: "portal", label: "Portal" },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStylePreset(st.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    stylePreset === st.id
                      ? "bg-emerald-600 border-emerald-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs">
                {errorMsg}
              </div>
            )}

            {result.fallbackReason && (
              <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 text-[11px] flex items-start gap-2">
                <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-400" />
                <span>{result.fallbackReason}</span>
              </div>
            )}

            <button
              type="button"
              disabled={loading || !prompt.trim()}
              onClick={() => handleGenerate()}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Menghubungi Model AI...</span>
                </>
              ) : (
                <>
                  <Wand2 size={15} />
                  <span>Generate UI Sekarang</span>
                </>
              )}
            </button>
          </div>

          {/* Prompt Suggestions */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Contoh Prompt Cepat BPJS:
            </span>
            <div className="grid grid-cols-1 gap-1.5">
              {AI_PROMPT_SUGGESTIONS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setPrompt(item.prompt);
                    handleGenerate(item.prompt);
                  }}
                  className="p-2.5 rounded-xl bg-slate-950/90 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 text-left transition cursor-pointer group"
                >
                  <div className="text-xs font-bold text-slate-100 group-hover:text-emerald-300">
                    {item.label}
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5">
                    {item.prompt}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Components Detected */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Layers size={12} />
              <span>Komponen BEM Terpakai ({result.componentsUsed.length})</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {result.componentsUsed.map((comp) => (
                <span
                  key={comp}
                  className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[10px] font-mono font-bold"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>

          {/* Generation History */}
          {history.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <History size={12} />
                <span>Riwayat Generasi ({history.length})</span>
              </span>
              <div className="space-y-1.5">
                {history.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      setPrompt(h.prompt);
                      setResult(h.result);
                    }}
                    className="w-full p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-200">
                      <span className="truncate">{h.result.title}</span>
                      <span className="text-[10px] text-slate-500 shrink-0 ml-2">
                        {h.createdAt}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* RIGHT PANEL: Live Preview & Multi-Framework Code Output */}
        <main className="lg:col-span-8 flex flex-col overflow-hidden bg-slate-950">
          {/* Output Toolbar */}
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/90 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setViewMode("preview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                    viewMode === "preview"
                      ? "bg-emerald-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Eye size={13} />
                  <span>Live Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("code")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                    viewMode === "code"
                      ? "bg-emerald-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Code2 size={13} />
                  <span>Kode ({currentFormatMeta.shortLabel})</span>
                </button>
              </div>

              <span className="hidden xl:inline text-xs text-slate-400 truncate max-w-sm">
                {result.summary}
              </span>
            </div>

            {viewMode === "preview" ? (
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                {(
                  [
                    { id: "desktop", icon: Laptop, title: "Desktop" },
                    { id: "tablet", icon: Tablet, title: "Tablet (768px)" },
                    { id: "mobile", icon: Smartphone, title: "Mobile (390px)" },
                  ] as const
                ).map((vp) => {
                  const Icon = vp.icon;
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => setViewport(vp.id)}
                      title={vp.title}
                      className={`p-1.5 rounded-lg cursor-pointer transition ${
                        viewport === vp.id
                          ? "bg-blue-600 text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      <Icon size={14} />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {CODE_GEN_FORMATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCodeFormat(f.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      codeFormat === f.id
                        ? "bg-blue-600 text-white"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {f.shortLabel}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white border border-slate-700 cursor-pointer"
                >
                  {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  <span>{copied ? "Tersalin" : "Salin"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCode}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer"
                >
                  <Download size={13} />
                  <span>.{currentFormatMeta.extension}</span>
                </button>
              </div>
            )}
          </div>

          {/* Output Stage */}
          <div className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]">
            {viewMode === "preview" ? (
              <div
                style={{ width: viewportWidth, transition: "width 200ms ease" }}
                className="max-w-full h-[calc(100vh-10rem)] rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-white"
              >
                <iframe
                  title={`Pratinjau AI UI: ${result.title}`}
                  srcDoc={htmlPreview}
                  sandbox="allow-same-origin"
                  className="w-full h-full border-0 bg-white"
                />
              </div>
            ) : (
              <pre className="w-full h-[calc(100vh-10rem)] overflow-auto p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-300 leading-relaxed whitespace-pre">
                {generatedCode}
              </pre>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
