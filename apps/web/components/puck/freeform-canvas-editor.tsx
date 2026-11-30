"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  AlignCenterHorizontal,
  AlignHorizontalJustifyEnd,
  AlignHorizontalJustifyStart,
  ArrowDownToLine,
  ArrowUpToLine,
  Copy,
  Grid,
  Layers,
  Lock,
  Maximize2,
  Monitor,
  Move,
  Plus,
  RefreshCw,
  Search,
  Smartphone,
  Trash2,
  Unlock,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { bpjsPuckConfig, type BpjsPuckProps } from "@/lib/puck/puck-config";
import {
  getDefaultNodeSize,
  type FreeformCanvasState,
  type FreeformNode,
} from "@/lib/puck/freeform-utils";

type ResizeDir = "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w";

export interface FreeformCanvasEditorProps {
  state: FreeformCanvasState;
  onChange: (next: FreeformCanvasState) => void;
  onSyncFromPuck: () => void;
}

const RESIZE_HANDLES: { dir: ResizeDir; className: string }[] = [
  { dir: "nw", className: "-top-1.5 -left-1.5 cursor-nwse-resize" },
  { dir: "n", className: "-top-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize" },
  { dir: "ne", className: "-top-1.5 -right-1.5 cursor-nesw-resize" },
  { dir: "e", className: "top-1/2 -right-1.5 -translate-y-1/2 cursor-ew-resize" },
  { dir: "se", className: "-bottom-1.5 -right-1.5 cursor-nwse-resize" },
  { dir: "s", className: "-bottom-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize" },
  { dir: "sw", className: "-bottom-1.5 -left-1.5 cursor-nesw-resize" },
  { dir: "w", className: "top-1/2 -left-1.5 -translate-y-1/2 cursor-ew-resize" },
];

// Exclude containers that rely strictly on Puck DropZone context from palette defaults,
// while still rendering them safely if converted from Puck.
const PALETTE_GROUPS = [
  {
    title: "Aksi & Navigasi",
    items: [
      "AppBar",
      "Button",
      "ButtonGroup",
      "Breadcrumb",
      "Tabs",
      "Stepper",
      "Pagination",
      "SidebarMenu",
      "DropdownMenu",
      "Link",
    ] as (keyof BpjsPuckProps)[],
  },
  {
    title: "Formulir & Masukan",
    items: [
      "TextField",
      "Textarea",
      "Select",
      "SearchField",
      "DatePicker",
      "DatePickerRange",
      "FileUpload",
      "Checkbox",
      "RadioGroup",
      "Switch",
      "ValidationMessage",
    ] as (keyof BpjsPuckProps)[],
  },
  {
    title: "Penyajian Data & Kartu",
    items: [
      "SectionHeading",
      "Card",
      "StatCard",
      "Table",
      "List",
      "Badge",
      "Avatar",
      "Accordion",
      "Timeline",
      "ProgressBar",
      "EmptyState",
      "Divider",
    ] as (keyof BpjsPuckProps)[],
  },
  {
    title: "Umpan Balik & Notifikasi",
    items: ["Alert", "Banner", "Toast", "ModalDialog", "Drawer"] as (keyof BpjsPuckProps)[],
  },
];

function snapValue(val: number, enabled: boolean, step = 8): number {
  return enabled ? Math.round(val / step) * step : Math.round(val);
}

/** Safely renders any BPJS Puck component inside the Freeform Canvas */
function FreeformNodePreview({ node }: { node: FreeformNode }) {
  // Handle DropZone-based containers with clean standalone BPJS card/container visuals
  if (node.type === "Card") {
    const title = String(node.props.title || "Kartu BPJS Kesehatan");
    const subtitle = String(node.props.subtitle || "");
    const bordered = node.props.bordered !== false;
    return (
      <article
        className={`w-full h-full bg-white rounded-2xl p-4 flex flex-col ${
          bordered ? "border border-slate-200" : ""
        }`}
      >
        <header className="pb-2.5 mb-2.5 border-b border-slate-100">
          <h3 className="text-sm font-bold text-[#003366]">{title}</h3>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </header>
        <div className="flex-1 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 flex items-center justify-center text-[11px] text-slate-400">
          Area Konten Kartu (Tarik komponen lain ke atas kartu ini)
        </div>
      </article>
    );
  }

  if (node.type === "Container" || node.type === "Grid2Col" || node.type === "FormLayout") {
    return (
      <div className="w-full h-full rounded-2xl border-2 border-dashed border-slate-300 bg-white/80 p-4 flex flex-col justify-between">
        <span className="text-xs font-bold text-[#003366]">
          {String(node.props.title || node.type)}
        </span>
        <span className="text-[11px] text-slate-400">
          Wadah latar — letakkan komponen lain di atas area ini
        </span>
      </div>
    );
  }

  const compDef = bpjsPuckConfig.components[node.type] as
    | {
        defaultProps?: Record<string, unknown>;
        render: (props: Record<string, unknown>) => React.ReactNode;
      }
    | undefined;

  if (!compDef) {
    return (
      <div className="w-full h-full p-3 bg-slate-100 rounded-xl text-xs text-slate-600">
        Komponen: {node.type}
      </div>
    );
  }

  const mergedProps = {
    ...(compDef.defaultProps || {}),
    ...node.props,
    id: node.id,
  };

  return <div className="w-full h-full">{compDef.render(mergedProps)}</div>;
}

export function FreeformCanvasEditor({
  state,
  onChange,
  onSyncFromPuck,
}: FreeformCanvasEditorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    state.nodes[0]?.id ?? null
  );
  const [leftTab, setLeftTab] = useState<"components" | "layers">("components");
  const [search, setSearch] = useState("");
  const [snapGrid, setSnapGrid] = useState(true);
  const [zoom, setZoom] = useState(0.9);
  const [interactionLabel, setInteractionLabel] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  const selectedNode = useMemo(
    () => state.nodes.find((n) => n.id === selectedId) || null,
    [state.nodes, selectedId]
  );

  // Keep latest state in ref for keyboard & pointer listeners
  const stateRef = useRef(state);
  stateRef.current = state;
  const snapRef = useRef(snapGrid);
  snapRef.current = snapGrid;
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;

  const updateNode = (id: string, patch: Partial<FreeformNode>) => {
    onChange({
      ...stateRef.current,
      nodes: stateRef.current.nodes.map((n) =>
        n.id === id ? { ...n, ...patch } : n
      ),
    });
  };

  const updateNodeProp = (id: string, propKey: string, value: unknown) => {
    onChange({
      ...stateRef.current,
      nodes: stateRef.current.nodes.map((n) =>
        n.id === id ? { ...n, props: { ...n.props, [propKey]: value } } : n
      ),
    });
  };

  const addComponentAt = (type: keyof BpjsPuckProps, x?: number, y?: number) => {
    const compDef = bpjsPuckConfig.components[type] as
      | { defaultProps?: Record<string, unknown> }
      | undefined;
    const defSize = getDefaultNodeSize(type, state.canvasWidth);
    const maxZ = state.nodes.reduce((acc, n) => Math.max(acc, n.z), 0);
    const offset = (state.nodes.length % 6) * 20;
    const posX = snapValue(
      Math.max(0, Math.min(state.canvasWidth - defSize.w, x ?? 24 + offset)),
      snapGrid
    );
    const posY = snapValue(Math.max(0, y ?? 24 + offset), snapGrid);

    const newNode: FreeformNode = {
      id: `ff-${type.toLowerCase()}-${Date.now().toString(36)}`,
      type,
      props: { ...(compDef?.defaultProps || {}) },
      x: posX,
      y: posY,
      w: defSize.w,
      h: defSize.h,
      z: maxZ + 1,
    };

    const requiredH = Math.max(state.canvasHeight, posY + defSize.h + 80);
    onChange({
      ...state,
      canvasHeight: requiredH,
      nodes: [...state.nodes, newNode],
    });
    setSelectedId(newNode.id);
  };

  const duplicateSelected = () => {
    if (!selectedNode) return;
    const maxZ = state.nodes.reduce((acc, n) => Math.max(acc, n.z), 0);
    const clone: FreeformNode = {
      ...selectedNode,
      id: `ff-${selectedNode.type.toLowerCase()}-${Date.now().toString(36)}`,
      props: { ...selectedNode.props },
      x: Math.min(state.canvasWidth - selectedNode.w, selectedNode.x + 24),
      y: selectedNode.y + 24,
      z: maxZ + 1,
      locked: false,
    };
    onChange({ ...state, nodes: [...state.nodes, clone] });
    setSelectedId(clone.id);
  };

  const deleteNode = (id: string) => {
    const nextNodes = state.nodes.filter((n) => n.id !== id);
    onChange({ ...state, nodes: nextNodes });
    if (selectedId === id) {
      setSelectedId(nextNodes[nextNodes.length - 1]?.id ?? null);
    }
  };

  const bringToFront = (id: string) => {
    const maxZ = state.nodes.reduce((acc, n) => Math.max(acc, n.z), 0);
    updateNode(id, { z: maxZ + 1 });
  };

  const sendToBack = (id: string) => {
    const minZ = state.nodes.reduce((acc, n) => Math.min(acc, n.z), 1);
    updateNode(id, { z: Math.max(1, minZ - 1) });
  };

  // Keyboard navigation: Arrow nudge, Delete, Ctrl/Cmd+D duplicate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const cur = stateRef.current.nodes.find((n) => n.id === selectedId);
      if (!cur) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "d") {
        e.preventDefault();
        duplicateSelected();
        return;
      }

      if (e.key === "Delete" || e.key === "Backspace") {
        if (!cur.locked) {
          e.preventDefault();
          deleteNode(cur.id);
        }
        return;
      }

      if (cur.locked) return;
      const step = e.shiftKey ? 16 : 2;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        updateNode(cur.id, { x: Math.max(0, cur.x - step) });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        updateNode(cur.id, {
          x: Math.min(stateRef.current.canvasWidth - cur.w, cur.x + step),
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        updateNode(cur.id, { y: Math.max(0, cur.y - step) });
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        updateNode(cur.id, { y: cur.y + step });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  // Pointer Drag (Move X/Y)
  const startMove = (e: React.PointerEvent, node: FreeformNode) => {
    e.stopPropagation();
    setSelectedId(node.id);
    if (node.locked) return;

    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const origX = node.x;
    const origY = node.y;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startClientX) / zoomRef.current;
      const dy = (ev.clientY - startClientY) / zoomRef.current;
      const nextX = snapValue(
        Math.max(0, Math.min(stateRef.current.canvasWidth - node.w, origX + dx)),
        snapRef.current
      );
      const nextY = snapValue(Math.max(0, origY + dy), snapRef.current);
      const nextCanvasH = Math.max(stateRef.current.canvasHeight, nextY + node.h + 60);

      setInteractionLabel(`X: ${nextX}px, Y: ${nextY}px`);
      onChange({
        ...stateRef.current,
        canvasHeight: nextCanvasH,
        nodes: stateRef.current.nodes.map((n) =>
          n.id === node.id ? { ...n, x: nextX, y: nextY } : n
        ),
      });
    };

    const onUp = () => {
      setInteractionLabel(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // Pointer Resize (8 directions: nw, n, ne, e, se, s, sw, w)
  const startResize = (
    e: React.PointerEvent,
    node: FreeformNode,
    dir: ResizeDir
  ) => {
    e.stopPropagation();
    e.preventDefault();
    if (node.locked) return;

    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const orig = { x: node.x, y: node.y, w: node.w, h: node.h };
    const MIN_W = 80;
    const MIN_H = 40;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startClientX) / zoomRef.current;
      const dy = (ev.clientY - startClientY) / zoomRef.current;

      let x = orig.x;
      let y = orig.y;
      let w = orig.w;
      let h = orig.h;

      if (dir.includes("e")) {
        w = snapValue(Math.max(MIN_W, orig.w + dx), snapRef.current);
      }
      if (dir.includes("s")) {
        h = snapValue(Math.max(MIN_H, orig.h + dy), snapRef.current);
      }
      if (dir.includes("w")) {
        const nextW = snapValue(Math.max(MIN_W, orig.w - dx), snapRef.current);
        x = Math.max(0, orig.x + (orig.w - nextW));
        w = orig.x + orig.w - x;
      }
      if (dir.includes("n")) {
        const nextH = snapValue(Math.max(MIN_H, orig.h - dy), snapRef.current);
        y = Math.max(0, orig.y + (orig.h - nextH));
        h = orig.y + orig.h - y;
      }

      // Clamp width to canvas
      w = Math.min(w, stateRef.current.canvasWidth - x);
      const nextCanvasH = Math.max(stateRef.current.canvasHeight, y + h + 60);

      setInteractionLabel(`${Math.round(w)} × ${Math.round(h)} px`);
      onChange({
        ...stateRef.current,
        canvasHeight: nextCanvasH,
        nodes: stateRef.current.nodes.map((n) =>
          n.id === node.id ? { ...n, x, y, w, h } : n
        ),
      });
    };

    const onUp = () => {
      setInteractionLabel(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // Drag from Sidebar Palette onto Canvas at exact pointer position
  const handleCanvasDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("application/x-bpjs-component") as
      | keyof BpjsPuckProps
      | "";
    if (!type || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const dropX = (e.clientX - rect.left) / zoom;
    const dropY = (e.clientY - rect.top) / zoom;
    const defSize = getDefaultNodeSize(type, state.canvasWidth);
    addComponentAt(type, dropX - defSize.w / 2, dropY - defSize.h / 2);
  };

  // Inspector dynamic fields from Puck component definition
  const selectedFields = useMemo(() => {
    if (!selectedNode) return [];
    const compDef = bpjsPuckConfig.components[selectedNode.type] as
      | { fields?: Record<string, { type: string; label?: string; options?: { label: string; value: unknown }[] }> }
      | undefined;
    if (!compDef?.fields) return [];
    return Object.entries(compDef.fields);
  }, [selectedNode]);

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-slate-950 text-slate-100 h-[calc(100vh-3.5rem)]">
      {/* LEFT PANEL: Components Palette & Layers */}
      <aside className="lg:col-span-3 xl:col-span-2 border-r border-slate-800 bg-slate-900/80 flex flex-col overflow-hidden">
        <div className="p-2.5 border-b border-slate-800 grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setLeftTab("components")}
            className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer flex items-center justify-center gap-1 ${
              leftTab === "components"
                ? "bg-emerald-600 text-white"
                : "bg-slate-800 text-slate-300 hover:text-white"
            }`}
          >
            <Plus size={13} /> Komponen
          </button>
          <button
            type="button"
            onClick={() => setLeftTab("layers")}
            className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer flex items-center justify-center gap-1 ${
              leftTab === "layers"
                ? "bg-emerald-600 text-white"
                : "bg-slate-800 text-slate-300 hover:text-white"
            }`}
          >
            <Layers size={13} /> Layers ({state.nodes.length})
          </button>
        </div>

        {leftTab === "components" ? (
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari komponen BPJS..."
                className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>

            <p className="text-[10px] text-slate-400">
              Klik atau <strong>seret langsung</strong> komponen ke kanvas bebas.
            </p>

            {PALETTE_GROUPS.map((grp) => {
              const filtered = grp.items.filter((t) => {
                const label =
                  (bpjsPuckConfig.components[t] as { label?: string } | undefined)
                    ?.label || t;
                return (
                  !search.trim() ||
                  t.toLowerCase().includes(search.toLowerCase()) ||
                  label.toLowerCase().includes(search.toLowerCase())
                );
              });
              if (filtered.length === 0) return null;

              return (
                <div key={grp.title} className="space-y-1.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                    {grp.title}
                  </div>
                  <div className="space-y-1">
                    {filtered.map((type) => {
                      const label =
                        (bpjsPuckConfig.components[type] as { label?: string } | undefined)
                          ?.label || type;
                      return (
                        <div
                          key={type}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData("application/x-bpjs-component", type);
                            e.dataTransfer.effectAllowed = "copy";
                          }}
                          onClick={() => addComponentAt(type)}
                          className="px-2.5 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/60 text-xs font-semibold text-slate-200 flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing transition"
                        >
                          <span className="truncate">{label}</span>
                          <Plus size={12} className="text-emerald-400 shrink-0" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
            {state.nodes
              .slice()
              .sort((a, b) => b.z - a.z)
              .map((n) => (
                <div
                  key={n.id}
                  onClick={() => setSelectedId(n.id)}
                  className={`p-2 rounded-lg border text-xs cursor-pointer flex items-center justify-between gap-2 ${
                    selectedId === n.id
                      ? "bg-blue-600/20 border-blue-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-bold truncate">{n.type}</div>
                    <div className="text-[10px] font-mono text-slate-400">
                      X:{n.x} Y:{n.y} • {n.w}×{n.h}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {n.locked && <Lock size={11} className="text-amber-400" />}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNode(n.id);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </aside>

      {/* CENTER STAGE: Freeform Canvas */}
      <main className="lg:col-span-6 xl:col-span-7 flex flex-col overflow-hidden bg-slate-950">
        {/* Freeform Sub-Toolbar */}
        <div className="px-4 py-2 border-b border-slate-800 bg-slate-900/90 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...state,
                    preset: "desktop",
                    canvasWidth: 1120,
                    canvasHeight: Math.max(820, state.canvasHeight),
                  })
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  state.preset === "desktop"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Monitor size={12} /> Desktop (1120px)
              </button>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...state,
                    preset: "mobile",
                    canvasWidth: 390,
                    canvasHeight: Math.max(844, state.canvasHeight),
                  })
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  state.preset === "mobile"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Smartphone size={12} /> Mobile (390px)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSnapGrid((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                snapGrid
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  : "bg-slate-800 text-slate-400 border-slate-700"
              }`}
              title="Tempel posisi & ukuran ke kelipatan 8px"
            >
              <Grid size={12} />
              <span>Snap 8px: {snapGrid ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={onSyncFromPuck}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
              title="Muat ulang seluruh komponen dari Block Editor (Puck) ke Kanvas Bebas"
            >
              <RefreshCw size={12} />
              <span>Sinkron dari Puck</span>
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1.5">
            {interactionLabel && (
              <span className="px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-mono font-bold">
                {interactionLabel}
              </span>
            )}
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              title="Perkecil Zoom"
            >
              <ZoomOut size={13} />
            </button>
            <span className="text-[11px] font-mono text-slate-300 w-10 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              title="Perbesar Zoom"
            >
              <ZoomIn size={13} />
            </button>
          </div>
        </div>

        {/* Scrollable Artboard Viewport */}
        <div
          className="flex-1 overflow-auto p-6 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:18px_18px]"
          onClick={() => setSelectedId(null)}
        >
          <div
            style={{
              width: state.canvasWidth * zoom,
              height: state.canvasHeight * zoom,
              margin: "0 auto",
            }}
          >
            <div
              ref={canvasRef}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleCanvasDrop}
              style={{
                width: state.canvasWidth,
                height: state.canvasHeight,
                transform: `scale(${zoom})`,
                transformOrigin: "top left",
                backgroundImage: snapGrid
                  ? "radial-gradient(#cbd5e1 1px, transparent 1px)"
                  : undefined,
                backgroundSize: snapGrid ? "16px 16px" : undefined,
              }}
              className="relative bg-white rounded-2xl shadow-2xl border border-slate-300 text-slate-900"
            >
              {state.nodes.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 pointer-events-none gap-2">
                  <Move size={32} />
                  <p className="text-sm font-bold text-slate-600">
                    Kanvas Bebas Kosong
                  </p>
                  <p className="text-xs">
                    Klik atau seret komponen BPJS dari panel kiri, lalu geser & tarik sudut untuk mengubah ukuran.
                  </p>
                </div>
              )}

              {state.nodes.map((node) => {
                const isSelected = node.id === selectedId;
                return (
                  <div
                    key={node.id}
                    onPointerDown={(e) => startMove(e, node)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(node.id);
                    }}
                    style={{
                      left: node.x,
                      top: node.y,
                      width: node.w,
                      height: node.h,
                      zIndex: node.z,
                    }}
                    className={`absolute group select-none ${
                      node.locked ? "cursor-not-allowed" : "cursor-move"
                    } ${
                      isSelected
                        ? "ring-2 ring-[#0E64DF] shadow-lg"
                        : "hover:ring-1 hover:ring-emerald-500/70"
                    }`}
                  >
                    {/* Top floating label tag when selected */}
                    {isSelected && (
                      <div className="absolute -top-6 left-0 px-2 py-0.5 rounded-t-md bg-[#0E64DF] text-white text-[10px] font-bold flex items-center gap-1.5 whitespace-nowrap shadow-sm pointer-events-none">
                        <span>{node.type}</span>
                        <span className="opacity-80 font-mono">
                          {Math.round(node.w)}×{Math.round(node.h)}
                        </span>
                        {node.locked && <Lock size={10} />}
                      </div>
                    )}

                    {/* Inner Component Visual (pointer-events-none so drag is buttery smooth) */}
                    <div className="w-full h-full overflow-hidden pointer-events-none rounded-lg">
                      <FreeformNodePreview node={node} />
                    </div>

                    {/* 8-Direction Resize Handles */}
                    {isSelected &&
                      !node.locked &&
                      RESIZE_HANDLES.map((h) => (
                        <div
                          key={h.dir}
                          onPointerDown={(e) => startResize(e, node, h.dir)}
                          className={`absolute w-3 h-3 rounded-full bg-white border-2 border-[#0E64DF] shadow-sm z-30 ${h.className}`}
                        />
                      ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* RIGHT PANEL: Position, Size, Align & Component Props Inspector */}
      <aside className="lg:col-span-3 border-l border-slate-800 bg-slate-900/80 p-4 overflow-y-auto space-y-5">
        {selectedNode ? (
          <>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-extrabold text-white">
                  {selectedNode.type}
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  {selectedNode.id}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => updateNode(selectedNode.id, { locked: !selectedNode.locked })}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  title={selectedNode.locked ? "Buka Kunci" : "Kunci Posisi & Ukuran"}
                >
                  {selectedNode.locked ? (
                    <Lock size={13} className="text-amber-400" />
                  ) : (
                    <Unlock size={13} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={duplicateSelected}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  title="Duplikat (Ctrl/Cmd + D)"
                >
                  <Copy size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => deleteNode(selectedNode.id)}
                  className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 cursor-pointer"
                  title="Hapus (Del)"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>

            {/* Position & Size Numeric Controls */}
            <div className="space-y-2.5">
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                Posisi & Ukuran (px)
              </h4>

              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ["x", "Posisi X"],
                    ["y", "Posisi Y"],
                    ["w", "Lebar (W)"],
                    ["h", "Tinggi (H)"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-semibold block">
                      {label}
                    </label>
                    <input
                      type="number"
                      disabled={selectedNode.locked}
                      value={Math.round(selectedNode[key])}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        const min = key === "w" ? 80 : key === "h" ? 40 : 0;
                        updateNode(selectedNode.id, { [key]: Math.max(min, val) });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-white disabled:opacity-50"
                    />
                  </div>
                ))}
              </div>

              {/* Quick Align & Layering */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                <button
                  type="button"
                  disabled={selectedNode.locked}
                  onClick={() => updateNode(selectedNode.id, { x: 24 })}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 flex justify-center cursor-pointer"
                  title="Rata Kiri"
                >
                  <AlignHorizontalJustifyStart size={14} />
                </button>
                <button
                  type="button"
                  disabled={selectedNode.locked}
                  onClick={() =>
                    updateNode(selectedNode.id, {
                      x: Math.max(0, Math.round((state.canvasWidth - selectedNode.w) / 2)),
                    })
                  }
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 flex justify-center cursor-pointer"
                  title="Tengah Horizontal"
                >
                  <AlignCenterHorizontal size={14} />
                </button>
                <button
                  type="button"
                  disabled={selectedNode.locked}
                  onClick={() =>
                    updateNode(selectedNode.id, {
                      x: Math.max(0, state.canvasWidth - selectedNode.w - 24),
                    })
                  }
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 flex justify-center cursor-pointer"
                  title="Rata Kanan"
                >
                  <AlignHorizontalJustifyEnd size={14} />
                </button>
                <button
                  type="button"
                  disabled={selectedNode.locked}
                  onClick={() =>
                    updateNode(selectedNode.id, {
                      x: 24,
                      w: Math.max(120, state.canvasWidth - 48),
                    })
                  }
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 flex justify-center cursor-pointer"
                  title="Lebar Penuh Kanvas"
                >
                  <Maximize2 size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => bringToFront(selectedNode.id)}
                  className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ArrowUpToLine size={12} /> Paling Depan
                </button>
                <button
                  type="button"
                  onClick={() => sendToBack(selectedNode.id)}
                  className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ArrowDownToLine size={12} /> Paling Belakang
                </button>
              </div>
            </div>

            {/* Component Properties Inspector */}
            {selectedFields.length > 0 && (
              <div className="space-y-2.5 pt-3 border-t border-slate-800">
                <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-blue-400">
                  Properti Komponen
                </h4>
                {selectedFields.map(([fieldKey, fieldDef]) => {
                  const currentVal = selectedNode.props[fieldKey];
                  if (fieldDef.type === "select" && fieldDef.options) {
                    return (
                      <div key={fieldKey} className="space-y-1">
                        <label className="text-[11px] text-slate-400 font-semibold block">
                          {fieldDef.label || fieldKey}
                        </label>
                        <select
                          value={String(currentVal ?? "")}
                          onChange={(e) => {
                            const matched = fieldDef.options?.find(
                              (o) => String(o.value) === e.target.value
                            );
                            updateNodeProp(
                              selectedNode.id,
                              fieldKey,
                              matched ? matched.value : e.target.value
                            );
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        >
                          {fieldDef.options.map((o) => (
                            <option key={String(o.value)} value={String(o.value)}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  }

                  if (fieldDef.type === "textarea") {
                    return (
                      <div key={fieldKey} className="space-y-1">
                        <label className="text-[11px] text-slate-400 font-semibold block">
                          {fieldDef.label || fieldKey}
                        </label>
                        <textarea
                          rows={2}
                          value={String(currentVal ?? "")}
                          onChange={(e) =>
                            updateNodeProp(selectedNode.id, fieldKey, e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        />
                      </div>
                    );
                  }

                  if (fieldDef.type === "number") {
                    return (
                      <div key={fieldKey} className="space-y-1">
                        <label className="text-[11px] text-slate-400 font-semibold block">
                          {fieldDef.label || fieldKey}
                        </label>
                        <input
                          type="number"
                          value={Number(currentVal ?? 0)}
                          onChange={(e) =>
                            updateNodeProp(selectedNode.id, fieldKey, Number(e.target.value))
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        />
                      </div>
                    );
                  }

                  return (
                    <div key={fieldKey} className="space-y-1">
                      <label className="text-[11px] text-slate-400 font-semibold block">
                        {fieldDef.label || fieldKey}
                      </label>
                      <input
                        type="text"
                        value={String(currentVal ?? "")}
                        onChange={(e) =>
                          updateNodeProp(selectedNode.id, fieldKey, e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="p-5 rounded-xl bg-slate-950 border border-dashed border-slate-800 text-center space-y-2 mt-4">
            <Move size={22} className="mx-auto text-slate-500" />
            <p className="text-xs font-bold text-slate-300">
              Pilih Elemen di Kanvas
            </p>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Klik komponen di kanvas untuk menyeret posisi (X, Y), menarik 8 titik sudut untuk ubah ukuran, atau mengubah propertinya di sini.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
