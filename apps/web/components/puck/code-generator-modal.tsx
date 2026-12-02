"use client";

import { useState, useMemo, useEffect } from "react";
import { Check, Code2, Copy, Download, Eye, FileCode, X } from "lucide-react";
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

export function CodeGeneratorModal({
  open,
  onClose,
  title,
  generate,
  fileSlug = "bpjs-page",
  defaultFormat = "html",
}: CodeGeneratorModalProps) {
  const [format, setFormat] = useState<CodeGenFormat>(defaultFormat);
  const [viewTab, setViewTab] = useState<"code" | "preview">("code");
  const [copied, setCopied] = useState(false);

  // Automatically select defaultFormat (e.g. "flutter" for MobPersona / Mobile) each time modal opens
  useEffect(() => {
    if (open) {
      setFormat(defaultFormat);
      setViewTab("code");
    }
  }, [open, defaultFormat]);

  const code = useMemo(() => (open ? generate(format) : ""), [open, format, generate]);
  const htmlPreview = useMemo(
    () => (open && viewTab === "preview" ? generate("html") : ""),
    [open, viewTab, generate]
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
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Code2 size={18} />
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

        {/* Format Switcher + Code/Preview Toggle */}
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
                    if (f.id === "json" && viewTab === "preview") {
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
                  ? "bg-slate-950 text-emerald-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FileCode size={13} />
              <span>Kode ({currentMeta.extension})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewTab("preview")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                viewTab === "preview"
                  ? "bg-slate-950 text-emerald-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Eye size={13} />
              <span>Pratinjau HTML</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden p-4 bg-slate-950/70">
          {viewTab === "code" ? (
            <pre className="w-full h-full max-h-[64vh] overflow-auto p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 leading-relaxed whitespace-pre">
              {code}
            </pre>
          ) : (
            <iframe
              title="Pratinjau Hasil Code Generator"
              srcDoc={htmlPreview}
              sandbox="allow-same-origin"
              className="w-full h-[64vh] rounded-xl border border-slate-700 bg-[#f8fafc]"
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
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
