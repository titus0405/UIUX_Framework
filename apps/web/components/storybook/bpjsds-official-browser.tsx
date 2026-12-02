"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Monitor,
  Moon,
  Palette,
  Search,
  Smartphone,
  Sun,
  Tablet,
  Tag,
} from "lucide-react";
import { getComponentUsageGuide } from "@/lib/storybook-usage-guide";

interface BpjsDsStoryItem {
  id: string;
  name: string;
  file: string;
  htmlLength: number;
}

interface BpjsDsComponentEntry {
  title: string;
  group: string;
  storyCount: number;
  classes: string[];
  stories: BpjsDsStoryItem[];
}

interface BpjsDsInventory {
  generatedAt: string;
  source: string;
  componentCount: number;
  storyCount: number;
  components: BpjsDsComponentEntry[];
}

type ViewportMode = "responsive" | "tablet" | "mobile";
type OfficialAddonTab = "html" | "usage" | "classes" | "tokens";

const LIGHTWEIGHT_INTERACTIVE_SHIM = `
<script>
(function () {
  // Interactive shim for exported static stories (Modal/Drawer/Bottom Sheet <dialog>, Tabs, Sidebar collapse)
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('button, a, [role="tab"]') : null;
    if (!target) return;

    // Close dialog button
    if (target.classList.contains('bpjs-modal__close') || target.classList.contains('bpjs-drawer__close') || target.classList.contains('bpjs-bottom-sheet__close')) {
      var dlg = target.closest('dialog');
      if (dlg && dlg.open) dlg.close();
      return;
    }

    // Open dialog trigger if data-bpjs-open / aria-controls points to a <dialog>
    var ctrlId = target.getAttribute('data-bpjs-open') || target.getAttribute('aria-controls');
    if (ctrlId) {
      var el = document.getElementById(ctrlId);
      if (el && el.tagName === 'DIALOG' && !el.open && typeof el.showModal === 'function') {
        el.showModal();
        return;
      }
    }

    // Tabs switching
    if (target.getAttribute('role') === 'tab') {
      var tablist = target.closest('[role="tablist"]');
      if (tablist) {
        tablist.querySelectorAll('[role="tab"]').forEach(function (t) {
          t.setAttribute('aria-selected', t === target ? 'true' : 'false');
        });
      }
      return;
    }

    // Sidebar toggle
    if (target.classList.contains('bpjs-sidebar__toggle')) {
      var sb = target.closest('.bpjs-sidebar');
      if (sb) sb.classList.toggle('bpjs-sidebar--collapsed');
    }
  });
})();
</script>`;

function buildPreviewSrcDoc(rawHtml: string, theme: "light" | "dark"): string {
  if (!rawHtml) return "";

  // Extract body inner content cleanly & rebuild with absolute /bpjsds/assets/bpjs.css + Google Fonts fallback
  const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : rawHtml;

  return `<!doctype html>
<html lang="id" data-theme="${theme}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />
  <link rel="stylesheet" href="/bpjsds/assets/bpjs.css" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 20px;
      min-height: 100vh;
      font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      background-color: var(--bpjs-background-high, ${theme === "dark" ? "#17181a" : "#fdfdfd"});
      color: var(--bpjs-text-high, ${theme === "dark" ? "#fdfdfd" : "#090a0a"});
    }
  </style>
</head>
<body class="bpjs-theme">
  ${bodyContent}
  ${LIGHTWEIGHT_INTERACTIVE_SHIM}
</body>
</html>`;
}

function extractBodySnippet(rawHtml: string): string {
  const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return (bodyMatch ? bodyMatch[1] : rawHtml).trim();
}

export function BpjsDsOfficialBrowser({
  onNotice,
}: {
  onNotice?: (msg: string) => void;
}) {
  const [inventory, setInventory] = useState<BpjsDsInventory | null>(null);
  const [tokensMap, setTokensMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [tokenSearch, setTokenSearch] = useState("");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [selectedCompTitle, setSelectedCompTitle] = useState<string>("");
  const [selectedStoryId, setSelectedStoryId] = useState<string>("");
  const [rawStoryHtml, setRawStoryHtml] = useState<string>("");
  const [storyLoading, setStoryLoading] = useState(false);

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [viewport, setViewport] = useState<ViewportMode>("responsive");
  const [addonTab, setAddonTab] = useState<OfficialAddonTab>("html");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Load inventory.json & tokens.json from /bpjsds/
  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/bpjsds/inventory.json").then((r) => {
        if (!r.ok) throw new Error("Gagal memuat inventory.json");
        return r.json() as Promise<BpjsDsInventory>;
      }),
      fetch("/bpjsds/tokens/tokens.json")
        .then((r) => (r.ok ? (r.json() as Promise<Record<string, string>>) : {}))
        .catch(() => ({})),
    ])
      .then(([inv, toks]) => {
        if (!active) return;
        setInventory(inv);
        setTokensMap(toks);
        // Select a showcase component first (Buttons or Metric or first item)
        const preferred =
          inv.components.find((c) => c.title.toLowerCase().includes("buttons")) ||
          inv.components.find((c) => c.title.toLowerCase().includes("metric")) ||
          inv.components[0];
        if (preferred && preferred.stories[0]) {
          setSelectedCompTitle(preferred.title);
          setSelectedStoryId(preferred.stories[0].id);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Gagal memuat katalog @bpjs/design-system");
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const activeComp = useMemo(
    () =>
      inventory?.components.find((c) => c.title === selectedCompTitle) ||
      inventory?.components[0] ||
      null,
    [inventory, selectedCompTitle]
  );

  const activeStory = useMemo(
    () =>
      activeComp?.stories.find((s) => s.id === selectedStoryId) ||
      activeComp?.stories[0] ||
      null,
    [activeComp, selectedStoryId]
  );

  // Fetch story HTML when selected story changes
  useEffect(() => {
    if (!activeStory) return;
    let active = true;
    setStoryLoading(true);
    fetch(`/bpjsds/${activeStory.file}`)
      .then((r) => {
        if (!r.ok) throw new Error("Story HTML tidak ditemukan");
        return r.text();
      })
      .then((html) => {
        if (!active) return;
        setRawStoryHtml(html);
        setStoryLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setRawStoryHtml("<!-- Gagal memuat berkas HTML story -->");
        setStoryLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeStory]);

  const groupedComponents = useMemo(() => {
    if (!inventory) return [];
    const q = search.trim().toLowerCase();
    const groups = new Map<string, BpjsDsComponentEntry[]>();
    for (const comp of inventory.components) {
      const matchComp =
        !q ||
        comp.title.toLowerCase().includes(q) ||
        comp.group.toLowerCase().includes(q) ||
        comp.classes.some((cls) => cls.toLowerCase().includes(q)) ||
        comp.stories.some((s) => s.name.toLowerCase().includes(q));
      if (!matchComp) continue;
      const arr = groups.get(comp.group) || [];
      arr.push(comp);
      groups.set(comp.group, arr);
    }
    return Array.from(groups.entries());
  }, [inventory, search]);

  const tokenEntries = useMemo(() => {
    const q = tokenSearch.trim().toLowerCase();
    return Object.entries(tokensMap)
      .filter(([k]) => k.startsWith("--bpjs-"))
      .filter(
        ([k, v]) =>
          !q || k.toLowerCase().includes(q) || String(v).toLowerCase().includes(q)
      );
  }, [tokensMap, tokenSearch]);

  const previewSrcDoc = useMemo(
    () => buildPreviewSrcDoc(rawStoryHtml, theme),
    [rawStoryHtml, theme]
  );

  const htmlSnippet = useMemo(() => extractBodySnippet(rawStoryHtml), [rawStoryHtml]);

  const copyText = (key: string, text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onNotice?.(`${label} berhasil disalin!`);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadHtml = () => {
    if (!activeStory) return;
    const blob = new Blob([previewSrcDoc], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeStory.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 text-[#003366] gap-2.5 text-xs font-bold">
        <Loader2 size={16} className="animate-spin text-[#0E64DF]" />
        <span>Memuat 66 komponen &amp; 311 story @bpjs/design-system...</span>
      </div>
    );
  }

  if (error || !inventory) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 p-6">
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold max-w-md text-center">
          {error || "Inventory @bpjs/design-system tidak tersedia."}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
      {/* LEFT SIDEBAR: 11 Official Groups • 66 Components • 311 Stories */}
      <aside className="lg:col-span-3 border-r border-slate-200 bg-white p-3.5 flex flex-col gap-3 overflow-y-auto max-h-[calc(100vh-3.5rem)]">
        <div className="p-2.5 rounded-xl bg-[#F3F8FF] border border-[#CFE0F9] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-extrabold text-[#003366] truncate">
              @bpjs/design-system
            </div>
            <div className="text-[10px] text-[#0E64DF] font-semibold">
              {inventory.componentCount} Komponen • {inventory.storyCount} Stories •{" "}
              {Object.keys(tokensMap).filter((k) => k.startsWith("--bpjs-")).length} Tokens
            </div>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-[#00803f] text-[9px] font-black uppercase shrink-0">
            Resmi
          </span>
        </div>

        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari 66 komponen, story, kelas .bpjs-*..."
            className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0E64DF] focus:bg-white"
          />
        </div>

        <div className="space-y-3 flex-1 overflow-y-auto pr-0.5">
          {groupedComponents.map(([groupName, comps]) => {
            const isCollapsed = !!collapsedGroups[groupName];
            return (
              <div key={groupName} className="space-y-1">
                <button
                  type="button"
                  onClick={() =>
                    setCollapsedGroups((prev) => ({
                      ...prev,
                      [groupName]: !prev[groupName],
                    }))
                  }
                  className="w-full px-1.5 py-1 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-slate-500 hover:text-[#003366] cursor-pointer"
                >
                  <span className="flex items-center gap-1 truncate">
                    {isCollapsed ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
                    <span className="truncate">{groupName}</span>
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 shrink-0">
                    {comps.length}
                  </span>
                </button>

                {!isCollapsed && (
                  <div className="space-y-1">
                    {comps.map((comp) => {
                      const shortName = comp.title.includes("/")
                        ? comp.title.split("/").slice(1).join(" / ")
                        : comp.title;
                      const isSelected = comp.title === activeComp?.title;
                      return (
                        <div
                          key={comp.title}
                          className={`rounded-xl border p-1 transition ${
                            isSelected
                              ? "border-[#CFE0F9] bg-[#F3F8FF]/70"
                              : "border-transparent"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCompTitle(comp.title);
                              if (comp.stories[0]) setSelectedStoryId(comp.stories[0].id);
                            }}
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
                              <span className="truncate">{shortName}</span>
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono shrink-0">
                              {comp.storyCount}
                            </span>
                          </button>

                          {isSelected && comp.stories.length > 0 && (
                            <div className="pl-3 mt-0.5 space-y-0.5">
                              {comp.stories.map((st) => {
                                const activeSt = st.id === activeStory?.id;
                                return (
                                  <button
                                    key={st.id}
                                    type="button"
                                    onClick={() => setSelectedStoryId(st.id)}
                                    className={`w-full text-left px-2 py-1 rounded-md text-[11px] font-semibold truncate cursor-pointer transition ${
                                      activeSt
                                        ? "bg-[#0E64DF] text-white shadow-2xs"
                                        : "text-slate-600 hover:bg-slate-100"
                                    }`}
                                  >
                                    • {st.name}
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
        </div>
      </aside>

      {/* RIGHT WORKBENCH: Toolbar + Isolated Iframe Stage + Official HTML/Classes/Tokens Addon */}
      <main className="lg:col-span-9 flex flex-col bg-slate-50 min-w-0 max-h-[calc(100vh-3.5rem)]">
        {/* Toolbar */}
        <div className="px-4 py-2 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {/* Viewport Switcher */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setViewport("responsive")}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  viewport === "responsive"
                    ? "bg-[#0E64DF] text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Monitor size={12} /> Full
              </button>
              <button
                type="button"
                onClick={() => setViewport("tablet")}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  viewport === "tablet"
                    ? "bg-[#0E64DF] text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Tablet size={12} /> 768px
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  viewport === "mobile"
                    ? "bg-[#027DFD] text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Smartphone size={12} /> 390px
              </button>
            </div>

            {/* Light / Dark data-theme Switcher */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  theme === "light"
                    ? "bg-white text-[#003366] shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Sun size={12} /> Light
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  theme === "dark"
                    ? "bg-slate-900 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Moon size={12} /> Dark
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeStory && (
              <a
                href={`/bpjsds/${activeStory.file}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-[11px] font-bold"
              >
                <ExternalLink size={12} />
                <span>Tab Baru</span>
              </a>
            )}
          </div>
        </div>

        {/* Isolated Preview Stage */}
        <div className="flex-1 p-4 flex items-center justify-center overflow-auto bg-slate-100 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px]">
          <div
            style={{
              width:
                viewport === "mobile"
                  ? "390px"
                  : viewport === "tablet"
                    ? "768px"
                    : "100%",
              height: "100%",
              minHeight: "360px",
            }}
            className={`rounded-2xl overflow-hidden border shadow-md transition-all duration-200 ${
              theme === "dark"
                ? "border-slate-700 bg-[#17181a]"
                : "border-slate-200 bg-white"
            }`}
          >
            {storyLoading ? (
              <div className="w-full h-full flex items-center justify-center gap-2 text-xs text-slate-500">
                <Loader2 size={15} className="animate-spin text-[#0E64DF]" />
                <span>Memuat story...</span>
              </div>
            ) : (
              <iframe
                key={`${activeStory?.id}-${theme}`}
                title={activeStory?.name || "Story Preview"}
                srcDoc={previewSrcDoc}
                sandbox="allow-scripts allow-same-origin"
                className="w-full h-full border-0"
              />
            )}
          </div>
        </div>

        {/* Bottom Addon Panel: Official HTML BEM | .bpjs-* Classes | 359 Design Tokens */}
        <section className="border-t border-slate-200 bg-white flex flex-col shrink-0">
          <div className="px-4 border-b border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 overflow-x-auto">
              <button
                type="button"
                onClick={() => setAddonTab("html")}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-extrabold border-b-2 transition cursor-pointer whitespace-nowrap ${
                  addonTab === "html"
                    ? "border-[#0E64DF] text-[#0E64DF]"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`}
              >
                <Code2 size={13} />
                <span>HTML BEM Resmi</span>
              </button>
              <button
                type="button"
                onClick={() => setAddonTab("usage")}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-extrabold border-b-2 transition cursor-pointer whitespace-nowrap ${
                  addonTab === "usage"
                    ? "border-[#0E64DF] text-[#0E64DF]"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`}
              >
                <BookOpen size={13} />
                <span>Usage (Do &amp; Don&apos;t) &amp; Keyboard</span>
              </button>
              <button
                type="button"
                onClick={() => setAddonTab("classes")}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-extrabold border-b-2 transition cursor-pointer whitespace-nowrap ${
                  addonTab === "classes"
                    ? "border-[#0E64DF] text-[#0E64DF]"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`}
              >
                <Tag size={13} />
                <span>Kelas .bpjs-* ({activeComp?.classes.length || 0})</span>
              </button>
              <button
                type="button"
                onClick={() => setAddonTab("tokens")}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-extrabold border-b-2 transition cursor-pointer whitespace-nowrap ${
                  addonTab === "tokens"
                    ? "border-[#0E64DF] text-[#0E64DF]"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`}
              >
                <Palette size={13} />
                <span>Design Tokens ({tokenEntries.length})</span>
              </button>
            </div>

            <span className="text-[11px] font-mono text-slate-500 hidden md:inline truncate">
              {activeComp?.title} — {activeStory?.name}
            </span>
          </div>

          <div className="p-4 h-[230px] overflow-y-auto">
            {addonTab === "html" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500">
                    Markup HTML asli <code>@bpjs/design-system</code> (gunakan bersama <code>@bpjs/design-system/css</code>)
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyText("html", htmlSnippet, "HTML BEM")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                    >
                      {copiedKey === "html" ? (
                        <Check size={12} className="text-[#009b4d]" />
                      ) : (
                        <Copy size={12} />
                      )}
                      <span>{copiedKey === "html" ? "Tersalin" : "Salin HTML"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadHtml}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#009b4d] hover:bg-[#00803f] text-white text-[11px] font-bold cursor-pointer"
                    >
                      <Download size={12} />
                      <span>.html</span>
                    </button>
                  </div>
                </div>
                <pre className="p-3 rounded-xl bg-slate-900 text-emerald-300 text-xs font-mono overflow-auto max-h-[150px] leading-relaxed whitespace-pre">
                  {htmlSnippet.slice(0, 12000)}
                  {htmlSnippet.length > 12000
                    ? "\n\n<!-- ...dipotong untuk pratinjau cepat; klik Salin HTML atau Unduh .html untuk kode penuh... -->"
                    : ""}
                </pre>
              </div>
            )}

            {addonTab === "usage" && (() => {
              const guide = getComponentUsageGuide(
                activeComp?.title || "",
                activeComp?.group || ""
              );
              return (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                    <strong className="text-[#003366]">Kapan Digunakan:</strong> {guide.whenToUse}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 border-l-4 border-l-[#009b4d] text-xs space-y-1">
                      <div className="font-extrabold text-[#00803f] uppercase text-[10px]">✓ Do (Lakukan)</div>
                      <p className="text-slate-700 m-0 leading-relaxed">{guide.doText}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200 border-l-4 border-l-rose-600 text-xs space-y-1">
                      <div className="font-extrabold text-rose-700 uppercase text-[10px]">✕ Don&apos;t (Hindari)</div>
                      <p className="text-slate-700 m-0 leading-relaxed">{guide.dontText}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {guide.keyboard.map((kb) => (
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
              );
            })()}

            {addonTab === "classes" && (
              <div className="space-y-2.5">
                <p className="text-xs text-slate-600">
                  Klik kelas BEM di bawah ini untuk langsung menyalin ke clipboard:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(activeComp?.classes || []).map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => copyText(cls, cls, `Kelas .${cls}`)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#F3F8FF] border border-slate-200 hover:border-[#0E64DF] font-mono text-[11px] font-semibold text-[#003366] cursor-pointer transition"
                    >
                      .{cls}
                    </button>
                  ))}
                  {(!activeComp?.classes || activeComp.classes.length === 0) && (
                    <span className="text-xs text-slate-400">
                      Story dokumentasi ini menggunakan variabel CSS langsung tanpa kelas komponen khusus.
                    </span>
                  )}
                </div>
              </div>
            )}

            {addonTab === "tokens" && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={tokenSearch}
                    onChange={(e) => setTokenSearch(e.target.value)}
                    placeholder="Cari 359 token (mis. blue, green, spacing, radius, text, display)..."
                    className="w-full max-w-md px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0E64DF] focus:bg-white"
                  />
                  <span className="text-[11px] font-mono text-slate-500 shrink-0">
                    {tokenEntries.length} token
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {tokenEntries.slice(0, 90).map(([k, v]) => {
                    const isColor =
                      /^#([0-9a-f]{3,8})$/i.test(v.trim()) ||
                      v.trim().startsWith("rgb") ||
                      v.trim().startsWith("linear-gradient");
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => copyText(k, `var(${k})`, `Token var(${k})`)}
                        className="p-2 rounded-xl bg-slate-50 hover:bg-[#F3F8FF] border border-slate-200 hover:border-[#0E64DF] text-left flex items-center gap-2.5 cursor-pointer transition"
                        title={`Klik untuk salin var(${k})`}
                      >
                        {isColor ? (
                          <span
                            className="w-6 h-6 rounded-md border border-slate-300 shrink-0"
                            style={{ background: v }}
                          />
                        ) : (
                          <span className="w-6 h-6 rounded-md bg-white border border-slate-200 text-[9px] font-mono font-bold text-slate-500 flex items-center justify-center shrink-0">
                            CSS
                          </span>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-mono font-bold text-[#003366] truncate">
                            {k}
                          </div>
                          <div className="text-[10px] font-mono text-slate-500 truncate">
                            {v}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
