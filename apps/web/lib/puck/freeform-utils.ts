import type { Data } from "@measured/puck";
import { bpjsPuckConfig, type BpjsPuckProps } from "./puck-config";

export interface FreeformNode {
  id: string;
  type: keyof BpjsPuckProps;
  props: Record<string, unknown>;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  locked?: boolean;
}

export interface FreeformCanvasState {
  canvasWidth: number;
  canvasHeight: number;
  preset: "desktop" | "mobile";
  nodes: FreeformNode[];
}

export const FREEFORM_STORAGE_KEY = "bpjs-freeform-canvas-v1";

/** Sensible default dimensions per BPJS component type */
export function getDefaultNodeSize(
  type: keyof BpjsPuckProps,
  canvasWidth = 1120
): { w: number; h: number } {
  const fullW = Math.max(300, canvasWidth - 48);
  switch (type) {
    case "AppBar":
    case "Banner":
      return { w: fullW, h: 78 };
    case "Breadcrumb":
    case "Divider":
      return { w: Math.min(fullW, 640), h: 48 };
    case "SectionHeading":
      return { w: Math.min(fullW, 720), h: 110 };
    case "Button":
    case "IconButton":
    case "Link":
    case "Badge":
    case "Tooltip":
      return { w: 220, h: 56 };
    case "ButtonGroup":
    case "Tabs":
    case "Pagination":
      return { w: 420, h: 64 };
    case "Stepper":
    case "SearchField":
      return { w: Math.min(fullW, 640), h: 76 };
    case "StatCard":
      return { w: Math.min(340, fullW), h: 148 };
    case "Card":
    case "ModalDialog":
    case "EmptyState":
      return { w: Math.min(480, fullW), h: 220 };
    case "Table":
      return { w: fullW, h: 280 };
    case "TextField":
    case "Select":
    case "Combobox":
    case "DatePicker":
    case "DateTimePicker":
    case "TimePicker":
    case "Checkbox":
    case "Switch":
      return { w: Math.min(380, fullW), h: 98 };
    case "Textarea":
    case "FileUpload":
    case "RadioGroup":
    case "MultiSelect":
    case "DatePickerRange":
      return { w: Math.min(420, fullW), h: 138 };
    case "Alert":
    case "Toast":
    case "ValidationMessage":
    case "ProgressBar":
      return { w: Math.min(540, fullW), h: 96 };
    case "Accordion":
    case "Timeline":
    case "List":
      return { w: Math.min(520, fullW), h: 220 };
    case "SidebarMenu":
    case "Drawer":
      return { w: 280, h: 360 };
    case "FormLayout":
    case "Container":
    case "Grid2Col":
      return { w: fullW, h: 240 };
    default:
      return { w: Math.min(360, fullW), h: 120 };
  }
}

/** Convert existing Puck block layout into positioned Freeform nodes */
export function convertPuckDataToFreeform(
  data: Data<BpjsPuckProps>,
  canvasWidth = 1120
): FreeformNode[] {
  const flatItems: { type: keyof BpjsPuckProps; props: Record<string, unknown> }[] = [];
  const rawContent = (data.content || []) as {
    type: keyof BpjsPuckProps;
    props: Record<string, unknown>;
  }[];
  const rawZones = (data.zones || {}) as Record<
    string,
    { type: keyof BpjsPuckProps; props: Record<string, unknown> }[]
  >;

  const pushRecursive = (item: {
    type: keyof BpjsPuckProps;
    props: Record<string, unknown>;
  }) => {
    if (!bpjsPuckConfig.components[item.type]) return;
    // Unwrap pure layout containers into their children if they have children
    const id = item.props?.id;
    const childKeys = id
      ? [
          `${String(id)}:container-content`,
          `${String(id)}:col-left`,
          `${String(id)}:col-right`,
          `${String(id)}:card-body`,
          `${String(id)}:form-fields`,
        ].filter((k) => Array.isArray(rawZones[k]) && rawZones[k].length > 0)
      : [];

    if (
      (item.type === "Container" || item.type === "Grid2Col" || item.type === "FormLayout") &&
      childKeys.length > 0
    ) {
      for (const key of childKeys) {
        for (const child of rawZones[key]) {
          pushRecursive(child);
        }
      }
      return;
    }

    flatItems.push(item);
    for (const key of childKeys) {
      for (const child of rawZones[key]) {
        pushRecursive(child);
      }
    }
  };

  for (const item of rawContent) {
    pushRecursive(item);
  }

  // Place items neatly in a flow layout with auto-wrapping columns for small cards/fields
  const paddingX = 24;
  const gap = 16;
  let curX = paddingX;
  let curY = 24;
  let rowMaxH = 0;

  return flatItems.map((item, idx) => {
    const def = getDefaultNodeSize(item.type, canvasWidth);
    if (curX + def.w > canvasWidth - paddingX && curX > paddingX) {
      curX = paddingX;
      curY += rowMaxH + gap;
      rowMaxH = 0;
    }

    const node: FreeformNode = {
      id: `ff-${String(item.props?.id || item.type)}-${idx + 1}`,
      type: item.type,
      props: { ...(item.props || {}) },
      x: curX,
      y: curY,
      w: def.w,
      h: def.h,
      z: idx + 1,
    };

    curX += def.w + gap;
    rowMaxH = Math.max(rowMaxH, def.h);
    return node;
  });
}

export function loadFreeformCanvas(): FreeformCanvasState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(FREEFORM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FreeformCanvasState;
    if (Array.isArray(parsed?.nodes)) return parsed;
  } catch {
    // ignore invalid json
  }
  return null;
}

export function saveFreeformCanvas(state: FreeformCanvasState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(FREEFORM_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}
