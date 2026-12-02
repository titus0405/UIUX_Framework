"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Check,
  Code2,
  Columns2,
  Copy,
  Download,
  Eye,
  FileCode,
  Smartphone,
  Wifi,
  BatteryMedium,
  X,
} from "lucide-react";
import {
  CODE_GEN_FORMATS,
  type CodeGenFormat,
} from "@/lib/puck/code-generator";

export interface CodeGeneratorModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  generate: (format: CodeGenFormat) => string;
  fileSlug?: string;
  defaultFormat?: CodeGenFormat;
}

const FLUTTER_PHONE_OVERRIDE_CSS = `
<style id="flutter-phone-preview-override">
  html, body.bpjs-page {
    margin: 0 !important;
    padding: 0 !important;
    background: linear-gradient(180deg, #f2f9ff 0%, #ffffff 42%) !important;
    min-height: 100vh !important;
    overflow-x: hidden !important;
  }
  body.bpjs-page > main {
    max-width: 100% !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    gap: 0 !important;
  }
  .bpjs-mobile-shell {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    padding: 12px 14px 86px 14px !important;
    min-height: 100vh !important;
  }
  .bpjs-freeform-canvas {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    padding: 12px 14px 88px 14px !important;
    min-height: 100vh !important;
    height: auto !important;
    background: linear-gradient(180deg, #f2f9ff 0%, #ffffff 42%) !important;
  }
  .bpjs-freeform-canvas .bpjs-ff-node:not(:has(.mjkn-bnav)) {
    position: static !important;
    left: auto !important;
    top: auto !important;
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    overflow: visible !important;
  }
  .mjkn-bnav {
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    z-index: 50 !important;
    border-radius: 0 !important;
    box-shadow: 0 -4px 16px rgba(15, 23, 42, 0.08) !important;
    padding: 8px 12px 10px 12px !important;
  }
  .bpjs-ff-node:has(.mjkn-bnav) {
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    top: auto !important;
    width: 100% !important;
    height: auto !important;
    z-index: 60 !important;
    border-radius: 0 !important;
    overflow: visible !important;
  }
  /* Scrollbar halus ala mobile */
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-thumb { background: rgba(100, 116, 139, 0.25); border-radius: 999px; }
</style>
`;

function injectFlutterPhoneCss(html: string): string {
  if (!html) return "";
  if (html.includes("</head>")) {
    return html.replace("</head>", `${FLUTTER_PHONE_OVERRIDE_CSS}\n</head>`);
  }
  return `${FLUTTER_PHONE_OVERRIDE_CSS}\n${html}`;
}

export function CodeGeneratorModal({
  open,
  onClose,
  title,
  generate,
  fileSlug = "bpjs-page",
  defaultFormat = "html",
}: CodeGeneratorModalProps) {
  const [format, setFormat] = useState<CodeGenFormat>(defaultFormat);
  const [viewTab, setViewTab] = useState<"code" | "split" | "preview">(
    defaultFormat === "flutter" ? "split" : "code"
  );
  const [phoneOs, setPhoneOs] = useState<"android" | "ios">("android");
  const [copied, setCopied] = useState(false);

  const isFlutterMode = format === "flutter" || defaultFormat === "flutter";

  // Automatically select defaultFormat (and Split View for MobPersona Flutter) each time modal opens
  useEffect(() => {
    if (open) {
      setFormat(defaultFormat);
      setViewTab(defaultFormat === "flutter" ? "split" : "code");
    }
  }, [open, defaultFormat]);

  const code = useMemo(() => (open ? generate(format) : ""), [open, format, generate]);
  const htmlPreview = useMemo(
    () => (open && (viewTab === "preview" || viewTab === "split") ? generate("html") : ""),
    [open, viewTab, generate]
  );
  const flutterPhoneHtml = useMemo(
    () => (isFlutterMode ? injectFlutterPhoneCss(htmlPreview) : htmlPreview),
    [isFlutterMode, htmlPreview]
  );

  const currentMeta =
    CODE_GEN_FORMATS.find((f) => f.id === format) ?? CODE_GEN_FORMATS[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: currentMeta.mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileSlug}.${currentMeta.extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const flutterPhoneStage = (compact = false) => (
    <div className="h-full flex flex-col items-center justify-start gap-3 p-3 sm:p-4 rounded-xl border border-slate-200 bg-slate-100 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px] overflow-y-auto">
      {/* Mini Mobile Preview Controls */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#027DFD]" />
          <span className="text-[11px] font-extrabold text-[#003366]">
            {phoneOs === "android" ? "Flutter Material 3" : "Flutter Cupertino"} • 390×844
          </span>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setPhoneOs("android")}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer ${
              phoneOs === "android"
                ? "bg-[#027DFD] text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Android
          </button>
          <button
            type="button"
            onClick={() => setPhoneOs("ios")}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer ${
              phoneOs === "ios"
                ? "bg-[#003366] text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            iOS
          </button>
        </div>
      </div>

      {/* Realistic Smartphone Frame (Full Preview = exact 390px inner viewport) */}
      <div
        className={`${
          compact ? "w-[356px] h-[590px]" : "w-[418px] h-[660px]"
        } max-w-full bg-slate-900 rounded-[44px] p-[11px] border-[3px] border-slate-800 shadow-[0_22px_50px_-12px_rgba(15,23,42,0.45)] flex flex-col shrink-0`}
      >
        <div className="w-full h-full rounded-[34px] overflow-hidden bg-[#f2f9ff] flex flex-col relative">
          {/* Top Status Bar */}
          <div className="h-8 px-5 bg-[#f2f9ff] text-slate-900 flex items-center justify-between text-[11px] font-bold shrink-0 relative">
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

          {/* Live App Viewport (with Docked BottomAppBar) */}
          <div className="flex-1 overflow-hidden bg-white">
            <iframe
              title="Pratinjau Flutter Mobile JKN"
              srcDoc={flutterPhoneHtml}
              sandbox="allow-same-origin"
              className="w-full h-full border-0 bg-[#f2f9ff]"
            />
          </div>

          {/* System Bottom Navigation Bar (Android 3-Button vs iOS Home Indicator) */}
          {phoneOs === "android" ? (
            <div className="h-7 bg-white border-t border-slate-200 flex items-center justify-around px-12 shrink-0 text-slate-500">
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
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="codegen-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                isFlutterMode
                  ? "bg-sky-500/15 border-sky-400/30 text-sky-400"
                  : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
              }`}
            >
              {isFlutterMode ? <Smartphone size={18} /> : <Code2 size={18} />}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  id="codegen-modal-title"
                  className="font-extrabold text-sm sm:text-base text-white truncate"
                >
                  Code Generator Multi-Framework — {title}
                </h3>
                {defaultFormat === "flutter" && (
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/40 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                    Auto: Flutter (MobPersona Mobile)
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {currentMeta.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            aria-label="Tutup Code Generator"
          >
            <X size={18} />
          </button>
        </div>

        {/* Format Switcher + Code/Split/Preview Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {CODE_GEN_FORMATS.map((f) => {
              const active = f.id === format;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFormat(f.id);
                    if (f.id === "json" && viewTab !== "code") {
                      setViewTab("code");
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    active
                      ? f.id === "flutter"
                        ? "bg-[#027DFD] text-white shadow-xs"
                        : "bg-emerald-600 text-white shadow-xs"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {f.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button
              type="button"
              onClick={() => setViewTab("code")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                viewTab === "code"
                  ? isFlutterMode
                    ? "bg-slate-950 text-sky-400"
                    : "bg-slate-950 text-emerald-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FileCode size={13} />
              <span>Kode ({currentMeta.extension})</span>
            </button>

            {format !== "json" && (
              <button
                type="button"
                onClick={() => setViewTab("split")}
                className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                  viewTab === "split"
                    ? isFlutterMode
                      ? "bg-slate-950 text-sky-400"
                      : "bg-slate-950 text-emerald-400"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Tampilkan Kode dan Pratinjau secara berdampingan"
              >
                <Columns2 size={13} />
                <span>{isFlutterMode ? "Split (Dart + HP)" : "Split View"}</span>
              </button>
            )}

            <button
              type="button"
              disabled={format === "json"}
              onClick={() => setViewTab("preview")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer disabled:opacity-40 ${
                viewTab === "preview"
                  ? isFlutterMode
                    ? "bg-slate-950 text-sky-400"
                    : "bg-slate-950 text-emerald-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {isFlutterMode ? <Smartphone size={13} /> : <Eye size={13} />}
              <span>{isFlutterMode ? "Pratinjau Flutter" : "Pratinjau HTML"}</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden p-4 bg-slate-950/70">
          {viewTab === "code" ? (
            <pre
              className={`w-full h-full max-h-[66vh] overflow-auto p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono leading-relaxed whitespace-pre ${
                isFlutterMode ? "text-sky-300" : "text-emerald-300"
              }`}
            >
              {code}
            </pre>
          ) : viewTab === "split" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[66vh]">
              <pre
                className={`lg:col-span-7 h-full overflow-auto p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono leading-relaxed whitespace-pre ${
                  isFlutterMode ? "text-sky-300" : "text-emerald-300"
                }`}
              >
                {code}
              </pre>
              <div className="lg:col-span-5 h-full overflow-hidden">
                {isFlutterMode ? (
                  flutterPhoneStage(true)
                ) : (
                  <iframe
                    title="Pratinjau Hasil Code Generator"
                    srcDoc={htmlPreview}
                    sandbox="allow-same-origin"
                    className="w-full h-full rounded-xl border border-slate-700 bg-[#f8fafc]"
                  />
                )}
              </div>
            </div>
          ) : isFlutterMode ? (
            <div className="h-[66vh]">{flutterPhoneStage(false)}</div>
          ) : (
            <iframe
              title="Pratinjau Hasil Code Generator"
              srcDoc={htmlPreview}
              sandbox="allow-same-origin"
              className="w-full h-[66vh] rounded-xl border border-slate-700 bg-[#f8fafc]"
            />
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-t border-slate-800 bg-slate-950/80 shrink-0">
          <span className="text-[11px] font-mono text-slate-400">
            Berkas: <strong className="text-slate-200">{fileSlug}.{currentMeta.extension}</strong> •{" "}
            {code.split("\n").length} baris
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition cursor-pointer"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? "Kode Tersalin!" : "Salin Kode"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white transition cursor-pointer ${
                isFlutterMode
                  ? "bg-[#027DFD] hover:bg-[#0553B1]"
                  : "bg-emerald-600 hover:bg-emerald-500"
              }`}
            >
              <Download size={14} />
              <span>Unduh .{currentMeta.extension}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
