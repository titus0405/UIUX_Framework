"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Laptop,
  Tablet,
  Smartphone,
  Copy,
  Check,
  Code2,
  Eye,
  Info,
  Sun,
  Moon,
  RotateCw,
  Maximize2,
  Minimize2,
  Layout,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { BPJS_CATALOG_COMPONENTS } from "@/lib/bpjs-catalog";

export interface PreviewProps {
  componentName: string;
  source?: string;
  title?: string;
  category?: string;
  description?: string;
}

interface RegistryItemData {
  name: string;
  title: string;
  description: string;
  source: string;
  category: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string; content: string }[];
}

export function RegistryPreview({
  componentName,
  source = "tailkit",
  title,
  category,
  description,
}: PreviewProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "info">("preview");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loadingCode, setLoadingCode] = useState(false);
  const [codeContent, setCodeContent] = useState<string | null>(null);
  const [itemMeta, setItemMeta] = useState<RegistryItemData | null>(null);



  const displayName = title || componentName.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  const normalizedName = componentName.toLowerCase();

  // Load component source code on demand from registry.json or BPJS templates
  useEffect(() => {
    let isCancelled = false;
    setLoadingCode(true);

    const bpjsTemplates = [
      "login",
      "lupa-password",
      "dashboard",
      "data-list-filter",
      "form-single-col",
      "form-two-col",
      "wizard-form",
      "detail-page",
      "upload-file",
      "settings",
      "report",
      "error-403",
      "error-404",
      "error-500",
      "app-shell",
    ];

    if (bpjsTemplates.includes(normalizedName)) {
      fetch(`/bpjs-templates/${normalizedName}.html`)
        .then((res) => (res.ok ? res.text() : ""))
        .then((html) => {
          if (isCancelled) return;
          if (html) {
            setCodeContent(html);
          } else {
            setCodeContent(`<!-- Template BPJS Kesehatan: ${displayName} -->`);
          }
          setLoadingCode(false);
        })
        .catch(() => {
          if (!isCancelled) setLoadingCode(false);
        });
      return () => {
        isCancelled = true;
      };
    }

    // Check 40+ official BPJS components from PRD §3
    const bpjsComp = BPJS_CATALOG_COMPONENTS.find(
      (c) => c.name.toLowerCase() === normalizedName || c.id.toLowerCase() === normalizedName
    );
    if (bpjsComp) {
      setCodeContent(bpjsComp.htmlSample);
      setItemMeta({
        name: bpjsComp.name,
        title: bpjsComp.title,
        description: bpjsComp.description,
        source: bpjsComp.source,
        category: bpjsComp.category,
      });
    } else {
      setCodeContent(`<!-- Komponen BEM BPJS Kesehatan: ${displayName} -->\n<div class="${componentName}">\n  <!-- Konten Komponen Standar BPJS -->\n</div>`);
    }
    setLoadingCode(false);
    return () => {
      isCancelled = true;
    };
  }, [componentName, normalizedName, displayName]);

  const currentBpjsComp = useMemo(() => {
    return BPJS_CATALOG_COMPONENTS.find(
      (c) => c.name.toLowerCase() === normalizedName || c.id.toLowerCase() === normalizedName
    );
  }, [normalizedName]);

  const copyCode = () => {
    if (!codeContent) return;
    navigator.clipboard.writeText(codeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine category family: strictly BPJS template or BPJS component
  const categoryType = useMemo(() => {
    const n = normalizedName;
    const bpjsTemplates = [
      "login",
      "lupa-password",
      "dashboard",
      "data-list-filter",
      "form-single-col",
      "form-two-col",
      "wizard-form",
      "detail-page",
      "upload-file",
      "settings",
      "report",
      "error-403",
      "error-404",
      "error-500",
      "app-shell",
    ];
    if (bpjsTemplates.includes(n) || n.startsWith("template-") || category === "templates") {
      return "template";
    }
    return "bpjs-component";
  }, [normalizedName, category]);



  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden text-slate-800 transition-all ${
        isFullscreen ? "fixed inset-4 z-50 flex flex-col shadow-2xl" : ""
      }`}
    >
      {/* Top Bar with Component Metadata & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 bg-slate-50/90 px-4 py-3 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white p-1 border border-slate-200 flex items-center justify-center shadow-xs">
            <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-[#003366] tracking-wide">{displayName}</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200">
                {categoryType === "template"
                  ? "Template Skeleton (PRD §4)"
                  : currentBpjsComp?.prdSection
                  ? `${currentBpjsComp.prdSection} • BEM`
                  : "BPJS Design System (PRD §3)"}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-mono truncate max-w-xs sm:max-w-md">
              .{currentBpjsComp?.bemClass || componentName}
            </p>
          </div>
        </div>

        {/* Action Tabs & Fullscreen */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              onClick={() => setActiveTab("preview")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === "preview"
                  ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white font-bold shadow-xs"
                  : "text-slate-600 hover:text-[#003366]"
              }`}
            >
              <Eye size={13} />
              <span>Preview</span>
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === "code"
                  ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white font-bold shadow-xs"
                  : "text-slate-600 hover:text-[#003366]"
              }`}
            >
              <Code2 size={13} />
              <span>Markup HTML</span>
            </button>
            <button
              onClick={() => setActiveTab("info")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === "info"
                  ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white font-bold shadow-xs"
                  : "text-slate-600 hover:text-[#003366]"
              }`}
            >
              <Info size={13} />
              <span>Info & Aksesibilitas</span>
            </button>
          </div>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 transition"
            title={isFullscreen ? "Kecilkan Tampilan" : "Perbesar Layar Penuh"}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Viewport, Zoom & Theme Toolbar */}
      {activeTab === "preview" && (
        <div className="flex flex-wrap items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50 text-xs text-slate-600 gap-2">
          {/* Viewport switch */}
          <div className="flex items-center gap-1">
            <span className="text-[11px] mr-1.5 text-slate-500 font-medium">Viewport:</span>
            <button
              onClick={() => setViewport("desktop")}
              title="Desktop (100%)"
              className={`p-1.5 rounded-md transition ${viewport === "desktop" ? "bg-white/15 text-cyan-300" : "hover:bg-white/5 text-slate-400"}`}
            >
              <Laptop size={14} />
            </button>
            <button
              onClick={() => setViewport("tablet")}
              title="Tablet (768px)"
              className={`p-1.5 rounded-md transition ${viewport === "tablet" ? "bg-white/15 text-cyan-300" : "hover:bg-white/5 text-slate-400"}`}
            >
              <Tablet size={14} />
            </button>
            <button
              onClick={() => setViewport("mobile")}
              title="Mobile (380px)"
              className={`p-1.5 rounded-md transition ${viewport === "mobile" ? "bg-white/15 text-cyan-300" : "hover:bg-white/5 text-slate-400"}`}
            >
              <Smartphone size={14} />
            </button>
          </div>

          {/* Zoom controls for templates */}
          {categoryType === "template" && (
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span className="text-slate-500">Skala:</span>
              <button
                onClick={() => setZoomLevel(100)}
                className={`px-2 py-0.5 rounded transition ${zoomLevel === 100 ? "bg-cyan-500/20 text-cyan-300 font-bold" : "hover:bg-white/5"}`}
              >
                100%
              </button>
              <button
                onClick={() => setZoomLevel(80)}
                className={`px-2 py-0.5 rounded transition ${zoomLevel === 80 ? "bg-cyan-500/20 text-cyan-300 font-bold" : "hover:bg-white/5"}`}
              >
                80%
              </button>
              <button
                onClick={() => setZoomLevel(60)}
                className={`px-2 py-0.5 rounded transition ${zoomLevel === 60 ? "bg-cyan-500/20 text-cyan-300 font-bold" : "hover:bg-white/5"}`}
              >
                60% (Overview)
              </button>
            </div>
          )}

          {/* Theme & Reset */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 transition text-[11px]"
            >
              {themeMode === "dark" ? <Sun size={12} className="text-amber-400" /> : <Moon size={12} className="text-blue-400" />}
              <span>{themeMode === "dark" ? "Mode Terang" : "Mode Gelap"}</span>
            </button>
            <button
              onClick={() => {
                setZoomLevel(100);
              }}
              title="Reset zoom"
              className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition"
            >
              <RotateCw size={13} />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className={`p-4 sm:p-6 overflow-auto ${isFullscreen ? "flex-1" : ""}`}>
        {/* TAB 1: LIVE INTERACTIVE PREVIEW */}
        {activeTab === "preview" && (
          <div className="flex justify-center w-full">
            <div
              style={{
                zoom: categoryType === "template" && zoomLevel !== 100 ? `${zoomLevel}%` : undefined,
                maxWidth: viewport === "mobile" ? "390px" : viewport === "tablet" ? "768px" : "100%",
              }}
              className={`transition-all duration-300 rounded-2xl overflow-hidden border shadow-2xl w-full ${
                themeMode === "dark"
                  ? "bg-[#0b1222] text-white border-white/10"
                  : "bg-slate-50 text-slate-900 border-slate-200"
              }`}
            >
              {/* ========================================================================= */}
              {/* 1. FULL PAGE TEMPLATE RENDERERS */}
              {/* ========================================================================= */}
              {categoryType === "template" && (
                <div className="w-full flex flex-col bg-white">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#003366] text-white text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#009b4d] animate-pulse" />
                      <span className="font-bold text-white">
                        Template Resmi BPJS: {displayName}
                      </span>
                    </div>
                    <a
                      href={`/bpjs-templates/${normalizedName}.html`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-emerald-200 hover:text-white flex items-center gap-1 font-semibold underline underline-offset-2"
                    >
                      <span>Buka Tab Mandiri</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                  <iframe
                    src={`/bpjs-templates/${normalizedName}.html`}
                    title={displayName}
                    className="w-full h-[620px] border-0 bg-white"
                  />
                </div>
              )}

              {/* ========================================================================= */}
              {/* 2. REGULAR COMPONENT RENDERERS (Button, Card, Badge, etc.) */}
              {/* ========================================================================= */}
              {/* BPJS OFFICIAL BEM COMPONENTS PREVIEW (PRD §3) */}
              {categoryType === "bpjs-component" && (
                <div className="p-6 sm:p-10 w-full flex flex-col items-center justify-center">
                  <div className="w-full max-w-2xl p-6 sm:p-8 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-6 border-b border-slate-200 gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold font-mono text-[#009b4d] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            .{currentBpjsComp?.bemClass || componentName}
                          </span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="text-xs font-bold text-[#003366]">
                            {currentBpjsComp?.title || displayName}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {currentBpjsComp?.description || description}
                        </p>
                      </div>
                      <span className="self-start sm:self-auto text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                        {currentBpjsComp?.prdSection || "PRD §3"} • WCAG 2.1 AA
                      </span>
                    </div>

                    {/* Live HTML Rendering with bpjs.css */}
                    <div
                      className="w-full py-4 overflow-x-auto"
                      dangerouslySetInnerHTML={{
                        __html: codeContent || currentBpjsComp?.htmlSample || `<button type="button" class="bpjs-button">${displayName}</button>`,
                      }}
                    />

                    {/* WCAG Accessibility Note Footer */}
                    <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span>Kepatuhan Aksesibilitas: {currentBpjsComp?.wcagNote || "Kontras >= 4.5:1, keyboard operable"}</span>
                      <span className="font-mono text-emerald-700 font-semibold">Framework-Agnostic</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: HTML BEM SOURCE CODE */}
        {activeTab === "code" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600 px-1">
              <span>Markup HTML Standar BEM ({componentName}.html):</span>
              <button
                onClick={copyCode}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-semibold transition"
              >
                {copied ? <Check size={13} className="text-[#009b4d]" /> : <Copy size={13} />}
                <span>{copied ? "Tersalin!" : "Salin Kode HTML"}</span>
              </button>
            </div>
            <div className="relative rounded-xl border border-slate-800 bg-[#0f172a] p-4 max-h-[460px] overflow-auto font-mono text-xs text-emerald-300 leading-relaxed shadow-inner">
              {loadingCode ? (
                <div className="text-center py-10 text-slate-400">Memuat kode sumber...</div>
              ) : (
                <pre>
                  <code>{codeContent || "// Kode sumber tidak tersedia."}</code>
                </pre>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: METADATA & ACCESSIBILITY INFO */}
        {activeTab === "info" && (
          <div className="space-y-5 text-sm">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 shadow-2xs">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#009b4d]">
                {currentBpjsComp ? "Cara Penggunaan (Framework-Agnostic CSS)" : "Perintah Instalasi CLI"}
              </h4>
              <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono text-slate-800 shadow-2xs">
                <code>
                  {currentBpjsComp
                    ? `<link rel="stylesheet" href="/dist/bpjs.css">`
                    : `npx uif add ${componentName}`}
                </code>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      currentBpjsComp
                        ? `<link rel="stylesheet" href="/dist/bpjs.css">`
                        : `npx uif add ${componentName}`
                    );
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="text-[#009b4d] hover:text-[#007a3d] transition"
                  title="Salin sintaks"
                >
                  {copied ? <Check size={14} className="text-[#009b4d]" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 shadow-2xs">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Spesifikasi BEM PRD §3
                </span>
                <p className="text-xs text-slate-700">
                  <strong>Nama Komponen:</strong> <span className="font-mono text-[#009b4d]">.{currentBpjsComp?.bemClass || componentName}</span>
                </p>
                <p className="text-xs text-slate-700">
                  <strong>Bagian PRD:</strong> {currentBpjsComp?.prdSection || "PRD §3"}
                </p>
                <p className="text-xs text-slate-700">
                  <strong>Kategori:</strong> {currentBpjsComp?.category || category || "Komponen BPJS"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 shadow-2xs">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Standar Aksesibilitas WCAG 2.1 AA
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {currentBpjsComp?.wcagNote || "Kontras >= 4.5:1, :focus-visible jelas, keyboard navigation 100%."}
                </p>
                <div className="pt-1 flex items-center gap-1.5 text-xs text-[#009b4d] font-semibold">
                  ✓ Lolos Uji Kontras & Screen Reader
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
