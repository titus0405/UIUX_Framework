"use client";

import { useState, useMemo } from "react";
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
  Terminal,
  Layers,
  Eye,
  ShieldCheck,
  FileCode,
} from "lucide-react";
import { BPJS_TEMPLATES_DATA, type TemplateItem } from "@/lib/templates-data";
import { setTemplateLayout } from "@/lib/store/layout-store";

export function TemplateGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalTemplate, setActiveModalTemplate] = useState<TemplateItem | null>(null);
  const [modalTab, setModalTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState<boolean>(false);
  const [loadedNotice, setLoadedNotice] = useState<string | null>(null);
  const [htmlContent, setHtmlContent] = useState<string>("");
  const [loadingHtml, setLoadingHtml] = useState<boolean>(false);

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

    const builderEl = document.getElementById("builder");
    if (builderEl) {
      builderEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenDetailModal = async (tmpl: TemplateItem) => {
    setActiveModalTemplate(tmpl);
    setModalTab("preview");
    setLoadingHtml(true);
    try {
      const res = await fetch(`/bpjs-templates/${tmpl.name}.html`);
      if (res.ok) {
        const text = await res.text();
        setHtmlContent(text);
      } else {
        setHtmlContent(`<!-- Template HTML untuk ${tmpl.name} -->\n<div class="bpjs-container">\n  <h1>${tmpl.title}</h1>\n</div>`);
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

  return (
    <section id="templates" className="scroll-mt-24 space-y-8" aria-label="15 Template BPJS Kesehatan">
      {/* Toast Notice when template loaded */}
      {loadedNotice && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.5)] animate-bounce">
          <Sparkles size={18} />
          <span>{loadedNotice}</span>
        </div>
      )}

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009b4d] uppercase tracking-widest mb-2">
            <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-4 h-4 object-contain" />
            <span>Spesifikasi PRD §4 • Kerangka Halaman BPJS Kesehatan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] tracking-tight">
            15 Template & Skeleton Halaman Resmi
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg max-w-2xl leading-relaxed">
            Kerangka tata letak situs web bertema korporat BPJS Kesehatan berbasis CSS framework-agnostic. Tersedia markup HTML statis siap pakai dan pratinjau langsung.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari dari 15 template BPJS..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#009b4d] focus:ring-1 focus:ring-[#009b4d] transition shadow-sm"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
        {categories.map((cat) => {
          const count =
            cat === "Semua"
              ? BPJS_TEMPLATES_DATA.length
              : BPJS_TEMPLATES_DATA.filter((t) => t.category === cat).length;
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                isActive
                  ? "bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white font-extrabold shadow-sm"
                  : "bg-white hover:bg-slate-50 text-slate-600 hover:text-[#003366] border border-slate-200"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? "bg-white/20 text-white font-bold" : "bg-slate-100 text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((tmpl) => (
          <div
            key={tmpl.id}
            className="glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between group relative overflow-hidden border border-slate-200/90 hover:border-emerald-500/50 transition-all duration-300"
          >
            {/* Ambient accent light top-right */}
            <div
              className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl ${tmpl.accent} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}
              aria-hidden="true"
            />

            <div>
              {/* Category & PRD Section Badges */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200">
                  {tmpl.category}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                  {tmpl.prdSection}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-bold text-[#003366] mb-2 group-hover:text-[#009b4d] transition-colors">
                {tmpl.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-5 min-h-[48px]">
                {tmpl.description}
              </p>

              {/* Tag Chips */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {tmpl.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 border border-slate-200 font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-2">
              <button
                onClick={() => handleLoadTemplate(tmpl)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white hover:brightness-105 shadow-sm transition"
              >
                <span>Muat di Kanvas</span>
                <ArrowRight size={13} />
              </button>

              <button
                onClick={() => handleOpenDetailModal(tmpl)}
                className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 transition"
                title="Lihat Pratinjau & Kode HTML"
              >
                <Eye size={14} />
                <span>Pratinjau</span>
              </button>

              <a
                href={tmpl.previewUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl text-slate-500 hover:text-[#003366] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition"
                title="Buka Halaman Mandiri di Tab Baru"
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-16 glass-panel rounded-3xl space-y-2">
          <p className="text-base font-semibold text-slate-700">
            Tidak ada template yang cocok dengan pencarian "{searchQuery}".
          </p>
          <p className="text-xs text-slate-500">
            Pilih kategori "Semua" untuk melihat seluruh 15 template resmi BPJS Kesehatan.
          </p>
        </div>
      )}

      {/* Modal Detail Template with Live Iframe & HTML Code */}
      {activeModalTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white max-w-4xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-slate-50/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#009b4d] font-bold">
                  <Layout size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-[#003366]">
                      {activeModalTemplate.title}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#009b4d] border border-emerald-200">
                      {activeModalTemplate.prdSection}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    File: <code className="text-[#009b4d]">design-system/src/templates/{activeModalTemplate.name}.html</code>
                  </p>
                </div>
              </div>

              {/* Tabs Switcher */}
              <div className="flex items-center gap-2">
                <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                  <button
                    onClick={() => setModalTab("preview")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      modalTab === "preview"
                        ? "bg-[#009b4d] text-white font-bold"
                        : "text-slate-600 hover:text-[#003366]"
                    }`}
                  >
                    <Eye size={13} />
                    <span>Pratinjau Live</span>
                  </button>
                  <button
                    onClick={() => setModalTab("code")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      modalTab === "code"
                        ? "bg-[#009b4d] text-white font-bold"
                        : "text-slate-600 hover:text-[#003366]"
                    }`}
                  >
                    <Code2 size={13} />
                    <span>Kode HTML</span>
                  </button>
                </div>

                <a
                  href={activeModalTemplate.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 transition"
                  title="Buka Layar Penuh"
                >
                  <ExternalLink size={16} />
                </a>

                <button
                  onClick={() => setActiveModalTemplate(null)}
                  className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition"
                  title="Tutup"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-50">
              {modalTab === "preview" ? (
                <div className="w-full h-[520px] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-inner">
                  <iframe
                    src={activeModalTemplate.previewUrl}
                    title={activeModalTemplate.title}
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => copyText(htmlContent)}
                    className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 transition z-10"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span>{copied ? "Tersalin!" : "Salin HTML"}</span>
                  </button>
                  <pre className="p-4 rounded-2xl bg-[#0f172a] border border-slate-800 text-xs text-emerald-300 font-mono overflow-auto max-h-[520px] leading-relaxed">
                    <code>{htmlContent}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between p-4 border-t border-slate-200 bg-slate-50">
              <span className="text-xs text-slate-500">
                Mematuhi standar WCAG 2.1 AA • CSS BEM <code>bpjs-</code>
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    handleLoadTemplate(activeModalTemplate);
                    setActiveModalTemplate(null);
                  }}
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white hover:brightness-105 shadow-sm transition"
                >
                  Muat ke Canvas Page Builder
                </button>
                <button
                  onClick={() => setActiveModalTemplate(null)}
                  className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
