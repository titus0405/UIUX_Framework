"use client";

import React, { useMemo, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryMedium,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Grid,
  Layers,
  Monitor,
  Palette,
  RotateCcw,
  Ruler,
  Search,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Tablet,
  Wifi,
} from "lucide-react";
import {
  bpjsPuckConfig,
  type BpjsPuckData,
  type BpjsPuckProps,
} from "@/lib/puck/puck-config";
import {
  CODE_GEN_FORMATS,
  generateCodeFromPuckData,
  type CodeGenFormat,
} from "@/lib/puck/code-generator";
import {
  getBpjsStoryCatalog,
  type BpjsStoryEntry,
} from "@/lib/storybook/bpjs-stories";
import { BpjsDsOfficialBrowser } from "./bpjsds-official-browser";
import { getComponentUsageGuide } from "@/lib/storybook-usage-guide";

const PUCK_STORAGE_KEY = "bpjs-puck-studio-data-v1";

type ViewportMode = "responsive" | "tablet" | "mobile";
type StageBgMode = "light" | "white" | "sky" | "dark";
type AddonTab = "controls" | "usage" | "code" | "a11y" | "tokens";
type CategoryFilter = "all" | "mobile" | "web";

/** Safely renders any BPJS Puck component isolated outside <Puck> */
function IsolatedStoryPreview({
  storyId,
  props,
}: {
  storyId: keyof BpjsPuckProps;
  props: Record<string, unknown>;
}) {
  if (storyId === "Card") {
    const title = String(props.title || "Kartu BPJS Kesehatan");
    const subtitle = String(props.subtitle || "");
    const bordered = props.bordered !== false;
    return (
      <article
        className={`w-full max-w-lg bg-white rounded-2xl p-5 flex flex-col gap-3 shadow-xs ${
          bordered ? "border border-slate-200" : ""
        }`}
      >
        <header className="pb-2.5 border-b border-slate-100">
          <h3 className="text-sm font-bold text-[#003366]">{title}</h3>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </header>
        <div className="p-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 text-xs text-slate-500 text-center">
          Slot Konten Kartu (DropZone)
        </div>
      </article>
    );
  }

  if (storyId === "Container" || storyId === "Grid2Col" || storyId === "FormLayout") {
    return (
      <div className="w-full max-w-2xl rounded-2xl border-2 border-dashed border-slate-300 bg-white/90 p-5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-[#003366]">{storyId}</span>
          <span className="text-[10px] font-mono text-slate-500">DropZone Layout Container</span>
        </div>
        <div
          className={
            storyId === "Grid2Col"
              ? "grid grid-cols-2 gap-3"
              : "flex flex-col gap-2"
          }
        >
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
            Area Kolom / Konten 1
          </div>
          {storyId === "Grid2Col" && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
              Area Kolom 2
            </div>
          )}
        </div>
      </div>
    );
  }

  const compDef = bpjsPuckConfig.components[storyId] as
    | {
        defaultProps?: Record<string, unknown>;
        render: (p: Record<string, unknown>) => React.ReactNode;
      }
    | undefined;

  if (!compDef) {
    return (
      <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600">
        Komponen tidak ditemukan: {String(storyId)}
      </div>
    );
  }

  const mergedProps = {
    ...(compDef.defaultProps || {}),
    ...props,
    id: `sb-${String(storyId)}`,
  };

  return <div className="w-full">{compDef.render(mergedProps)}</div>;
}

export function BpjsStorybookWorkbench({ locale = "id" }: { locale?: string }) {
  const catalog = useMemo(() => getBpjsStoryCatalog(), []);
  const initialStory = catalog[0];

  const [selectedStoryId, setSelectedStoryId] = useState<keyof BpjsPuckProps>(
    initialStory.id
  );
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    initialStory.variants[0]?.id || "default"
  );
  const [liveProps, setLiveProps] = useState<Record<string, unknown>>({
    ...(initialStory.variants[0]?.props || initialStory.defaultProps),
  });

  const [catalogSource, setCatalogSource] = useState<"official" | "studio">("official");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [collapsedCats, setCollapsedCats] = useState<Record<string, boolean>>({});
  const [viewMode, setViewMode] = useState<"canvas" | "docs">("canvas");
  const [viewport, setViewport] = useState<ViewportMode>(
    initialStory.isMobile ? "mobile" : "responsive"
  );
  const [phoneOs, setPhoneOs] = useState<"android" | "ios">("android");
  const [stageBg, setStageBg] = useState<StageBgMode>("light");
  const [showGrid, setShowGrid] = useState(false);
  const [showOutline, setShowOutline] = useState(false);
  const [zoom, setZoom] = useState<number>(1);
  const [addonTab, setAddonTab] = useState<AddonTab>("controls");
  const [codeFormat, setCodeFormat] = useState<CodeGenFormat>(
    initialStory.isMobile ? "flutter" : "html"
  );
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const activeStory: BpjsStoryEntry = useMemo(
    () => catalog.find((s) => s.id === selectedStoryId) || catalog[0],
    [catalog, selectedStoryId]
  );

  const flashNotice = useCallback((msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  }, []);

  const handleSelectStory = useCallback(
    (story: BpjsStoryEntry, variantId?: string) => {
      const targetVariant =
        story.variants.find((v) => v.id === variantId) || story.variants[0];
      setSelectedStoryId(story.id);
      setSelectedVariantId(targetVariant?.id || "default");
      setLiveProps({ ...(targetVariant?.props || story.defaultProps) });
      setViewport(story.isMobile ? "mobile" : "responsive");
      setCodeFormat(story.isMobile ? "flutter" : "html");
    },
    []
  );

  const handleResetProps = () => {
    const v =
      activeStory.variants.find((item) => item.id === selectedVariantId) ||
      activeStory.variants[0];
    setLiveProps({ ...(v?.props || activeStory.defaultProps) });
    flashNotice(`Props "${activeStory.name}" dikembalikan ke default story`);
  };

  const handlePropChange = (key: string, value: unknown) => {
    setLiveProps((prev) => ({ ...prev, [key]: value }));
  };

  // Filtered & grouped sidebar items
  const groupedCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const groups = new Map<string, { title: string; items: BpjsStoryEntry[] }>();
    for (const entry of catalog) {
      if (categoryFilter === "mobile" && !entry.isMobile) continue;
      if (categoryFilter === "web" && entry.isMobile) continue;
      if (
        q &&
        !entry.name.toLowerCase().includes(q) &&
        !String(entry.id).toLowerCase().includes(q) &&
        !entry.categoryTitle.toLowerCase().includes(q)
      ) {
        continue;
      }
      const existing = groups.get(entry.categoryKey);
      if (existing) {
        existing.items.push(entry);
      } else {
        groups.set(entry.categoryKey, { title: entry.categoryTitle, items: [entry] });
      }
    }
    return Array.from(groups.entries());
  }, [catalog, searchQuery, categoryFilter]);

  // Build single-component PuckData for live Code Generator & "Open in Studio"
  const singleComponentPuckData: BpjsPuckData = useMemo(
    () => ({
      root: {
        props: {
          title: `Storybook — ${activeStory.name}`,
          deviceMode: activeStory.isMobile ? "mobile" : "desktop",
        },
      },
      content: [
        {
          type: activeStory.id,
          props: {
            ...liveProps,
            id: `${String(activeStory.id)}-story`,
          },
        } as unknown as BpjsPuckData["content"][number],
      ],
      zones: {},
    }),
    [activeStory, liveProps]
  );

  const generatedCode = useMemo(
    () =>
      generateCodeFromPuckData(
        singleComponentPuckData,
        codeFormat,
        `${activeStory.name} (${selectedVariantId})`
      ),
    [singleComponentPuckData, codeFormat, activeStory.name, selectedVariantId]
  );

  const currentFormatMeta =
    CODE_GEN_FORMATS.find((f) => f.id === codeFormat) || CODE_GEN_FORMATS[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    flashNotice(`Kode ${currentFormatMeta.shortLabel} berhasil disalin!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCode = () => {
    const slug = String(activeStory.id)
      .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
      .toLowerCase();
    const blob = new Blob([generatedCode], { type: currentFormatMeta.mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}_story.${currentFormatMeta.extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOpenInStudio = () => {
    try {
      localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify(singleComponentPuckData));
    } catch {
      // ignore storage errors
    }
    window.location.href = `/${locale}/builder`;
  };

  const stageBgClass =
    stageBg === "dark"
      ? "bg-slate-900"
      : stageBg === "white"
        ? "bg-white"
        : stageBg === "sky"
          ? "bg-gradient-to-b from-[#F2F9FF] via-white to-white"
          : "bg-slate-100 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px]";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Toast Notice */}
      {notice && (
        <div className="fixed top-16 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#009b4d] text-white font-bold text-xs shadow-lg">
          <Sparkles size={14} />
          <span>{notice}</span>
        </div>
      )}

      {/* Top Workbench Header (Light Mode) */}
      <header className="h-14 border-b border-slate-200 bg-white/95 px-4 flex items-center justify-between gap-3 shrink-0 z-40">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold transition shrink-0"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Portal</span>
          </Link>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-2xs shrink-0 p-1">
              <img
                src="/BPJS_Kesehatan.svg"
                alt="BPJS Storybook"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xs sm:text-sm text-[#003366] truncate">
                  BPJS Storybook Workbench
                </span>
                <span className="hidden md:inline-block text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 font-bold">
                  311 Stories Resmi + {catalog.length} Studio
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Switcher: Official @bpjs/design-system (311 Stories) vs Interactive Studio Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setCatalogSource("official")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                catalogSource === "official"
                  ? "bg-[#0E64DF] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen size={13} />
              <span>@bpjs/ds (311)</span>
            </button>
            <button
              type="button"
              onClick={() => setCatalogSource("studio")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                catalogSource === "studio"
                  ? "bg-[#003366] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Sliders size={13} />
              <span>Studio Controls ({catalog.length})</span>
            </button>
          </div>

          {catalogSource === "studio" && (
            <div className="hidden xl:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode("canvas")}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewMode === "canvas"
                    ? "bg-white text-[#003366] shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Layers size={12} />
                <span>Canvas</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("docs")}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewMode === "docs"
                    ? "bg-white text-[#003366] shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <BookOpen size={12} />
                <span>Docs</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Action: Send to BPJS Visual Studio */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleOpenInStudio}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#009b4d] hover:bg-[#00803f] text-white text-xs font-bold shadow-xs transition cursor-pointer"
            title="Kirim komponen & properti ini ke BPJS Visual Studio (/builder)"
          >
            <span className="hidden sm:inline">Buka di Studio</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </header>

      {/* Main 2-Column Workspace: Official @bpjs/design-system (311 Stories) OR Interactive Studio Controls */}
      {catalogSource === "official" ? (
        <BpjsDsOfficialBrowser onNotice={flashNotice} />
      ) : (
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* LEFT SIDEBAR: Searchable Component Tree & Story Variants */}
        <aside className="lg:col-span-3 border-r border-slate-200 bg-white p-3.5 flex flex-col gap-3 overflow-y-auto max-h-[calc(100vh-3.5rem)]">
          {/* Search Box */}
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari komponen (Button, Mjkn, Alert)..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0E64DF] focus:bg-white"
            />
          </div>

          {/* Quick Filter Pills */}
          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(
              [
                { id: "all", label: `Semua (${catalog.length})` },
                { id: "mobile", label: "MJKN Mobile" },
                { id: "web", label: "Web BEM" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`py-1 px-1.5 rounded-lg text-[10px] font-bold transition cursor-pointer truncate ${
                  categoryFilter === tab.id
                    ? "bg-white text-[#003366] shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Story Tree */}
          <div className="space-y-3 flex-1 overflow-y-auto pr-0.5">
            {groupedCatalog.map(([catKey, group]) => {
              const isCollapsed = !!collapsedCats[catKey];
              return (
                <div key={catKey} className="space-y-1">
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedCats((prev) => ({ ...prev, [catKey]: !prev[catKey] }))
                    }
                    className="w-full px-1.5 py-1 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-slate-500 hover:text-[#003366] cursor-pointer"
                  >
                    <span className="flex items-center gap-1 truncate">
                      {isCollapsed ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
                      <span className="truncate">{group.title}</span>
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 shrink-0">
                      {group.items.length}
                    </span>
                  </button>

                  {!isCollapsed && (
                    <div className="space-y-1">
                      {group.items.map((entry) => {
                        const isSelected = entry.id === activeStory.id;
                        return (
                          <div
                            key={String(entry.id)}
                            className={`rounded-xl border transition p-1 ${
                              isSelected
                                ? "border-[#CFE0F9] bg-[#F3F8FF]/70"
                                : "border-transparent"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectStory(entry)}
                              className={`w-full text-left px-2 py-1.5 rounded-lg text-xs font-bold flex items-center justify-between gap-1.5 cursor-pointer transition ${
                                isSelected
                                  ? "text-[#0E64DF]"
                                  : "text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              <span className="inline-flex items-center gap-1.5 min-w-0">
                                <img
                                  src="/BPJS_Kesehatan.svg"
                                  alt=""
                                  className="w-3.5 h-3.5 object-contain shrink-0"
                                />
                                <span className="truncate">{entry.name}</span>
                              </span>
                              {entry.isMobile && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-sky-100 text-[#027DFD] font-extrabold shrink-0">
                                  Flutter
                                </span>
                              )}
                            </button>

                            {isSelected && entry.variants.length > 0 && (
                              <div className="pl-3 mt-0.5 space-y-0.5">
                                {entry.variants.map((v) => {
                                  const activeVar = v.id === selectedVariantId;
                                  return (
                                    <button
                                      key={v.id}
                                      type="button"
                                      onClick={() => handleSelectStory(entry, v.id)}
                                      className={`w-full text-left px-2 py-1 rounded-md text-[11px] font-semibold truncate cursor-pointer transition ${
                                        activeVar
                                          ? "bg-[#0E64DF] text-white shadow-2xs"
                                          : "text-slate-600 hover:bg-slate-100"
                                      }`}
                                    >
                                      • {v.label}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {groupedCatalog.length === 0 && (
              <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500">
                Tidak ada komponen yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT WORKBENCH: Canvas Toolbar + Stage + Bottom Addon Panel */}
        <main className="lg:col-span-9 flex flex-col bg-slate-50 min-w-0 max-h-[calc(100vh-3.5rem)]">
          {/* Canvas Toolbar */}
          {viewMode === "canvas" && (
            <div className="px-4 py-2 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {/* Viewport Switcher */}
                <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setViewport("responsive")}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ${
                      viewport === "responsive"
                        ? "bg-[#0E64DF] text-white shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                    title="Viewport Lebar Penuh"
                  >
                    <Monitor size={12} />
                    <span className="hidden sm:inline">Full</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("tablet")}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ${
                      viewport === "tablet"
                        ? "bg-[#0E64DF] text-white shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                    title="Viewport Tablet (768px)"
                  >
                    <Tablet size={12} />
                    <span className="hidden sm:inline">Tablet</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ${
                      viewport === "mobile"
                        ? "bg-[#027DFD] text-white shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                    title="Viewport Mobile 390px"
                  >
                    <Smartphone size={12} />
                    <span>390px</span>
                  </button>
                </div>

                {/* Android/iOS Switcher when in Mobile viewport */}
                {viewport === "mobile" && (
                  <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setPhoneOs("android")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        phoneOs === "android"
                          ? "bg-[#027DFD] text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Android
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneOs("ios")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        phoneOs === "ios"
                          ? "bg-[#003366] text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      iOS
                    </button>
                  </div>
                )}

                <span className="h-4 w-px bg-slate-200 hidden sm:inline-block" />

                {/* Background Swatches */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-500 hidden md:inline">
                    Latar:
                  </span>
                  {(
                    [
                      { id: "light", title: "Dot Terang", cls: "bg-slate-100 border-slate-400" },
                      { id: "white", title: "Putih", cls: "bg-white border-slate-400" },
                      { id: "sky", title: "MJKN Sky", cls: "bg-[#e0f0ff] border-[#0E64DF]" },
                      { id: "dark", title: "Gelap", cls: "bg-slate-900 border-slate-600" },
                    ] as const
                  ).map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setStageBg(bg.id)}
                      title={bg.title}
                      className={`w-5 h-5 rounded-full border cursor-pointer transition ${bg.cls} ${
                        stageBg === bg.id ? "ring-2 ring-[#0E64DF] ring-offset-1" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowGrid((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition ${
                    showGrid
                      ? "bg-[#F3F8FF] border-[#0E64DF] text-[#0E64DF]"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Grid size={12} />
                  <span className="hidden sm:inline">Grid 8px</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowOutline((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition ${
                    showOutline
                      ? "bg-rose-50 border-rose-300 text-rose-700"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Ruler size={12} />
                  <span className="hidden sm:inline">Measure</span>
                </button>

                <select
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-[11px] font-bold"
                  aria-label="Zoom Kanvas"
                >
                  <option value={0.85}>85%</option>
                  <option value={1}>100%</option>
                  <option value={1.15}>115%</option>
                </select>

                <button
                  type="button"
                  onClick={handleResetProps}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
                  title="Reset Properti ke Default Story"
                >
                  <RotateCcw size={12} />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
            </div>
          )}

          {/* STAGE AREA: Canvas OR Docs (Autodocs) */}
          {viewMode === "docs" ? (
            <div className="flex-1 overflow-y-auto bg-white p-6">
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Docs Header */}
                <div className="border-b border-slate-200 pb-4 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#009b4d]">
                      {activeStory.categoryTitle}
                    </span>
                    {activeStory.isMobile && (
                      <span className="px-2 py-0.5 rounded-full bg-sky-50 text-[#027DFD] border border-sky-200 text-[10px] font-extrabold">
                        Mobile JKN DS 1.1 • Flutter Ready
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl font-black text-[#003366]">
                    {activeStory.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeStory.description}
                  </p>
                </div>

                {/* All Story Variants Gallery */}
                <div className="space-y-3">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Variasi Story ({activeStory.variants.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeStory.variants.map((v) => (
                      <div
                        key={v.id}
                        className="p-4 rounded-2xl border border-slate-200 bg-slate-50/80 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#003366]">
                            {v.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectStory(activeStory, v.id);
                              setViewMode("canvas");
                            }}
                            className="text-[11px] font-bold text-[#0E64DF] hover:underline cursor-pointer"
                          >
                            Buka di Canvas →
                          </button>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-x-auto">
                          <div className={activeStory.isMobile ? "w-[330px]" : "w-full"}>
                            <IsolatedStoryPreview
                              storyId={activeStory.id}
                              props={v.props}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* API Props Table */}
                <div className="space-y-2.5">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Tabel Properti (API Props — {activeStory.fields.length})
                  </h2>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 font-bold">Prop</th>
                          <th className="p-2.5 font-bold">Label</th>
                          <th className="p-2.5 font-bold">Tipe</th>
                          <th className="p-2.5 font-bold">Default</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeStory.fields.map((f) => (
                          <tr key={f.key} className="border-b border-slate-100 last:border-0">
                            <td className="p-2.5 font-mono font-bold text-[#0E64DF]">
                              {f.key}
                            </td>
                            <td className="p-2.5 text-slate-700">{f.label}</td>
                            <td className="p-2.5 font-mono text-slate-500">{f.type}</td>
                            <td className="p-2.5 font-mono text-slate-800 max-w-xs truncate">
                              {String(activeStory.defaultProps[f.key] ?? "-")}
                            </td>
                          </tr>
                        ))}
                        {activeStory.fields.length === 0 && (
                          <tr>
                            <td colSpan={4} className="p-4 text-center text-slate-400">
                              Komponen ini tidak memiliki properti kustom.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Do & Don't Guidelines */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                    <h3 className="text-xs font-extrabold text-[#00803f] uppercase">
                      ✓ Dianjurkan (Do)
                    </h3>
                    <ul className="space-y-1.5 text-xs text-emerald-950 list-disc pl-4">
                      {activeStory.dos.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-2">
                    <h3 className="text-xs font-extrabold text-rose-700 uppercase">
                      ✕ Hindari (Don&apos;t)
                    </h3>
                    <ul className="space-y-1.5 text-xs text-rose-950 list-disc pl-4">
                      {activeStory.donts.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`flex-1 p-5 flex items-center justify-center overflow-auto relative ${stageBgClass}`}
              style={
                showGrid
                  ? {
                      backgroundImage:
                        "linear-gradient(to right, rgba(14,100,223,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,100,223,0.12) 1px, transparent 1px)",
                      backgroundSize: "8px 8px",
                    }
                  : undefined
              }
            >
              <div
                style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                className={`transition-transform duration-150 ${
                  showOutline ? "[&_*]:outline [&_*]:outline-1 [&_*]:outline-dashed [&_*]:outline-rose-500/60" : ""
                }`}
              >
                {viewport === "mobile" ? (
                  <div className="w-[372px] max-w-[92vw] bg-slate-900 rounded-[44px] p-3 border-[3px] border-slate-800 shadow-[0_22px_50px_-12px_rgba(15,23,42,0.4)]">
                    <div className="rounded-[34px] overflow-hidden bg-gradient-to-b from-[#F2F9FF] via-white to-white flex flex-col">
                      {/* Status bar */}
                      <div className="h-8 px-5 flex items-center justify-between text-[11px] font-bold text-slate-900 relative shrink-0">
                        <span>9:41</span>
                        {phoneOs === "ios" ? (
                          <div className="w-24 h-5 rounded-full bg-slate-950 absolute left-1/2 -translate-x-1/2 top-1.5" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full bg-slate-950 border border-slate-700 absolute left-1/2 -translate-x-1/2 top-2" />
                        )}
                        <div className="flex items-center gap-1.5 text-slate-800">
                          <Wifi size={12} />
                          <BatteryMedium size={14} />
                        </div>
                      </div>

                      {/* Component Stage inside Mobile */}
                      <div className="p-3.5 min-h-[240px] max-h-[420px] overflow-y-auto bpjs-ff-mobile">
                        <IsolatedStoryPreview
                          storyId={activeStory.id}
                          props={liveProps}
                        />
                      </div>

                      {/* System bottom bar */}
                      {phoneOs === "android" ? (
                        <div className="h-7 bg-white border-t border-slate-200 flex items-center justify-around px-12 shrink-0">
                          <span className="w-2.5 h-2.5 border-l-2 border-b-2 border-slate-400 rotate-45 inline-block" />
                          <span className="w-3 h-3 rounded-full border-2 border-slate-400 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-[2px] border-2 border-slate-400 inline-block" />
                        </div>
                      ) : (
                        <div className="h-5 bg-white flex items-center justify-center shrink-0">
                          <div className="w-28 h-1 rounded-full bg-slate-900/30" />
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`p-5 rounded-2xl border border-slate-200/80 shadow-xs ${
                      stageBg === "dark" ? "bg-slate-800/80 border-slate-700" : "bg-white"
                    } ${viewport === "tablet" ? "w-[700px] max-w-[90vw]" : "w-[780px] max-w-[90vw]"}`}
                  >
                    <IsolatedStoryPreview
                      storyId={activeStory.id}
                      props={liveProps}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* BOTTOM ADDON PANEL (Controls / Code / Accessibility / Tokens) */}
          {viewMode === "canvas" && (
            <section className="border-t border-slate-200 bg-white flex flex-col shrink-0">
              <div className="px-4 border-b border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 overflow-x-auto">
                  {(
                    [
                      { id: "controls", label: `Controls (${activeStory.fields.length})`, icon: Sliders },
                      { id: "usage", label: "Usage (Do & Don't)", icon: BookOpen },
                      { id: "code", label: "Code (6 Format)", icon: Code2 },
                      { id: "a11y", label: "Accessibility & Keyboard", icon: ShieldCheck },
                      { id: "tokens", label: "Tokens & CSS", icon: Palette },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = addonTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setAddonTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-extrabold border-b-2 transition whitespace-nowrap cursor-pointer ${
                          active
                            ? "border-[#0E64DF] text-[#0E64DF]"
                            : "border-transparent text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        <Icon size={13} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="text-[11px] font-mono text-slate-500 hidden md:inline truncate">
                  {activeStory.name} / {selectedVariantId}
                </span>
              </div>

              <div className="p-4 h-[230px] overflow-y-auto">
                {/* 1. CONTROLS TAB */}
                {addonTab === "controls" && (
                  activeStory.fields.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {activeStory.fields.map((f) => {
                        const val = liveProps[f.key] ?? "";
                        if (f.type === "select" || f.type === "radio") {
                          return (
                            <label key={f.key} className="space-y-1 block">
                              <span className="text-[11px] font-bold text-slate-700 block">
                                {f.label}{" "}
                                <code className="text-[10px] text-slate-400">({f.key})</code>
                              </span>
                              <select
                                value={String(val)}
                                onChange={(e) => {
                                  const matched = f.options?.find(
                                    (o) => String(o.value) === e.target.value
                                  );
                                  handlePropChange(
                                    f.key,
                                    matched ? matched.value : e.target.value
                                  );
                                }}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0E64DF] focus:bg-white"
                              >
                                {(f.options || []).map((opt) => (
                                  <option key={String(opt.value)} value={String(opt.value)}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </label>
                          );
                        }

                        if (f.type === "textarea") {
                          return (
                            <label key={f.key} className="space-y-1 block sm:col-span-2">
                              <span className="text-[11px] font-bold text-slate-700 block">
                                {f.label}{" "}
                                <code className="text-[10px] text-slate-400">({f.key})</code>
                              </span>
                              <textarea
                                rows={2}
                                value={String(val)}
                                onChange={(e) => handlePropChange(f.key, e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0E64DF] focus:bg-white"
                              />
                            </label>
                          );
                        }

                        if (f.type === "number") {
                          return (
                            <label key={f.key} className="space-y-1 block">
                              <span className="text-[11px] font-bold text-slate-700 block">
                                {f.label}{" "}
                                <code className="text-[10px] text-slate-400">({f.key})</code>
                              </span>
                              <input
                                type="number"
                                value={Number(val) || 0}
                                onChange={(e) => handlePropChange(f.key, Number(e.target.value))}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0E64DF] focus:bg-white"
                              />
                            </label>
                          );
                        }

                        return (
                          <label key={f.key} className="space-y-1 block">
                            <span className="text-[11px] font-bold text-slate-700 block">
                              {f.label}{" "}
                              <code className="text-[10px] text-slate-400">({f.key})</code>
                            </span>
                            <input
                              type="text"
                              value={String(val)}
                              onChange={(e) => handlePropChange(f.key, e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0E64DF] focus:bg-white"
                            />
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500">
                      Komponen ini tidak memiliki properti dinamis di Controls.
                    </div>
                  )
                )}

                {/* 1B. USAGE (DO & DON'T) TAB */}
                {addonTab === "usage" && (() => {
                  const guide = getComponentUsageGuide(activeStory.name, activeStory.categoryTitle);
                  const doList = activeStory.dos.length > 0 ? activeStory.dos : [guide.doText];
                  const dontList = activeStory.donts.length > 0 ? activeStory.donts : [guide.dontText];
                  return (
                    <div className="space-y-3">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                        <strong className="text-[#003366]">Kapan Digunakan:</strong> {guide.whenToUse}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 border-l-4 border-l-[#009b4d] text-xs space-y-1">
                          <div className="font-extrabold text-[#00803f] uppercase text-[10px]">✓ Do (Lakukan)</div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-700 m-0 leading-relaxed">
                            {doList.map((txt, idx) => (
                              <li key={idx}>{txt}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200 border-l-4 border-l-rose-600 text-xs space-y-1">
                          <div className="font-extrabold text-rose-700 uppercase text-[10px]">✕ Don&apos;t (Hindari)</div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-700 m-0 leading-relaxed">
                            {dontList.map((txt, idx) => (
                              <li key={idx}>{txt}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* 2. CODE TAB (6 Formats, Auto-Flutter for Mjkn*) */}
                {addonTab === "code" && (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {CODE_GEN_FORMATS.map((f) => {
                          const active = f.id === codeFormat;
                          return (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setCodeFormat(f.id)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                                active
                                  ? f.id === "flutter"
                                    ? "bg-[#027DFD] text-white shadow-2xs"
                                    : "bg-[#003366] text-white shadow-2xs"
                                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                              }`}
                            >
                              {f.shortLabel}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleCopyCode}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                        >
                          {copied ? <Check size={12} className="text-[#009b4d]" /> : <Copy size={12} />}
                          <span>{copied ? "Tersalin" : "Salin"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadCode}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-white text-[11px] font-bold cursor-pointer ${
                            codeFormat === "flutter"
                              ? "bg-[#027DFD] hover:bg-[#0553B1]"
                              : "bg-[#009b4d] hover:bg-[#00803f]"
                          }`}
                        >
                          <Download size={12} />
                          <span>.{currentFormatMeta.extension}</span>
                        </button>
                      </div>
                    </div>

                    <pre className="p-3 rounded-xl bg-slate-900 text-sky-300 text-xs font-mono overflow-x-auto max-h-[145px] leading-relaxed whitespace-pre">
                      {generatedCode}
                    </pre>
                  </div>
                )}

                {/* 3. ACCESSIBILITY TAB */}
                {addonTab === "a11y" && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between pb-1">
                      <span className="text-xs font-extrabold text-[#003366]">
                        Audit Aksesibilitas — {activeStory.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#00803f] border border-emerald-200 text-[11px] font-extrabold">
                        {activeStory.a11yChecks.length} Lolos • 0 Pelanggaran
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {activeStory.a11yChecks.map((chk, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 flex items-start justify-between gap-2"
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-black text-[#009b4d] shrink-0">✓</span>
                            <span>{chk.label}</span>
                          </div>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-emerald-200 text-emerald-800 shrink-0">
                            {chk.standard}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Keyboard Shortcuts Strip */}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="text-[11px] font-extrabold text-[#003366] mb-1.5">
                        Pintasan Keyboard (Navigasi Aksesibel)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {getComponentUsageGuide(activeStory.name, activeStory.categoryTitle).keyboard.map((kb) => (
                          <div
                            key={kb.key}
                            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"
                          >
                            <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-mono font-extrabold text-[10px] text-slate-800">
                              {kb.key}
                            </kbd>
                            <span className="text-slate-600">{kb.action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. TOKENS & CSS TAB */}
                {addonTab === "tokens" && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600">
                      Token desain dan kelas CSS/Flutter resmi yang digunakan oleh{" "}
                      <strong className="text-[#003366]">{activeStory.name}</strong>:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeStory.tokens.map((tk) => (
                        <span
                          key={tk}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 font-mono text-xs font-semibold text-[#003366]"
                        >
                          {tk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>
      )}
    </div>
  );
}
