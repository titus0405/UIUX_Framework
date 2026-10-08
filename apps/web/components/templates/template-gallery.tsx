"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Layout,
  ExternalLink,
  Search,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  X,
  Code2,
  Eye,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { BPJS_TEMPLATES_DATA, type TemplateItem } from "@/lib/templates-data";
import { setTemplateLayout } from "@/lib/store/layout-store";

export function TemplateGallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalTemplate, setActiveModalTemplate] = useState<TemplateItem | null>(null);
  const [modalTab, setModalTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState<boolean>(false);
  const [loadedNotice, setLoadedNotice] = useState<string | null>(null);
  const [htmlContent, setHtmlContent] = useState<string>("");
  const [loadingHtml, setLoadingHtml] = useState<boolean>(false);

  // Listen for programmatic event to open templates modal
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener("open-bpjs-templates-modal", handleOpen);
    return () => {
      window.removeEventListener("open-bpjs-templates-modal", handleOpen);
    };
  }, []);

  // Intercept any click to '#templates' so it opens this modal instead of scrolling
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (target && target.getAttribute("href") === "#templates") {
        e.preventDefault();
        setIsOpen(true);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  // Keyboard Escape listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeModalTemplate) {
          setActiveModalTemplate(null);
        } else {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeModalTemplate]);

  const categories = [
    "Semua",
    "Autentikasi",
    "Dashboard & Data",
    "Formulir",
    "Sistem & Pengaturan",
    "Galat (Error)",
  ];

  const filteredTemplates = useMemo(() => {
    return BPJS_TEMPLATES_DATA.filter((tmpl) => {
      const matchCat =
        selectedCategory === "Semua" || tmpl.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        tmpl.title.toLowerCase().includes(q) ||
        tmpl.description.toLowerCase().includes(q) ||
        tmpl.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleLoadTemplate = (tmpl: TemplateItem) => {
    setTemplateLayout({
      name: tmpl.name,
      title: tmpl.title,
      source: tmpl.source,
      category: tmpl.category,
      description: tmpl.description,
    });

    setLoadedNotice(`Template "${tmpl.title}" dimuat ke Kanvas Page Builder!`);
    setTimeout(() => setLoadedNotice(null), 4000);

    // Close the modal so user can view the canvas
    setIsOpen(false);
    setActiveModalTemplate(null);

    const builderEl = document.getElementById("builder");
    if (builderEl) {
      builderEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenDetail = async (tmpl: TemplateItem) => {
    setActiveModalTemplate(tmpl);
    setModalTab("preview");
    setLoadingHtml(true);
    try {
      const res = await fetch(`/bpjs-templates/${tmpl.name}.html`);
      if (res.ok) {
        const text = await res.text();
        setHtmlContent(text);
      } else {
        setHtmlContent(
          `<!-- Template HTML untuk ${tmpl.name} -->\n<div class="bpjs-container">\n  <h1>${tmpl.title}</h1>\n</div>`
        );
      }
    } catch {
      setHtmlContent(`<!-- Template HTML untuk ${tmpl.name} -->`);
    } finally {
      setLoadingHtml(false);
    }
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Toast notice rendered outside modal if active
  const toastComponent = loadedNotice ? (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.5)] animate-bounce">
      <Sparkles size={18} />
      <span>{loadedNotice}</span>
    </div>
  ) : null;

  // When not open, don't render anything in the landing page body
  if (!isOpen) {
    return toastComponent;
  }

  return (
    <>
      {toastComponent}

      {/* Main In-UI Modal Dialog for 15 Skeleton Templates */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="templates-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setIsOpen(false);
            setActiveModalTemplate(null);
          }
        }}
      >
        <div className="bg-white max-w-5xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 bg-slate-50/90">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold text-xl shadow-xs shrink-0">
                📐
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    id="templates-modal-title"
                    className="text-base sm:text-lg font-extrabold text-[#003366]"
                  >
                    15 Template & Skeleton Halaman Resmi BPJS Kesehatan
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200 font-bold">
                    PRD §4 • 15 Desain Baku
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tata letak situs web korporat berbasis CSS framework-agnostic • Zero vendor lock-in
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setActiveModalTemplate(null);
              }}
              className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition shrink-0 cursor-pointer"
              title="Tutup dialog"
            >
              <X size={18} />
            </button>
          </div>

          {/* If inspecting a specific template detail */}
          {activeModalTemplate ? (
            <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
              {/* Detail Sub-Header */}
              <div className="flex items-center justify-between p-4 bg-white border-b border-slate-200 gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalTemplate(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Kembali ke 15 Template</span>
                </button>

                <div className="flex items-center gap-2">
                  <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setModalTab("preview")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                        modalTab === "preview"
                          ? "bg-teal-700 text-white shadow-xs"
                          : "text-slate-600 hover:text-[#003366]"
                      }`}
                    >
                      <Eye size={12} />
                      <span>Pratinjau Live</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalTab("code")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                        modalTab === "code"
                          ? "bg-teal-700 text-white shadow-xs"
                          : "text-slate-600 hover:text-[#003366]"
                      }`}
                    >
                      <Code2 size={12} />
                      <span>Kode HTML</span>
                    </button>
                  </div>

                  <a
                    href={activeModalTemplate.previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 hover:text-[#003366] border border-slate-200 transition"
                    title="Buka Layar Penuh di Tab Baru"
                  >
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              {/* Detail Content */}
              <div className="flex-1 overflow-auto p-4 sm:p-5">
                {modalTab === "preview" ? (
                  <div className="w-full h-[500px] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-inner">
                    <iframe
                      src={activeModalTemplate.previewUrl}
                      title={activeModalTemplate.title}
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => copyText(htmlContent)}
                      className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 transition z-10 cursor-pointer"
                    >
                      {copied ? (
                        <Check size={14} className="text-emerald-400" />
                      ) : (
                        <Copy size={14} />
                      )}
                      <span>{copied ? "Tersalin!" : "Salin HTML"}</span>
                    </button>
                    <pre className="p-4 rounded-2xl bg-[#0f172a] border border-slate-800 text-xs text-emerald-300 font-mono overflow-auto max-h-[500px] leading-relaxed">
                      <code>{htmlContent}</code>
                    </pre>
                  </div>
                )}
              </div>

              {/* Detail Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-t border-slate-200 bg-white gap-3">
                <span className="text-xs text-slate-500">
                  {activeModalTemplate.title} • {activeModalTemplate.category} ({activeModalTemplate.prdSection})
                </span>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => handleLoadTemplate(activeModalTemplate)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white hover:brightness-105 shadow-sm transition cursor-pointer"
                  >
                    <span>Muat ke Canvas Page Builder</span>
                    <ArrowRight size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModalTemplate(null)}
                    className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition cursor-pointer"
                  >
                    Kembali
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Gallery Grid View */
            <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-5 bg-white">
              {/* Search & Categories Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Search Box */}
                <div className="relative w-full md:w-72">
                  <Search
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    size={15}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari template BPJS..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:bg-white focus:ring-1 focus:ring-teal-600 transition"
                  />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
                  {categories.map((cat) => {
                    const count =
                      cat === "Semua"
                        ? BPJS_TEMPLATES_DATA.length
                        : BPJS_TEMPLATES_DATA.filter((t) => t.category === cat).length;
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                          isActive
                            ? "bg-teal-700 text-white shadow-xs"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-teal-800"
                        }`}
                      >
                        <span>{cat}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                            isActive
                              ? "bg-white/20 text-white font-bold"
                              : "bg-white text-slate-600"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Templates Grid (15 Templates) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((tmpl) => (
                  <div
                    key={tmpl.id}
                    className="rounded-2xl p-4.5 flex flex-col justify-between border border-slate-200 hover:border-teal-500/50 hover:shadow-md transition-all bg-slate-50/60 hover:bg-white group"
                  >
                    <div>
                      {/* Category & PRD Section */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                          {tmpl.category}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200 font-bold">
                          {tmpl.prdSection}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h4 className="text-sm font-bold text-[#003366] mb-1.5 group-hover:text-teal-700 transition-colors">
                        {tmpl.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed mb-3 line-clamp-2">
                        {tmpl.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {tmpl.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] px-1.5 py-0.5 rounded bg-white text-slate-500 border border-slate-200 font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleLoadTemplate(tmpl)}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-[11px] font-bold bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white hover:brightness-105 shadow-xs transition cursor-pointer"
                        title="Muat langsung ke Visual Page Builder"
                      >
                        <span>Muat di Kanvas</span>
                        <ArrowRight size={12} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenDetail(tmpl)}
                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-semibold bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition cursor-pointer"
                        title="Buka pratinjau live & kode HTML"
                      >
                        <Eye size={12} />
                        <span>Pratinjau</span>
                      </button>

                      <a
                        href={tmpl.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl text-slate-500 hover:text-teal-700 bg-white hover:bg-slate-100 border border-slate-200 transition"
                        title="Buka Halaman Mandiri di Tab Baru"
                      >
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {filteredTemplates.length === 0 && (
                <div className="text-center py-12 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <p className="text-sm font-semibold text-slate-700">
                    Tidak ada template yang cocok dengan pencarian "{searchQuery}".
                  </p>
                  <p className="text-xs text-slate-500">
                    Pilih kategori "Semua" untuk melihat seluruh 15 template resmi BPJS Kesehatan.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Modal Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-5 border-t border-slate-200 bg-slate-50 gap-3">
            <span className="text-xs text-slate-600">
              Total 15 Template Skeleton siap pakai • Mematuhi standar WCAG 2.1 AA & BEM <code className="text-[#009b4d]">bpjs-*</code>
            </span>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <a
                href="/builder"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#003366] hover:bg-[#002244] text-white shadow-xs transition"
              >
                <span>Buka BPJS Studio Builder</span>
                <span className="text-emerald-400">⚡</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setActiveModalTemplate(null);
                }}
                className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
