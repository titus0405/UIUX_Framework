"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Sparkles,
  Layers,
  Trash2,
  GripVertical,
  Plus,
  MousePointer,
  FileText,
  Database,
  BellRing,
  Download,
  Upload,
  Save,
  Check,
  Code2,
} from "lucide-react";
import { generateCodeFromLayoutItems } from "@/lib/puck/code-generator";
import { CodeGeneratorModal } from "@/components/puck/code-generator-modal";
import {
  loadLayout,
  saveLayout,
  exportLayout,
  importLayout,
  setTemplateLayout,
} from "@/lib/store/layout-store";
import type { LayoutItem, LayoutState } from "@/lib/store/layout-store";
import { BPJS_TEMPLATES_DATA } from "@/lib/templates-data";
import {
  BPJS_CATALOG_COMPONENTS,
  type BpjsCatalogComponent,
} from "@/lib/bpjs-catalog";
import { RegistryPreview } from "./preview-component";

type CategoryFilter = "semua" | "aksi" | "formulir" | "data" | "feedback";

export function EnhancedPageBuilderUI() {
  const [layout, setLayout] = useState<LayoutState>({
    items: [],
    name: "Tata Letak BPJS Kesehatan",
    locale: "id",
  });
  const [isMounted, setIsMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showCodeGenModal, setShowCodeGenModal] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = loadLayout();
    const validBpjsItems = saved?.items?.filter((it) => {
      const id = it.component.toLowerCase();
      return (
        BPJS_CATALOG_COMPONENTS.some(
          (c) => c.name.toLowerCase() === id || c.id.toLowerCase() === id
        ) ||
        BPJS_TEMPLATES_DATA.some(
          (t) => t.name.toLowerCase() === id || t.id.toLowerCase() === id
        ) ||
        id.startsWith("bpjs-")
      );
    });

    if (validBpjsItems && validBpjsItems.length > 0) {
      const sanitized: LayoutState = {
        name: saved?.name || "Tata Letak BPJS Kesehatan",
        locale: saved?.locale || "id",
        items: validBpjsItems,
      };
      setLayout(sanitized);
      saveLayout(sanitized);
      setSelectedId(validBpjsItems[0].id);
    } else {
      // Default starter layout with core BPJS components from PRD §3
      const defaultLayout: LayoutState = {
        name: "Contoh Portal JKN BPJS",
        locale: "id",
        items: [
          {
            id: `bpjs-app-bar-${Date.now()}-1`,
            name: "App Bar / Header Korporat",
            component: "bpjs-app-bar",
            props: {
              source: "BPJS Design System",
              category: "Aksi & Navigasi",
              description: "Bilah navigasi atas resmi dengan identitas korporat BPJS Kesehatan (#003366).",
            },
          },
          {
            id: `bpjs-stat-card-${Date.now()}-2`,
            name: "Statistic Card (Metrik KPI)",
            component: "bpjs-stat-card",
            props: {
              source: "BPJS Design System",
              category: "Penyajian Data",
              description: "Kartu ringkasan angka statistik kunci untuk Dashboard Eksekutif JKN.",
            },
          },
          {
            id: `bpjs-table-${Date.now()}-3`,
            name: "Table / Data Grid Peserta",
            component: "bpjs-table",
            props: {
              source: "BPJS Design System",
              category: "Penyajian Data",
              description: "Tabel data tabular responsif dengan caption, header kolom, dan baris hover.",
            },
          },
        ],
      };
      setLayout(defaultLayout);
      saveLayout(defaultLayout);
      setSelectedId(defaultLayout.items[0].id);
    }

    const handleLayoutUpdated = (e: Event) => {
      const customEvent = e as CustomEvent<LayoutState>;
      if (customEvent.detail) {
        setLayout(customEvent.detail);
        if (customEvent.detail.items.length > 0) {
          setSelectedId(customEvent.detail.items[0].id);
        }
      }
    };
    window.addEventListener("uif-layout-updated", handleLayoutUpdated);
    return () => {
      window.removeEventListener("uif-layout-updated", handleLayoutUpdated);
    };
  }, []);

  const filteredCatalog = useMemo(() => {
    return BPJS_CATALOG_COMPONENTS.filter((item) => {
      const matchCat =
        selectedCategory === "semua" || item.categoryKey === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addItem = (item: BpjsCatalogComponent) => {
    const newItem: LayoutItem = {
      id: `${item.name}-${Date.now()}`,
      name: item.title,
      component: item.name,
      props: {
        source: item.source,
        category: item.category,
        description: item.description,
        bemClass: item.bemClass,
      },
    };
    const updated = { ...layout, items: [...layout.items, newItem] };
    setLayout(updated);
    saveLayout(updated);
    setSelectedId(newItem.id);
  };

  const removeItem = (id: string) => {
    const updated = { ...layout, items: layout.items.filter((i) => i.id !== id) };
    setLayout(updated);
    saveLayout(updated);
    if (selectedId === id) {
      setSelectedId(updated.items.length > 0 ? updated.items[0].id : null);
    }
  };

  const handleDragStart = (e: React.DragEvent, item: LayoutItem) => {
    e.dataTransfer.setData("text/plain", item.id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData("text/plain");
    if (!draggedId || draggedId === targetId) return;
    const draggedItem = layout.items.find((i) => i.id === draggedId);
    if (!draggedItem) return;
    const filtered = layout.items.filter((i) => i.id !== draggedId);
    const targetIndex = filtered.findIndex((i) => i.id === targetId);
    const newItems = [...filtered];
    newItems.splice(targetIndex, 0, draggedItem);
    const updated = { ...layout, items: newItems };
    setLayout(updated);
    saveLayout(updated);
    setDragOverId(null);
  };

  const handleSave = () => {
    saveLayout(layout);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleExport = () => exportLayout(layout);

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    importLayout(file)
      .then((data) => {
        setLayout(data);
        saveLayout(data);
        if (data.items.length > 0) setSelectedId(data.items[0].id);
        setSavedNotice(true);
        setTimeout(() => setSavedNotice(false), 2500);
      })
      .catch(() => alert("Gagal mengimpor file layout JSON."));
  };

  const selectedItem = layout.items.find((i) => i.id === selectedId);

  return (
    <section className="p-4 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-md space-y-6 text-slate-800">
      {/* Builder Top Action Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold tracking-tight text-[#003366] flex items-center gap-2">
              <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-6 h-6 object-contain" />
              <span>Page Builder BPJS Kesehatan</span>
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#009b4d] border border-emerald-200">
              40+ Komponen BEM Sesuai PRD
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Pustaka resmi: Hanya komponen BEM ber-prefiks <code className="text-[#009b4d] font-semibold">bpjs-</code> dan 15 template skeleton resmi BPJS Kesehatan.
          </p>
        </div>

        {/* Quick Actions & Templates Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {/* BPJS Template Loader Select */}
          <select
            onChange={(e) => {
              const val = e.target.value;
              if (!val) return;
              const tmpl = BPJS_TEMPLATES_DATA.find((t) => t.id === val);
              if (tmpl) {
                setTemplateLayout({
                  name: tmpl.name,
                  title: tmpl.title,
                  source: tmpl.source,
                  category: tmpl.category,
                  description: tmpl.description,
                });
              }
            }}
            defaultValue=""
            className="px-3 py-2 rounded-xl text-xs font-bold border border-emerald-200 bg-emerald-50 text-[#003366] focus:outline-none cursor-pointer transition shadow-sm"
          >
            <option value="" disabled className="bg-white text-slate-500">
              ⚡ Muat 15 Template Resmi BPJS...
            </option>
            {BPJS_TEMPLATES_DATA.map((t) => (
              <option key={t.id} value={t.id} className="bg-white text-slate-800">
                {t.title} ({t.prdSection})
              </option>
            ))}
          </select>

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#009b4d] to-[#00803f] text-white hover:brightness-105 shadow-sm transition"
          >
            {savedNotice ? <Check size={14} /> : <Save size={14} />}
            <span>{savedNotice ? "Tersimpan!" : "Simpan Tata Letak"}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCodeGenModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#003366] hover:bg-[#002244] text-white shadow-sm transition cursor-pointer"
            title="Generate Kode HTML5, React TSX, Vue 3, Laravel Blade & JSON"
          >
            <Code2 size={14} className="text-emerald-400" />
            <span>Generate Kode</span>
          </button>

          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition"
            title="Ekspor ke Berkas JSON"
          >
            <Download size={13} />
            <span>Ekspor JSON</span>
          </button>

          <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition cursor-pointer" title="Impor Berkas JSON">
            <Upload size={13} />
            <span>Impor</span>
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
        </div>
      </div>

      {/* Main Builder Grid: Left Catalog, Middle Canvas, Right Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Official BPJS Components Catalog (PRD §3) */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 max-h-[640px] flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#009b4d] flex items-center gap-1.5">
              <Layers size={14} />
              Pustaka Komponen PRD ({filteredCatalog.length})
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#009b4d] border border-emerald-200">
              PRD §3
            </span>
          </div>

          {/* Search box */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari 40+ komponen BEM..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#009b4d] transition shadow-xs"
            />
          </div>

          {/* 4 PRD Category Filter Chips */}
          <div className="flex flex-wrap gap-1 pb-1">
            {[
              { key: "semua", label: "Semua (46)" },
              { key: "aksi", label: "Aksi (11)" },
              { key: "formulir", label: "Formulir (16)" },
              { key: "data", label: "Data (14)" },
              { key: "feedback", label: "Feedback (5)" },
            ].map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key as CategoryFilter)}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                  selectedCategory === cat.key
                    ? "bg-[#009b4d] text-white font-extrabold"
                    : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Scrollable Components List */}
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {filteredCatalog.map((item) => (
              <div
                key={item.id}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-300 transition flex items-center justify-between group shadow-xs"
              >
                <div className="space-y-0.5 min-w-0 pr-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-slate-800 group-hover:text-[#009b4d] transition-colors truncate">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px]">
                    <span className="font-mono text-[#009b4d]">.{item.bemClass}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500">{item.prdSection}</span>
                  </div>
                </div>

                <button
                  onClick={() => addItem(item)}
                  className="p-1.5 rounded-lg bg-emerald-50 hover:bg-[#009b4d] text-[#009b4d] hover:text-white border border-emerald-200 transition shadow-xs flex-shrink-0"
                  title="Tambah ke Kanvas"
                >
                  <Plus size={14} />
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Center & Right Column: Canvas + Live Interactive Preview */}
        <div className="lg:col-span-8 space-y-5">
          {/* Canvas Component Sequence (Reorderable) */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Urutan Komponen di Kanvas ({layout.items.length})
              </span>
              <span className="text-[11px] text-slate-500">
                Klik komponen untuk pratinjau live • Tarik untuk atur urutan
              </span>
            </div>

            {layout.items.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl bg-white">
                Kanvas kosong. Klik tombol (+) pada daftar komponen di kiri untuk menyusun tata letak.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {layout.items.map((item, index) => {
                  const isSelected = selectedId === item.id;
                  return (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, item)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, item.id)}
                      onClick={() => setSelectedId(item.id)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        isSelected
                          ? "bg-emerald-50 border-[#009b4d] text-[#003366] shadow-sm"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <GripVertical size={13} className="text-slate-400" />
                      <span>{index + 1}. {item.name}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeItem(item.id);
                        }}
                        className="p-1 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition"
                        title="Hapus dari Kanvas"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Interactive Live Sandbox Preview for Selected Item */}
          {selectedItem ? (
            <RegistryPreview
              key={selectedItem.id}
              componentName={selectedItem.component}
              source={selectedItem.props?.source as string}
              title={selectedItem.name}
              category={selectedItem.props?.category as string}
              description={selectedItem.props?.description as string}
            />
          ) : (
            <div className="p-12 text-center rounded-2xl border border-slate-200 bg-white space-y-2">
              <p className="text-sm font-semibold text-slate-700">Pilih komponen di kanvas untuk melihat pratinjau</p>
              <p className="text-xs text-slate-500">Anda dapat mengubah varian, menguji keyboard navigasi, dan menyalin kode HTML.</p>
            </div>
          )}
        </div>
      </div>

      {/* Multi-Framework Code Generator Modal */}
      <CodeGeneratorModal
        open={showCodeGenModal}
        onClose={() => setShowCodeGenModal(false)}
        title={layout.name || "Kanvas Page Builder"}
        fileSlug="bpjs-page-builder"
        generate={(fmt) =>
          generateCodeFromLayoutItems(
            layout.items,
            fmt,
            layout.name || "Tata Letak BPJS Kesehatan"
          )
        }
      />
    </section>
  );
}
