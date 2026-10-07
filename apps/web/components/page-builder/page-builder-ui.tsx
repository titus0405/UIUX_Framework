"use client";

import { useState } from "react";
import { Save, Upload } from "lucide-react";
import { loadLayout, saveLayout, exportLayout, importLayout, type LayoutState } from "@/lib/store/layout-store";

export function PageBuilderUI() {
  const [layout, setLayout] = useState<LayoutState>(loadLayout() ?? { items: [], name: "Home Page", locale: "en" });

  const handleSave = () => {
    saveLayout(layout);
    alert("Layout saved to browser.");
  };

  const handleExport = () => exportLayout(layout);

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    importLayout(file)
      .then((data) => {
        setLayout(data);
        saveLayout(data);
        alert("Layout imported.");
      })
      .catch(() => alert("Failed to import."));
  };

  return (
    <section className="p-8 border rounded-2xl bg-card shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Visual Page Builder</h2>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-foreground text-background hover:opacity-90"
          >
            <Save size={16} /> Save
          </button>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border hover:bg-muted"
          >
            <DownloadIcon /> Export JSON
          </button>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border hover:bg-muted cursor-pointer">
            <Upload size={16} /> Import JSON
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
        </div>
      </div>
      <div className="rounded-xl border p-4 bg-background min-h-[240px]">
        {layout.items.length === 0 ? (
          <p className="text-muted-foreground text-sm">No layout items. Use the catalog to add components.</p>
        ) : (
          <ul className="space-y-2">
            {layout.items.map((item) => (
              <li key={item.id} className="px-3 py-2 rounded-lg bg-muted text-sm flex items-center justify-between">
                <span className="font-medium">{item.name}</span>
                <span className="text-xs text-muted-foreground">{item.component}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
  );
}
