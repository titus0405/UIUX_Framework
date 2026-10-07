export interface LayoutItem {
  id: string;
  name: string;
  component: string;
  props?: Record<string, unknown>;
}

export interface LayoutState {
  items: LayoutItem[];
  name: string;
  locale: string;
}

const STORAGE_KEY = "uif-page-builder-state";

export function loadLayout(): LayoutState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LayoutState;
  } catch {
    return null;
  }
}

export function saveLayout(state: LayoutState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function setTemplateLayout(template: {
  name: string;
  title: string;
  source: string;
  category: string;
  description: string;
}): LayoutState {
  const state: LayoutState = {
    name: template.title,
    locale: "id",
    items: [
      {
        id: `${template.name}-${Date.now()}`,
        name: template.title,
        component: template.name,
        props: {
          source: template.source,
          category: template.category,
          description: template.description,
        },
      },
    ],
  };
  saveLayout(state);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("uif-layout-updated", { detail: state }));
  }
  return state;
}

export function exportLayout(state: LayoutState) {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `layout-${state.name || "untitled"}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importLayout(file: File): Promise<LayoutState> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        resolve(JSON.parse(e.target?.result as string) as LayoutState);
      } catch {
        reject(new Error("Invalid JSON"));
      }
    };
    reader.readAsText(file);
  });
}
