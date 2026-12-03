"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignHorizontalJustifyEnd,
  AlignHorizontalJustifyStart,
  AlignStartVertical,
  ArrowDownToLine,
  ArrowUpToLine,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  Grid,
  Layers,
  Lock,
  Maximize2,
  Monitor,
  Move,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Smartphone,
  Trash2,
  Unlock,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { bpjsPuckConfig, type BpjsPuckProps } from "@/lib/puck/puck-config";
import { BPJS_PUCK_TEMPLATES } from "@/lib/puck/initial-data";
import {
  getDefaultNodeSize,
  reflowFreeformNodes,
  type FreeformCanvasState,
  type FreeformNode,
} from "@/lib/puck/freeform-utils";

type ResizeDir = "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w";

export interface FreeformCanvasEditorProps {
  state: FreeformCanvasState;
  onChange: (next: FreeformCanvasState) => void;
  onSyncFromPuck: () => void;
  pageName?: string;
  selectedTemplateKey?: string;
  onSelectTemplate?: (key: string) => void;
}

/** Codex-style miniature wireframe preview card for each component in the 2-column palette */
function ComponentWireframeThumb({ type }: { type: keyof BpjsPuckProps }) {
  const t = String(type);
  if (t.startsWith("Mjkn")) {
    if (t === "MjknMenuGrid") {
      return (
        <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-white p-1 grid grid-cols-3 gap-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="rounded-[2px] bg-[#DBEAFE] border border-[#93C5FD]" />
          ))}
        </div>
      );
    }
    if (t === "MjknBottomNav") {
      return (
        <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-white flex flex-col justify-end p-1">
          <div className="h-3 border-t border-[#93C5FD] flex items-center justify-around">
            <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] -mt-1.5" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD]" />
          </div>
        </div>
      );
    }
    return (
      <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-gradient-to-b from-[#EFF6FF] to-white p-1.5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="w-5 h-1.5 rounded bg-[#2563EB]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
        </div>
        <span className="w-full h-2 rounded bg-[#DBEAFE]" />
        <span className="w-8 h-1.5 rounded bg-[#BFDBFE]" />
      </div>
    );
  }

  if (t === "Table" || t === "List") {
    return (
      <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-white p-1 flex flex-col gap-1">
        <span className="h-2 rounded-[2px] bg-[#DBEAFE]" />
        <span className="h-1.5 rounded-[2px] bg-slate-100 border border-slate-200" />
        <span className="h-1.5 rounded-[2px] bg-slate-100 border border-slate-200" />
      </div>
    );
  }

  if (t === "Button" || t === "ButtonGroup" || t === "IconButton") {
    return (
      <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-white flex items-center justify-center">
        <span className="w-9 h-4 rounded bg-[#2563EB]/85" />
      </div>
    );
  }

  if (t === "StatCard" || t === "Card") {
    return (
      <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-white p-1.5 flex flex-col justify-between">
        <span className="w-6 h-1.5 rounded bg-slate-300" />
        <span className="w-9 h-3 rounded bg-[#BFDBFE]" />
      </div>
    );
  }

  if (t === "Alert" || t === "Banner" || t === "Toast") {
    return (
      <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-[#EFF6FF] p-1.5 flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] shrink-0" />
        <div className="flex-1 space-y-1">
          <span className="block h-1.5 w-7 rounded bg-[#60A5FA]" />
          <span className="block h-1 w-full rounded bg-[#BFDBFE]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-14 h-10 rounded-md border border-[#93C5FD] bg-white p-1.5 flex flex-col justify-between">
      <span className="w-8 h-1.5 rounded bg-[#93C5FD]" />
      <span className="w-full h-3 rounded border border-[#BFDBFE] bg-[#F8FAFC]" />
    </div>
  );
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
    title: "@bpjs/design-system v1.1",
    items: [
      "BpjsMetric",
      "BpjsBarChart",
      "BpjsCodeInput",
      "BpjsPasswordMeter",
      "BpjsRadioCard",
      "BpjsSegmented",
      "BpjsPills",
      "BpjsSnackbar",
      "BpjsBottomSheet",
      "BpjsDescriptionList",
      "BpjsLozenge",
      "BpjsInlineEdit",
      "BpjsStack",
    ] as (keyof BpjsPuckProps)[],
  },
  {
    title: "MobPersona • MJKN (DS 1.1)",
    items: [
      "MjknWelcomeSplash",
      "MjknPermissionCard",
      "MjknOnboardingSlide",
      "MjknAuthWelcome",
      "MjknLoginForm",
      "MjknHeader",
      "MjknBanner",
      "MjknMenuGrid",
      "MjknMenuCustomizer",
      "MjknMediaSection",
      "MjknNewsFeed",
      "MjknHealthCard",
      "MjknReferralCard",
      "MjknQueueBookingForm",
      "MjknTicketCard",
      "MjknMultiQueueSheet",
      "MjknVisitReminderSheet",
      "MjknInvoiceCard",
      "MjknFamilyBillingCard",
      "MjknCaptchaField",
      "MjknSecurityWatermark",
      "MjknDateChoiceTile",
      "MjknSymptomChips",
      "MjknBottomNav",
    ] as (keyof BpjsPuckProps)[],
  },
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
      "SmkiKpiStrip",
      "AuditDistributionCard",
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
  pageName = "Halaman Utama BPJS",
  selectedTemplateKey,
  onSelectTemplate,
}: FreeformCanvasEditorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    state.nodes[0]?.id ?? null
  );
  const [leftTab, setLeftTab] = useState<"layouts" | "pages">("layouts");
  const [rightTab, setRightTab] = useState<"design" | "props" | "layers">("design");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [openAutoLayoutAcc, setOpenAutoLayoutAcc] = useState(true);
  const [openSpacingAcc, setOpenSpacingAcc] = useState(false);
  const [search, setSearch] = useState("");
  const [snapGrid, setSnapGrid] = useState(true);
  const [zoom, setZoom] = useState(state.preset === "mobile" ? 1 : 0.85);
  const [interactionLabel, setInteractionLabel] = useState<string | null>(null);

  // Sync comfortable zoom whenever canvas preset switches externally (e.g., MJKN template or MobPersona)
  useEffect(() => {
    setZoom(state.preset === "mobile" ? 1 : 0.85);
  }, [state.preset]);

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
    const isMjknComponent = String(type).startsWith("Mjkn");

    // Automatically switch to Mobile 390px when user adds an MJKN component in Desktop mode
    let baseState = state;
    if (isMjknComponent && state.preset !== "mobile") {
      const reflowed = reflowFreeformNodes(state.nodes, "mobile");
      baseState = {
        preset: "mobile",
        canvasWidth: reflowed.canvasWidth,
        canvasHeight: reflowed.canvasHeight,
        nodes: reflowed.nodes,
      };
      setZoom(1);
    }

    const defSize = getDefaultNodeSize(type, baseState.canvasWidth, baseState.preset);
    const maxZ = baseState.nodes.reduce((acc, n) => Math.max(acc, n.z), 0);
    const padX = baseState.preset === "mobile" ? 16 : 24;
    const offset = baseState.preset === "mobile" ? 0 : (baseState.nodes.length % 6) * 20;
    const bottomMost = baseState.nodes.reduce((m, n) => Math.max(m, n.y + n.h + 12), padX);
    const posX = snapValue(
      Math.max(0, Math.min(baseState.canvasWidth - defSize.w, x ?? padX + offset)),
      snapGrid
    );
    const posY = snapValue(
      Math.max(0, y ?? (baseState.preset === "mobile" ? bottomMost : 24 + offset)),
      snapGrid
    );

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

    const requiredH = Math.max(baseState.canvasHeight, posY + defSize.h + 80);
    onChange({
      ...baseState,
      canvasHeight: requiredH,
      nodes: [...baseState.nodes, newNode],
    });
    setSelectedId(newNode.id);
  };

  const handleSwitchPreset = (targetPreset: "desktop" | "mobile") => {
    const reflowed = reflowFreeformNodes(state.nodes, targetPreset);
    onChange({
      preset: targetPreset,
      canvasWidth: reflowed.canvasWidth,
      canvasHeight: reflowed.canvasHeight,
      nodes: reflowed.nodes,
    });
    setZoom(targetPreset === "mobile" ? 1 : 0.9);
  };

  const handleAutoTidy = () => {
    const reflowed = reflowFreeformNodes(state.nodes, state.preset);
    onChange({
      ...state,
      canvasWidth: reflowed.canvasWidth,
      canvasHeight: reflowed.canvasHeight,
      nodes: reflowed.nodes,
    });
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
    const defSize = getDefaultNodeSize(type, state.canvasWidth, state.preset);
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
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#EEF2F7] text-slate-900 h-[calc(100vh-3.5rem)]">
      {/* LEFT PANEL: Codex-Style Layouts (2-Col Wireframe Cards) & Pages */}
      <aside className="lg:col-span-3 xl:col-span-2 border-r border-slate-200 bg-white flex flex-col overflow-hidden">
        {/* Segmented Tabs: Layouts | Pages */}
        <div className="p-3 border-b border-slate-200">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
            <button
              type="button"
              onClick={() => setLeftTab("layouts")}
              className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                leftTab === "layouts"
                  ? "bg-white text-[#003366] shadow-2xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Layouts
            </button>
            <button
              type="button"
              onClick={() => setLeftTab("pages")}
              className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                leftTab === "pages"
                  ? "bg-white text-[#003366] shadow-2xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Pages
            </button>
          </div>
        </div>

        {leftTab === "layouts" ? (
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari komponen..."
                className="w-full pl-8 pr-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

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
              const isCollapsed = !!collapsedGroups[grp.title];

              return (
                <div key={grp.title} className="space-y-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedGroups((prev) => ({
                        ...prev,
                        [grp.title]: !prev[grp.title],
                      }))
                    }
                    className="w-full flex items-center justify-between text-xs font-bold text-slate-800 hover:text-[#2563EB] cursor-pointer"
                  >
                    <span className="truncate">{grp.title}</span>
                    {isCollapsed ? (
                      <ChevronDown size={14} className="text-slate-400 shrink-0" />
                    ) : (
                      <ChevronUp size={14} className="text-slate-400 shrink-0" />
                    )}
                  </button>

                  {!isCollapsed && (
                    <div className="grid grid-cols-2 gap-2">
                      {filtered.map((type) => {
                        const rawLabel =
                          (bpjsPuckConfig.components[type] as { label?: string } | undefined)
                            ?.label || type;
                        const shortLabel = rawLabel.replace(/^MJKN:\s*/i, "");
                        return (
                          <div
                            key={type}
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.setData("application/x-bpjs-component", type);
                              e.dataTransfer.effectAllowed = "copy";
                            }}
                            onClick={() => addComponentAt(type)}
                            title={`Klik atau seret "${rawLabel}" ke kanvas`}
                            className="group p-2 rounded-xl bg-[#F8FAFC] hover:bg-[#F3F8FF] border border-slate-200/90 hover:border-[#2563EB]/60 flex flex-col items-center gap-1.5 cursor-grab active:cursor-grabbing transition text-center"
                          >
                            <ComponentWireframeThumb type={type} />
                            <span className="text-[11px] font-semibold text-slate-700 group-hover:text-[#003366] line-clamp-1 w-full">
                              {shortLabel}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-1 pb-1">
              Template Halaman ({Object.keys(BPJS_PUCK_TEMPLATES).length})
            </div>
            {Object.entries(BPJS_PUCK_TEMPLATES).map(([key, tmpl]) => {
              const active = key === selectedTemplateKey;
              const isMjkn = key.startsWith("mjkn-");
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectTemplate?.(key)}
                  className={`w-full text-left px-2.5 py-2 rounded-xl border text-xs transition flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? "bg-[#F3F8FF] border-[#2563EB] text-[#003366] font-bold"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    {isMjkn ? (
                      <Smartphone size={13} className="text-[#027DFD] shrink-0" />
                    ) : (
                      <FileText size={13} className="text-slate-400 shrink-0" />
                    )}
                    <span className="truncate">{tmpl.name}</span>
                  </span>
                  {isMjkn && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-sky-100 text-[#027DFD] font-extrabold shrink-0">
                      390px
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </aside>

      {/* CENTER STAGE: Codex-Style Clean Canvas with Page Tab, Smart Guides & Floating Mini Bar */}
      <main className="lg:col-span-6 xl:col-span-7 flex flex-col overflow-hidden bg-[#EEF2F7]">
        {/* Codex Canvas Sub-Toolbar */}
        <div className="px-4 py-2 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 shrink-0">
          {/* Viewport Switcher + Pixel/Zoom Readout (Codex style: 1120 PX / 85 %) */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => handleSwitchPreset("desktop")}
                className={`p-1.5 rounded-md cursor-pointer transition ${
                  state.preset === "desktop"
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Desktop (1120px)"
              >
                <Monitor size={14} />
              </button>
              <button
                type="button"
                onClick={() => handleSwitchPreset("mobile")}
                className={`p-1.5 rounded-md cursor-pointer transition ${
                  state.preset === "mobile"
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Mobile (390px)"
              >
                <Smartphone size={14} />
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-700">
              <span className="px-2 py-1 rounded-md bg-slate-100 border border-slate-200">
                {state.canvasWidth} PX
              </span>
              <span className="text-slate-400">/</span>
              <span className="px-2 py-1 rounded-md bg-slate-100 border border-slate-200">
                {Math.round(zoom * 100)} %
              </span>
            </div>

            <button
              type="button"
              onClick={handleAutoTidy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#F3F8FF] hover:bg-blue-100 text-[#2563EB] border border-[#CFE0F9] cursor-pointer transition"
              title="Susun ulang posisi & ukuran semua komponen agar rapi mengikuti ukuran layar aktif"
            >
              <Maximize2 size={12} />
              <span>Auto-Rapikan</span>
            </button>

            <button
              type="button"
              onClick={() => setSnapGrid((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                snapGrid
                  ? "bg-emerald-50 text-[#00803f] border-emerald-200"
                  : "bg-slate-100 text-slate-600 border-slate-200"
              }`}
              title="Tempel posisi & ukuran ke kelipatan 8px"
            >
              <Grid size={12} />
              <span>Snap 8px</span>
            </button>

            <button
              type="button"
              onClick={onSyncFromPuck}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer transition"
              title="Muat ulang seluruh komponen dari Block Editor (Puck) ke Kanvas Bebas"
            >
              <RefreshCw size={12} />
              <span className="hidden sm:inline">Sinkron Puck</span>
            </button>
          </div>

          {/* Zoom Controls + Live Coordinate Readout */}
          <div className="flex items-center gap-1.5">
            {interactionLabel && (
              <span className="px-2 py-0.5 rounded-md bg-[#7C3AED] text-white text-[10px] font-mono font-bold shadow-xs">
                {interactionLabel}
              </span>
            )}
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
              className="p-1 rounded-md bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 cursor-pointer"
              title="Perkecil Zoom"
            >
              <ZoomOut size={13} />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="p-1 rounded-md bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 cursor-pointer"
              title="Perbesar Zoom"
            >
              <ZoomIn size={13} />
            </button>
          </div>
        </div>

        {/* Scrollable Artboard Viewport */}
        <div
          className="flex-1 overflow-auto p-6 bg-[#EEF2F7]"
          onClick={() => setSelectedId(null)}
        >
          <div
            style={{
              width: (state.canvasWidth + (state.preset === "mobile" ? 12 : 0)) * zoom,
              margin: "0 auto",
            }}
          >
            {/* Codex-style Page Title Tab above Artboard */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-t-xl bg-white border border-b-0 border-slate-200 text-xs font-bold text-[#003366] shadow-2xs">
              <span>{pageName}</span>
            </div>

            <div
              style={{
                width: (state.canvasWidth + (state.preset === "mobile" ? 12 : 0)) * zoom,
                height: (state.canvasHeight + (state.preset === "mobile" ? 12 : 0)) * zoom,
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
                  background:
                    state.preset === "mobile"
                      ? snapGrid
                        ? "radial-gradient(#cbd5e1 1px, transparent 1px) 0 0 / 16px 16px, linear-gradient(180deg, #F2F9FF 0%, #FFFFFF 45%)"
                        : "linear-gradient(180deg, #F2F9FF 0%, #FFFFFF 45%)"
                      : undefined,
                  backgroundImage:
                    state.preset !== "mobile" && snapGrid
                      ? "radial-gradient(#e2e8f0 1px, transparent 1px)"
                      : undefined,
                  backgroundSize:
                    state.preset !== "mobile" && snapGrid ? "16px 16px" : undefined,
                }}
                className={`relative bg-white shadow-[0_16px_44px_-12px_rgba(15,23,42,0.14)] border text-[#090A0A] ${
                  state.preset === "mobile"
                    ? "bpjs-ff-mobile box-content rounded-[38px] border-[6px] border-slate-900"
                    : "rounded-b-2xl rounded-tr-2xl border-slate-200"
                }`}
              >
                {state.nodes.length === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 pointer-events-none gap-2">
                    <Move size={32} />
                    <p className="text-sm font-bold text-slate-600">
                      Kanvas Bebas Kosong
                    </p>
                    <p className="text-xs">
                      Klik atau seret kartu komponen dari panel Layouts kiri untuk mulai mendesain.
                    </p>
                  </div>
                )}

                {/* Codex-style Vertical Smart Spacing Guide (purple dashed line + PX pill) */}
                {selectedNode && selectedNode.y > 16 && (
                  <div
                    style={{
                      left: selectedNode.x + selectedNode.w / 2,
                      top: 0,
                      height: selectedNode.y,
                    }}
                    className="absolute border-l border-dashed border-[#7C3AED] pointer-events-none z-40"
                  >
                    <span className="absolute top-1/2 -translate-y-1/2 left-2 px-1.5 py-0.5 rounded bg-[#7C3AED] text-white text-[10px] font-mono font-bold whitespace-nowrap shadow-xs">
                      {Math.round(selectedNode.y)} PX
                    </span>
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
                          ? "ring-2 ring-[#2563EB] shadow-md"
                          : "hover:ring-1 hover:ring-[#2563EB]/60"
                      }`}
                    >
                      {/* Top floating amber/blue type badge when selected (Codex style) */}
                      {isSelected && (
                        <div className="absolute -top-7 left-0 px-2.5 py-0.5 rounded-md bg-[#FACC15] text-slate-950 text-[10px] font-extrabold flex items-center gap-1.5 whitespace-nowrap shadow-xs pointer-events-none z-40">
                          <span>{node.type}</span>
                          <span className="opacity-75 font-mono">
                            {Math.round(node.w)}×{Math.round(node.h)}
                          </span>
                          {node.locked && <Lock size={10} />}
                        </div>
                      )}

                      {/* Inner Component Visual */}
                      <div
                        className={`w-full h-full overflow-y-auto overflow-x-hidden pointer-events-none ${
                          state.preset === "mobile" && node.type === "MjknBottomNav"
                            ? "rounded-b-[32px] bg-white"
                            : "rounded-lg"
                        }`}
                      >
                        <FreeformNodePreview node={node} />
                      </div>

                      {/* 8-Direction Square Resize Handles (Codex / Figma style) */}
                      {isSelected &&
                        !node.locked &&
                        RESIZE_HANDLES.map((h) => (
                          <div
                            key={h.dir}
                            onPointerDown={(e) => startResize(e, node, h.dir)}
                            className={`absolute w-2.5 h-2.5 rounded-[2px] bg-white border-2 border-[#2563EB] shadow-xs z-40 ${h.className}`}
                          />
                        ))}

                      {/* Floating Blue Mini Action Bar below Selected Node (Codex style) */}
                      {isSelected && (
                        <div
                          onPointerDown={(e) => e.stopPropagation()}
                          className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-full bg-[#2563EB] text-white shadow-lg flex items-center gap-1.5 z-50"
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateSelected();
                            }}
                            className="p-0.5 hover:bg-white/20 rounded-full cursor-pointer"
                            title="Duplikat Elemen"
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNode(node.id);
                            }}
                            className="p-0.5 hover:bg-white/20 rounded-full cursor-pointer"
                            title="Hapus Elemen"
                          >
                            <Trash2 size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              updateNode(node.id, { locked: !node.locked });
                            }}
                            className="p-0.5 hover:bg-white/20 rounded-full cursor-pointer"
                            title={node.locked ? "Buka Kunci" : "Kunci Elemen"}
                          >
                            {node.locked ? <Unlock size={12} /> : <Lock size={12} />}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRightTab("props");
                            }}
                            className="p-0.5 hover:bg-white/20 rounded-full cursor-pointer"
                            title="Edit Properti Komponen"
                          >
                            <Settings2 size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* RIGHT PANEL: Codex-Style 3-Tab Inspector (Design | Props | Layers) */}
      <aside className="lg:col-span-3 border-l border-slate-200 bg-white flex flex-col overflow-hidden text-slate-900">
        {/* Segmented Inspector Tabs */}
        <div className="p-3 border-b border-slate-200">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
            {(
              [
                { id: "design", label: "Design" },
                { id: "props", label: "Props" },
                { id: "layers", label: `Layers (${state.nodes.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setRightTab(t.id)}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-bold cursor-pointer transition truncate ${
                  rightTab === t.id
                    ? "bg-white text-[#003366] shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {rightTab === "layers" ? (
            <div className="space-y-1.5">
              {state.nodes
                .slice()
                .sort((a, b) => b.z - a.z)
                .map((n) => (
                  <div
                    key={n.id}
                    onClick={() => setSelectedId(n.id)}
                    className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-center justify-between gap-2 transition ${
                      selectedId === n.id
                        ? "bg-[#F3F8FF] border-[#2563EB] text-[#003366]"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold truncate">{n.type}</div>
                      <div className="text-[10px] font-mono text-slate-500">
                        X:{Math.round(n.x)} Y:{Math.round(n.y)} • {Math.round(n.w)}×{Math.round(n.h)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {n.locked && <Lock size={11} className="text-amber-600" />}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNode(n.id);
                        }}
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        title="Hapus lapisan"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              {state.nodes.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-6">
                  Belum ada lapisan di kanvas.
                </p>
              )}
            </div>
          ) : selectedNode ? (
            rightTab === "design" ? (
              <>
                {/* Selected Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#003366] truncate">
                      {selectedNode.type}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 truncate">
                      {selectedNode.id}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateNode(selectedNode.id, { locked: !selectedNode.locked })}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                      title={selectedNode.locked ? "Buka Kunci" : "Kunci"}
                    >
                      {selectedNode.locked ? (
                        <Lock size={13} className="text-amber-600" />
                      ) : (
                        <Unlock size={13} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={duplicateSelected}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                      title="Duplikat"
                    >
                      <Copy size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteNode(selectedNode.id)}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                      title="Hapus"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {/* Align Bar (Codex-style 6-icon alignment row) */}
                <div className="space-y-2 pb-3 border-b border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800">Align</h4>
                  <div className="grid grid-cols-6 gap-1">
                    <button
                      type="button"
                      disabled={selectedNode.locked}
                      onClick={() =>
                        updateNode(selectedNode.id, {
                          x: state.preset === "mobile" ? 16 : 24,
                        })
                      }
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-[#2563EB] disabled:opacity-40 flex justify-center cursor-pointer"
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
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-[#2563EB] disabled:opacity-40 flex justify-center cursor-pointer"
                      title="Tengah Horizontal"
                    >
                      <AlignCenterHorizontal size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={selectedNode.locked}
                      onClick={() =>
                        updateNode(selectedNode.id, {
                          x: Math.max(
                            0,
                            state.canvasWidth -
                              selectedNode.w -
                              (state.preset === "mobile" ? 16 : 24)
                          ),
                        })
                      }
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-[#2563EB] disabled:opacity-40 flex justify-center cursor-pointer"
                      title="Rata Kanan"
                    >
                      <AlignHorizontalJustifyEnd size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={selectedNode.locked}
                      onClick={() => updateNode(selectedNode.id, { y: 16 })}
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-[#2563EB] disabled:opacity-40 flex justify-center cursor-pointer"
                      title="Rata Atas"
                    >
                      <AlignStartVertical size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={selectedNode.locked}
                      onClick={() =>
                        updateNode(selectedNode.id, {
                          y: Math.max(0, Math.round((state.canvasHeight - selectedNode.h) / 2)),
                        })
                      }
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-[#2563EB] disabled:opacity-40 flex justify-center cursor-pointer"
                      title="Tengah Vertikal"
                    >
                      <AlignCenterVertical size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={selectedNode.locked}
                      onClick={() => {
                        const pad = state.preset === "mobile" ? 16 : 24;
                        updateNode(selectedNode.id, {
                          x: pad,
                          w: Math.max(120, state.canvasWidth - pad * 2),
                        });
                      }}
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-[#2563EB] disabled:opacity-40 flex justify-center cursor-pointer"
                      title="Lebar Penuh Kanvas"
                    >
                      <Maximize2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Size & Position Grid (Codex-style prefix inputs: X, Y, W, H, Z) */}
                <div className="space-y-2.5 pb-3 border-b border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800">Size</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ["x", "X"],
                        ["y", "Y"],
                        ["w", "W"],
                        ["h", "H"],
                      ] as const
                    ).map(([key, prefix]) => (
                      <div
                        key={key}
                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 focus-within:border-[#2563EB] focus-within:bg-white"
                      >
                        <span className="text-[11px] font-bold text-slate-400 w-3 shrink-0">
                          {prefix}
                        </span>
                        <input
                          type="number"
                          disabled={selectedNode.locked}
                          value={Math.round(selectedNode[key])}
                          onChange={(e) => {
                            const val = Number(e.target.value) || 0;
                            const min = key === "w" ? 80 : key === "h" ? 40 : 0;
                            updateNode(selectedNode.id, { [key]: Math.max(min, val) });
                          }}
                          className="w-full bg-transparent text-xs font-mono font-semibold text-slate-900 outline-none disabled:opacity-50"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Auto Layout Accordion */}
                <div className="pb-3 border-b border-slate-100 space-y-2">
                  <button
                    type="button"
                    onClick={() => setOpenAutoLayoutAcc((v) => !v)}
                    className="w-full flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <span>Auto Layout &amp; Z-Order</span>
                    <Plus
                      size={14}
                      className={`text-slate-400 transition-transform ${
                        openAutoLayoutAcc ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {openAutoLayoutAcc && (
                    <div className="space-y-2 pt-1">
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => bringToFront(selectedNode.id)}
                          className="py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <ArrowUpToLine size={12} /> Paling Depan
                        </button>
                        <button
                          type="button"
                          onClick={() => sendToBack(selectedNode.id)}
                          className="py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <ArrowDownToLine size={12} /> Belakang
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={handleAutoTidy}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-[#F3F8FF] hover:bg-blue-100 border border-[#CFE0F9] text-[#2563EB] text-[11px] font-bold cursor-pointer"
                      >
                        Auto-Rapikan Seluruh Kanvas
                      </button>
                    </div>
                  )}
                </div>

                {/* Spacing & Canvas Height Accordion */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setOpenSpacingAcc((v) => !v)}
                    className="w-full flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <span>Spacing &amp; Artboard</span>
                    {openSpacingAcc ? (
                      <ChevronUp size={14} className="text-slate-400" />
                    ) : (
                      <ChevronDown size={14} className="text-slate-400" />
                    )}
                  </button>
                  {openSpacingAcc && (
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-600">
                        <span>Tinggi Kanvas (px)</span>
                        <input
                          type="number"
                          min={500}
                          max={4000}
                          step={50}
                          value={Math.round(state.canvasHeight)}
                          onChange={(e) =>
                            onChange({
                              ...state,
                              canvasHeight: Math.max(500, Number(e.target.value) || 844),
                            })
                          }
                          className="w-24 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-right"
                        />
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Z-Index aktif: <strong className="font-mono text-slate-800">{selectedNode.z}</strong>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* PROPS TAB (Component Properties) */
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="text-xs font-extrabold text-[#003366]">
                    Properti {selectedNode.type}
                  </h4>
                  <span className="text-[10px] font-mono text-slate-400">
                    {selectedFields.length} field
                  </span>
                </div>

                {selectedFields.length > 0 ? (
                  selectedFields.map(([fieldKey, fieldDef]) => {
                    const currentVal = selectedNode.props[fieldKey];
                    if ((fieldDef.type === "select" || fieldDef.type === "radio") && fieldDef.options) {
                      return (
                        <div key={fieldKey} className="space-y-1">
                          <label className="text-[11px] text-slate-600 font-semibold block">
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
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white outline-none"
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
                          <label className="text-[11px] text-slate-600 font-semibold block">
                            {fieldDef.label || fieldKey}
                          </label>
                          <textarea
                            rows={2}
                            value={String(currentVal ?? "")}
                            onChange={(e) =>
                              updateNodeProp(selectedNode.id, fieldKey, e.target.value)
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white outline-none"
                          />
                        </div>
                      );
                    }

                    if (fieldDef.type === "number") {
                      return (
                        <div key={fieldKey} className="space-y-1">
                          <label className="text-[11px] text-slate-600 font-semibold block">
                            {fieldDef.label || fieldKey}
                          </label>
                          <input
                            type="number"
                            value={Number(currentVal ?? 0)}
                            onChange={(e) =>
                              updateNodeProp(selectedNode.id, fieldKey, Number(e.target.value))
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white outline-none"
                          />
                        </div>
                      );
                    }

                    return (
                      <div key={fieldKey} className="space-y-1">
                        <label className="text-[11px] text-slate-600 font-semibold block">
                          {fieldDef.label || fieldKey}
                        </label>
                        <input
                          type="text"
                          value={String(currentVal ?? "")}
                          onChange={(e) =>
                            updateNodeProp(selectedNode.id, fieldKey, e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-[#2563EB] focus:bg-white outline-none"
                        />
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-400 text-center py-6">
                    Komponen ini tidak memiliki properti kustom.
                  </p>
                )}
              </div>
            )
          ) : (
            <div className="p-5 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-2 mt-4">
              <Move size={22} className="mx-auto text-slate-400" />
              <p className="text-xs font-bold text-slate-700">
                Pilih Elemen di Kanvas
              </p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Klik elemen di kanvas untuk melihat smart spacing guide, mengubah Align &amp; Size di tab Design, atau mengedit teks/varian di tab Props.
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
