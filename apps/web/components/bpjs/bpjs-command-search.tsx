"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Blocks,
  BookOpen,
  Check,
  Copy,
  Layers,
  LayoutTemplate,
  Palette,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { BPJS_CATALOG_COMPONENTS } from "@/lib/bpjs-catalog";
import { BPJS_TEMPLATES_DATA } from "@/lib/templates-data";
import { BPJS_UX_PATTERNS } from "@/lib/bpjs-patterns-data";

type SearchKind = "Halaman" | "UX Pattern" | "Komponen" | "Template" | "Token";

interface SearchResultItem {
  id: string;
  kind: SearchKind;
  title: string;
  subtitle: string;
  keywords: string;
  href?: string;
  modalEvent?: string;
  copyText?: string;
  swatch?: string;
}

const CORE_TOKENS: { name: string; value: string; desc: string; swatch?: string }[] = [
  { name: "--bpjs-primary", value: "#0e64df", desc: "Warna aksi utama, tautan, & fokus", swatch: "#0e64df" },
  { name: "--bpjs-accent-green", value: "#009b4d", desc: "Identitas hijau BPJS & status disetujui", swatch: "#009b4d" },
  { name: "--bpjs-navy", value: "#003366", desc: "Heading utama & App Bar korporat", swatch: "#003366" },
  { name: "--bpjs-danger", value: "#dc2626", desc: "Non-Conformity, error & aksi kritis", swatch: "#dc2626" },
  { name: "--bpjs-warning", value: "#d97706", desc: "Peringatan & status dikerjakan auditi", swatch: "#d97706" },
  { name: "--bpjs-surface", value: "#f4f7fb", desc: "Latar halaman kerja enterprise terang", swatch: "#f4f7fb" },
  { name: "--bpjs-space-100", value: "8px", desc: "Unit grid dasar 8px (gap chip & input)" },
  { name: "--bpjs-space-200", value: "16px", desc: "Padding kartu & margin layar mobile 390px" },
  { name: "--bpjs-space-300", value: "24px", desc: "Padding kontainer desktop & jarak antar-seksi" },
  { name: "--bpjs-radius-md", value: "12px", desc: "Sudut melengkung standar kartu & tombol" },
];

export function BpjsCommandSearch({ localePrefix }: { localePrefix: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const items = useMemo<SearchResultItem[]>(() => {
    const base = localePrefix || "";
    const pages: SearchResultItem[] = [
      {
        id: "page-get-started",
        kind: "Halaman",
        title: "Get Started — Onboarding Berbasis Peran",
        subtitle: "Panduan Desainer UI/UX, Developer Web (5 Stack), & Mobile Flutter",
        keywords: "get started mulai cepat onboarding desainer developer flutter grid 8px",
        href: `${base}/get-started`,
      },
      {
        id: "page-patterns",
        kind: "Halaman",
        title: "UX Patterns & Pedoman Do / Don't",
        subtitle: "Validasi Formulir, Konfirmasi Kritis, Empty State, Filter Massal, Feedback",
        keywords: "patterns pola interaksi do dont validasi nik empty state modal toast banner",
        href: `${base}/patterns`,
      },
      {
        id: "page-builder",
        kind: "Halaman",
        title: "BPJS Visual Studio",
        subtitle: "Editor Block, Kanvas Bebas, MobPersona MJKN & Code Generator 6-Stack",
        keywords: "builder visual studio puck kanvas bebas drag drop flutter",
        href: `${base}/builder`,
      },
      {
        id: "page-storybook",
        kind: "Halaman",
        title: "Storybook Workbench (@bpjs/ds 311 + Studio Controls)",
        subtitle: "Live Controls, Usage Do/Don't, 359 Design Tokens, Auto-Flutter & WCAG AA",
        keywords: "storybook workbench bpjsds 311 stories tokens controls",
        href: `${base}/storybook`,
      },
      {
        id: "page-ai-gen",
        kind: "Halaman",
        title: "AI UI Generator",
        subtitle: "Prompt-to-UI (OpenRouter, AI Lokal & Smart Engine) + Ekspor 6-Stack",
        keywords: "ai ui generator prompt openrouter lokal",
        href: `${base}/ai-generator`,
      },
      {
        id: "page-prototype",
        kind: "Halaman",
        title: "Prototype Flow Builder",
        subtitle: "Alur multi-layar interaktif, hotspot klik & Mode Play",
        keywords: "prototype flow builder hotspot multi layar",
        href: `${base}/prototype`,
      },
      {
        id: "page-mobpersona",
        kind: "Halaman",
        title: "MobPersona MJKN Simulator",
        subtitle: "Simulasi 6 skenario Mobile JKN & ekspor kode Flutter (.dart)",
        keywords: "mobpersona mjkn mobile 390px flutter dart lansia",
        href: `${base}/builder?mode=mobpersona`,
      },
      {
        id: "page-docs",
        kind: "Halaman",
        title: "Portal Dokumentasi Statis Pengembang",
        subtitle: "Panduan instalasi bpjs.css, Do & Don't, dan contoh 5 framework",
        keywords: "docs dokumentasi statis instalasi css",
        href: "/docs/index.html",
      },
    ];

    const patterns: SearchResultItem[] = BPJS_UX_PATTERNS.map((p) => ({
      id: `pat-${p.id}`,
      kind: "UX Pattern",
      title: p.title,
      subtitle: p.summary,
      keywords: `${p.title} ${p.category} ${p.bpjsUseCases.join(" ")}`,
      href: `${base}/patterns`,
    }));

    const templates: SearchResultItem[] = BPJS_TEMPLATES_DATA.map((t) => ({
      id: `tmpl-${t.id}`,
      kind: "Template",
      title: t.title,
      subtitle: `${t.category} — ${t.description}`,
      keywords: `${t.title} ${t.category} ${t.tags.join(" ")}`,
      modalEvent: "open-bpjs-templates-modal",
    }));

    const comps: SearchResultItem[] = BPJS_CATALOG_COMPONENTS.map((c) => ({
      id: `comp-${c.id}`,
      kind: "Komponen",
      title: c.title,
      subtitle: `.${c.bemClass} • ${c.category}`,
      keywords: `${c.title} ${c.name} ${c.bemClass} ${c.category} ${c.tags.join(" ")}`,
      modalEvent: "open-bpjs-components-modal",
    }));

    const tokens: SearchResultItem[] = CORE_TOKENS.map((tk) => ({
      id: `tok-${tk.name}`,
      kind: "Token",
      title: tk.name,
      subtitle: `${tk.value} — ${tk.desc}`,
      keywords: `${tk.name} ${tk.value} ${tk.desc} token warna spasi`,
      copyText: `var(${tk.name})`,
      swatch: tk.swatch,
    }));

    return [...pages, ...patterns, ...tokens, ...templates, ...comps];
  }, [localePrefix]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return items.slice(0, 10);
    }
    return items
      .filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.subtitle.toLowerCase().includes(q) ||
          it.keywords.toLowerCase().includes(q) ||
          it.kind.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery("");
    }
  }, [open]);

  const selectItem = (item: SearchResultItem) => {
    if (item.copyText) {
      navigator.clipboard?.writeText(item.copyText);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1500);
      return;
    }
    setOpen(false);
    if (item.modalEvent && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(item.modalEvent));
      return;
    }
    if (item.href) {
      if (item.href.endsWith(".html")) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      selectItem(filtered[activeIndex]);
    }
  };

  const kindMeta: Record<SearchKind, { icon: React.ComponentType<{ size?: number }>; badge: string }> = {
    Halaman: { icon: Layers, badge: "bg-blue-50 text-[#0E64DF] border-blue-200" },
    "UX Pattern": { icon: Sparkles, badge: "bg-emerald-50 text-[#00803f] border-emerald-200" },
    Komponen: { icon: Blocks, badge: "bg-teal-50 text-teal-700 border-teal-200" },
    Template: { icon: LayoutTemplate, badge: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    Token: { icon: Palette, badge: "bg-amber-50 text-amber-800 border-amber-200" },
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 border border-slate-200 text-slate-600 hover:text-[#003366] text-xs font-semibold transition cursor-pointer"
        title="Pencarian Cepat Komponen, Pattern, Template & Token (⌘K / Ctrl+K)"
        aria-label="Buka Pencarian Cepat"
      >
        <Search size={14} className="text-slate-500" />
        <span className="hidden xl:inline text-slate-500">Cari...</span>
        <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-white border border-slate-300 font-mono text-[10px] font-bold text-slate-600">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian Cepat BPJS Design System"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
        >
          <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            {/* Search Input */}
            <div className="px-4 py-3.5 border-b border-slate-200 flex items-center gap-3">
              <Search size={18} className="text-[#0E64DF] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Cari komponen, UX Pattern, template SMKI/MJKN, atau token --bpjs-*..."
                className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Tutup pencarian"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[420px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500 space-y-1">
                  <BookOpen size={22} className="mx-auto text-slate-300" />
                  <p className="font-bold text-slate-700">Tidak ada hasil untuk &ldquo;{query}&rdquo;</p>
                  <p>Coba kata kunci seperti <code>button</code>, <code>validasi</code>, <code>smki</code>, <code>flutter</code>, atau <code>--bpjs</code>.</p>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const meta = kindMeta[item.kind];
                  const Icon = meta.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => selectItem(item)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition cursor-pointer ${
                        active ? "bg-[#F3F8FF] text-[#003366]" : "hover:bg-slate-50 text-slate-800"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${meta.badge}`}>
                          {item.swatch ? (
                            <span
                              className="w-4 h-4 rounded-full border border-black/15"
                              style={{ backgroundColor: item.swatch }}
                            />
                          ) : (
                            <Icon size={15} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold truncate">{item.title}</span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${meta.badge}`}>
                              {item.kind}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate m-0 mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="text-[11px] font-bold text-slate-400 shrink-0 inline-flex items-center gap-1">
                        {item.copyText ? (
                          copiedId === item.id ? (
                            <span className="text-[#009b4d] inline-flex items-center gap-1">
                              <Check size={13} /> Disalin
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <Copy size={12} /> Salin
                            </span>
                          )
                        ) : (
                          <ArrowRight size={14} className={active ? "text-[#0E64DF]" : "text-slate-300"} />
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
              <div className="flex items-center gap-3">
                <span><kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-mono text-[10px]">↑↓</kbd> Navigasi</span>
                <span><kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-mono text-[10px]">Enter</kbd> Buka / Salin</span>
                <span><kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-300 font-mono text-[10px]">Esc</kbd> Tutup</span>
              </div>
              <span className="font-semibold text-[#003366]">BPJS Command Search</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
