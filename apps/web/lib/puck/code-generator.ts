import type { Data } from "@measured/puck";
import type { BpjsPuckData, BpjsPuckProps } from "./puck-config";
import type { LayoutItem } from "@/lib/store/layout-store";
import type { FreeformNode } from "./freeform-utils";
import { BPJS_CATALOG_COMPONENTS } from "@/lib/bpjs-catalog";

export type CodeGenFormat = "html" | "react" | "vue" | "blade" | "flutter" | "json";

export interface CodeGenFormatMeta {
  id: CodeGenFormat;
  label: string;
  shortLabel: string;
  extension: string;
  mimeType: string;
  description: string;
}

export const CODE_GEN_FORMATS: CodeGenFormatMeta[] = [
  {
    id: "flutter",
    label: "Flutter (Dart / Mobile JKN)",
    shortLabel: "Flutter Dart",
    extension: "dart",
    mimeType: "text/plain;charset=utf-8",
    description:
      "Widget Flutter Material 3 (.dart) siap pakai khusus MobPersona & Mobile JKN DS 1.1.",
  },
  {
    id: "html",
    label: "HTML5 + bpjs.css",
    shortLabel: "HTML5",
    extension: "html",
    mimeType: "text/html;charset=utf-8",
    description: "Dokumen HTML5 mandiri siap buka di browser dengan stylesheet BEM bpjs.css.",
  },
  {
    id: "react",
    label: "React / Next.js (TSX)",
    shortLabel: "React TSX",
    extension: "tsx",
    mimeType: "text/plain;charset=utf-8",
    description: "Komponen fungsional React/Next.js ber-tipe TypeScript dengan sintaks JSX valid.",
  },
  {
    id: "vue",
    label: "Vue 3 (SFC)",
    shortLabel: "Vue 3",
    extension: "vue",
    mimeType: "text/plain;charset=utf-8",
    description: "Single File Component Vue 3 (<template> + <script setup lang=\"ts\">).",
  },
  {
    id: "blade",
    label: "Laravel Blade",
    shortLabel: "Laravel Blade",
    extension: "blade.php",
    mimeType: "text/plain;charset=utf-8",
    description: "Template Blade untuk aplikasi web Laravel berbasis layout BPJS Kesehatan.",
  },
  {
    id: "json",
    label: "JSON Layout",
    shortLabel: "JSON",
    extension: "json",
    mimeType: "application/json;charset=utf-8",
    description: "Struktur data mentah kanvas (komponen, zona drop, dan properti) untuk simpan/impor.",
  },
];

type PuckItem = {
  type: string;
  props: Record<string, unknown>;
};

function escHtml(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function indent(text: string, spaces = 2): string {
  const pad = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => (line.trim() ? `${pad}${line}` : ""))
    .join("\n");
}

function toSafeComponentName(title: string): string {
  const cleaned = title
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join("");
  return cleaned ? `Bpjs${cleaned.replace(/^Bpjs/i, "")}Page` : "BpjsGeneratedPage";
}

function getZoneItems(
  zones: Record<string, PuckItem[]> | undefined,
  itemId: unknown,
  zoneName: string
): PuckItem[] {
  if (!zones || !itemId) return [];
  const key = `${String(itemId)}:${zoneName}`;
  return zones[key] ?? [];
}

function renderZoneHtml(
  zones: Record<string, PuckItem[]> | undefined,
  itemId: unknown,
  zoneName: string,
  placeholderComment: string
): string {
  const children = getZoneItems(zones, itemId, zoneName);
  if (children.length === 0) return `<!-- ${placeholderComment} -->`;
  return children.map((child) => renderPuckItemToHtml(child, zones)).join("\n");
}

// ============================================================================
// PUCK COMPONENT -> SEMANTIC BPJS BEM HTML RENDERER (ALL 50 COMPONENTS)
// ============================================================================

function renderPuckItemToHtml(
  item: PuckItem,
  zones?: Record<string, PuckItem[]>
): string {
  const p = item.props || {};
  const id = p.id;

  switch (item.type) {
    // ---- TATA LETAK & STRUKTUR ----
    case "Container": {
      const maxWidth = escHtml(p.maxWidth || "1280px");
      const padMap: Record<string, string> = { sm: "16px", md: "24px", lg: "40px" };
      const bgMap: Record<string, string> = {
        surface: "#ffffff",
        muted: "#f8fafc",
        transparent: "transparent",
      };
      const pad = padMap[String(p.padding || "md")] || "24px";
      const bg = bgMap[String(p.background || "surface")] || "#ffffff";
      const inner = renderZoneHtml(zones, id, "container-content", "Konten Container");
      return `<section class="bpjs-container" style="max-width: ${maxWidth}; margin: 0 auto; padding: ${pad}; background: ${bg}; border-radius: 12px;">\n${indent(inner)}\n</section>`;
    }

    case "Grid2Col": {
      const gapMap: Record<string, string> = { sm: "12px", md: "20px", lg: "32px" };
      const ratioMap: Record<string, string> = {
        "1:1": "1fr 1fr",
        "1:2": "1fr 2fr",
        "2:1": "2fr 1fr",
      };
      const gap = gapMap[String(p.gap || "md")] || "20px";
      const cols = ratioMap[String(p.ratio || "1:1")] || "1fr 1fr";
      const left = renderZoneHtml(zones, id, "col-left", "Kolom Kiri");
      const right = renderZoneHtml(zones, id, "col-right", "Kolom Kanan");
      return `<div class="bpjs-grid" style="display: grid; grid-template-columns: ${cols}; gap: ${gap};">\n  <div class="bpjs-grid__col">\n${indent(left, 4)}\n  </div>\n  <div class="bpjs-grid__col">\n${indent(right, 4)}\n  </div>\n</div>`;
    }

    case "Card": {
      const body = renderZoneHtml(zones, id, "card-body", "Isi Kartu");
      const bordered = p.bordered !== false ? "border: 1px solid #e2e8f0;" : "";
      const subtitleHtml = p.subtitle
        ? `\n    <p class="bpjs-card__subtitle">${escHtml(p.subtitle)}</p>`
        : "";
      return `<article class="bpjs-card" style="background: #ffffff; border-radius: 14px; padding: 20px; ${bordered}">\n  <header class="bpjs-card__header" style="margin-bottom: 12px;">\n    <h3 class="bpjs-card__title">${escHtml(p.title || "Judul Kartu")}</h3>${subtitleHtml}\n  </header>\n  <div class="bpjs-card__body">\n${indent(body, 4)}\n  </div>\n</article>`;
    }

    case "SectionHeading":
      return `<header class="bpjs-section-heading">\n  ${p.badge ? `<span class="bpjs-pill-badge"><span class="bpjs-pill-dot"></span>${escHtml(p.badge)}</span>\n  ` : ""}<h2 class="bpjs-heading">${escHtml(p.title || "Judul Bagian")}</h2>\n  ${p.description ? `<p class="bpjs-text-muted">${escHtml(p.description)}</p>` : ""}\n</header>`;

    case "Divider": {
      const spMap: Record<string, string> = { sm: "8px", md: "16px", lg: "28px" };
      const sp = spMap[String(p.spacing || "md")] || "16px";
      return `<hr class="bpjs-divider" style="margin: ${sp} 0; border: 0; border-top: 1px solid #e2e8f0;" />`;
    }

    // ---- 1. AKSI & NAVIGASI ----
    case "Button": {
      const variant = String(p.variant || "primary");
      const variantClass = variant === "primary" ? "" : ` bpjs-button--${variant}`;
      const sizeClass = p.size && p.size !== "normal" ? ` bpjs-button--${String(p.size)}` : "";
      const widthStyle = p.fullWidth ? ` style="width: 100%;"` : "";
      return `<button type="button" class="bpjs-button${variantClass}${sizeClass}"${widthStyle}>${escHtml(p.label || "Simpan")}</button>`;
    }

    case "IconButton":
      return `<button type="button" class="bpjs-button bpjs-button--${escHtml(p.variant || "outline")}" aria-label="${escHtml(p.label || p.title || "Aksi")}" title="${escHtml(p.title || p.label || "Aksi")}">${escHtml(p.label || "Aksi")}</button>`;

    case "ButtonGroup":
      return `<div class="bpjs-button-group" role="group" aria-label="Kelompok Tombol">\n  <button type="button" class="bpjs-button">${escHtml(p.primaryText || "Simpan")}</button>\n  <button type="button" class="bpjs-button bpjs-button--secondary">${escHtml(p.secondaryText || "Batal")}</button>\n  <button type="button" class="bpjs-button bpjs-button--danger">${escHtml(p.dangerText || "Hapus")}</button>\n</div>`;

    case "Link":
      return `<a href="${escHtml(p.url || "#")}" class="bpjs-link">${escHtml(p.text || "Tautan")}</a>`;

    case "Breadcrumb":
      return `<nav aria-label="Breadcrumb">\n  <ol class="bpjs-breadcrumb" style="display: flex; gap: 8px; list-style: none; padding: 0;">\n    <li><a href="#" class="bpjs-link">${escHtml(p.homeText || "Beranda")}</a> /</li>\n    <li><a href="#" class="bpjs-link">${escHtml(p.sectionText || "Layanan")}</a> /</li>\n    <li aria-current="page"><strong>${escHtml(p.currentText || "Detail")}</strong></li>\n  </ol>\n</nav>`;

    case "Pagination": {
      const cur = Number(p.currentPage || 1);
      const total = Math.max(1, Math.min(10, Number(p.totalPages || 5)));
      const pages = Array.from({ length: total }, (_, idx) => {
        const num = idx + 1;
        const active = num === cur;
        return `  <button type="button" class="bpjs-button${active ? "" : " bpjs-button--outline"}"${active ? ' aria-current="page"' : ""}>${num}</button>`;
      }).join("\n");
      return `<nav class="bpjs-pagination" aria-label="Paginasi" style="display: flex; gap: 6px;">\n  <button type="button" class="bpjs-button bpjs-button--outline" aria-label="Sebelumnya">&laquo;</button>\n${pages}\n  <button type="button" class="bpjs-button bpjs-button--outline" aria-label="Berikutnya">&raquo;</button>\n</nav>`;
    }

    case "Tabs": {
      const active = String(p.activeTab || "1");
      const tabs = [p.tab1 || "Tab 1", p.tab2 || "Tab 2", p.tab3 || "Tab 3"];
      const btns = tabs
        .map(
          (t, i) =>
            `  <button type="button" role="tab" aria-selected="${String(i + 1) === active}" class="bpjs-button${String(i + 1) === active ? "" : " bpjs-button--outline"}">${escHtml(t)}</button>`
        )
        .join("\n");
      return `<div class="bpjs-tabs" role="tablist" style="display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">\n${btns}\n</div>`;
    }

    case "Stepper": {
      const cur = Number(p.currentStep || 1);
      const steps = [p.step1 || "Langkah 1", p.step2 || "Langkah 2", p.step3 || "Langkah 3"];
      const items = steps
        .map((s, i) => {
          const num = i + 1;
          const stateCls =
            num < cur
              ? "bpjs-step-circle--done"
              : num === cur
              ? "bpjs-step-circle--active"
              : "bpjs-step-circle--idle";
          const mark = num < cur ? "✓" : String(num);
          const line =
            i < steps.length - 1 ? `\n  <span class="bpjs-step-line" aria-hidden="true"></span>` : "";
          return `  <div class="bpjs-step-node">\n    <span class="bpjs-step-circle ${stateCls}">${mark}</span>\n    <span class="bpjs-step-label${num === cur ? " bpjs-step-label--active" : ""}">${escHtml(s)}</span>\n  </div>${line}`;
        })
        .join("\n");
      return `<div class="bpjs-stepper-box" role="list">\n${items}\n</div>`;
    }

    case "SidebarMenu": {
      const active = String(p.activeItem || "1");
      const items = [p.item1, p.item2, p.item3, p.item4].filter(Boolean);
      const links = items
        .map(
          (it, i) =>
            `  <a href="#" class="bpjs-link"${String(i + 1) === active ? ' aria-current="page"' : ""}>${escHtml(it)}</a>`
        )
        .join("\n");
      return `<aside class="bpjs-sidebar-nav" aria-label="Menu Samping">\n  <div class="bpjs-sidebar__brand"><strong>${escHtml(p.brandTitle || "BPJS Kesehatan")}</strong></div>\n${links}\n</aside>`;
    }

    case "AppBar":
      return `<header class="bpjs-app-bar" role="banner" style="display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; background: #003366; color: #ffffff; border-radius: 10px;">\n  <div>\n    <strong class="bpjs-app-bar__brand">${escHtml(p.title || "Portal BPJS Kesehatan")}</strong>\n    ${p.subTitle ? `<div style="font-size: 12px; opacity: 0.85;">${escHtml(p.subTitle)}</div>` : ""}\n  </div>\n  <div style="display: flex; align-items: center; gap: 12px;">\n    ${p.showSearch ? `<input type="search" class="bpjs-input" placeholder="Cari layanan..." aria-label="Pencarian" />\n    ` : ""}<span>${escHtml(p.userName || "Peserta JKN")}</span>\n  </div>\n</header>`;

    case "DropdownMenu":
      return `<details class="bpjs-dropdown">\n  <summary class="bpjs-button bpjs-button--outline">${escHtml(p.triggerLabel || "Pilih Aksi")}</summary>\n  <ul class="bpjs-dropdown__menu">\n    <li><a href="#">${escHtml(p.item1 || "Opsi 1")}</a></li>\n    <li><a href="#">${escHtml(p.item2 || "Opsi 2")}</a></li>\n    <li><a href="#">${escHtml(p.item3 || "Opsi 3")}</a></li>\n  </ul>\n</details>`;

    // ---- 2. FORMULIR & MASUKAN ----
    case "TextField": {
      const req = p.required ? " *" : "";
      const errHtml =
        p.hasError && p.errorMessage
          ? `\n  <span class="bpjs-error-text" role="alert">${escHtml(p.errorMessage)}</span>`
          : p.helperText
          ? `\n  <small class="bpjs-helper-text">${escHtml(p.helperText)}</small>`
          : "";
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Input")}${req}</label>\n  <input type="text" class="bpjs-input" placeholder="${escHtml(p.placeholder || "")}"${p.required ? " required" : ""} />${errHtml}\n</div>`;
    }

    case "Textarea":
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Catatan")}</label>\n  <textarea class="bpjs-input" rows="${Number(p.rows || 4)}" placeholder="${escHtml(p.placeholder || "")}"></textarea>${p.helperText ? `\n  <small class="bpjs-helper-text">${escHtml(p.helperText)}</small>` : ""}\n</div>`;

    case "Select":
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Pilihan")}${p.required ? " *" : ""}</label>\n  <select class="bpjs-select"${p.required ? " required" : ""}>\n    <option value="">-- Pilih --</option>\n    <option>${escHtml(p.option1 || "Pilihan 1")}</option>\n    <option>${escHtml(p.option2 || "Pilihan 2")}</option>\n    <option>${escHtml(p.option3 || "Pilihan 3")}</option>\n  </select>\n</div>`;

    case "MultiSelect": {
      const tags = [p.tag1, p.tag2, p.tag3]
        .filter(Boolean)
        .map((t) => `<span class="bpjs-badge bpjs-badge--info">${escHtml(t)}</span>`)
        .join(" ");
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Multi Pilihan")}</label>\n  <div class="bpjs-input" style="display: flex; gap: 6px; flex-wrap: wrap;">${tags}</div>${p.helperText ? `\n  <small class="bpjs-helper-text">${escHtml(p.helperText)}</small>` : ""}\n</div>`;
    }

    case "Combobox":
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Cari Pilihan")}</label>\n  <input type="text" class="bpjs-input" placeholder="${escHtml(p.placeholder || "Ketik untuk mencari...")}" />${p.helperText ? `\n  <small class="bpjs-helper-text">${escHtml(p.helperText)}</small>` : ""}\n</div>`;

    case "Checkbox":
      return `<div class="bpjs-form-group">\n  <label style="display: inline-flex; align-items: center; gap: 8px;">\n    <input type="checkbox"${p.checked ? " checked" : ""} />\n    <span>${escHtml(p.label || "Setuju")}</span>\n  </label>${p.helperText ? `\n  <small class="bpjs-helper-text" style="display: block;">${escHtml(p.helperText)}</small>` : ""}\n</div>`;

    case "RadioGroup": {
      const sel = String(p.selected || "1");
      const name = `radio_${String(id || "group").replace(/[^a-zA-Z0-9_]/g, "_")}`;
      return `<fieldset class="bpjs-form-group">\n  <legend class="bpjs-label">${escHtml(p.label || "Pilih salah satu")}</legend>\n  <label style="display: block;"><input type="radio" name="${name}"${sel === "1" ? " checked" : ""} /> ${escHtml(p.option1 || "Opsi 1")}</label>\n  <label style="display: block;"><input type="radio" name="${name}"${sel === "2" ? " checked" : ""} /> ${escHtml(p.option2 || "Opsi 2")}</label>\n</fieldset>`;
    }

    case "Switch":
      return `<div class="bpjs-form-group">\n  <label style="display: inline-flex; align-items: center; gap: 8px;">\n    <input type="checkbox" role="switch"${p.checked ? " checked" : ""} />\n    <strong>${escHtml(p.label || "Aktifkan Fitur")}</strong>\n  </label>${p.description ? `\n  <small class="bpjs-helper-text" style="display: block;">${escHtml(p.description)}</small>` : ""}\n</div>`;

    case "DatePicker":
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Tanggal")}${p.required ? " *" : ""}</label>\n  <input type="date" class="bpjs-input"${p.required ? " required" : ""} />${p.helperText ? `\n  <small class="bpjs-helper-text">${escHtml(p.helperText)}</small>` : ""}\n</div>`;

    case "DateTimePicker":
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Tanggal & Waktu")}${p.required ? " *" : ""}</label>\n  <input type="datetime-local" class="bpjs-input"${p.required ? " required" : ""} />${p.helperText ? `\n  <small class="bpjs-helper-text">${escHtml(p.helperText)}</small>` : ""}\n</div>`;

    case "DatePickerRange":
      return `<div class="bpjs-form-group" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">\n  <div>\n    <label class="bpjs-label">${escHtml(p.labelAwal || "Tanggal Mulai")}</label>\n    <input type="date" class="bpjs-input" />\n  </div>\n  <div>\n    <label class="bpjs-label">${escHtml(p.labelAkhir || "Tanggal Selesai")}</label>\n    <input type="date" class="bpjs-input" />\n  </div>\n</div>`;

    case "TimePicker":
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Waktu")}</label>\n  <input type="time" class="bpjs-input" />${p.helperText ? `\n  <small class="bpjs-helper-text">${escHtml(p.helperText)}</small>` : ""}\n</div>`;

    case "FileUpload":
      return `<div class="bpjs-form-group">\n  <label class="bpjs-label">${escHtml(p.label || "Unggah Dokumen")}</label>\n  <input type="file" class="bpjs-input" accept="${escHtml(p.accept || ".pdf,.jpg,.png")}" />${p.hint ? `\n  <small class="bpjs-helper-text">${escHtml(p.hint)}</small>` : ""}\n</div>`;

    case "SearchField":
      return `<form class="bpjs-search-field" role="search" style="display: flex; gap: 8px;">\n  <input type="search" class="bpjs-input" placeholder="${escHtml(p.placeholder || "Cari data...")}" />\n  <button type="submit" class="bpjs-button">${escHtml(p.buttonLabel || "Cari")}</button>\n</form>`;

    case "FormLayout": {
      const cols = p.columns === "2" ? "1fr 1fr" : "1fr";
      const fields = renderZoneHtml(zones, id, "form-fields", "Isi Field Formulir");
      return `<form class="bpjs-form" style="background: #ffffff; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0;">\n  <h3 class="bpjs-heading">${escHtml(p.title || "Formulir")}</h3>\n  ${p.description ? `<p class="bpjs-text-muted">${escHtml(p.description)}</p>\n  ` : ""}<div style="display: grid; grid-template-columns: ${cols}; gap: 16px; margin-top: 12px;">\n${indent(fields, 4)}\n  </div>\n</form>`;
    }

    case "ValidationMessage":
      return `<div class="bpjs-alert bpjs-alert--${escHtml(p.type || "error")}" role="alert">${escHtml(p.message || "Pesan validasi")}</div>`;

    // ---- 3. PENYAJIAN DATA ----
    case "Table":
      return `<div class="bpjs-table-card">\n  ${p.title ? `<div class="bpjs-table-card__header">${escHtml(p.title)}</div>\n  ` : ""}<div class="bpjs-table-scroll">\n    <table class="bpjs-table">\n      <thead>\n        <tr>\n          <th>${escHtml(p.col1 || "Nomor Kartu JKN")}</th>\n          <th>${escHtml(p.col2 || "Nama Lengkap")}</th>\n          <th>${escHtml(p.col3 || "Faskes Terdaftar (FKTP)")}</th>\n          <th>${escHtml(p.col4 || "Status Kepesertaan")}</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr>\n          <td class="bpjs-mono-link">0001234567891</td>\n          <td><strong>Ahmad Fauzi</strong></td>\n          <td>Puskesmas Kec. Gambir</td>\n          <td><span class="bpjs-badge bpjs-badge--success">Aktif</span></td>\n        </tr>\n        <tr>\n          <td class="bpjs-mono-link">0009876543210</td>\n          <td><strong>Siti Nurhaliza</strong></td>\n          <td>Klinik Pratama Sehat Sejahtera</td>\n          <td><span class="bpjs-badge bpjs-badge--success">Aktif</span></td>\n        </tr>\n        <tr>\n          <td class="bpjs-mono-link">0005544332211</td>\n          <td><strong>Budi Santoso</strong></td>\n          <td>Puskesmas Menteng</td>\n          <td><span class="bpjs-badge bpjs-badge--warning">Tertunda</span></td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n</div>`;

    case "StatCard": {
      const theme = String(p.theme || "green");
      const accent =
        theme === "navy" ? "#003366" : theme === "blue" ? "#0078c8" : "#009b4d";
      return `<div class="bpjs-stat-card-box" style="border-left: 4px solid ${accent};">\n  <span class="bpjs-stat-card-box__label">${escHtml(p.title || "Metrik")}</span>\n  <div class="bpjs-stat-card-box__value" style="color: ${accent};">${escHtml(p.value || "0")}</div>\n  ${p.trendText ? `<div class="bpjs-stat-card-box__trend"><span>${escHtml(p.trendText)}</span></div>` : ""}\n</div>`;
    }

    case "List": {
      const tag = p.numbered ? "ol" : "ul";
      const items = [p.item1, p.item2, p.item3, p.item4]
        .filter(Boolean)
        .map((it) => `    <li>${escHtml(it)}</li>`)
        .join("\n");
      return `<div class="bpjs-list">\n  ${p.title ? `<h4>${escHtml(p.title)}</h4>\n  ` : ""}<${tag}>\n${items}\n  </${tag}>\n</div>`;
    }

    case "Badge":
      return `<span class="bpjs-badge bpjs-badge--${escHtml(p.status || "success")}">${escHtml(p.text || "Aktif")}</span>`;

    case "Avatar":
      return `<div class="bpjs-avatar" style="display: inline-flex; align-items: center; gap: 10px;">\n  <span class="bpjs-avatar__circle">${escHtml(String(p.name || "BP").slice(0, 2).toUpperCase())}</span>\n  <div>\n    <strong>${escHtml(p.name || "Peserta JKN")}</strong>\n    <div style="font-size: 12px; color: #64748b;">${escHtml(p.role || "")}</div>\n  </div>\n</div>`;

    case "Tooltip":
      return `<span class="bpjs-tooltip" title="${escHtml(p.tooltipText || "")}">${escHtml(p.text || "Info")}</span>`;

    case "Popover":
      return `<details class="bpjs-popover">\n  <summary class="bpjs-button bpjs-button--outline">${escHtml(p.buttonText || "Lihat Info")}</summary>\n  <div class="bpjs-card" style="padding: 12px; margin-top: 6px;">\n    <strong>${escHtml(p.title || "Informasi")}</strong>\n    <p>${escHtml(p.content || "")}</p>\n  </div>\n</details>`;

    case "Accordion":
      return `<div class="bpjs-accordion">\n  <details open>\n    <summary><strong>${escHtml(p.title1 || "Pertanyaan 1")}</strong></summary>\n    <p>${escHtml(p.content1 || "")}</p>\n  </details>\n  <details>\n    <summary><strong>${escHtml(p.title2 || "Pertanyaan 2")}</strong></summary>\n    <p>${escHtml(p.content2 || "")}</p>\n  </details>\n</div>`;

    case "Timeline":
      return `<ol class="bpjs-timeline">\n  <li><strong>${escHtml(p.step1 || "Tahap 1")}</strong> — ${escHtml(p.desc1 || "")}</li>\n  <li><strong>${escHtml(p.step2 || "Tahap 2")}</strong> — ${escHtml(p.desc2 || "")}</li>\n  <li><strong>${escHtml(p.step3 || "Tahap 3")}</strong> — ${escHtml(p.desc3 || "")}</li>\n</ol>`;

    case "EmptyState":
      return `<div class="bpjs-empty-state" style="text-align: center; padding: 32px; border: 1px dashed #cbd5e1; border-radius: 12px;">\n  <h3>${escHtml(p.title || "Belum Ada Data")}</h3>\n  <p>${escHtml(p.description || "")}</p>\n  ${p.actionText ? `<button type="button" class="bpjs-button">${escHtml(p.actionText)}</button>` : ""}\n</div>`;

    case "SkeletonLoader":
      return `<div class="bpjs-skeleton bpjs-skeleton--${escHtml(p.type || "card")}" aria-busy="true" aria-label="Memuat data..."></div>`;

    case "ProgressBar": {
      const pct = Math.max(0, Math.min(100, Number(p.percentage ?? 50)));
      return `<div class="bpjs-progress">\n  <label>${escHtml(p.label || "Progres")} (${pct}%)</label>\n  <progress value="${pct}" max="100" style="width: 100%;">${pct}%</progress>\n</div>`;
    }

    case "Spinner":
      return `<div class="bpjs-spinner" role="status" aria-live="polite">${escHtml(p.label || "Memuat...")}</div>`;

    // ---- 4. UMPAN BALIK & NOTIFIKASI ----
    case "Alert": {
      const t = String(p.type || "info");
      const icon = t === "success" ? "✓" : t === "warning" ? "⚠️" : t === "danger" ? "✕" : "ℹ️";
      return `<div class="bpjs-alert-box bpjs-alert-box--${escHtml(t)}" role="alert">\n  <span class="bpjs-alert-box__icon">${icon}</span>\n  <div>\n    <strong class="bpjs-alert-box__title">${escHtml(p.title || "Informasi")}</strong>\n    <p class="bpjs-alert-box__msg">${escHtml(p.message || "")}</p>\n  </div>\n</div>`;
    }

    case "Toast":
      return `<div class="bpjs-toast bpjs-toast--${escHtml(p.type || "success")}" role="status" aria-live="polite">${escHtml(p.message || "Berhasil disimpan")}</div>`;

    case "ModalDialog":
      return `<div class="bpjs-modal" role="dialog" aria-modal="true" style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 14px; background: #ffffff;">\n  <h3>${escHtml(p.title || "Konfirmasi")}</h3>\n  <p>${escHtml(p.message || "")}</p>\n  <div style="display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px;">\n    <button type="button" class="bpjs-button bpjs-button--outline">${escHtml(p.cancelText || "Batal")}</button>\n    <button type="button" class="bpjs-button">${escHtml(p.confirmText || "Ya, Lanjutkan")}</button>\n  </div>\n</div>`;

    case "Drawer":
      return `<aside class="bpjs-drawer bpjs-drawer--${escHtml(p.openSide || "right")}" aria-label="${escHtml(p.title || "Panel Samping")}">\n  <h3>${escHtml(p.title || "Panel Detail")}</h3>\n  <p>${escHtml(p.description || "")}</p>\n</aside>`;

    case "Banner":
      return `<div class="bpjs-banner bpjs-banner--${escHtml(p.type || "info")}" style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-radius: 10px; background: #003366; color: #ffffff;">\n  <span>${escHtml(p.text || "Pengumuman BPJS Kesehatan")}</span>\n  ${p.ctaText ? `<button type="button" class="bpjs-button">${escHtml(p.ctaText)}</button>` : ""}\n</div>`;

    // ---- 5. MOBPERSONA • MJKN PERSONALISASI (DS 1.1 — 1:1 MOBPERSONA) ----
    case "MjknHeader": {
      const contrast = String(p.contrast || "light");
      const initials = escHtml(
        String(p.userName || "JK")
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase()
      );
      return `<header class="mjkn-header mjkn-header--${escHtml(contrast)}${p.largeFont ? " mjkn-large-font" : ""}">\n  <div class="mjkn-header__top">\n    <div class="mjkn-header__brand"><img src="/mjkn-icons/mobile-jkn-logo.svg" alt="Mobile JKN" class="mjkn-logo" /><strong>Beranda</strong></div>\n    <span class="mjkn-help-pill">Bantuan &rsaquo;</span>\n  </div>\n  <div class="mjkn-header__user">\n    <div class="mjkn-header__left">\n      <span class="mjkn-avatar">${initials}</span>\n      <div>\n        <div class="mjkn-header__greeting">${escHtml(p.greeting || "Selamat pagi")}</div>\n        <strong class="mjkn-header__name">${escHtml(p.userName || "Peserta JKN")}</strong>\n      </div>\n    </div>\n    <div class="mjkn-points-box">\n      <div><small>Poin Anda</small><strong>${escHtml(p.badgeText || "1.240 poin")}</strong></div>\n      <span class="mjkn-coin-ring"><span>🪙</span></span>\n    </div>\n  </div>\n  <div class="mjkn-search-bar"><span>Apa yang Anda butuhkan?</span><span>🔍</span></div>\n</header>`;
    }

    case "MjknBanner": {
      const bType = String(p.bannerType || "rujukanAktif");
      const icon =
        bType === "tunggakanIuran"
          ? "!"
          : bType === "jadwalKunjungan"
          ? "📅"
          : "i";
      return `<div class="mjkn-infopad-wrap">\n  <div class="mjkn-infopad mjkn-infopad--${escHtml(bType)}">\n    <span class="mjkn-infopad__icon">${icon}</span>\n    <div class="mjkn-infopad__body">\n      <div class="mjkn-infopad__msg">${escHtml(p.title || "Informasi Layanan")}</div>\n      <div class="mjkn-infopad__action">${escHtml(p.ctaLabel || "Lihat selengkapnya")}</div>\n    </div>\n    <span class="mjkn-infopad__chev">&rsaquo;</span>\n  </div>\n  <div class="mjkn-dots"><span class="mjkn-dot mjkn-dot--active"></span><span class="mjkn-dot"></span><span class="mjkn-dot"></span><span class="mjkn-dot"></span><span class="mjkn-dot"></span></div>\n</div>`;
    }

    case "MjknMenuGrid": {
      const resolveSvg = (label: string, idx: number) => {
        const lower = label.toLowerCase();
        if (lower.includes("antrean")) return "/mjkn-icons/antrean-faskes.svg";
        if (lower.includes("riwayat")) return "/mjkn-icons/riwayat-pelayanan.svg";
        if (lower.includes("iuran") || lower.includes("rehab")) return "/mjkn-icons/info-iuran.svg";
        if (lower.includes("ubah")) return "/mjkn-icons/ubah-data.svg";
        if (lower.includes("tambah")) return "/mjkn-icons/tambah-peserta.svg";
        if (lower.includes("peserta")) return "/mjkn-icons/info-peserta.svg";
        if (lower.includes("faskes")) return "/mjkn-icons/cari-faskes.svg";
        if (lower.includes("telehealth")) return "/mjkn-icons/telehealth.svg";
        const fb = [
          "/mjkn-icons/antrean-faskes.svg",
          "/mjkn-icons/riwayat-pelayanan.svg",
          "/mjkn-icons/info-iuran.svg",
          "/mjkn-icons/ubah-data.svg",
          "/mjkn-icons/tambah-peserta.svg",
          "/mjkn-icons/info-peserta.svg",
        ];
        return fb[idx % fb.length];
      };
      const items = [p.item1, p.item2, p.item3, p.item4, p.item5, p.item6].filter(Boolean);
      const gridHtml = items
        .map((label, idx) => {
          const isNew = /iuran|tambah/i.test(String(label));
          const svgPath = resolveSvg(String(label), idx);
          return `    <div class="mjkn-menu-tile">\n      <span class="mjkn-menu-tile__icon"><img src="${svgPath}" alt="${escHtml(label)}" />${isNew ? `<em class="mjkn-new-badge">Baru</em>` : ""}</span>\n      <span class="mjkn-menu-tile__label">${escHtml(label)}</span>\n    </div>`;
        })
        .join("\n");
      const activityHtml =
        p.showActivity !== false
          ? `\n    <hr class="mjkn-quick-divider" />\n    <div class="mjkn-card__top">\n      <strong class="mjkn-card__heading">Aktivitas Anda</strong>\n      <span>&rsaquo;</span>\n    </div>\n    <div class="mjkn-health-grid">\n      <div class="mjkn-health-col"><span>Kalori 🔥</span><strong>${escHtml(p.calories || "240 kkal")}</strong></div>\n      <div class="mjkn-health-col"><span>Langkah 👣</span><strong>${escHtml(p.steps || "3.240")}</strong></div>\n      <div class="mjkn-health-col"><span>Detak Jantung ❤️</span><strong>${escHtml(String(p.heartRate || "76").replace(/\s*bpm$/i, ""))} <small>bpm</small></strong></div>\n    </div>`
          : "";
      return `<section class="mjkn-quick-outer">\n  <div class="mjkn-quick-head">\n    <strong>${escHtml(p.sectionTitle || "Menu Pilihan Anda")}</strong>\n    ${p.showCustomizeBtn !== false ? `<span class="mjkn-quick-btn">⚙ Atur</span>` : ""}\n  </div>\n  <div class="mjkn-quick-inner">\n    <div class="mjkn-menu-grid">\n${gridHtml}\n    </div>${activityHtml}\n  </div>\n</section>`;
    }

    case "MjknMediaSection":
      return `<section class="mjkn-media">\n  <div class="mjkn-card__top">\n    <strong class="mjkn-media__title">${escHtml(p.sectionTitle || "Media dan Informasi")}</strong>\n    <span class="mjkn-media__link">${escHtml(p.actionLink || "Pilih Skenario")}</span>\n  </div>\n  <div class="mjkn-media__grid">\n    <article class="mjkn-media__card">\n      <span class="mjkn-media__badge mjkn-media__badge--green">${escHtml(p.badge1 || "Edukasi JKN")}</span>\n      <strong>${escHtml(p.title1 || "Cek Skrining Riwayat Kesehatan Tahunan")}</strong>\n    </article>\n    <article class="mjkn-media__card">\n      <span class="mjkn-media__badge mjkn-media__badge--blue">${escHtml(p.badge2 || "Program REHAB")}</span>\n      <strong>${escHtml(p.title2 || "Cicilan Tunggakan Iuran Lebih Ringan")}</strong>\n    </article>\n  </div>\n</section>`;

    case "MjknHealthCard":
      return `<section class="mjkn-card">\n  <div class="mjkn-card__top">\n    <strong class="mjkn-card__heading">${escHtml(p.title || "Aktivitas Anda")}</strong>\n    <span>&rsaquo;</span>\n  </div>\n  <div class="mjkn-health-grid">\n    <div class="mjkn-health-col"><span>Kalori 🔥</span><strong>${escHtml(p.calories || "310 kkal")}</strong></div>\n    <div class="mjkn-health-col"><span>Langkah 👣</span><strong>${escHtml(p.steps || "6.420")}</strong></div>\n    <div class="mjkn-health-col"><span>Jantung ❤️</span><strong>${escHtml(p.heartRate || "76 bpm")}</strong></div>\n  </div>\n</section>`;

    case "MjknTicketCard":
      return `<article class="mjkn-ticket">\n  <div class="mjkn-ticket__center">\n    <div class="mjkn-ticket__eyebrow">Nomor Antrean Fasilitas Kesehatan</div>\n    <div class="mjkn-ticket__num">${escHtml(p.queueNumber || "A-14")}</div>\n    <div class="mjkn-ticket__sub">${escHtml(p.poliName || "Poli Jantung")} • ${escHtml(p.faskesName || "RSUP Dr. Cipto Mangunkusumo")}</div>\n  </div>\n  <div class="mjkn-ticket__two">\n    <div><span>Kode Booking</span><strong>${escHtml(p.bookingCode || "MJKN-88291A")}</strong></div>\n    <div><span>Antrean tersisa</span><strong>${escHtml(p.remainingQueue || "3")}</strong></div>\n  </div>\n  <div class="mjkn-ticket__wait"><span>Estimasi waktu tunggu</span><strong>${escHtml(p.waitEstimate || "~15 Menit")}</strong></div>\n  <div class="mjkn-ticket__checkin">\n    <div class="mjkn-ticket__checkin-row"><span>Status Check-In</span><strong>Belum check-in</strong></div>\n    <button type="button" class="mjkn-ticket__btn">Check-in sekarang</button>\n  </div>\n</article>`;

    case "MjknInvoiceCard": {
      const overdue = p.status !== "lunas";
      return `<article class="mjkn-invoice">\n  <div class="mjkn-card__top">\n    <strong class="mjkn-invoice__name">${escHtml(p.memberName || "Peserta JKN")}</strong>\n    <span class="mjkn-inv-pill">${overdue ? "⚠️ Menunggak" : "✓ Lunas"}</span>\n  </div>\n  <div class="mjkn-invoice__foot">\n    <div><small>Total tagihan</small><strong class="mjkn-invoice__amount">${overdue ? escHtml(p.amount || "Rp 210.000") : "Rp 0"}</strong></div>\n    <span class="mjkn-invoice__link">${escHtml(p.ctaLabel || "Detail")} &rsaquo;</span>\n  </div>\n</article>`;
    }

    case "MjknWelcomeSplash": {
      const personaName = escHtml(p.personaName || "Pak Slamet");
      const brandTitle = escHtml(p.brandTitle || "BPJS Kesehatan");
      const tagline = escHtml(p.tagline || "Dengan Gotong Royong, Semua Tertolong");
      const durationSec = Math.max(1.5, Math.min(10, Number(p.durationSec) || 4));
      const progressSec = Math.max(1, Number((durationSec - 0.45).toFixed(2)));
      const mode = String(p.contrastMode || "light");
      const isDark = mode === "dark";
      const isAaa = mode === "high-contrast";
      const large = Boolean(p.largeFont);
      const modeCls = isDark
        ? " mjkn-welcome--dark"
        : isAaa
        ? " mjkn-welcome--aaa"
        : "";
      return `<section class="mjkn-welcome${modeCls}" role="status" aria-live="polite" aria-label="Selamat datang di Mobile JKN, ${personaName}" style="min-height: 560px;">
  <div class="mjkn-welcome__top">
    <span class="mjkn-welcome__pill">Mobile JKN</span>
    <button type="button" class="mjkn-welcome__skip">Lewati</button>
  </div>
  <div class="mjkn-welcome__center">
    <div class="mjkn-welcome__stage">
      <span class="mjkn-welcome__halo" aria-hidden="true"></span>
      <div class="mjkn-welcome__squircle">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 77 78" width="66" height="67" aria-hidden="true">
          <g class="bpjs-bloom-core" style="transform-origin: 38.5px 39px;">
            <path fill-rule="evenodd" fill="#3c893f" d="m29.19 48.56l6.23-5.6h-6.9v-7.69h3.25l-6.08-5.51-5.84 5.42h2.98v9.24c0.02 2.86 0.5 4.15 2.98 4.18z" />
            <path fill-rule="evenodd" fill="#3c893f" d="m47.99 29.8l-6.23 5.6h6.9v7.69h-3.25l6.08 5.51 5.83-5.42h-2.98v-9.24c-0.02-2.86-0.49-4.15-2.98-4.18z" />
            <path fill-rule="evenodd" fill="#3c893f" d="m47.97 48.58l-5.6-6.23v6.9h-7.69v-3.25l-5.52 6.08 5.43 5.83v-2.98h9.24c2.86-0.02 4.15-0.49 4.18-2.98z" />
            <path fill-rule="evenodd" fill="#3c893f" d="m29.21 29.78l5.59 6.23v-6.9h7.7v3.25l5.51-6.08-5.42-5.84v2.98h-9.24c-2.86 0.02-4.16 0.5-4.19 2.98z" />
          </g>
          <g class="bpjs-bloom-fig bpjs-bloom-fig-1" style="transform-origin: 18px 18px;">
            <path fill-rule="evenodd" fill="#1c4596" d="m4.36 22.02c-0.78 1.26-1.45 1.26-2.04 6.61-0.6 5.34 2.8 10.97 2.8 10.97 0 0-0.35-2.58 1.27-4.71 1.63-2.13 4.87-5.29 6.39-7.42 1.52-2.13 1.91-4.85 1.91-4.85-1.4 0.64-2.95 0.99-4.59 0.99-2.1 0-4.06-0.58-5.74-1.59z" />
            <path fill-rule="evenodd" fill="#1c4596" d="m17.95 12.62c0 4.35-3.52 7.88-7.88 7.88-4.35 0-7.88-3.53-7.88-7.88 0-4.35 3.53-7.88 7.88-7.88 4.36 0 7.88 3.53 7.88 7.88z" />
            <path fill-rule="evenodd" fill="#1c4596" d="m19.04 5.99c0 0 6.05-4.37 12.13-5.22 6.08-0.85 14.8 0.6 14.8 0.6 0 0-4.2 0.3-6.82 1.83-2.61 1.54-4.7 3.89-7.8 6.69-3.1 2.79-5.29 4.62-7.48 5.65-1.41 0.67-2.62 0.83-3.3 0.86q0.65-1.78 0.66-3.78c0-2.48-0.82-4.78-2.19-6.63z" />
          </g>
          <g class="bpjs-bloom-fig bpjs-bloom-fig-2" style="transform-origin: 59px 18px;">
            <path fill-rule="evenodd" fill="#3c893f" d="m55.39 4.58c-1.25-0.79-1.26-1.45-6.6-2.05-5.34-0.59-10.98 2.8-10.98 2.8 0 0 2.59-0.35 4.72 1.28 2.12 1.62 5.28 4.86 7.41 6.38 2.13 1.52 4.85 1.92 4.85 1.92-0.63-1.4-0.98-2.96-0.98-4.59 0-2.1 0.58-4.06 1.58-5.74z" />
            <path fill-rule="evenodd" fill="#3c893f" d="m64.79 18.17c-4.35 0-7.88-3.53-7.88-7.88 0-4.35 3.53-7.88 7.88-7.88 4.35 0 7.88 3.53 7.88 7.88 0 4.35-3.53 7.88-7.88 7.88z" />
            <path fill-rule="evenodd" fill="#3c893f" d="m71.43 19.26c0 0 4.37 6.05 5.22 12.13 0.85 6.08-0.61 14.8-0.61 14.8 0 0-0.29-4.21-1.83-6.82-1.53-2.62-3.89-4.7-6.68-7.8-2.8-3.1-4.62-5.29-5.66-7.48-0.66-1.41-0.82-2.62-0.85-3.3q1.78 0.64 3.77 0.65c2.49 0 4.78-0.81 6.63-2.18z" />
          </g>
          <g class="bpjs-bloom-fig bpjs-bloom-fig-3" style="transform-origin: 59px 60px;">
            <path fill-rule="evenodd" fill="#1c4596" d="m72.81 56.34c0.79-1.26 1.45-1.27 2.05-6.61 0.59-5.34-2.8-10.97-2.8-10.97 0 0 0.35 2.58-1.28 4.71-1.62 2.13-4.86 5.29-6.38 7.42-1.52 2.12-1.92 4.85-1.92 4.85 1.4-0.64 2.96-0.99 4.59-0.99 2.1 0 4.07 0.58 5.74 1.59z" />
            <path fill-rule="evenodd" fill="#1c4596" d="m59.22 65.74c0-4.36 3.53-7.89 7.88-7.89 4.36 0 7.88 3.53 7.88 7.89 0 4.35-3.52 7.88-7.88 7.88-4.35 0-7.88-3.53-7.88-7.88z" />
            <path fill-rule="evenodd" fill="#1c4596" d="m58.14 72.37c0 0-6.05 4.37-12.13 5.22-6.08 0.85-14.81-0.61-14.81-0.61 0 0 4.21-0.29 6.82-1.83 2.62-1.53 4.7-3.88 7.8-6.68 3.1-2.79 5.29-4.62 7.48-5.65 1.41-0.67 2.62-0.83 3.31-0.86q-0.65 1.78-0.66 3.78c0 2.48 0.81 4.77 2.19 6.63z" />
          </g>
          <g class="bpjs-bloom-fig bpjs-bloom-fig-4" style="transform-origin: 18px 60px;">
            <path fill-rule="evenodd" fill="#3c893f" d="m21.78 73.78c1.26 0.79 1.27 1.45 6.61 2.04 5.34 0.6 10.97-2.79 10.97-2.79 0 0-2.58 0.35-4.71-1.28-2.13-1.63-5.29-4.86-7.42-6.38-2.12-1.52-4.85-1.92-4.85-1.92 0.64 1.4 0.99 2.95 0.99 4.59 0 2.1-0.58 4.06-1.59 5.74z" />
            <path fill-rule="evenodd" fill="#3c893f" d="m12.38 60.19c4.36 0 7.88 3.53 7.88 7.88 0 4.35-3.52 7.88-7.88 7.88-4.35 0-7.88-3.53-7.88-7.88 0-4.35 3.53-7.88 7.88-7.88z" />
            <path fill-rule="evenodd" fill="#3c893f" d="m5.75 59.1c0 0-4.37-6.05-5.22-12.13-0.85-6.08 0.61-14.8 0.61-14.8 0 0 0.29 4.21 1.83 6.82 1.53 2.61 3.88 4.7 6.68 7.8 2.79 3.1 4.62 5.29 5.65 7.48 0.67 1.41 0.83 2.62 0.86 3.3q-1.78-0.64-3.78-0.65c-2.48 0-4.77 0.81-6.63 2.18z" />
          </g>
        </svg>
      </div>
    </div>
    <div class="bpjs-bloom-rise mjkn-welcome__copy">
      <div class="mjkn-welcome__greeting" style="font-size: ${large ? "12.5px" : "11.5px"};">Selamat datang, ${personaName}</div>
      <h2 class="mjkn-welcome__title" style="font-size: ${large ? "20px" : "18px"};">${brandTitle}</h2>
      <p class="mjkn-welcome__tagline" style="font-size: ${large ? "12.5px" : "11.5px"};">${tagline}</p>
    </div>
  </div>
  <div class="mjkn-welcome__foot">
    <div class="mjkn-welcome__track">
      <div class="bpjs-bloom-progress mjkn-welcome__bar" style="animation-duration: ${progressSec}s;"></div>
    </div>
    <small class="mjkn-welcome__hint">Menyiapkan beranda personal Anda... (${durationSec} dtk)</small>
  </div>
</section>`;
    }

    case "MjknPermissionCard": {
      const title = escHtml(p.title || "Izin Akses");
      const subtitle = escHtml(
        p.subtitle ||
          "Untuk memastikan pengalaman penggunaan yang optimal, izinkan beberapa akses berikut:"
      );
      const ctaLabel = escHtml(p.ctaLabel || "Selanjutnya");
      const perms = [
        { icon: "📷", name: "Kamera", allowed: Boolean(p.cameraAllowed) },
        { icon: "📍", name: "Lokasi", allowed: Boolean(p.locationAllowed) },
        { icon: "🔔", name: "Notifikasi", allowed: Boolean(p.notifAllowed) },
        { icon: "🗂️", name: "Media Penyimpanan", allowed: Boolean(p.storageAllowed) },
      ];
      const rows = perms
        .map(
          (item) => `    <div class="mjkn-perm__row" style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid #f1f5f9;">
      <span style="width:36px;height:36px;border-radius:10px;background:#f2f9ff;display:inline-flex;align-items:center;justify-content:center;font-size:16px;">${item.icon}</span>
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:700;color:#090a0a;">${item.name}</div>
        <div style="font-size:11px;font-weight:600;color:${item.allowed ? "#009736" : "#64748b"};">${item.allowed ? "Diizinkan" : "Tidak diizinkan"}</div>
      </div>
      <button type="button" style="padding:5px 10px;border-radius:8px;border:1px solid #d6d6d6;background:#ffffff;color:#0e64df;font-size:11px;font-weight:700;cursor:pointer;">Ubah</button>
    </div>`
        )
        .join("\n");
      return `<section class="mjkn-native mjkn-perm" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:14px;">
  <header>
    <h3 style="margin:0;font-size:18px;font-weight:800;color:#090a0a;">${title}</h3>
    <p style="margin:4px 0 0;font-size:12px;color:#575757;line-height:1.5;">${subtitle}</p>
  </header>
  <div style="border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
${rows}
  </div>
  <div style="padding:12px 14px;border-radius:12px;background:#f2f9ff;border:1px solid #bfdbfe;font-size:11.5px;color:#1e3a8a;line-height:1.45;">
    <strong>Lainnya · Perlindungan Privasi:</strong> Izin hanya digunakan untuk fitur layanan kesehatan BPJS Kesehatan dan dapat diubah kapan saja di pengaturan perangkat.
  </div>
  <button type="button" style="width:100%;padding:12px 16px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${ctaLabel}</button>
</section>`;
    }

    case "MjknOnboardingSlide": {
      const step = Number(p.stepIndex) || 1;
      const title = escHtml(p.title || "Atur Tampilan Sesuai Kenyamanan Anda");
      const body = escHtml(
        p.body ||
          "Sesuaikan ukuran tulisan dan tampilan menu utama agar layanan JKN lebih mudah dibaca setiap hari."
      );
      const scaleLabel = escHtml(p.fontScaleLabel || "Normal (100%)");
      const ctaLabel = escHtml(p.ctaLabel || "Lanjutkan");
      const dots = [1, 2, 3, 4]
        .map(
          (i) =>
            `<span style="display:inline-block;height:8px;width:${i === step ? "22px" : "8px"};border-radius:999px;background:${i === step ? "#0e64df" : "#cbd5e1"};"></span>`
        )
        .join("");
      return `<section class="mjkn-native mjkn-onboarding" style="background:linear-gradient(180deg,#f2f9ff 0%,#ffffff 55%);border:1px solid #d6d6d6;border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:14px;">
  <div style="display:flex;align-items:center;justify-content:space-between;">
    <span style="padding:4px 10px;border-radius:999px;background:#e0f2fe;color:#0e64df;font-size:11px;font-weight:700;">Langkah ${step}/4</span>
    <button type="button" style="border:none;background:transparent;color:#575757;font-size:12px;font-weight:600;cursor:pointer;">Lewati</button>
  </div>
  <div style="height:128px;border-radius:16px;background:linear-gradient(135deg,#0e64df 0%,#009736 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#ffffff;gap:6px;">
    <div style="width:56px;height:56px;border-radius:16px;background:rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;">Aa</div>
    <span style="font-size:11px;font-weight:600;opacity:0.95;">Skala Tulisan: ${scaleLabel}</span>
  </div>
  <div style="text-align:center;">
    <h3 style="margin:0;font-size:17px;font-weight:800;color:#090a0a;">${title}</h3>
    <p style="margin:6px 0 0;font-size:12.5px;color:#575757;line-height:1.5;">${body}</p>
  </div>
  <div style="display:flex;align-items:center;justify-content:center;gap:6px;">${dots}</div>
  <button type="button" style="width:100%;padding:12px 16px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${ctaLabel}</button>
</section>`;
    }

    case "MjknAuthWelcome": {
      const title = escHtml(p.title || "Selamat Datang Kembali");
      const subtitle = escHtml(
        p.subtitle ||
          "Masuk ke akun Mobile JKN untuk mengakses kartu digital, antrean faskes, dan layanan kesehatan Anda."
      );
      const primaryLabel = escHtml(p.primaryLabel || "Masuk dengan akun");
      const biometricLabel = escHtml(p.biometricLabel || "Masuk dengan biometrik");
      const registerPrompt = escHtml(p.registerPrompt || "Belum punya akun?");
      const registerLabel = escHtml(p.registerLabel || "Daftar sekarang");
      return `<section class="mjkn-native mjkn-auth-welcome" style="background:linear-gradient(180deg,#f2f9ff 0%,#ffffff 45%);border:1px solid #d6d6d6;border-radius:20px;padding:22px 18px;display:flex;flex-direction:column;gap:14px;text-align:center;">
  <div style="width:60px;height:60px;margin:0 auto;border-radius:16px;background:linear-gradient(135deg,#0e64df 0%,#009736 100%);color:#ffffff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">JKN</div>
  <div>
    <h3 style="margin:0;font-size:19px;font-weight:800;color:#090a0a;">${title}</h3>
    <p style="margin:6px 0 0;font-size:12.5px;color:#575757;line-height:1.5;">${subtitle}</p>
  </div>
  <button type="button" style="width:100%;padding:12px 16px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${primaryLabel}</button>
  <div style="display:flex;align-items:center;gap:10px;font-size:11px;color:#94a3b8;">
    <span style="flex:1;height:1px;background:#e2e8f0;"></span><span>atau</span><span style="flex:1;height:1px;background:#e2e8f0;"></span>
  </div>
  <button type="button" style="width:100%;padding:12px 16px;border:1.5px solid #0e64df;border-radius:12px;background:#ffffff;color:#0e64df;font-size:13px;font-weight:700;cursor:pointer;">🪪 ${biometricLabel}</button>
  <p style="margin:2px 0 0;font-size:12px;color:#575757;">${registerPrompt} <a href="#register" style="color:#0e64df;font-weight:700;text-decoration:none;">${registerLabel}</a></p>
</section>`;
    }

    case "MjknMenuCustomizer": {
      const title = escHtml(p.title || "Atur Menu Pilihanmu");
      const helperText = escHtml(
        p.helperText || "Pilih hingga 6 layanan favorit untuk tampil di Beranda Mobile JKN Anda."
      );
      const activeCategory = String(p.activeCategory || "Semua (21)");
      const saveLabel = escHtml(p.saveLabel || "Simpan");
      const slots = [
        p.slot1 || "Info Program JKN",
        p.slot2 || "Info Lokasi Faskes",
        p.slot3 || "Pendaftaran Pelayanan",
        p.slot4 || "Telehealth",
        p.slot5 || "Skrining Kesehatan",
        p.slot6 || "Info Riwayat Pelayanan",
      ];
      const categories = [
        "Semua (21)",
        "Kesehatan (7)",
        "Kepesertaan (3)",
        "Iuran & Pembayaran (4)",
        "Lainnya (7)",
      ];
      const catalog = [
        { name: "Pendaftaran Pelayanan (Antrean)", desc: "Ambil nomor antrean FKTP & FKRTL tanpa mengantre di loket", checked: true },
        { name: "Skrining Riwayat Kesehatan", desc: "Deteksi dini risiko diabetes, hipertensi, jantung & ginjal", checked: true },
        { name: "Info Iuran & Autodebit", desc: "Cek rincian tagihan bulanan serta aktivasi autodebit", checked: false },
      ];
      const slotHtml = slots
        .map(
          (s) => `    <div style="position:relative;padding:10px 6px;border-radius:12px;border:1px solid #e2e8f0;background:#f8fafc;text-align:center;">
      <span style="position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:999px;background:#dc2626;color:#ffffff;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;">−</span>
      <div style="font-size:16px;margin-bottom:4px;">📌</div>
      <div style="font-size:10.5px;font-weight:700;color:#090a0a;line-height:1.25;">${escHtml(s)}</div>
    </div>`
        )
        .join("\n");
      const chipHtml = categories
        .map(
          (c) =>
            `<span style="padding:5px 10px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap;${
              c === activeCategory
                ? "background:#0e64df;color:#ffffff;"
                : "background:#f1f5f9;color:#475569;"
            }">${escHtml(c)}</span>`
        )
        .join("");
      const listHtml = catalog
        .map(
          (item) => `    <label style="display:flex;align-items:flex-start;gap:10px;padding:10px;border-radius:12px;border:1px solid #e2e8f0;background:#ffffff;">
      <input type="checkbox"${item.checked ? " checked" : ""} style="margin-top:3px;accent-color:#0e64df;" />
      <span style="flex:1;">
        <strong style="display:block;font-size:12px;color:#090a0a;">${escHtml(item.name)}</strong>
        <small style="font-size:11px;color:#575757;">${escHtml(item.desc)}</small>
      </span>
    </label>`
        )
        .join("\n");
      return `<section class="mjkn-native mjkn-customizer" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:20px 20px 14px 14px;padding:16px;display:flex;flex-direction:column;gap:12px;">
  <div style="width:40px;height:4px;border-radius:999px;background:#cbd5e1;margin:0 auto;"></div>
  <header>
    <h3 style="margin:0;font-size:16px;font-weight:800;color:#090a0a;">${title}</h3>
    <p style="margin:4px 0 0;font-size:11.5px;color:#575757;">${helperText}</p>
  </header>
  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
${slotHtml}
  </div>
  <input type="search" placeholder="Cari layanan Mobile JKN..." style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid #cbd5e1;font-size:12px;" />
  <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;">${chipHtml}</div>
  <div style="display:flex;flex-direction:column;gap:8px;">
${listHtml}
  </div>
  <button type="button" style="width:100%;padding:12px 16px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${saveLabel}</button>
</section>`;
    }

    case "MjknNewsFeed": {
      const sectionTitle = escHtml(p.sectionTitle || "Terbaru di Berita dan Artikel");
      const seeAllLabel = escHtml(p.seeAllLabel || "Lihat semua");
      const backToTopLabel = escHtml(p.backToTopLabel || "Kembali ke atas");
      const items = [
        { title: p.news1Title || "Optimalisasi Layanan Digital JKN untuk Akses Kesehatan Merata", meta: p.news1Meta || "Nasional · 14 May 2026" },
        { title: p.news2Title || "Tips Menjaga Kesehatan Jantung di Usia Produktif dan Lansia", meta: p.news2Meta || "Artikel Kesehatan · 14 May 2026" },
        { title: p.news3Title || "Antrean Online Faskes Kini Lebih Cepat via Mobile JKN", meta: p.news3Meta || "Layanan · 14 May 2026" },
        { title: p.news4Title || "Pentingnya Skrining Riwayat Kesehatan Rutin Setahun Sekali", meta: p.news4Meta || "Preventif · 14 May 2026" },
      ];
      const cards = items
        .map(
          (n) => `    <article style="display:flex;gap:12px;align-items:center;padding:10px;border-radius:12px;border:1px solid #e2e8f0;background:#ffffff;">
      <div style="width:54px;height:54px;border-radius:10px;background:linear-gradient(135deg,#e0f2fe,#dcfce7);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:18px;">📰</div>
      <div style="flex:1;min-width:0;">
        <h4 style="margin:0;font-size:12.5px;font-weight:700;color:#090a0a;line-height:1.35;">${escHtml(n.title)}</h4>
        <span style="display:inline-block;margin-top:4px;font-size:11px;color:#575757;">${escHtml(n.meta)}</span>
      </div>
    </article>`
        )
        .join("\n");
      return `<section class="mjkn-native mjkn-news" style="background:#f8fafc;border:1px solid #d6d6d6;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px;">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
    <h3 style="margin:0;font-size:15px;font-weight:800;color:#090a0a;">${sectionTitle}</h3>
    <a href="#berita" style="font-size:12px;font-weight:700;color:#0e64df;text-decoration:none;white-space:nowrap;">${seeAllLabel}</a>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;">
${cards}
  </div>
  <button type="button" style="align-self:center;padding:8px 16px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;color:#0e64df;font-size:12px;font-weight:700;cursor:pointer;">↑ ${backToTopLabel}</button>
</section>`;
    }

    case "MjknCaptchaField": {
      const label = escHtml(p.label || "Captcha");
      const code = escHtml(p.captchaCode || "5C2QJ");
      const ph = escHtml(p.placeholder || "Masukkan kode verifikasi");
      const helper = escHtml(p.helperText || "Ketik 5 karakter di atas untuk verifikasi keamanan akun JKN.");
      return `<div class="mjkn-native mjkn-captcha" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;">
  <label style="font-size:12px;font-weight:700;color:#090a0a;">${label}</label>
  <div style="display:flex;gap:8px;align-items:center;">
    <div style="flex:1;height:44px;border-radius:10px;border:1px solid #bfdbfe;background:linear-gradient(90deg,#eff6ff,#f8fafc,#ecfdf5);display:flex;align-items:center;justify-content:center;font-family:monospace;font-size:18px;font-weight:900;letter-spacing:0.35em;color:#003366;font-style:italic;">${code}</div>
    <button type="button" aria-label="Muat ulang captcha" style="width:44px;height:44px;border-radius:10px;border:1px solid #d6d6d6;background:#ffffff;color:#0e64df;font-size:16px;cursor:pointer;">↻</button>
  </div>
  <input type="text" value="${code}" placeholder="${ph}" style="width:100%;height:40px;padding:0 12px;border-radius:10px;border:1px solid #adadad;font-size:13px;font-weight:600;letter-spacing:0.08em;" />
  <small style="font-size:11px;color:#575757;">${helper}</small>
</div>`;
    }

    case "MjknSecurityWatermark": {
      const name = escHtml(p.memberName || "Budiarto Ramdhani");
      const cardNo = escHtml(p.cardNumber || "0001234567890");
      const ts = escHtml(p.timestamp || "25-05-2026 21:42:41");
      const isPaid = p.status !== "belum-bayar";
      const saldo = escHtml(p.saldoText || "Rp 0");
      const bill = escHtml(p.billText || "Lunas");
      return `<article class="mjkn-native mjkn-watermark-card" style="position:relative;overflow:hidden;background:#ffffff;border:1px solid #d6d6d6;border-radius:16px;padding:16px;">
  <div aria-hidden="true" style="position:absolute;inset:0;opacity:0.07;transform:rotate(-12deg) scale(1.2);font-family:monospace;font-size:10px;font-weight:700;color:#003366;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;white-space:nowrap;">
    <span>${cardNo} ${ts} • ${cardNo} ${ts}</span>
    <span>${cardNo} ${ts} • ${cardNo} ${ts}</span>
    <span>${cardNo} ${ts} • ${cardNo} ${ts}</span>
  </div>
  <div style="position:relative;z-index:1;">
    <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${isPaid ? "#e6f7ec" : "#fee2e2"};color:${isPaid ? "#009736" : "#dc2626"};">${isPaid ? "Sudah bayar" : "Belum bayar"}</span>
    <h4 style="margin:4px 0 0;font-size:14px;font-weight:700;color:#090a0a;">${name}</h4>
    <div style="font-family:monospace;font-size:11px;color:#575757;">${cardNo}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid #f1f5f9;">
      <div><small style="font-size:11px;color:#575757;">Sisa saldo</small><div style="font-size:12px;font-weight:700;color:#090a0a;">${saldo}</div></div>
      <div style="text-align:right;"><small style="font-size:11px;color:#575757;">Tagihan bulan ini</small><div style="font-size:12px;font-weight:700;color:${isPaid ? "#009736" : "#dc2626"};">${bill}</div></div>
    </div>
  </div>
</article>`;
    }

    case "MjknDateChoiceTile": {
      const label = escHtml(p.label || "Jadwal Kunjungan");
      const sel = String(p.selected || "1");
      const opts = [
        { id: "1", t: escHtml(p.opt1Label || "Hari ini"), d: escHtml(p.opt1Date || "20 Jun 2026") },
        { id: "2", t: escHtml(p.opt2Label || "Besok"), d: escHtml(p.opt2Date || "21 Jun 2026") },
      ];
      return `<div class="mjkn-native mjkn-date-tile" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px;">
  <span style="font-size:12px;font-weight:700;color:#090a0a;">${label}</span>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
${opts.map((o) => `    <button type="button" style="text-align:left;padding:12px;border-radius:12px;border:1.5px solid ${sel === o.id ? "#0e64df" : "#d6d6d6"};background:${sel === o.id ? "#f2f9ff" : "#ffffff"};cursor:pointer;"><small style="display:block;font-size:11px;color:${sel === o.id ? "#0e64df" : "#575757"};">${o.t}</small><strong style="font-size:13px;color:#090a0a;">${o.d}</strong></button>`).join("\n")}
  </div>
</div>`;
    }

    case "MjknSymptomChips": {
      const label = escHtml(p.label || "Keluhan");
      const optTag = escHtml(p.optionalTag || "(Opsional)");
      const chips = [p.chip1, p.chip2, p.chip3, p.chip4, p.chip5, p.chip6].filter(Boolean).map(String);
      const picked = new Set(String(p.selectedCsv || "Demam,Batuk").split(",").map((s) => s.trim().toLowerCase()));
      return `<div class="mjkn-native mjkn-symptom-chips" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;">
  <div style="font-size:12px;"><strong style="color:#090a0a;">${label}</strong> <span style="color:#737373;">${optTag}</span></div>
  <div style="display:flex;flex-wrap:wrap;gap:8px;">
${chips.map((c) => {
  const on = picked.has(c.trim().toLowerCase());
  return `    <button type="button" aria-pressed="${on}" style="padding:6px 12px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid ${on ? "#0e64df" : "#d6d6d6"};background:${on ? "#f2f9ff" : "#ffffff"};color:${on ? "#0e64df" : "#334155"};cursor:pointer;">${on ? "✓ " : ""}${escHtml(c)}</button>`;
}).join("\n")}
  </div>
</div>`;
    }

    case "MjknLoginForm": {
      const title = escHtml(p.title || "Masuk Akun");
      const subtitle = escHtml(p.subtitle || "Silakan masuk untuk mengakses layanan JKN Anda.");
      const nik = escHtml(p.nikValue || "5308000505050002");
      const captcha = escHtml(p.captchaCode || "5C2QJ");
      const submitLabel = escHtml(p.submitLabel || "Masuk");
      return `<form class="mjkn-native mjkn-login" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:12px;">
  <header><h3 style="margin:0;font-size:18px;font-weight:800;color:#090a0a;">${title}</h3><p style="margin:4px 0 0;font-size:12px;color:#575757;">${subtitle}</p></header>
  <div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">NIK / No. JKN</label><input type="text" value="${nik}" style="width:100%;height:40px;padding:0 12px;border-radius:10px;border:1px solid #adadad;" /></div>
  <div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Password</label><input type="password" value="••••••••" style="width:100%;height:40px;padding:0 12px;border-radius:10px;border:1px solid #adadad;" /></div>
  <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;"><label><input type="checkbox"${p.rememberMe ? " checked" : ""} /> Ingat saya</label><a href="#reset" style="color:#0e64df;font-weight:700;text-decoration:none;">Lupa password?</a></div>
  <div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Captcha</label><div style="display:flex;gap:8px;margin-bottom:6px;"><div style="flex:1;height:40px;border-radius:10px;border:1px solid #bfdbfe;background:#f2f9ff;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:900;letter-spacing:0.3em;color:#003366;">${captcha}</div><button type="button" style="width:40px;height:40px;border-radius:10px;border:1px solid #d6d6d6;background:#ffffff;color:#0e64df;">↻</button></div><input type="text" value="${captcha}" style="width:100%;height:40px;padding:0 12px;border-radius:10px;border:1px solid #adadad;" /></div>
  <button type="submit" style="width:100%;height:44px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${submitLabel}</button>
  <p style="margin:0;text-align:center;font-size:11px;color:#575757;">Dengan masuk ke akun, Anda telah menyetujui semua <strong style="color:#0e64df;">Syarat Ketentuan dan Kebijakan</strong> kami</p>
</form>`;
    }

    case "MjknReferralCard": {
      const pageTitle = escHtml(p.pageTitle || "Rujukan Fasilitas Kesehatan");
      const patient = escHtml(p.patientName || "Budiarto Ramdhani");
      const refNo = escHtml(p.referralNo || "090101000825P000001.SRKDXXdPN...");
      const booking = escHtml(p.bookingCode || "Belum didapat");
      const queueNo = escHtml(p.queueNo || "Belum didapat");
      const visitPlan = escHtml(p.visitPlan || "Belum dipilih");
      const hospital = escHtml(p.hospitalName || "RSUD Kemayoran");
      const specialty = escHtml(p.specialtyName || "Penyakit Dalam");
      const cta = escHtml(p.ctaLabel || "Buat antrean");
      return `<section class="mjkn-native mjkn-referral" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px;">
  <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid #f1f5f9;"><h3 style="margin:0;font-size:15px;font-weight:700;color:#090a0a;">${pageTitle}</h3><span style="padding:2px 8px;border-radius:999px;background:#e6f7ec;color:#009736;font-size:10px;font-weight:700;">Rujukan Aktif</span></div>
  <div><small style="font-size:11px;color:#575757;">Peserta Rujukan</small><div style="margin-top:4px;padding:10px 12px;border-radius:10px;border:1px solid #d6d6d6;background:#f8fafc;font-size:12px;font-weight:600;">${patient}</div></div>
  <div style="border:1px solid #d6d6d6;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;">
    <div><small style="font-size:11px;color:#575757;">No. Rujukan</small><div style="font-family:monospace;font-size:12px;font-weight:700;">${refNo}</div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding-top:8px;border-top:1px solid #f1f5f9;">
      <div><small style="font-size:11px;color:#575757;">Kode Booking</small><div style="font-size:12px;font-weight:600;">${booking}</div></div>
      <div><small style="font-size:11px;color:#575757;">No. Antrean</small><div style="font-size:12px;font-weight:600;">${queueNo}</div></div>
    </div>
    <div><small style="font-size:11px;color:#575757;">Rencana Kunjungan</small><div style="font-size:12px;font-weight:600;">${visitPlan}</div></div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px solid #f1f5f9;"><div><small style="font-size:11px;color:#575757;">Fasilitas Kesehatan</small><div style="font-size:12px;font-weight:700;">${hospital}</div></div><a href="#detail" style="font-size:12px;font-weight:700;color:#0e64df;text-decoration:none;">Detail</a></div>
    <div><small style="font-size:11px;color:#575757;">Rujukan Faskes Tingkat Pertama</small><div style="font-size:12px;font-weight:700;">${specialty}</div></div>
    <button type="button" style="width:100%;height:40px;border:none;border-radius:10px;background:#0e64df;color:#ffffff;font-size:12px;font-weight:700;cursor:pointer;">${cta}</button>
  </div>
</section>`;
    }

    case "MjknQueueBookingForm": {
      const title = escHtml(p.pageTitle || "Buat Antrean");
      const badge = escHtml(p.stepBadge || "1 dari 2");
      const fk1 = escHtml(p.faskes1Name || "Klinik Meruya Medika");
      const fk2 = escHtml(p.faskes2Name || "Drg. Amanda Daria");
      const selFk = String(p.selectedFaskes || "1");
      const selDay = String(p.selectedDay || "1");
      const patient = escHtml(p.patientName || "Budiarto Ramdhani");
      const poli = escHtml(p.poliLabel || "Poli Umum");
      const doctor = escHtml(p.doctorLabel || "dr. Ratna Dewi");
      const cta = escHtml(p.ctaLabel || "Selanjutnya");
      return `<form class="mjkn-native mjkn-queue-form" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px;">
  <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid #f1f5f9;"><h3 style="margin:0;font-size:15px;font-weight:700;">${title}</h3><span style="padding:3px 10px;border-radius:999px;background:#f2f9ff;color:#0e64df;font-size:11px;font-weight:700;">${badge}</span></div>
  <div style="display:flex;flex-direction:column;gap:8px;">
    <div style="padding:10px 12px;border-radius:12px;border:1.5px solid ${selFk === "1" ? "#0e64df" : "#d6d6d6"};background:${selFk === "1" ? "#f2f9ff" : "#ffffff"};display:flex;justify-content:space-between;align-items:center;"><div><small style="font-size:11px;color:#575757;">Faskes Tingkat Pertama</small><div style="font-size:12px;font-weight:700;">${fk1}</div></div><a href="#detail" style="font-size:12px;font-weight:700;color:#0e64df;text-decoration:none;">Detail</a></div>
    <div style="padding:10px 12px;border-radius:12px;border:1.5px solid ${selFk === "2" ? "#0e64df" : "#d6d6d6"};background:${selFk === "2" ? "#f2f9ff" : "#ffffff"};display:flex;justify-content:space-between;align-items:center;"><div><small style="font-size:11px;color:#575757;">Faskes Gigi</small><div style="font-size:12px;font-weight:700;">${fk2}</div></div><a href="#detail" style="font-size:12px;font-weight:700;color:#0e64df;text-decoration:none;">Detail</a></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
    <div style="padding:10px;border-radius:10px;border:1.5px solid ${selDay === "1" ? "#0e64df" : "#d6d6d6"};background:${selDay === "1" ? "#f2f9ff" : "#ffffff"};"><small style="font-size:11px;color:#575757;">Hari ini</small><div style="font-size:12px;font-weight:700;">20 Jun 2026</div></div>
    <div style="padding:10px;border-radius:10px;border:1.5px solid ${selDay === "2" ? "#0e64df" : "#d6d6d6"};background:${selDay === "2" ? "#f2f9ff" : "#ffffff"};"><small style="font-size:11px;color:#575757;">Besok</small><div style="font-size:12px;font-weight:700;">21 Jun 2026</div></div>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
    <div><strong>Peserta:</strong> ${patient}</div>
    <div><strong>Poli Tujuan:</strong> ${poli}</div>
    <div><strong>Tenaga Medis:</strong> ${doctor}</div>
  </div>
  <button type="submit" style="width:100%;height:44px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${cta}</button>
</form>`;
    }

    case "MjknMultiQueueSheet": {
      const title = escHtml(p.title || "Anda memiliki 2 antrean terdaftar");
      const subtitle = escHtml(p.subtitle || "Pilih antrean yang ingin dilihat.");
      const sel = String(p.selected || "1");
      const items = [
        { id: "1", name: escHtml(p.item1Name || "Budiarto Ramdhani (Anda)"), meta: escHtml(p.item1Meta || "RS Fatmawati · Rujukan FKRTL") },
        { id: "2", name: escHtml(p.item2Name || "Karlina Maheira"), meta: escHtml(p.item2Meta || "Klinik Medika · FKTP") },
      ];
      return `<section class="mjkn-native mjkn-multiqueue-sheet" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:20px 20px 14px 14px;padding:16px;display:flex;flex-direction:column;gap:12px;">
  <div style="width:40px;height:4px;border-radius:999px;background:#cbd5e1;margin:0 auto;"></div>
  <header><h3 style="margin:0;font-size:15px;font-weight:700;color:#090a0a;">${title}</h3><p style="margin:4px 0 0;font-size:12px;color:#575757;">${subtitle}</p></header>
  <div style="display:flex;flex-direction:column;gap:8px;">
${items.map((q) => `    <label style="display:flex;align-items:center;gap:10px;padding:12px;border-radius:12px;border:1.5px solid ${sel === q.id ? "#0e64df" : "#d6d6d6"};background:${sel === q.id ? "#f2f9ff" : "#ffffff"};"><input type="radio" name="mjkn_queue"${sel === q.id ? " checked" : ""} /><span><strong style="display:block;font-size:12.5px;color:#090a0a;">${q.name}</strong><small style="font-size:11px;color:#575757;">${q.meta}</small></span></label>`).join("\n")}
  </div>
  <button type="button" style="width:100%;height:44px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${escHtml(p.primaryLabel || "Lihat tiket antrean")}</button>
  <button type="button" style="width:100%;height:40px;border:1px solid #d6d6d6;border-radius:12px;background:#ffffff;color:#575757;font-size:12.5px;font-weight:700;cursor:pointer;">${escHtml(p.cancelLabel || "Batal")}</button>
</section>`;
    }

    case "MjknVisitReminderSheet": {
      const title = escHtml(p.title || "Pengingat Jadwal Kunjungan");
      const desc = escHtml(p.description || "Anda memiliki jadwal pemeriksaan yang sudah terdaftar. Periksa kembali informasi berikut sebelum berkunjung.");
      const patient = escHtml(p.patientName || "Budiarto Ramdhani");
      const faskes = escHtml(p.faskesName || "Klinik Medika Meruya");
      const dt = escHtml(p.scheduleDateTime || "05 Nov 2026 10:00 WIB");
      const cta = escHtml(p.ctaLabel || "Cek tiket antrean");
      return `<section class="mjkn-native mjkn-reminder-sheet" style="background:#ffffff;border:1px solid #d6d6d6;border-radius:20px 20px 14px 14px;padding:16px;display:flex;flex-direction:column;gap:12px;">
  <div style="width:40px;height:4px;border-radius:999px;background:#cbd5e1;margin:0 auto;"></div>
  <header><h3 style="margin:0;font-size:15px;font-weight:700;color:#090a0a;">${title}</h3><p style="margin:4px 0 0;font-size:12px;color:#575757;line-height:1.5;">${desc}</p></header>
  <dl style="margin:0;padding:12px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;flex-direction:column;gap:8px;font-size:12px;">
    <div style="display:flex;justify-content:space-between;"><dt style="color:#575757;">Nama</dt><dd style="margin:0;font-weight:700;color:#090a0a;">${patient}</dd></div>
    <div style="display:flex;justify-content:space-between;"><dt style="color:#575757;">Faskes</dt><dd style="margin:0;font-weight:700;color:#090a0a;">${faskes}</dd></div>
    <div style="display:flex;justify-content:space-between;"><dt style="color:#575757;">Tanggal &amp; Waktu</dt><dd style="margin:0;font-weight:700;color:#0e64df;">${dt}</dd></div>
  </dl>
  <button type="button" style="width:100%;height:44px;border:none;border-radius:12px;background:#0e64df;color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;">${cta}</button>
</section>`;
    }

    case "MjknFamilyBillingCard": {
      const pageTitle = escHtml(p.pageTitle || "Info Iuran");
      const total = escHtml(p.totalAmount || "Rp 300.000");
      const period = escHtml(p.period || "Juni 2026");
      const dueNote = escHtml(p.dueNote || "Bayar sebelum tanggal 10 setiap bulannya.");
      const members = [
        { name: escHtml(p.member1Name || "Budiarto Ramdhani"), paid: true, bill: "Lunas" },
        { name: escHtml(p.member2Name || "Agustian Radian"), paid: false, bill: escHtml(p.member2Bill || "Rp 300.000") },
        { name: escHtml(p.member3Name || "Karlina Maheira"), paid: true, bill: "Lunas" },
      ];
      return `<section class="mjkn-native mjkn-family-billing" style="background:#f8fafc;border:1px solid #d6d6d6;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px;">
  <div style="display:flex;align-items:center;justify-content:space-between;"><h3 style="margin:0;font-size:15px;font-weight:700;">${pageTitle}</h3><span style="padding:3px 10px;border-radius:999px;background:#f2f9ff;color:#0e64df;font-size:11px;font-weight:700;">${period}</span></div>
  <div style="background:#ffffff;border:1px solid #d6d6d6;border-radius:14px;padding:14px;">
    <small style="font-size:11px;color:#575757;">Total tagihan</small>
    <div style="font-size:20px;font-weight:800;color:#090a0a;">${total}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;background:#f2f9ff;border-radius:10px;padding:10px;margin:10px 0;">
      <div><small style="font-size:10px;color:#575757;">Jumlah peserta</small><div style="font-size:14px;font-weight:800;color:#003366;">${escHtml(p.memberCount || "3")}</div></div>
      <div><small style="font-size:10px;color:#575757;">Sudah bayar</small><div style="font-size:14px;font-weight:800;color:#009736;">${escHtml(p.paidCount || "2")}</div></div>
      <div><small style="font-size:10px;color:#575757;">Belum bayar</small><div style="font-size:14px;font-weight:800;color:#dc2626;">${escHtml(p.unpaidCount || "1")}</div></div>
    </div>
    <small style="font-size:11px;color:#575757;">${dueNote}</small>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;">
${members.map((m) => `    <article style="background:#ffffff;border:1px solid #d6d6d6;border-radius:12px;padding:12px;display:flex;justify-content:space-between;align-items:center;"><div><span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;background:${m.paid ? "#e6f7ec" : "#fee2e2"};color:${m.paid ? "#009736" : "#dc2626"};">${m.paid ? "Sudah bayar" : "Belum bayar"}</span><div style="font-size:12.5px;font-weight:700;margin-top:3px;">${m.name}</div></div><strong style="font-size:12.5px;color:${m.paid ? "#009736" : "#dc2626"};">${m.bill}</strong></article>`).join("\n")}
  </div>
</section>`;
    }

    case "MjknBottomNav": {
      const active = String(p.activeTab || "1");
      return `<nav class="mjkn-bnav" aria-label="Navigasi Bawah Mobile JKN">\n  <div class="mjkn-bnav__item${active === "1" ? " mjkn-bnav__item--active" : ""}"><span>🏠</span><small>${escHtml(p.tab1 || "Beranda")}</small></div>\n  <div class="mjkn-bnav__item${active === "2" ? " mjkn-bnav__item--active" : ""}"><span>⊞</span><small>${escHtml(p.tab2 || "Layanan")}</small></div>\n  <div class="mjkn-bnav__fab"><span>💳</span></div>\n  <div class="mjkn-bnav__item${active === "3" ? " mjkn-bnav__item--active" : ""}"><span>🔔</span><small>${escHtml(p.tab3 || "Notifikasi")}</small></div>\n  <div class="mjkn-bnav__item${active === "4" ? " mjkn-bnav__item--active" : ""}"><span>👤</span><small>${escHtml(p.tab4 || "Profil")}</small></div>\n</nav>`;
    }

    case "SmkiKpiStrip":
      return `<section class="bpjs-smki-kpi" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px;">
  <div class="bpjs-stat-card-box"><span class="bpjs-stat-card-box__label">Total Audit</span><div class="bpjs-stat-card-box__value" style="color:#003366;">${escHtml(p.totalAudit || "67")} <small style="font-size:12px;color:#64748b;">Audit</small></div><div class="bpjs-text-muted" style="margin-top:6px;">${escHtml(p.totalAuditSub || "")}</div></div>
  <div class="bpjs-stat-card-box" style="border-color:#a7f3d0;"><span class="bpjs-stat-card-box__label">Conformity</span><div class="bpjs-stat-card-box__value" style="color:#00803f;">${escHtml(p.conformity || "371")} <span class="bpjs-badge bpjs-badge--success">${escHtml(p.conformityPct || "82%")}</span></div><div class="bpjs-text-muted" style="margin-top:6px;">Sesuai ketentuan ISO 27001</div></div>
  <div class="bpjs-stat-card-box" style="border-color:#fecdd3;background:#fff1f2;"><span class="bpjs-stat-card-box__label" style="color:#9f1239;">Non-Conformity (NC)</span><div class="bpjs-stat-card-box__value" style="color:#be123c;">${escHtml(p.nonConformity || "29")} <small style="font-size:12px;">Temuan</small></div><div class="bpjs-text-muted" style="margin-top:6px;color:#9f1239;">${escHtml(p.nonConformitySub || "")}</div></div>
  <div class="bpjs-stat-card-box" style="border-color:#bfdbfe;"><span class="bpjs-stat-card-box__label">Opportunity (OFI)</span><div class="bpjs-stat-card-box__value" style="color:#0e64df;">${escHtml(p.ofiCount || "52")} <small style="font-size:12px;color:#64748b;">Saran</small></div><div class="bpjs-text-muted" style="margin-top:6px;">${escHtml(p.ofiSub || "")}</div></div>
</section>`;

    case "AuditDistributionCard": {
      const cmap: Record<string, string> = {
        green: "#009b4d",
        red: "#dc2626",
        blue: "#0e64df",
        amber: "#d97706",
        slate: "#64748b",
      };
      const rows = [1, 2, 3, 4, 5]
        .map((n) => ({
          label: String(p[`item${n}Label`] || "").trim(),
          val: String(p[`item${n}Value`] || ""),
          pct: Number(p[`item${n}Pct`]) || 0,
          color: cmap[String(p[`item${n}Color`])] || "#009b4d",
        }))
        .filter((r) => Boolean(r.label));
      const barSegs = rows
        .map((r) => `<div style="width:${Math.max(r.pct, 2)}%;height:100%;background:${r.color};"></div>`)
        .join("");
      const rowHtml = rows
        .map(
          (r) =>
            `    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:12px;"><span style="display:flex;align-items:center;gap:8px;font-weight:600;color:#1e293b;"><i style="width:4px;height:14px;border-radius:99px;background:${r.color};display:inline-block;"></i>${escHtml(r.label)}</span><strong style="font-family:monospace;color:#334155;">${escHtml(r.val)} &rsaquo;</strong></div>`
        )
        .join("\n");
      return `<section class="bpjs-card" style="display:flex;flex-direction:column;gap:12px;">
  <div><h3 class="bpjs-card__title">${escHtml(p.title || "Distribusi Hasil Audit")}</h3><p class="bpjs-card__subtitle">${escHtml(p.subtitle || "")}</p></div>
  <div style="display:flex;align-items:baseline;gap:8px;"><strong style="font-size:28px;font-weight:900;color:#003366;">${escHtml(p.headlineValue || "452")}</strong><span class="bpjs-text-muted">${escHtml(p.headlineUnit || "")}</span></div>
  <div style="width:100%;height:10px;border-radius:999px;background:#f1f5f9;overflow:hidden;display:flex;gap:2px;">${barSegs}</div>
  <div>\n${rowHtml}\n  </div>
</section>`;
    }

    case "BpjsMetric":
      return `<article class="bpjs-metric bpjs-card">
  <div style="display:flex;align-items:center;justify-content:space-between;"><h3 class="bpjs-card__title">${escHtml(p.title || "Total Peserta Aktif")}</h3><span>&rsaquo;</span></div>
  <div style="margin-top:8px;display:flex;align-items:baseline;gap:6px;"><strong style="font-size:24px;color:#090a0a;">${escHtml(p.value || "1.240")}</strong><span class="bpjs-text-muted">${escHtml(p.subValue || "")}</span></div>
  ${p.footer ? `<p class="bpjs-text-muted" style="margin-top:10px;padding-top:8px;border-top:1px solid #f4f4f4;">${escHtml(p.footer)}</p>` : ""}
</article>`;

    case "BpjsBarChart": {
      const bars = [1, 2, 3, 4].map((n) => ({
        label: String(p[`bar${n}Label`] || `Item ${n}`),
        val: Number(p[`bar${n}Value`]) || 0,
      }));
      return `<section class="bpjs-chart bpjs-card">
  <h3 class="bpjs-card__title">${escHtml(p.title || "Grafik Capaian")}</h3>
  <p class="bpjs-card__subtitle">${escHtml(p.subtitle || "")}</p>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end;height:120px;margin-top:12px;padding:10px;background:#f4f4f4;border-radius:10px;">
${bars.map((b) => `    <div style="text-align:center;"><div style="font-size:10px;font-weight:700;color:#0e64df;">${b.val}%</div><div style="height:${Math.max(12, Math.round(b.val * 0.75))}px;background:#0e64df;border-radius:6px 6px 0 0;margin:4px auto;max-width:36px;"></div><div style="font-size:10px;color:#575757;">${escHtml(b.label)}</div></div>`).join("\n")}
  </div>
</section>`;
    }

    case "BpjsCodeInput": {
      const chars = String(p.sampleCode || "4829").slice(0, 6).split("");
      return `<div class="bpjs-code-input bpjs-card">
  <label class="bpjs-label">${escHtml(p.label || "Kode OTP")}</label>
  <div style="display:flex;gap:8px;margin:8px 0;">${Array.from({ length: 6 }).map((_, i) => `<span style="width:40px;height:44px;border:2px solid #adadad;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;font-family:monospace;font-weight:700;">${escHtml(chars[i] || "•")}</span>`).join("")}</div>
  <span class="bpjs-helper-text">${escHtml(p.helperText || "")}</span>
</div>`;
    }

    case "BpjsPasswordMeter":
      return `<div class="bpjs-password-meter bpjs-card">
  <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>${escHtml(p.label || "Kekuatan Kata Sandi")}</span><span style="color:#009736;">${escHtml(p.strength || "good")}</span></div>
  <p class="bpjs-helper-text" style="margin:6px 0 0;">${escHtml(p.hint || "")}</p>
</div>`;

    case "BpjsRadioCard":
      return `<fieldset class="bpjs-radio-card-group" style="border:0;padding:0;margin:0;">
  <legend class="bpjs-label" style="margin-bottom:8px;">${escHtml(p.groupTitle || "Pilihan")}</legend>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <label class="bpjs-card" style="border-color:${p.selected === "1" ? "#0e64df" : "#d6d6d6"};background:${p.selected === "1" ? "#f3f8ff" : "#ffffff"};"><strong>${escHtml(p.opt1Title || "")}</strong><p class="bpjs-text-muted">${escHtml(p.opt1Desc || "")}</p></label>
    <label class="bpjs-card" style="border-color:${p.selected === "2" ? "#0e64df" : "#d6d6d6"};background:${p.selected === "2" ? "#f3f8ff" : "#ffffff"};"><strong>${escHtml(p.opt2Title || "")}</strong><p class="bpjs-text-muted">${escHtml(p.opt2Desc || "")}</p></label>
  </div>
</fieldset>`;

    case "BpjsSegmented":
      return `<div class="bpjs-segmented" style="display:inline-grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;background:#f4f4f4;border-radius:10px;border:1px solid #d6d6d6;">
  ${[1, 2, 3].map((n) => `<span style="padding:6px 12px;border-radius:8px;font-size:12px;font-weight:600;text-align:center;${String(p.active) === String(n) ? "background:#fff;color:#0e64df;" : "color:#737373;"}">${escHtml(p[`item${n}`] || "")}</span>`).join("")}
</div>`;

    case "BpjsPills":
      return `<div class="bpjs-pills" style="display:flex;flex-wrap:wrap;gap:8px;">
  ${[1, 2, 3, 4].map((n) => `<span style="padding:6px 14px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid ${String(p.active) === String(n) ? "#0e64df" : "#d6d6d6"};background:${String(p.active) === String(n) ? "#0e64df" : "#fff"};color:${String(p.active) === String(n) ? "#fff" : "#090a0a"};">${escHtml(p[`pill${n}`] || "")}</span>`).join("")}
</div>`;

    case "BpjsSnackbar":
      return `<div class="bpjs-snackbar bpjs-toast bpjs-toast--${escHtml(p.variant || "success")}" style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><span>${escHtml(p.message || "")}</span>${p.actionLabel ? `<strong>${escHtml(p.actionLabel)}</strong>` : ""}</div>`;

    case "BpjsBottomSheet":
      return `<section class="bpjs-bottom-sheet bpjs-card" style="border-radius:16px 16px 12px 12px;">
  <h3 class="bpjs-card__title">${escHtml(p.title || "")}</h3>
  <p class="bpjs-card__subtitle">${escHtml(p.description || "")}</p>
  <p class="bpjs-text-muted" style="margin:10px 0;">${escHtml(p.bodyText || "")}</p>
  <button type="button" class="bpjs-button" style="width:100%;background:#0e64df;">${escHtml(p.primaryCta || "Simpan")}</button>
</section>`;

    case "BpjsDescriptionList":
      return `<section class="bpjs-description-list bpjs-card">
  <h3 class="bpjs-card__title" style="margin-bottom:8px;">${escHtml(p.title || "")}</h3>
  <dl style="margin:0;">
${[1, 2, 3, 4].filter((n) => p[`row${n}Label`]).map((n) => `    <div style="display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid #f4f4f4;font-size:12px;"><dt style="color:#737373;">${escHtml(p[`row${n}Label`])}</dt><dd style="margin:0;font-weight:600;color:#090a0a;">${escHtml(p[`row${n}Value`])}</dd></div>`).join("\n")}
  </dl>
</section>`;

    case "BpjsLozenge": {
      const tone = String(p.tone || "success");
      const bold = p.appearance === "bold";
      const bgMap: Record<string, string> = bold
        ? { success: "#00803f", danger: "#be123c", inprogress: "#0e64df", warning: "#b45309", neutral: "#334155" }
        : { success: "#ecfdf5", danger: "#fff1f2", inprogress: "#eff6ff", warning: "#fffbeb", neutral: "#f1f5f9" };
      const fgMap: Record<string, string> = bold
        ? { success: "#ffffff", danger: "#ffffff", inprogress: "#ffffff", warning: "#ffffff", neutral: "#ffffff" }
        : { success: "#00803f", danger: "#9f1239", inprogress: "#0e64df", warning: "#92400e", neutral: "#334155" };
      return `<span class="bpjs-lozenge" style="display:inline-block;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:800;text-transform:uppercase;background:${bgMap[tone] || "#ecfdf5"};color:${fgMap[tone] || "#00803f"};">${escHtml(p.label || "DISETUJUI")}</span>`;
    }

    case "BpjsInlineEdit":
      return `<div class="bpjs-inline-edit bpjs-card" style="padding:14px;">
  <div style="font-size:11px;font-weight:700;color:#64748b;margin-bottom:4px;">${escHtml(p.label || "Label")}</div>
  <div style="font-size:13px;font-weight:700;color:#0f172a;">${escHtml(p.value || "")}</div>
  ${p.helperText ? `<p style="font-size:11px;color:#64748b;margin:4px 0 0;">${escHtml(p.helperText)}</p>` : ""}
</div>`;

    case "BpjsStack": {
      const isRow = p.direction === "horizontal";
      const gap = String(p.gapToken || "16px").split(" ")[0];
      return `<div class="bpjs-stack" style="display:flex;flex-direction:${isRow ? "row" : "column"};gap:${escHtml(gap)};flex-wrap:wrap;">
${[p.item1, p.item2, p.item3].filter(Boolean).map((item) => `  <div class="bpjs-card" style="flex:1;min-width:140px;padding:12px;font-weight:700;color:#003366;">${escHtml(item)}</div>`).join("\n")}
</div>`;
    }

    default:
      return `<div class="bpjs-component" data-component="${escHtml(item.type)}"><!-- Komponen ${escHtml(item.type)} --></div>`;
  }
}

// ============================================================================
// HTML -> JSX CONVERTER (Clean, valid React TSX output)
// ============================================================================

function cssPropToCamel(prop: string): string {
  return prop.trim().replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
}

function inlineStyleToJsx(styleStr: string): string {
  const entries = styleStr
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((pair) => {
      const idx = pair.indexOf(":");
      if (idx === -1) return null;
      const k = cssPropToCamel(pair.slice(0, idx));
      const v = pair.slice(idx + 1).trim().replace(/"/g, '\\"');
      return `${k}: "${v}"`;
    })
    .filter(Boolean);
  return `style={{ ${entries.join(", ")} }}`;
}

export function htmlToJsx(html: string): string {
  return html
    .replace(/<!--([\s\S]*?)-->/g, "{/*$1*/}")
    .replace(/\bclass="/g, 'className="')
    .replace(/\bfor="/g, 'htmlFor="')
    .replace(/\bchecked\b(?!=)/g, "defaultChecked")
    .replace(/\bstyle="([^"]*)"/g, (_, s: string) => inlineStyleToJsx(s))
    .replace(/<(input|hr|br|img)([^>]*?)(?<!\/)>/g, "<$1$2 />");
}

// ============================================================================
// FLUTTER (DART) GENERATOR — MOBPERSONA / MOBILE JKN DS 1.1 & BPJS WIDGETS
// ============================================================================

function escDart(val: unknown): string {
  return String(val ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/\$/g, "\\$")
    .replace(/\r?\n/g, "\\n");
}

function toFlutterClassName(title: string): string {
  const cleaned = title
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join("");
  if (!cleaned) return "MjknMobPersonaScreen";
  const prefix = /^(Mjkn|Bpjs)/i.test(cleaned) ? "" : "Mjkn";
  return `${prefix}${cleaned}Screen`;
}

function resolveFlutterMenuIcon(label: string): { icon: string; asset: string } {
  const lower = label.toLowerCase();
  if (lower.includes("antrean")) {
    return { icon: "Icons.event_available_rounded", asset: "assets/mjkn-icons/antrean-faskes.svg" };
  }
  if (lower.includes("riwayat")) {
    return { icon: "Icons.history_edu_rounded", asset: "assets/mjkn-icons/riwayat-pelayanan.svg" };
  }
  if (lower.includes("iuran") || lower.includes("rehab")) {
    return { icon: "Icons.receipt_long_rounded", asset: "assets/mjkn-icons/info-iuran.svg" };
  }
  if (lower.includes("ubah")) {
    return { icon: "Icons.manage_accounts_rounded", asset: "assets/mjkn-icons/ubah-data.svg" };
  }
  if (lower.includes("tambah")) {
    return { icon: "Icons.person_add_alt_1_rounded", asset: "assets/mjkn-icons/tambah-peserta.svg" };
  }
  if (lower.includes("peserta")) {
    return { icon: "Icons.badge_rounded", asset: "assets/mjkn-icons/info-peserta.svg" };
  }
  if (lower.includes("faskes")) {
    return { icon: "Icons.local_hospital_rounded", asset: "assets/mjkn-icons/cari-faskes.svg" };
  }
  if (lower.includes("telehealth")) {
    return { icon: "Icons.video_call_rounded", asset: "assets/mjkn-icons/telehealth.svg" };
  }
  return { icon: "Icons.apps_rounded", asset: "assets/mjkn-icons/antrean-faskes.svg" };
}

function renderPuckItemToFlutter(
  item: PuckItem,
  zones?: Record<string, PuckItem[]>
): string {
  const p = item.props || {};
  const id = String(p.id || "");

  switch (item.type) {
    case "MjknHeader": {
      const dark = p.contrastMode === "dark";
      const initials = escDart(p.avatarInitials || "SW");
      const greeting = escDart(p.greeting || "Selamat Datang");
      const userName = escDart(p.userName || "Peserta JKN");
      const points = escDart(p.points || "0");
      const searchHint = escDart(p.searchPlaceholder || "Cari layanan...");
      const bgColor = dark ? "const Color(0xFF0F2342)" : "MjknTokens.surfaceBg";
      const textColor = dark ? "Colors.white" : "MjknTokens.textPrimary";
      const subTextColor = dark ? "const Color(0xFFCBD5E1)" : "MjknTokens.textSecondary";

      return `// MjknHeader — Header Mobile JKN DS 1.1
Container(
  padding: const EdgeInsets.all(14),
  decoration: BoxDecoration(
    color: ${bgColor},
    borderRadius: BorderRadius.circular(16),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              // Aset logo resmi: assets/mjkn-icons/mobile-jkn-logo.svg
              Container(
                width: 28,
                height: 28,
                decoration: BoxDecoration(
                  color: MjknTokens.brandBlue.withValues(alpha: 0.12),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Icon(Icons.health_and_safety_rounded, color: MjknTokens.brandBlue, size: 18),
              ),
              const SizedBox(width: 8),
              Text(
                'Mobile JKN',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: ${textColor}),
              ),
            ],
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
            decoration: BoxDecoration(
              color: const Color(0xFFF4F4F4),
              borderRadius: BorderRadius.circular(999),
            ),
            child: const Text(
              'Bantuan',
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary),
            ),
          ),
        ],
      ),
      const SizedBox(height: 12),
      Row(
        children: [
          CircleAvatar(
            radius: 20,
            backgroundColor: const Color(0xFFF4F4F4),
            child: Text(
              '${initials}',
              style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary),
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('${greeting}', style: TextStyle(fontSize: 11, color: ${subTextColor})),
                Text(
                  '${userName}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: ${textColor}),
                ),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text('Poin Anda', style: TextStyle(fontSize: 11, color: ${subTextColor})),
              Text(
                '${points}',
                style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: ${textColor}),
              ),
            ],
          ),
          const SizedBox(width: 8),
          Container(
            width: 32,
            height: 32,
            padding: const EdgeInsets.all(2.5),
            decoration: const BoxDecoration(
              shape: BoxShape.circle,
              gradient: SweepGradient(
                colors: [MjknTokens.brandBlue, MjknTokens.brandGreen, MjknTokens.borderNeutral],
              ),
            ),
            child: const CircleAvatar(
              backgroundColor: Colors.white,
              child: Icon(Icons.monetization_on_rounded, size: 16, color: MjknTokens.warningOrange),
            ),
          ),
        ],
      ),
      const SizedBox(height: 12),
      TextField(
        readOnly: true,
        decoration: InputDecoration(
          hintText: '${searchHint}',
          hintStyle: const TextStyle(fontSize: 13, color: MjknTokens.textSecondary),
          suffixIcon: const Icon(Icons.search_rounded, color: MjknTokens.textSecondary, size: 20),
          filled: true,
          fillColor: Colors.white,
          contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10),
            borderSide: const BorderSide(color: MjknTokens.borderNeutral),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10),
            borderSide: const BorderSide(color: MjknTokens.borderNeutral),
          ),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknBanner": {
      const isWarning = p.bannerType === "tunggakanIuran";
      const iconBg = isWarning ? "MjknTokens.warningOrange" : "MjknTokens.brandBlue";
      const iconData = isWarning ? "Icons.warning_amber_rounded" : "Icons.info_outline_rounded";
      const msg = escDart(p.message || "Informasi layanan Mobile JKN");
      const cta = escDart(p.actionText || "Lihat detail");
      return `// MjknBanner — InfoPadCard Personalisasi
Column(
  children: [
    InkWell(
      onTap: () {},
      borderRadius: BorderRadius.circular(14),
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: const Color(0xFFADADAD)),
        ),
        child: Row(
          children: [
            CircleAvatar(
              radius: 12,
              backgroundColor: ${iconBg},
              child: const Icon(${iconData}, size: 14, color: Colors.white),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${msg}',
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 12, color: MjknTokens.textPrimary),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '${cta}',
                    style: const TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: MjknTokens.brandBlue,
                    ),
                  ),
                ],
              ),
            ),
            const Icon(Icons.chevron_right_rounded, color: MjknTokens.textPrimary),
          ],
        ),
      ),
    ),
    const SizedBox(height: 6),
    Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: List.generate(
        5,
        (i) => Container(
          width: 6,
          height: 6,
          margin: const EdgeInsets.symmetric(horizontal: 3),
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: i == 0 ? MjknTokens.brandBlue : MjknTokens.borderNeutral,
          ),
        ),
      ),
    ),
  ],
)`;
    }

    case "MjknMenuGrid": {
      const title = escDart(p.sectionTitle || "Menu Pilihan Anda");
      const items = [p.item1, p.item2, p.item3, p.item4, p.item5, p.item6]
        .filter(Boolean)
        .map((label) => String(label));
      const tilesCode = items
        .map((label) => {
          const { icon, asset } = resolveFlutterMenuIcon(label);
          const isNew = /iuran|tambah/i.test(label);
          return `_MjknMenuTile(
          label: '${escDart(label)}',
          icon: ${icon}, // SVG resmi: ${asset}
          isNew: ${isNew ? "true" : "false"},
          onTap: () {},
        )`;
        })
        .join(",\n        ");

      const showActivity = p.showActivity !== false;
      const calories = escDart(p.calories || "240 kkal");
      const steps = escDart(p.steps || "3.240");
      const heartRate = escDart(String(p.heartRate || "76").replace(/\s*bpm$/i, ""));

      const activitySnippet = showActivity
        ? `,
          const Divider(height: 24, color: MjknTokens.borderNeutral),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: const [
              Text('Aktivitas Anda', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary)),
              Icon(Icons.chevron_right_rounded, size: 18, color: MjknTokens.textPrimary),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: const [
              Expanded(child: _MjknHealthMetric(label: 'Kalori', value: '${calories}')),
              Expanded(child: _MjknHealthMetric(label: 'Langkah', value: '${steps}')),
              Expanded(child: _MjknHealthMetric(label: 'Detak Jantung', value: '${heartRate} bpm')),
            ],
          )`
        : "";

      return `// MjknMenuGrid — Menu Pilihan Anda (3×2) + Aktivitas Anda
Container(
  padding: const EdgeInsets.all(2),
  decoration: BoxDecoration(
    borderRadius: BorderRadius.circular(16),
    gradient: const LinearGradient(
      colors: [Color(0xFF367EE4), Color(0xFF2BC161)],
    ),
  ),
  child: Column(
    children: [
      Padding(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              '${title}',
              style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white),
            ),
            ${
              p.showCustomizeBtn !== false
                ? `InkWell(
              onTap: () {},
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.tune_rounded, size: 13, color: MjknTokens.brandBlue),
                    SizedBox(width: 4),
                    Text('Atur', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: MjknTokens.brandBlue)),
                  ],
                ),
              ),
            )`
                : "const SizedBox.shrink()"
            },
          ],
        ),
      ),
      Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(14),
        ),
        child: Column(
          children: [
            GridView.count(
              crossAxisCount: 3,
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              mainAxisSpacing: 12,
              crossAxisSpacing: 8,
              childAspectRatio: 0.92,
              children: [
        ${tilesCode}
              ],
            )${activitySnippet}
          ],
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknMediaSection": {
      const title = escDart(p.sectionTitle || "Media dan Informasi");
      const action = escDart(p.actionLink || "Pilih Skenario");
      const badge1 = escDart(p.badge1 || "Edukasi JKN");
      const title1 = escDart(p.title1 || "Cek Skrining Riwayat Kesehatan Tahunan");
      const badge2 = escDart(p.badge2 || "Program REHAB");
      const title2 = escDart(p.title2 || "Cicilan Tunggakan Iuran Lebih Ringan");
      return `// MjknMediaSection — Media dan Informasi (2 Kolom)
Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text('${title}', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary)),
        Text('${action}', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: MjknTokens.brandBlue)),
      ],
    ),
    const SizedBox(height: 8),
    Row(
      children: [
        Expanded(
          child: _MjknMediaCard(
            badge: '${badge1}',
            badgeBg: const Color(0xFFEAF7EF),
            badgeColor: MjknTokens.brandGreen,
            title: '${title1}',
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: _MjknMediaCard(
            badge: '${badge2}',
            badgeBg: const Color(0xFFF3F8FF),
            badgeColor: MjknTokens.brandBlue,
            title: '${title2}',
          ),
        ),
      ],
    ),
  ],
)`;
    }

    case "MjknHealthCard": {
      const title = escDart(p.title || "Aktivitas Anda");
      const calories = escDart(p.calories || "310 kkal");
      const steps = escDart(p.steps || "6.420");
      const heartRate = escDart(p.heartRate || "76 bpm");
      return `// MjknHealthCard — Ringkasan Aktivitas Kesehatan
Container(
  padding: const EdgeInsets.all(14),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(14),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    children: [
      Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text('${title}', style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary)),
          const Icon(Icons.chevron_right_rounded, size: 18, color: MjknTokens.textPrimary),
        ],
      ),
      const SizedBox(height: 10),
      Row(
        children: const [
          Expanded(child: _MjknHealthMetric(label: 'Kalori', value: '${calories}')),
          Expanded(child: _MjknHealthMetric(label: 'Langkah', value: '${steps}')),
          Expanded(child: _MjknHealthMetric(label: 'Detak Jantung', value: '${heartRate}')),
        ],
      ),
    ],
  ),
)`;
    }

    case "MjknTicketCard": {
      const queueNumber = escDart(p.queueNumber || "A-14");
      const poliName = escDart(p.poliName || "Poli Jantung");
      const faskesName = escDart(p.faskesName || "RSUP Dr. Cipto Mangunkusumo");
      const bookingCode = escDart(p.bookingCode || "MJKN-88291A");
      const remainingQueue = escDart(p.remainingQueue || "3");
      const waitEstimate = escDart(p.waitEstimate || "~15 Menit");
      return `// MjknTicketCard — Tiket Antrean Faskes
Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(16),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    children: [
      const Text('Nomor Antrean Fasilitas Kesehatan', style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
      const SizedBox(height: 4),
      Text(
        '${queueNumber}',
        style: const TextStyle(fontSize: 36, fontWeight: FontWeight.w700, color: MjknTokens.brandBlue),
      ),
      Text(
        '${poliName} • ${faskesName}',
        textAlign: TextAlign.center,
        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary),
      ),
      const Divider(height: 20, color: MjknTokens.borderNeutral),
      Row(
        children: [
          Expanded(child: _MjknTicketMeta(label: 'Kode Booking', value: '${bookingCode}')),
          Expanded(child: _MjknTicketMeta(label: 'Antrean tersisa', value: '${remainingQueue}')),
        ],
      ),
      const SizedBox(height: 10),
      Container(
        width: double.infinity,
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(color: const Color(0xFFF4F4F4), borderRadius: BorderRadius.circular(10)),
        child: const _MjknTicketMeta(label: 'Estimasi waktu tunggu', value: '${waitEstimate}'),
      ),
      const SizedBox(height: 12),
      SizedBox(
        width: double.infinity,
        height: 48, // WCAG Mobile touch target >= 48dp
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(
            backgroundColor: MjknTokens.brandBlue,
            foregroundColor: Colors.white,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
          child: const Text('Check-in sekarang', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknInvoiceCard": {
      const overdue = p.status !== "lunas";
      const memberName = escDart(p.memberName || "Peserta JKN");
      const amount = overdue ? escDart(p.amount || "Rp 210.000") : "Rp 0";
      const ctaLabel = escDart(p.ctaLabel || "Detail");
      return `// MjknInvoiceCard — Kartu Status Iuran Peserta
Container(
  padding: const EdgeInsets.all(14),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(16),
    border: Border.all(color: ${overdue ? "const Color(0xFFFECDD3)" : "MjknTokens.borderNeutral"}),
  ),
  child: Column(
    children: [
      Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Expanded(
            child: Text(
              '${memberName}',
              style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary),
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
            decoration: BoxDecoration(
              color: ${overdue ? "const Color(0xFFFDEDED)" : "const Color(0xFFEAF7EF)"},
              borderRadius: BorderRadius.circular(999),
            ),
            child: Text(
              '${overdue ? "Menunggak" : "Lunas"}',
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w600,
                color: ${overdue ? "MjknTokens.dangerRed" : "MjknTokens.brandGreen"},
              ),
            ),
          ),
        ],
      ),
      const SizedBox(height: 12),
      Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('Total tagihan', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
              Text(
                '${amount}',
                style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary),
              ),
            ],
          ),
          TextButton(
            onPressed: () {},
            child: const Text(
              '${ctaLabel} ›',
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: MjknTokens.brandBlue),
            ),
          ),
        ],
      ),
    ],
  ),
)`;
    }

    case "MjknWelcomeSplash": {
      const personaName = escDart(p.personaName || "Pak Slamet");
      const brandTitle = escDart(p.brandTitle || "BPJS Kesehatan");
      const tagline = escDart(p.tagline || "Dengan Gotong Royong, Semua Tertolong");
      const durationMs = Math.round(Math.max(1.5, Math.min(10, Number(p.durationSec) || 4)) * 1000);
      return `MjknWelcomeSplashCard(
  personaName: '${personaName}',
  brandTitle: '${brandTitle}',
  tagline: '${tagline}',
  durationMs: ${durationMs},
  onComplete: () {},
)`;
    }

    case "MjknPermissionCard": {
      const title = escDart(p.title || "Izin Akses");
      const subtitle = escDart(
        p.subtitle ||
          "Untuk memastikan pengalaman penggunaan yang optimal, izinkan beberapa akses berikut:"
      );
      const ctaLabel = escDart(p.ctaLabel || "Selanjutnya");
      const perms = [
        { name: "Kamera", icon: "Icons.camera_alt_outlined", allowed: Boolean(p.cameraAllowed) },
        { name: "Lokasi", icon: "Icons.location_on_outlined", allowed: Boolean(p.locationAllowed) },
        { name: "Notifikasi", icon: "Icons.notifications_none_rounded", allowed: Boolean(p.notifAllowed) },
        { name: "Media Penyimpanan", icon: "Icons.folder_open_outlined", allowed: Boolean(p.storageAllowed) },
      ];
      const permWidgets = perms
        .map(
          (item) => `        ListTile(
          dense: true,
          leading: CircleAvatar(
            backgroundColor: MjknTokens.surfaceBg,
            child: Icon(${item.icon}, size: 18, color: MjknTokens.brandBlue),
          ),
          title: const Text('${item.name}', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary)),
          subtitle: Text(
            '${item.allowed ? "Diizinkan" : "Tidak diizinkan"}',
            style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: ${item.allowed ? "MjknTokens.brandGreen" : "MjknTokens.textSecondary"}),
          ),
          trailing: OutlinedButton(
            onPressed: () {},
            style: OutlinedButton.styleFrom(minimumSize: const Size(56, 32), padding: const EdgeInsets.symmetric(horizontal: 10)),
            child: const Text('Ubah', style: TextStyle(fontSize: 11)),
          ),
        ),`
        )
        .join("\n");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(18),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('${title}', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: MjknTokens.textPrimary)),
      const SizedBox(height: 4),
      const Text('${subtitle}', style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
      const SizedBox(height: 12),
      Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: MjknTokens.borderNeutral),
        ),
        child: Column(
          children: [
${permWidgets}
          ],
        ),
      ),
      const SizedBox(height: 12),
      Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: MjknTokens.surfaceBg,
          borderRadius: BorderRadius.circular(12),
        ),
        child: const Text(
          'Lainnya · Perlindungan Privasi: Izin dapat diubah kapan saja melalui pengaturan perangkat Anda.',
          style: TextStyle(fontSize: 11, color: MjknTokens.navyBpjs),
        ),
      ),
      const SizedBox(height: 14),
      SizedBox(
        width: double.infinity,
        height: 48,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(
            backgroundColor: MjknTokens.brandBlue,
            foregroundColor: Colors.white,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          ),
          child: const Text('${ctaLabel}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknOnboardingSlide": {
      const step = Number(p.stepIndex) || 1;
      const title = escDart(p.title || "Atur Tampilan Sesuai Kenyamanan Anda");
      const body = escDart(
        p.body ||
          "Sesuaikan ukuran tulisan dan tampilan menu utama agar layanan JKN lebih mudah dibaca setiap hari."
      );
      const scaleLabel = escDart(p.fontScaleLabel || "Normal (100%)");
      const ctaLabel = escDart(p.ctaLabel || "Lanjutkan");
      return `Container(
  padding: const EdgeInsets.all(18),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(20),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    children: [
      Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(color: MjknTokens.surfaceBg, borderRadius: BorderRadius.circular(99)),
            child: const Text('Langkah ${step}/4', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: MjknTokens.brandBlue)),
          ),
          TextButton(onPressed: () {}, child: const Text('Lewati')),
        ],
      ),
      const SizedBox(height: 10),
      Container(
        height: 124,
        width: double.infinity,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(16),
          gradient: const LinearGradient(colors: [MjknTokens.brandBlue, MjknTokens.brandGreen]),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: const [
            Text('Aa', style: TextStyle(fontSize: 30, fontWeight: FontWeight.w900, color: Colors.white)),
            SizedBox(height: 4),
            Text('Skala Tulisan: ${scaleLabel}', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Colors.white)),
          ],
        ),
      ),
      const SizedBox(height: 14),
      const Text('${title}', textAlign: TextAlign.center, style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800, color: MjknTokens.textPrimary)),
      const SizedBox(height: 6),
      const Text('${body}', textAlign: TextAlign.center, style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
      const SizedBox(height: 14),
      Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: List.generate(4, (i) => Container(
          margin: const EdgeInsets.symmetric(horizontal: 3),
          height: 8,
          width: i + 1 == ${step} ? 22 : 8,
          decoration: BoxDecoration(
            color: i + 1 == ${step} ? MjknTokens.brandBlue : MjknTokens.borderNeutral,
            borderRadius: BorderRadius.circular(99),
          ),
        )),
      ),
      const SizedBox(height: 14),
      SizedBox(
        width: double.infinity,
        height: 48,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${ctaLabel}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknAuthWelcome": {
      const title = escDart(p.title || "Selamat Datang Kembali");
      const subtitle = escDart(
        p.subtitle ||
          "Masuk ke akun Mobile JKN untuk mengakses kartu digital, antrean faskes, dan layanan kesehatan Anda."
      );
      const primaryLabel = escDart(p.primaryLabel || "Masuk dengan akun");
      const biometricLabel = escDart(p.biometricLabel || "Masuk dengan biometrik");
      const registerPrompt = escDart(p.registerPrompt || "Belum punya akun?");
      const registerLabel = escDart(p.registerLabel || "Daftar sekarang");
      return `Container(
  padding: const EdgeInsets.all(20),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(20),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    children: [
      Container(
        width: 58,
        height: 58,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(16),
          gradient: const LinearGradient(colors: [MjknTokens.brandBlue, MjknTokens.brandGreen]),
        ),
        child: const Text('JKN', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: Colors.white)),
      ),
      const SizedBox(height: 14),
      const Text('${title}', textAlign: TextAlign.center, style: TextStyle(fontSize: 19, fontWeight: FontWeight.w800, color: MjknTokens.textPrimary)),
      const SizedBox(height: 6),
      const Text('${subtitle}', textAlign: TextAlign.center, style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
      const SizedBox(height: 16),
      SizedBox(
        width: double.infinity,
        height: 48,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${primaryLabel}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
      const SizedBox(height: 10),
      const Text('atau', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
      const SizedBox(height: 10),
      SizedBox(
        width: double.infinity,
        height: 48,
        child: OutlinedButton.icon(
          onPressed: () {},
          icon: const Icon(Icons.fingerprint_rounded, color: MjknTokens.brandBlue),
          label: const Text('${biometricLabel}', style: TextStyle(fontWeight: FontWeight.w700, color: MjknTokens.brandBlue)),
        ),
      ),
      const SizedBox(height: 12),
      Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text('${registerPrompt} ', style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
          GestureDetector(
            onTap: () {},
            child: const Text('${registerLabel}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: MjknTokens.brandBlue)),
          ),
        ],
      ),
    ],
  ),
)`;
    }

    case "MjknMenuCustomizer": {
      const title = escDart(p.title || "Atur Menu Pilihanmu");
      const helperText = escDart(
        p.helperText || "Pilih hingga 6 layanan favorit untuk tampil di Beranda Mobile JKN Anda."
      );
      const saveLabel = escDart(p.saveLabel || "Simpan");
      const slots = [
        escDart(p.slot1 || "Info Program JKN"),
        escDart(p.slot2 || "Info Lokasi Faskes"),
        escDart(p.slot3 || "Pendaftaran Pelayanan"),
        escDart(p.slot4 || "Telehealth"),
        escDart(p.slot5 || "Skrining Kesehatan"),
        escDart(p.slot6 || "Info Riwayat Pelayanan"),
      ];
      const slotChips = slots
        .map(
          (s) => `          Chip(
            label: const Text('${s}', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600)),
            deleteIcon: const Icon(Icons.remove_circle, size: 16, color: MjknTokens.dangerRed),
            onDeleted: () {},
          ),`
        )
        .join("\n");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: const BorderRadius.vertical(top: Radius.circular(20), bottom: Radius.circular(14)),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Center(
        child: Container(
          width: 40,
          height: 4,
          decoration: BoxDecoration(color: MjknTokens.borderNeutral, borderRadius: BorderRadius.circular(99)),
        ),
      ),
      const SizedBox(height: 12),
      const Text('${title}', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: MjknTokens.textPrimary)),
      const SizedBox(height: 4),
      const Text('${helperText}', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
      const SizedBox(height: 12),
      Wrap(
        spacing: 6,
        runSpacing: 6,
        children: [
${slotChips}
        ],
      ),
      const SizedBox(height: 12),
      TextField(
        decoration: InputDecoration(
          hintText: 'Cari layanan Mobile JKN...',
          prefixIcon: const Icon(Icons.search_rounded, size: 18),
          isDense: true,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
        ),
      ),
      const SizedBox(height: 12),
      SizedBox(
        width: double.infinity,
        height: 48,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${saveLabel}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknNewsFeed": {
      const sectionTitle = escDart(p.sectionTitle || "Terbaru di Berita dan Artikel");
      const seeAllLabel = escDart(p.seeAllLabel || "Lihat semua");
      const backToTopLabel = escDart(p.backToTopLabel || "Kembali ke atas");
      const items = [
        { title: escDart(p.news1Title || "Optimalisasi Layanan Digital JKN untuk Akses Kesehatan Merata"), meta: escDart(p.news1Meta || "Nasional · 14 May 2026") },
        { title: escDart(p.news2Title || "Tips Menjaga Kesehatan Jantung di Usia Produktif dan Lansia"), meta: escDart(p.news2Meta || "Artikel Kesehatan · 14 May 2026") },
        { title: escDart(p.news3Title || "Antrean Online Faskes Kini Lebih Cepat via Mobile JKN"), meta: escDart(p.news3Meta || "Layanan · 14 May 2026") },
        { title: escDart(p.news4Title || "Pentingnya Skrining Riwayat Kesehatan Rutin Setahun Sekali"), meta: escDart(p.news4Meta || "Preventif · 14 May 2026") },
      ];
      const newsWidgets = items
        .map(
          (n) => `      Card(
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: MjknTokens.borderNeutral),
        ),
        child: const ListTile(
          leading: CircleAvatar(
            backgroundColor: MjknTokens.surfaceBg,
            child: Icon(Icons.article_outlined, color: MjknTokens.brandBlue),
          ),
          title: Text('${n.title}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
          subtitle: Text('${n.meta}', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
        ),
      ),`
        )
        .join("\n");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: MjknTokens.surfaceBg,
    borderRadius: BorderRadius.circular(18),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    children: [
      Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          const Expanded(
            child: Text('${sectionTitle}', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: MjknTokens.textPrimary)),
          ),
          TextButton(onPressed: () {}, child: const Text('${seeAllLabel}')),
        ],
      ),
${newsWidgets}
      const SizedBox(height: 8),
      OutlinedButton.icon(
        onPressed: () {},
        icon: const Icon(Icons.arrow_upward_rounded, size: 16),
        label: const Text('${backToTopLabel}'),
      ),
    ],
  ),
)`;
    }

    case "MjknCaptchaField": {
      const label = escDart(p.label || "Captcha");
      const code = escDart(p.captchaCode || "5C2QJ");
      const ph = escDart(p.placeholder || "Masukkan kode verifikasi");
      return `Container(
  padding: const EdgeInsets.all(14),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(14),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('${label}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary)),
      const SizedBox(height: 8),
      Row(
        children: [
          Expanded(
            child: Container(
              height: 44,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: MjknTokens.surfaceBg,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: MjknTokens.brandBlue.withValues(alpha: 0.3)),
              ),
              child: const Text(
                '${code}',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.w900, letterSpacing: 6, fontStyle: FontStyle.italic, color: MjknTokens.navyBpjs),
              ),
            ),
          ),
          const SizedBox(width: 8),
          IconButton.outlined(onPressed: () {}, icon: const Icon(Icons.refresh_rounded, color: MjknTokens.brandBlue)),
        ],
      ),
      const SizedBox(height: 8),
      TextField(
        decoration: InputDecoration(
          hintText: '${ph}',
          isDense: true,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknSecurityWatermark": {
      const name = escDart(p.memberName || "Budiarto Ramdhani");
      const cardNo = escDart(p.cardNumber || "0001234567890");
      const ts = escDart(p.timestamp || "25-05-2026 21:42:41");
      const isPaid = p.status !== "belum-bayar";
      const saldo = escDart(p.saldoText || "Rp 0");
      const bill = escDart(p.billText || "Lunas");
      return `ClipRRect(
  borderRadius: BorderRadius.circular(16),
  child: Stack(
    children: [
      Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: MjknTokens.borderNeutral),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Chip(
              label: const Text('${isPaid ? "Sudah bayar" : "Belum bayar"}', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700)),
              backgroundColor: ${isPaid ? "const Color(0xFFE6F7EC)" : "const Color(0xFFFEE2E2)"},
            ),
            const Text('${name}', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary)),
            const Text('${cardNo}', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
            const Divider(height: 18),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: const [
                Text('Sisa saldo: ${saldo}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
                Text('Tagihan: ${bill}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
              ],
            ),
          ],
        ),
      ),
      Positioned.fill(
        child: IgnorePointer(
          child: Transform.rotate(
            angle: -0.2,
            child: Opacity(
              opacity: 0.08,
              child: Center(
                child: const Text('${cardNo} ${ts}', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700)),
              ),
            ),
          ),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknDateChoiceTile": {
      const label = escDart(p.label || "Jadwal Kunjungan");
      const sel = String(p.selected || "1");
      const o1t = escDart(p.opt1Label || "Hari ini");
      const o1d = escDart(p.opt1Date || "20 Jun 2026");
      const o2t = escDart(p.opt2Label || "Besok");
      const o2d = escDart(p.opt2Date || "21 Jun 2026");
      return `Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    const Text('${label}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary)),
    const SizedBox(height: 8),
    Row(
      children: [
        Expanded(
          child: Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: ${sel === "1" ? "MjknTokens.surfaceBg" : "Colors.white"},
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: ${sel === "1" ? "MjknTokens.brandBlue" : "MjknTokens.borderNeutral"}),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('${o1t}', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
                Text('${o1d}', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
              ],
            ),
          ),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: ${sel === "2" ? "MjknTokens.surfaceBg" : "Colors.white"},
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: ${sel === "2" ? "MjknTokens.brandBlue" : "MjknTokens.borderNeutral"}),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('${o2t}', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
                Text('${o2d}', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
              ],
            ),
          ),
        ),
      ],
    ),
  ],
)`;
    }

    case "MjknSymptomChips": {
      const label = escDart(p.label || "Keluhan");
      const chips = [p.chip1, p.chip2, p.chip3, p.chip4, p.chip5, p.chip6].filter(Boolean).map((c) => escDart(c));
      const picked = new Set(String(p.selectedCsv || "Demam,Batuk").split(",").map((s) => s.trim().toLowerCase()));
      const chipWidgets = chips
        .map(
          (c) => `      FilterChip(
        label: const Text('${c}'),
        selected: ${picked.has(c.toLowerCase()) ? "true" : "false"},
        onSelected: (_) {},
      ),`
        )
        .join("\n");
      return `Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    const Text('${label} (Opsional)', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
    const SizedBox(height: 8),
    Wrap(
      spacing: 8,
      runSpacing: 6,
      children: [
${chipWidgets}
      ],
    ),
  ],
)`;
    }

    case "MjknLoginForm": {
      const title = escDart(p.title || "Masuk Akun");
      const subtitle = escDart(p.subtitle || "Silakan masuk untuk mengakses layanan JKN Anda.");
      const captcha = escDart(p.captchaCode || "5C2QJ");
      const submitLabel = escDart(p.submitLabel || "Masuk");
      return `Container(
  padding: const EdgeInsets.all(18),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(18),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('${title}', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: MjknTokens.textPrimary)),
      const SizedBox(height: 4),
      const Text('${subtitle}', style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
      const SizedBox(height: 14),
      const TextField(decoration: InputDecoration(labelText: 'NIK / No. JKN', border: OutlineInputBorder())),
      const SizedBox(height: 10),
      const TextField(obscureText: true, decoration: InputDecoration(labelText: 'Password', border: OutlineInputBorder())),
      const SizedBox(height: 10),
      Container(
        height: 42,
        alignment: Alignment.center,
        decoration: BoxDecoration(color: MjknTokens.surfaceBg, borderRadius: BorderRadius.circular(10)),
        child: const Text('Captcha: ${captcha}', style: TextStyle(fontWeight: FontWeight.w800, letterSpacing: 3)),
      ),
      const SizedBox(height: 14),
      SizedBox(
        width: double.infinity,
        height: 48,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${submitLabel}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknReferralCard": {
      const pageTitle = escDart(p.pageTitle || "Rujukan Fasilitas Kesehatan");
      const patient = escDart(p.patientName || "Budiarto Ramdhani");
      const refNo = escDart(p.referralNo || "090101000825P000001.SRKDXXdPN...");
      const hospital = escDart(p.hospitalName || "RSUD Kemayoran");
      const specialty = escDart(p.specialtyName || "Penyakit Dalam");
      const cta = escDart(p.ctaLabel || "Buat antrean");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(18),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('${pageTitle}', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary)),
      const SizedBox(height: 8),
      const Text('Peserta: ${patient}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
      const SizedBox(height: 4),
      const Text('No. Rujukan: ${refNo}', style: TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
      const Divider(height: 18),
      const Text('${hospital} · ${specialty}', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
      const SizedBox(height: 12),
      SizedBox(
        width: double.infinity,
        height: 44,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${cta}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknQueueBookingForm": {
      const title = escDart(p.pageTitle || "Buat Antrean");
      const badge = escDart(p.stepBadge || "1 dari 2");
      const fk1 = escDart(p.faskes1Name || "Klinik Meruya Medika");
      const poli = escDart(p.poliLabel || "Poli Umum");
      const doctor = escDart(p.doctorLabel || "dr. Ratna Dewi");
      const cta = escDart(p.ctaLabel || "Selanjutnya");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(18),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: const [
          Text('${title}', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
          Chip(label: Text('${badge}', style: TextStyle(fontSize: 11, color: MjknTokens.brandBlue))),
        ],
      ),
      const SizedBox(height: 8),
      const ListTile(
        dense: true,
        contentPadding: EdgeInsets.zero,
        title: Text('${fk1}', style: TextStyle(fontWeight: FontWeight.w700)),
        subtitle: Text('${poli} · ${doctor}'),
      ),
      const SizedBox(height: 12),
      SizedBox(
        width: double.infinity,
        height: 48,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${cta}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknMultiQueueSheet": {
      const title = escDart(p.title || "Anda memiliki 2 antrean terdaftar");
      const subtitle = escDart(p.subtitle || "Pilih antrean yang ingin dilihat.");
      const n1 = escDart(p.item1Name || "Budiarto Ramdhani (Anda)");
      const m1 = escDart(p.item1Meta || "RS Fatmawati · Rujukan FKRTL");
      const n2 = escDart(p.item2Name || "Karlina Maheira");
      const m2 = escDart(p.item2Meta || "Klinik Medika · FKTP");
      const cta = escDart(p.primaryLabel || "Lihat tiket antrean");
      const cancel = escDart(p.cancelLabel || "Batal");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: const BorderRadius.vertical(top: Radius.circular(20), bottom: Radius.circular(14)),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('${title}', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
      const SizedBox(height: 4),
      const Text('${subtitle}', style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
      const SizedBox(height: 10),
      RadioListTile<int>(value: 1, groupValue: 1, onChanged: (_) {}, title: const Text('${n1}'), subtitle: const Text('${m1}')),
      RadioListTile<int>(value: 2, groupValue: 1, onChanged: (_) {}, title: const Text('${n2}'), subtitle: const Text('${m2}')),
      const SizedBox(height: 10),
      SizedBox(
        width: double.infinity,
        height: 46,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${cta}'),
        ),
      ),
      const SizedBox(height: 8),
      SizedBox(
        width: double.infinity,
        height: 42,
        child: OutlinedButton(onPressed: () {}, child: const Text('${cancel}')),
      ),
    ],
  ),
)`;
    }

    case "MjknVisitReminderSheet": {
      const title = escDart(p.title || "Pengingat Jadwal Kunjungan");
      const desc = escDart(p.description || "Anda memiliki jadwal pemeriksaan yang sudah terdaftar.");
      const patient = escDart(p.patientName || "Budiarto Ramdhani");
      const faskes = escDart(p.faskesName || "Klinik Medika Meruya");
      const dt = escDart(p.scheduleDateTime || "05 Nov 2026 10:00 WIB");
      const cta = escDart(p.ctaLabel || "Cek tiket antrean");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: const BorderRadius.vertical(top: Radius.circular(20), bottom: Radius.circular(14)),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('${title}', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
      const SizedBox(height: 4),
      const Text('${desc}', style: TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),
      const SizedBox(height: 12),
      const Text('Nama: ${patient}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
      const Text('Faskes: ${faskes}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
      const Text('Jadwal: ${dt}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: MjknTokens.brandBlue)),
      const SizedBox(height: 14),
      SizedBox(
        width: double.infinity,
        height: 46,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: MjknTokens.brandBlue, foregroundColor: Colors.white),
          child: const Text('${cta}', style: TextStyle(fontWeight: FontWeight.w700)),
        ),
      ),
    ],
  ),
)`;
    }

    case "MjknFamilyBillingCard": {
      const pageTitle = escDart(p.pageTitle || "Info Iuran");
      const total = escDart(p.totalAmount || "Rp 300.000");
      const period = escDart(p.period || "Juni 2026");
      const m1 = escDart(p.member1Name || "Budiarto Ramdhani");
      const m2 = escDart(p.member2Name || "Agustian Radian");
      const m2Bill = escDart(p.member2Bill || "Rp 300.000");
      const m3 = escDart(p.member3Name || "Karlina Maheira");
      return `Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: MjknTokens.surfaceBg,
    borderRadius: BorderRadius.circular(18),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: const [
      Text('${pageTitle} · ${period}', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
      SizedBox(height: 6),
      Text('Total tagihan: ${total}', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
      Divider(height: 20),
      ListTile(dense: true, title: Text('${m1}'), trailing: Text('Lunas', style: TextStyle(color: MjknTokens.brandGreen, fontWeight: FontWeight.w700))),
      ListTile(dense: true, title: Text('${m2}'), trailing: Text('${m2Bill}', style: TextStyle(color: MjknTokens.dangerRed, fontWeight: FontWeight.w700))),
      ListTile(dense: true, title: Text('${m3}'), trailing: Text('Lunas', style: TextStyle(color: MjknTokens.brandGreen, fontWeight: FontWeight.w700))),
    ],
  ),
)`;
    }

    case "MjknBottomNav":
      // Dirender otomatis sebagai Scaffold.bottomNavigationBar + FloatingActionButton
      return "";

    case "SectionHeading": {
      const title = escDart(p.title || "Judul Bagian");
      const subtitle = escDart(p.subtitle || "");
      return `Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    Text('${title}', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: MjknTokens.navyBpjs)),${
        subtitle
          ? `\n    const SizedBox(height: 4),\n    Text('${subtitle}', style: const TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),`
          : ""
      }
  ],
)`;
    }

    case "StatCard": {
      const label = escDart(p.label || "Statistik");
      const value = escDart(p.value || "0");
      const trend = escDart(p.trend || "");
      return `Container(
  padding: const EdgeInsets.all(14),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(14),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text('${label}', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: MjknTokens.textSecondary)),
      const SizedBox(height: 6),
      Text('${value}', style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: MjknTokens.navyBpjs)),${
        trend
          ? `\n      const SizedBox(height: 6),\n      Text('${trend}', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: MjknTokens.brandGreen)),`
          : ""
      }
    ],
  ),
)`;
    }

    case "Alert": {
      const title = escDart(p.title || "Informasi");
      const msg = escDart(p.message || "");
      const isErr = p.variant === "danger" || p.variant === "error";
      const isWarn = p.variant === "warning";
      const bg = isErr ? "const Color(0xFFFFF1F2)" : isWarn ? "const Color(0xFFFFFBEB)" : "const Color(0xFFEFF6FF)";
      const fg = isErr ? "MjknTokens.dangerRed" : isWarn ? "const Color(0xFF92400E)" : "MjknTokens.navyBpjs";
      return `Container(
  padding: const EdgeInsets.all(12),
  decoration: BoxDecoration(color: ${bg}, borderRadius: BorderRadius.circular(12)),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text('${title}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: ${fg})),
      const SizedBox(height: 2),
      Text('${msg}', style: TextStyle(fontSize: 12, color: ${fg})),
    ],
  ),
)`;
    }

    case "Button": {
      const label = escDart(p.label || "Aksi");
      const isOutline = p.variant === "outline";
      const bg = p.variant === "danger" ? "MjknTokens.dangerRed" : p.variant === "secondary" ? "MjknTokens.navyBpjs" : "MjknTokens.brandGreen";
      return isOutline
        ? `SizedBox(
  width: double.infinity,
  height: 48,
  child: OutlinedButton(
    onPressed: () {},
    child: const Text('${label}'),
  ),
)`
        : `SizedBox(
  width: double.infinity,
  height: 48,
  child: ElevatedButton(
    onPressed: () {},
    style: ElevatedButton.styleFrom(backgroundColor: ${bg}, foregroundColor: Colors.white),
    child: const Text('${label}'),
  ),
)`;
    }

    case "TextField": {
      const label = escDart(p.label || "Input");
      const placeholder = escDart(p.placeholder || "");
      return `TextField(
  decoration: InputDecoration(
    labelText: '${label}',
    hintText: '${placeholder}',
    filled: true,
    fillColor: Colors.white,
    border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
  ),
)`;
    }

    case "Card": {
      const title = escDart(p.title || "Kartu BPJS");
      const subtitle = escDart(p.subtitle || "");
      return `Container(
  padding: const EdgeInsets.all(14),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(14),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text('${title}', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: MjknTokens.navyBpjs)),${
        subtitle
          ? `\n      const SizedBox(height: 4),\n      Text('${subtitle}', style: const TextStyle(fontSize: 12, color: MjknTokens.textSecondary)),`
          : ""
      }
    ],
  ),
)`;
    }

    case "Divider":
      return `const Divider(height: 20, color: MjknTokens.borderNeutral)`;

    case "Container":
    case "Grid2Col": {
      const zoneItems: PuckItem[] = [];
      if (zones && id) {
        for (const [k, v] of Object.entries(zones)) {
          if (k.startsWith(`${id}:`) && Array.isArray(v)) {
            zoneItems.push(...v);
          }
        }
      }
      if (zoneItems.length === 0) return "";
      const rendered = zoneItems
        .map((child) => renderPuckItemToFlutter(child, zones))
        .filter(Boolean);
      return rendered.join(",\nconst SizedBox(height: 12),\n");
    }

    default:
      return `Container(
  padding: const EdgeInsets.all(12),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(12),
    border: Border.all(color: MjknTokens.borderNeutral),
  ),
  child: const Text('Komponen BPJS: ${escDart(item.type)}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
)`;
  }
}

function generateFlutterWelcomeSplashScreen(
  item: PuckItem,
  pageTitle: string
): string {
  const p = item.props || {};
  const className = toFlutterClassName(pageTitle || "MjknWelcomeSplash");
  const personaName = escDart(p.personaName || "Pak Slamet");
  const brandTitle = escDart(p.brandTitle || "BPJS Kesehatan");
  const tagline = escDart(p.tagline || "Dengan Gotong Royong, Semua Tertolong");
  const durationSec = Math.max(1.5, Math.min(10, Number(p.durationSec) || 4));
  const durationMs = Math.round(durationSec * 1000);
  const mode = String(p.contrastMode || "light");
  const isDark = mode === "dark";
  const isAaa = mode === "high-contrast";
  const large = Boolean(p.largeFont);

  const bgColors = isDark
    ? "[Color(0xFF09172E), Color(0xFF0F2342), Color(0xFF0A2E2B)]"
    : isAaa
    ? "[Colors.white, Color(0xFFEDF5FF), Color(0xFFECFDF5)]"
    : "[Color(0xFFF2F9FF), Colors.white, Color(0xFFEEFBF3)]";
  const titleColor = isDark
    ? "Colors.white"
    : isAaa
    ? "Color(0xFF001E42)"
    : "Color(0xFF003366)";
  const subColor = isDark
    ? "Color(0xFFCBD5E1)"
    : isAaa
    ? "Color(0xFF0F172A)"
    : "Color(0xFF475569)";
  const greetingBg = isDark
    ? "Color(0x1AFFFFFF)"
    : isAaa
    ? "Color(0xFF003366)"
    : "Color(0x140E64DF)";
  const greetingFg = isDark
    ? "Color(0xFFF8FAFC)"
    : isAaa
    ? "Colors.white"
    : "Color(0xFF0E64DF)";

  return `// ============================================================================
// Flutter (Dart) — Welcome Motion "Gotong Royong Bloom" (Konsep A)
// Generated by BPJS Visual Studio (MobPersona MJKN DS 1.1)
// Sumber Logo : assets/icons/icon.svg (BPJS Kesehatan)
// Durasi      : ${durationSec} detik (${durationMs} ms) • Mode: ${escDart(mode)}
// Aksesibilitas: WCAG 2.1 AA/AAA + MediaQuery.disableAnimationsOf(context)
// ============================================================================

import 'dart:math' as math;
import 'package:flutter/material.dart';

class ${className} extends StatefulWidget {
  final String personaName;
  final String brandTitle;
  final String tagline;
  final Duration duration;
  final VoidCallback? onComplete;

  const ${className}({
    super.key,
    this.personaName = '${personaName}',
    this.brandTitle = '${brandTitle}',
    this.tagline = '${tagline}',
    this.duration = const Duration(milliseconds: ${durationMs}),
    this.onComplete,
  });

  @override
  State<${className}> createState() => _${className}State();
}

class _${className}State extends State<${className}>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _coreScale;
  late final Animation<double> _coreRotate;
  late final List<Animation<double>> _figureScales;
  late final Animation<double> _textFade;
  late final Animation<Offset> _textSlide;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: widget.duration);

    // 1. Inti 4 panah hijau (#3c893f): 0.01 -> 0.14
    _coreScale = Tween<double>(begin: 0.45, end: 1.0).animate(
      CurvedAnimation(
        parent: _controller,
        curve: const Interval(0.01, 0.14, curve: Curves.easeOutBack),
      ),
    );
    _coreRotate = Tween<double>(begin: -0.45, end: 0.0).animate(
      CurvedAnimation(
        parent: _controller,
        curve: const Interval(0.01, 0.14, curve: Curves.easeOutCubic),
      ),
    );

    // 2. 4 Figur Gotong Royong (stagger searah jarum jam: biru -> hijau -> biru -> hijau)
    _figureScales = List.generate(4, (i) {
      final start = 0.09 + (i * 0.025);
      final end = (start + 0.12).clamp(0.0, 0.95);
      return Tween<double>(begin: 0.58, end: 1.0).animate(
        CurvedAnimation(
          parent: _controller,
          curve: Interval(start, end, curve: Curves.easeOutBack),
        ),
      );
    });

    // 3. Sapaan personal & judul muncul halus (fade + slide-up)
    _textFade = Tween<double>(begin: 0.0, end: 1.0).animate(
      CurvedAnimation(
        parent: _controller,
        curve: const Interval(0.22, 0.36, curve: Curves.easeOut),
      ),
    );
    _textSlide = Tween<Offset>(
      begin: const Offset(0, 0.18),
      end: Offset.zero,
    ).animate(
      CurvedAnimation(
        parent: _controller,
        curve: const Interval(0.22, 0.36, curve: Curves.easeOutCubic),
      ),
    );

    _controller.addStatusListener((status) {
      if (status == AnimationStatus.completed) {
        widget.onComplete?.call();
      }
    });

    _controller.forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _skip() {
    _controller.stop();
    widget.onComplete?.call();
  }

  @override
  Widget build(BuildContext context) {
    final reduceMotion = MediaQuery.disableAnimationsOf(context);

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            stops: [0.0, 0.55, 1.0],
            colors: ${bgColors},
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 20),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: const Color(0xFFECFDF5),
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: const Color(0xFFA7F3D0)),
                      ),
                      child: const Text(
                        'MOBILE JKN',
                        style: TextStyle(
                          fontSize: 10,
                          fontWeight: FontWeight.w800,
                          color: Color(0xFF00803F),
                        ),
                      ),
                    ),
                    TextButton(
                      onPressed: _skip,
                      child: const Text(
                        'Lewati',
                        style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
                      ),
                    ),
                  ],
                ),
                Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    AnimatedBuilder(
                      animation: _controller,
                      builder: (context, _) {
                        return Container(
                          width: 96,
                          height: 96,
                          decoration: BoxDecoration(
                            color: Colors.white,
                            borderRadius: BorderRadius.circular(26),
                            boxShadow: const [
                              BoxShadow(
                                color: Color(0x38003366),
                                blurRadius: 28,
                                offset: Offset(0, 12),
                              ),
                            ],
                          ),
                          child: Stack(
                            alignment: Alignment.center,
                            children: [
                              Transform.rotate(
                                angle: reduceMotion ? 0 : _coreRotate.value,
                                child: Transform.scale(
                                  scale: reduceMotion ? 1.0 : _coreScale.value,
                                  child: const Icon(
                                    Icons.health_and_safety_rounded,
                                    size: 38,
                                    color: Color(0xFF3C893F),
                                  ),
                                ),
                              ),
                              ...List.generate(4, (i) {
                                final angle = (i * math.pi / 2) - (3 * math.pi / 4);
                                final isBlue = i % 2 == 0;
                                final scale = reduceMotion ? 1.0 : _figureScales[i].value;
                                return Transform.translate(
                                  offset: Offset(math.cos(angle) * 26, math.sin(angle) * 26),
                                  child: Transform.scale(
                                    scale: scale,
                                    child: Container(
                                      width: 14,
                                      height: 14,
                                      decoration: BoxDecoration(
                                        color: isBlue
                                            ? const Color(0xFF1C4596)
                                            : const Color(0xFF3C893F),
                                        shape: BoxShape.circle,
                                      ),
                                    ),
                                  ),
                                );
                              }),
                            ],
                          ),
                        );
                      },
                    ),
                    const SizedBox(height: 18),
                    FadeTransition(
                      opacity: reduceMotion ? const AlwaysStoppedAnimation(1.0) : _textFade,
                      child: SlideTransition(
                        position: reduceMotion
                            ? const AlwaysStoppedAnimation(Offset.zero)
                            : _textSlide,
                        child: Column(
                          children: [
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                              decoration: BoxDecoration(
                                color: const ${greetingBg},
                                borderRadius: BorderRadius.circular(999),
                              ),
                              child: Text(
                                'Selamat datang, \${widget.personaName}',
                                style: const TextStyle(
                                  fontSize: ${large ? 13 : 12},
                                  fontWeight: FontWeight.w700,
                                  color: ${greetingFg},
                                ),
                              ),
                            ),
                            const SizedBox(height: 8),
                            Text(
                              widget.brandTitle,
                              style: const TextStyle(
                                fontSize: ${large ? 20 : 18},
                                fontWeight: FontWeight.w800,
                                color: ${titleColor},
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              widget.tagline,
                              textAlign: TextAlign.center,
                              style: const TextStyle(
                                fontSize: ${large ? 13 : 12},
                                color: ${subColor},
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
                SizedBox(
                  width: 200,
                  child: Column(
                    children: [
                      AnimatedBuilder(
                        animation: _controller,
                        builder: (context, _) => ClipRRect(
                          borderRadius: BorderRadius.circular(999),
                          child: LinearProgressIndicator(
                            value: _controller.value,
                            minHeight: 4,
                            backgroundColor: const Color(0xFFE2E8F0),
                            valueColor: const AlwaysStoppedAnimation(Color(0xFF009B4D)),
                          ),
                        ),
                      ),
                      const SizedBox(height: 6),
                      const Text(
                        'Menyiapkan beranda personal Anda...',
                        style: TextStyle(fontSize: 10, color: ${subColor}),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
`;
}

function generateFlutterDocument(
  items: PuckItem[],
  pageTitle: string,
  zones?: Record<string, PuckItem[]>
): string {
  // Standalone Welcome Motion -> emit full StatefulWidget with AnimationController
  if (items.length === 1 && items[0].type === "MjknWelcomeSplash") {
    return generateFlutterWelcomeSplashScreen(items[0], pageTitle);
  }

  const className = toFlutterClassName(pageTitle);
  const bottomNavItem = items.find((i) => i.type === "MjknBottomNav");
  const bodyItems = items.filter((i) => i.type !== "MjknBottomNav");

  const bodyWidgets = bodyItems
    .map((item) => renderPuckItemToFlutter(item, zones))
    .filter(Boolean);

  const childrenBlock =
    bodyWidgets.length > 0
      ? bodyWidgets.map((w) => indent(w, 12)).join(",\n            const SizedBox(height: 12),\n")
      : `            const Center(child: Text('Kanvas Mobile JKN kosong'))`;

  const navProps = bottomNavItem?.props || {};
  const activeTab = String(navProps.activeTab || "1");
  const tab1 = escDart(navProps.tab1 || "Beranda");
  const tab2 = escDart(navProps.tab2 || "Layanan");
  const tab3 = escDart(navProps.tab3 || "Notifikasi");
  const tab4 = escDart(navProps.tab4 || "Profil");

  const bottomBarCode = bottomNavItem
    ? `
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        backgroundColor: MjknTokens.brandBlue,
        foregroundColor: Colors.white,
        shape: const CircleBorder(),
        tooltip: 'KIS Digital',
        child: const Icon(Icons.credit_card_rounded),
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
      bottomNavigationBar: BottomAppBar(
        color: Colors.white,
        shape: const CircularNotchedRectangle(),
        notchMargin: 6,
        child: SizedBox(
          height: 60,
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: const [
              _MjknNavItem(icon: Icons.home_rounded, label: '${tab1}', active: ${activeTab === "1"}),
              _MjknNavItem(icon: Icons.grid_view_rounded, label: '${tab2}', active: ${activeTab === "2"}),
              SizedBox(width: 44), // Ruang FAB KIS Digital
              _MjknNavItem(icon: Icons.notifications_none_rounded, label: '${tab3}', active: ${activeTab === "3"}),
              _MjknNavItem(icon: Icons.person_outline_rounded, label: '${tab4}', active: ${activeTab === "4"}),
            ],
          ),
        ),
      ),`
    : "";

  return `// ============================================================================
// Flutter (Dart) — Generated by BPJS Visual Studio (MobPersona MJKN DS 1.1)
// Layar : ${escDart(pageTitle)}
// Target: Mobile 390px • Material 3 • WCAG 2.1 AA (Touch Target >= 48dp)
// ============================================================================

import 'package:flutter/material.dart';

class MjknTokens {
  static const Color brandBlue = Color(0xFF0E64DF);
  static const Color brandGreen = Color(0xFF009736);
  static const Color navyBpjs = Color(0xFF003366);
  static const Color surfaceBg = Color(0xFFF2F9FF);
  static const Color textPrimary = Color(0xFF090A0A);
  static const Color textSecondary = Color(0xFF737373);
  static const Color borderNeutral = Color(0xFFD6D6D6);
  static const Color dangerRed = Color(0xFFE60400);
  static const Color warningOrange = Color(0xFFF0A131);
}

class ${className} extends StatelessWidget {
  const ${className}({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            stops: [0.0, 0.45],
            colors: [MjknTokens.surfaceBg, Colors.white],
          ),
        ),
        child: SafeArea(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 96),
            children: [
${childrenBlock},
            ],
          ),
        ),
      ),${bottomBarCode}
    );
  }
}

class _MjknMenuTile extends StatelessWidget {
  final String label;
  final IconData icon;
  final bool isNew;
  final VoidCallback onTap;

  const _MjknMenuTile({
    required this.label,
    required this.icon,
    required this.onTap,
    this.isNew = false,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Stack(
            clipBehavior: Clip.none,
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  color: const Color(0xFFF3F8FF),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Icon(icon, color: MjknTokens.brandBlue, size: 24),
              ),
              if (isNew)
                Positioned(
                  top: -6,
                  right: -10,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFDEDED),
                      borderRadius: BorderRadius.circular(999),
                    ),
                    child: const Text(
                      'Baru',
                      style: TextStyle(fontSize: 9, fontWeight: FontWeight.w700, color: MjknTokens.dangerRed),
                    ),
                  ),
                ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            label,
            textAlign: TextAlign.center,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 11, color: MjknTokens.textPrimary, height: 1.25),
          ),
        ],
      ),
    );
  }
}

class _MjknHealthMetric extends StatelessWidget {
  final String label;
  final String value;

  const _MjknHealthMetric({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: const TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
        const SizedBox(height: 2),
        Text(value, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: MjknTokens.textPrimary)),
      ],
    );
  }
}

class _MjknMediaCard extends StatelessWidget {
  final String badge;
  final Color badgeBg;
  final Color badgeColor;
  final String title;

  const _MjknMediaCard({
    required this.badge,
    required this.badgeBg,
    required this.badgeColor,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: MjknTokens.borderNeutral),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
            decoration: BoxDecoration(color: badgeBg, borderRadius: BorderRadius.circular(4)),
            child: Text(badge, style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: badgeColor)),
          ),
          const SizedBox(height: 6),
          Text(
            title,
            maxLines: 3,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary, height: 1.35),
          ),
        ],
      ),
    );
  }
}

class _MjknTicketMeta extends StatelessWidget {
  final String label;
  final String value;

  const _MjknTicketMeta({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(label, style: const TextStyle(fontSize: 11, color: MjknTokens.textSecondary)),
        const SizedBox(height: 2),
        Text(value, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: MjknTokens.textPrimary)),
      ],
    );
  }
}

class _MjknNavItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool active;

  const _MjknNavItem({
    required this.icon,
    required this.label,
    required this.active,
  });

  @override
  Widget build(BuildContext context) {
    final color = active ? MjknTokens.brandBlue : MjknTokens.textSecondary;
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 22, color: color),
        const SizedBox(height: 2),
        Text(
          label,
          style: TextStyle(
            fontSize: 10,
            fontWeight: active ? FontWeight.w600 : FontWeight.w400,
            color: color,
          ),
        ),
      ],
    );
  }
}`;
}

// ============================================================================
// PUBLIC GENERATORS
// ============================================================================

export function generateCodeFromPuckData(
  data: BpjsPuckData | Data<BpjsPuckProps>,
  format: CodeGenFormat,
  pageTitle = "Halaman Portal BPJS Kesehatan"
): string {
  if (format === "json") {
    return JSON.stringify(data, null, 2);
  }

  const content = (data.content || []) as unknown as PuckItem[];
  const zones = data.zones as unknown as Record<string, PuckItem[]> | undefined;

  if (format === "flutter") {
    return generateFlutterDocument(content, pageTitle, zones);
  }

  const rootDeviceMode = (data.root as { props?: { deviceMode?: string } } | undefined)?.props
    ?.deviceMode;
  const isMobile =
    rootDeviceMode === "mobile" || content.some((item) => item.type.startsWith("Mjkn"));

  const innerHtml =
    content.length > 0
      ? content.map((item) => renderPuckItemToHtml(item, zones)).join("\n\n")
      : "<!-- Kanvas kosong: tambahkan komponen BPJS di BPJS Visual Studio -->";

  const bodyHtml = isMobile
    ? `<div class="bpjs-mobile-shell bpjs-ff-mobile" style="width: 390px; max-width: 100%; margin: 0 auto; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 28px; padding: 14px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 12px 30px rgba(0,51,102,0.10);">\n${indent(innerHtml, 2)}\n</div>`
    : innerHtml;

  return wrapMarkupByFormat(bodyHtml, format, pageTitle, isMobile ? 420 : 1200);
}

export function generateCodeFromLayoutItems(
  items: LayoutItem[],
  format: CodeGenFormat,
  pageTitle = "Tata Letak BPJS Kesehatan"
): string {
  if (format === "json") {
    return JSON.stringify({ name: pageTitle, items }, null, 2);
  }

  if (format === "flutter") {
    const pseudoItems: PuckItem[] = items.map((item) => ({
      type: item.component,
      props: { title: item.name, label: item.name },
    }));
    return generateFlutterDocument(pseudoItems, pageTitle);
  }

  const bodyHtml =
    items.length > 0
      ? items
          .map((item) => {
            const found = BPJS_CATALOG_COMPONENTS.find(
              (c) =>
                c.name.toLowerCase() === item.component.toLowerCase() ||
                c.id.toLowerCase() === item.component.toLowerCase()
            );
            const snippet =
              found?.htmlSample ||
              `<section class="${escHtml(item.component)}">\n  <h3>${escHtml(item.name)}</h3>\n</section>`;
            return `<!-- ${item.name} -->\n${snippet}`;
          })
          .join("\n\n")
      : "<!-- Belum ada komponen di kanvas -->";

  return wrapMarkupByFormat(bodyHtml, format, pageTitle);
}

export function generateCodeFromFreeformNodes(
  nodes: FreeformNode[],
  canvasWidth: number,
  canvasHeight: number,
  format: CodeGenFormat,
  pageTitle = "Kanvas Bebas BPJS Kesehatan"
): string {
  if (format === "json") {
    return JSON.stringify({ canvasWidth, canvasHeight, nodes }, null, 2);
  }

  if (format === "flutter") {
    const orderedItems: PuckItem[] = nodes
      .slice()
      .sort((a, b) => (a.y !== b.y ? a.y - b.y : a.x - b.x))
      .map((node) => ({
        type: node.type,
        props: node.props,
      }));
    return generateFlutterDocument(orderedItems, pageTitle);
  }

  const isMobile = canvasWidth <= 480;
  const positionedItems = nodes
    .slice()
    .sort((a, b) =>
      isMobile
        ? a.y !== b.y
          ? a.y - b.y
          : a.x - b.x
        : a.z - b.z
    )
    .map((node) => {
      const innerHtml = renderPuckItemToHtml({
        type: node.type,
        props: node.props,
      });
      return `<div class="bpjs-ff-node" data-node-id="${escHtml(node.id)}" style="position: absolute; left: ${Math.round(node.x)}px; top: ${Math.round(node.y)}px; width: ${Math.round(node.w)}px; height: ${Math.round(node.h)}px; z-index: ${node.z};">\n${indent(innerHtml, 2)}\n</div>`;
    })
    .join("\n\n");

  const mobileClass = isMobile ? " bpjs-ff-mobile" : "";
  const frameRadius = isMobile ? "28px" : "16px";
  const canvasHtml = `<div class="bpjs-freeform-canvas${mobileClass}" style="position: relative; width: ${canvasWidth}px; min-height: ${canvasHeight}px; margin: 0 auto; background: #ffffff; border: 1px solid #cbd5e1; border-radius: ${frameRadius}; overflow: hidden; box-shadow: 0 12px 30px rgba(0,51,102,0.08);">\n${indent(positionedItems || "<!-- Kanvas kosong -->", 2)}\n</div>`;

  return wrapMarkupByFormat(canvasHtml, format, pageTitle, isMobile ? 420 : canvasWidth + 48);
}

const BPJS_GENERATED_STYLES = `    *, *::before, *::after { box-sizing: border-box; }
    body.bpjs-page { margin: 0; background: #f8fafc; color: #0f172a; font-family: 'Plus Jakarta Sans', 'Open Sans', system-ui, sans-serif; padding: 20px; }
    .bpjs-ff-node { overflow-y: auto; overflow-x: hidden; border-radius: 12px; }
    .bpjs-section-heading { display: flex; flex-direction: column; gap: 6px; padding: 4px 0; }
    .bpjs-pill-badge { display: inline-flex; align-items: center; gap: 6px; width: fit-content; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.03em; background: #ecfdf5; color: #009b4d; border: 1px solid #a7f3d0; }
    .bpjs-pill-dot { width: 6px; height: 6px; border-radius: 999px; background: #009b4d; display: inline-block; }
    .bpjs-heading { margin: 0; font-size: 24px; font-weight: 800; color: #003366; letter-spacing: -0.02em; line-height: 1.25; }
    .bpjs-text-muted { margin: 0; font-size: 13px; color: #475569; line-height: 1.5; }
    .bpjs-stat-card-box { height: 100%; padding: 18px 20px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; box-shadow: 0 1px 3px rgba(15,23,42,0.04); }
    .bpjs-stat-card-box__label { display: block; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
    .bpjs-stat-card-box__value { font-size: 28px; font-weight: 900; margin-top: 8px; letter-spacing: -0.02em; line-height: 1.15; }
    .bpjs-stat-card-box__trend { margin-top: 10px; }
    .bpjs-stat-card-box__trend span { display: inline-block; font-size: 11px; font-weight: 700; padding: 2px 10px; border-radius: 999px; background: #ecfdf5; color: #009b4d; }
    .bpjs-table-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 1px 3px rgba(15,23,42,0.04); }
    .bpjs-table-card__header { padding: 12px 18px; border-bottom: 1px solid #e2e8f0; background: #f8fafc; font-weight: 700; font-size: 12px; color: #003366; }
    .bpjs-table-scroll { overflow-x: auto; }
    .bpjs-table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
    .bpjs-table thead { background: #f1f5f9; color: #334155; border-bottom: 1px solid #e2e8f0; }
    .bpjs-table th, .bpjs-table td { padding: 10px 14px; border-bottom: 1px solid #f1f5f9; }
    .bpjs-mono-link { font-family: ui-monospace, monospace; color: #0078c8; font-weight: 700; }
    .bpjs-alert-box { display: flex; align-items: flex-start; gap: 10px; padding: 14px 16px; border-radius: 14px; border: 1px solid #bfdbfe; background: #eff6ff; color: #1e3a8a; font-size: 12px; }
    .bpjs-alert-box--success { border-color: #a7f3d0; background: #ecfdf5; color: #065f46; }
    .bpjs-alert-box--warning { border-color: #fde68a; background: #fffbeb; color: #92400e; }
    .bpjs-alert-box--danger { border-color: #fecdd3; background: #fff1f2; color: #9f1239; }
    .bpjs-alert-box__icon { font-size: 15px; font-weight: 800; line-height: 1.2; }
    .bpjs-alert-box__title { display: block; font-size: 12px; font-weight: 700; margin-bottom: 2px; }
    .bpjs-alert-box__msg { margin: 0; font-size: 12px; line-height: 1.45; }
    .bpjs-stepper-box { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; gap: 8px; }
    .bpjs-step-node { display: flex; align-items: center; gap: 8px; }
    .bpjs-step-circle { width: 26px; height: 26px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; flex-shrink: 0; }
    .bpjs-step-circle--done { background: #d1fae5; color: #009b4d; }
    .bpjs-step-circle--active { background: #009b4d; color: #ffffff; }
    .bpjs-step-circle--idle { background: #f1f5f9; color: #64748b; }
    .bpjs-step-label { font-size: 12px; color: #64748b; font-weight: 500; }
    .bpjs-step-label--active { color: #003366; font-weight: 700; }
    .bpjs-step-line { flex: 1; height: 2px; background: #e2e8f0; min-width: 16px; }
    .bpjs-form-group { display: flex; flex-direction: column; gap: 5px; background: #ffffff; padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 12px; }
    .bpjs-label { font-size: 12px; font-weight: 700; color: #1e293b; }
    .bpjs-input, .bpjs-select { width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font-size: 12px; background: #ffffff; color: #0f172a; }
    .bpjs-helper-text { font-size: 11px; color: #64748b; }
    .bpjs-error-text { font-size: 11px; color: #dc2626; font-weight: 600; }
    .bpjs-button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 9px 16px; border-radius: 10px; border: 1px solid transparent; background: #009b4d; color: #ffffff; font-size: 13px; font-weight: 700; cursor: pointer; }
    .bpjs-button--secondary { background: #003366; color: #ffffff; }
    .bpjs-button--outline { background: #ffffff; color: #003366; border-color: #cbd5e1; }
    .bpjs-button--danger { background: #dc2626; color: #ffffff; }
    .bpjs-button-group { display: flex; gap: 8px; flex-wrap: wrap; }
    .bpjs-badge { display: inline-flex; align-items: center; padding: 2px 10px; border-radius: 999px; font-size: 10px; font-weight: 800; background: #e2e8f0; color: #334155; }
    .bpjs-badge--success { background: #d1fae5; color: #00803f; }
    .bpjs-badge--warning { background: #fef3c7; color: #92400e; }
    .bpjs-badge--danger { background: #ffe4e6; color: #be123c; }
    .bpjs-badge--info { background: #dbeafe; color: #1d4ed8; }
    .bpjs-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 18px; }
    .bpjs-card__title { margin: 0; font-size: 15px; font-weight: 700; color: #003366; }
    .bpjs-card__subtitle { margin: 4px 0 0; font-size: 12px; color: #64748b; }
    .bpjs-link { color: #0078c8; font-weight: 600; text-decoration: none; font-size: 13px; }
    .bpjs-link:hover { text-decoration: underline; }
    .bpjs-app-bar .bpjs-input { width: 180px; padding: 6px 10px; font-size: 12px; }
    .bpjs-sidebar-nav { display: flex; flex-direction: column; gap: 6px; padding: 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; }
    .bpjs-sidebar__brand { padding-bottom: 8px; margin-bottom: 4px; border-bottom: 1px solid #e2e8f0; color: #003366; font-size: 13px; }
    .bpjs-sidebar-nav a[aria-current="page"] { background: #ecfdf5; color: #009b4d; padding: 6px 10px; border-radius: 8px; font-weight: 700; }
    .bpjs-sidebar-nav a { padding: 6px 10px; border-radius: 8px; color: #334155; }
    .bpjs-list { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 14px 18px; font-size: 13px; }
    .bpjs-list h4 { margin: 0 0 8px; color: #003366; font-size: 13px; font-weight: 700; }
    .bpjs-list ul, .bpjs-list ol { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; color: #334155; }
    .bpjs-avatar__circle { width: 36px; height: 36px; border-radius: 999px; background: #003366; color: #ffffff; font-weight: 800; font-size: 12px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .bpjs-accordion details { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 14px; margin-bottom: 8px; }
    .bpjs-accordion summary { cursor: pointer; font-size: 13px; color: #003366; }
    .bpjs-accordion p { margin: 8px 0 0; font-size: 12px; color: #475569; line-height: 1.5; }
    .bpjs-timeline { margin: 0; padding-left: 20px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 14px 18px 14px 32px; display: flex; flex-direction: column; gap: 8px; font-size: 12px; color: #334155; }
    .bpjs-empty-state { background: #ffffff; color: #334155; }
    .bpjs-empty-state h3 { margin: 0 0 6px; font-size: 15px; color: #003366; }
    .bpjs-empty-state p { margin: 0 0 12px; font-size: 12px; color: #64748b; }
    .bpjs-progress { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; font-weight: 700; color: #003366; }
    .bpjs-progress progress { accent-color: #009b4d; height: 10px; }
    .bpjs-spinner { display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; font-size: 12px; font-weight: 600; color: #003366; }
    .bpjs-skeleton { height: 72px; border-radius: 12px; background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%); }
    .bpjs-toast { padding: 12px 16px; border-radius: 12px; font-size: 12px; font-weight: 700; background: #0f172a; color: #ffffff; }
    .bpjs-toast--success { background: #009b4d; }
    .bpjs-toast--warning { background: #d97706; }
    .bpjs-toast--danger { background: #dc2626; }
    .bpjs-drawer { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px; }
    .bpjs-drawer h3 { margin: 0 0 6px; font-size: 14px; color: #003366; }
    .bpjs-drawer p { margin: 0; font-size: 12px; color: #475569; }
    .bpjs-alert { padding: 10px 14px; border-radius: 10px; font-size: 12px; font-weight: 600; background: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a; }
    .bpjs-alert--error, .bpjs-alert--danger { background: #fff1f2; border-color: #fecdd3; color: #9f1239; }
    .bpjs-alert--success { background: #ecfdf5; border-color: #a7f3d0; color: #065f46; }
    .bpjs-alert--warning { background: #fffbeb; border-color: #fde68a; color: #92400e; }
    .bpjs-ff-mobile { font-size: 12px; }
    .bpjs-ff-mobile .bpjs-heading { font-size: 16px; }
    .bpjs-ff-mobile .bpjs-stat-card-box { padding: 12px 14px; }
    .bpjs-ff-mobile .bpjs-stat-card-box__value { font-size: 20px; }
    .bpjs-ff-mobile .bpjs-app-bar { flex-wrap: wrap; gap: 6px; padding: 10px 12px !important; }
    .bpjs-ff-mobile .bpjs-table th, .bpjs-ff-mobile .bpjs-table td { padding: 6px 8px; font-size: 11px; white-space: nowrap; }
    .bpjs-ff-mobile .bpjs-stepper-box { flex-wrap: wrap; padding: 8px 10px; }
    .bpjs-ff-mobile .bpjs-button { font-size: 12px; padding: 7px 12px; }
    .bpjs-mobile-shell { background: linear-gradient(180deg, #f2f9ff 0%, #ffffff 45%) !important; }
    .mjkn-header { display: flex; flex-direction: column; gap: 10px; color: #090a0a; }
    .mjkn-header--dark { background: linear-gradient(180deg, #0f2342, #0b1120); color: #f8fafc; padding: 10px; border-radius: 14px; }
    .mjkn-header--high-contrast { background: linear-gradient(180deg, #e6f0ff, #ffffff); color: #000000; padding: 10px; border-radius: 14px; }
    .mjkn-header__top { display: flex; align-items: center; justify-content: space-between; }
    .mjkn-header__brand { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; }
    .mjkn-logo { width: 26px; height: 26px; object-fit: contain; }
    .mjkn-help-pill { padding: 4px 10px; border-radius: 999px; background: #f4f4f4; color: #090a0a; font-size: 12px; font-weight: 600; }
    .mjkn-header__user { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .mjkn-header__left { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .mjkn-avatar { width: 40px; height: 40px; border-radius: 999px; background: #f4f4f4; border: 1px solid #d6d6d6; color: #090a0a; font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .mjkn-header__greeting { font-size: 11px; color: #737373; }
    .mjkn-header__name { font-size: 14px; font-weight: 600; display: block; }
    .mjkn-points-box { display: flex; align-items: center; gap: 6px; text-align: right; }
    .mjkn-points-box small { display: block; font-size: 11px; color: #737373; }
    .mjkn-points-box strong { font-size: 13px; font-weight: 700; }
    .mjkn-coin-ring { width: 32px; height: 32px; border-radius: 999px; padding: 2.5px; background: conic-gradient(#0e64df 0deg 105deg, #009736 105deg 235deg, #d6d6d6 235deg 360deg); display: inline-flex; align-items: center; justify-content: center; }
    .mjkn-coin-ring span { width: 100%; height: 100%; border-radius: 999px; background: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-size: 14px; }
    .mjkn-search-bar { height: 40px; padding: 0 12px; border-radius: 10px; border: 1px solid #d6d6d6; background: #ffffff; color: #737373; font-size: 13px; display: flex; align-items: center; justify-content: space-between; }
    .mjkn-infopad-wrap { display: flex; flex-direction: column; gap: 6px; }
    .mjkn-infopad { display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 14px; border: 1px solid #adadad; background: #ffffff; }
    .mjkn-infopad__icon { width: 20px; height: 20px; border-radius: 999px; background: #0e64df; color: #ffffff; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .mjkn-infopad--tunggakanIuran .mjkn-infopad__icon { background: #f0a131; }
    .mjkn-infopad__body { flex: 1; min-width: 0; }
    .mjkn-infopad__msg { font-size: 12px; color: #090a0a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .mjkn-infopad__action { font-size: 13px; font-weight: 600; color: #0e64df; }
    .mjkn-infopad__chev { font-size: 18px; color: #090a0a; }
    .mjkn-dots { display: flex; justify-content: center; gap: 6px; }
    .mjkn-dot { width: 6px; height: 6px; border-radius: 999px; background: #d6d6d6; }
    .mjkn-dot--active { background: #0e64df; }
    .mjkn-quick-outer { padding: 2px; border-radius: 16px; background: linear-gradient(90deg, #367ee4 0%, #2bc161 100%); }
    .mjkn-quick-head { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; color: #ffffff; font-size: 13px; }
    .mjkn-quick-btn { padding: 4px 10px; border-radius: 999px; background: #ffffff; color: #0e64df; font-size: 12px; font-weight: 600; }
    .mjkn-quick-inner { background: #ffffff; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .mjkn-quick-divider { border: 0; border-top: 1px solid #d6d6d6; margin: 0; }
    .mjkn-media { display: flex; flex-direction: column; gap: 8px; }
    .mjkn-media__title { font-size: 14px; font-weight: 600; color: #090a0a; }
    .mjkn-media__link { font-size: 11px; font-weight: 600; color: #0e64df; }
    .mjkn-media__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .mjkn-media__card { background: #ffffff; border: 1px solid #d6d6d6; border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 4px; }
    .mjkn-media__card strong { font-size: 12px; font-weight: 600; color: #090a0a; line-height: 1.35; }
    .mjkn-media__badge { width: fit-content; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 600; }
    .mjkn-media__badge--green { background: #eaf7ef; color: #009736; }
    .mjkn-media__badge--blue { background: #f3f8ff; color: #0e64df; }
    .mjkn-menu-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px 8px; }
    .mjkn-menu-tile { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; }
    .mjkn-menu-tile__icon { position: relative; width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; }
    .mjkn-menu-tile__icon img { width: 44px; height: 44px; object-fit: contain; }
    .mjkn-new-badge { position: absolute; top: -6px; right: -10px; padding: 2px 6px; border-radius: 999px; background: #fdeded; color: #e60400; font-style: normal; font-size: 9px; font-weight: 700; }
    .mjkn-menu-tile__label { font-size: 11px; color: #090a0a; line-height: 1.25; }
    .mjkn-card { background: #ffffff; border: 1px solid #d6d6d6; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .mjkn-card__top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .mjkn-card__heading { font-size: 13px; font-weight: 600; color: #090a0a; }
    .mjkn-health-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .mjkn-health-col span { display: block; font-size: 11px; color: #737373; }
    .mjkn-health-col strong { font-size: 15px; font-weight: 700; color: #090a0a; }
    .mjkn-ticket { background: #ffffff; border: 1px solid #d6d6d6; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .mjkn-ticket__center { text-align: center; }
    .mjkn-ticket__eyebrow { font-size: 12px; color: #737373; }
    .mjkn-ticket__num { font-size: 36px; font-weight: 700; color: #0e64df; line-height: 1.15; }
    .mjkn-ticket__sub { font-size: 11px; font-weight: 600; color: #090a0a; }
    .mjkn-ticket__two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; text-align: center; }
    .mjkn-ticket__two span, .mjkn-ticket__wait span { display: block; font-size: 11px; color: #737373; }
    .mjkn-ticket__two strong, .mjkn-ticket__wait strong { font-size: 13px; font-weight: 600; color: #090a0a; }
    .mjkn-ticket__wait, .mjkn-ticket__checkin { background: #f4f4f4; border-radius: 10px; padding: 10px; text-align: center; }
    .mjkn-ticket__checkin-row { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 8px; }
    .mjkn-ticket__btn { width: 100%; padding: 8px; border: 0; border-radius: 10px; background: #0e64df; color: #ffffff; font-size: 13px; font-weight: 600; cursor: pointer; }
    .mjkn-invoice { background: #ffffff; border: 1px solid #d6d6d6; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .mjkn-invoice__name { font-size: 13px; font-weight: 600; color: #090a0a; }
    .mjkn-inv-pill { padding: 3px 8px; border-radius: 999px; border: 1px solid #d6d6d6; font-size: 11px; font-weight: 600; color: #090a0a; }
    .mjkn-invoice__foot { display: flex; align-items: center; justify-content: space-between; }
    .mjkn-invoice__foot small { display: block; font-size: 11px; color: #737373; }
    .mjkn-invoice__amount { font-size: 13px; font-weight: 600; color: #090a0a; }
    .mjkn-invoice__link { font-size: 12px; font-weight: 600; color: #0e64df; }
    .mjkn-bnav { background: #ffffff; border-top: 1px solid #d6d6d6; padding: 8px 10px; display: flex; align-items: center; justify-content: space-between; border-radius: 0 0 16px 16px; }
    .mjkn-bnav__item { display: flex; flex-direction: column; align-items: center; gap: 2px; color: #737373; font-size: 16px; }
    .mjkn-bnav__item small { font-size: 10px; }
    .mjkn-bnav__item--active { color: #0e64df; font-weight: 600; }
    .mjkn-bnav__fab { width: 46px; height: 46px; border-radius: 999px; border: 1px solid #d6d6d6; background: #ffffff; display: inline-flex; align-items: center; justify-content: center; }
    .mjkn-bnav__fab span { width: 38px; height: 38px; border-radius: 999px; background: linear-gradient(180deg, #367ee4 0%, #0c53ba 100%); color: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-size: 16px; }
    .mjkn-welcome { background: linear-gradient(165deg, #f2f9ff 0%, #ffffff 55%, #eefbf3 100%); border-radius: 24px; padding: 20px 24px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; color: #003366; }
    .mjkn-welcome--aaa { background: linear-gradient(165deg, #ffffff 0%, #edf5ff 60%, #ecfdf5 100%); color: #001e42; }
    .mjkn-welcome--dark { background: linear-gradient(165deg, #09172e 0%, #0f2342 55%, #0a2e2b 100%); color: #ffffff; }
    .mjkn-welcome__top { width: 100%; display: flex; align-items: center; justify-content: space-between; }
    .mjkn-welcome__pill { font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 3px 9px; border-radius: 999px; background: #ecfdf5; color: #00803f; border: 1px solid #a7f3d0; }
    .mjkn-welcome--dark .mjkn-welcome__pill { background: rgba(255,255,255,0.12); color: #6ee7b7; border-color: rgba(255,255,255,0.2); }
    .mjkn-welcome__skip { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #ffffff; color: #334155; border: 1px solid #cbd5e1; cursor: pointer; }
    .mjkn-welcome--dark .mjkn-welcome__skip { background: rgba(255,255,255,0.12); color: #ffffff; border-color: rgba(255,255,255,0.25); }
    .mjkn-welcome__center { display: flex; flex-direction: column; align-items: center; gap: 16px; margin: auto 0; }
    .mjkn-welcome__stage { position: relative; display: flex; align-items: center; justify-content: center; }
    .mjkn-welcome__halo { position: absolute; width: 116px; height: 116px; border-radius: 999px; background: radial-gradient(circle, rgba(0,155,77,0.24) 0%, rgba(14,100,223,0.16) 55%, transparent 72%); animation: bpjsBloomHalo 1.1s ease-out 0.3s forwards; opacity: 0; }
    .mjkn-welcome__squircle { position: relative; width: 96px; height: 96px; border-radius: 26px; background: #ffffff; border: 1px solid #e2e8f0; box-shadow: 0 14px 34px -8px rgba(0,51,102,0.22); display: flex; align-items: center; justify-content: center; padding: 14px; }
    .mjkn-welcome__copy { display: flex; flex-direction: column; align-items: center; gap: 6px; max-width: 280px; }
    .mjkn-welcome__greeting { display: inline-flex; padding: 4px 12px; border-radius: 999px; background: rgba(14,100,223,0.08); color: #0e64df; font-weight: 700; }
    .mjkn-welcome--aaa .mjkn-welcome__greeting { background: #003366; color: #ffffff; }
    .mjkn-welcome--dark .mjkn-welcome__greeting { background: rgba(255,255,255,0.12); color: #f8fafc; }
    .mjkn-welcome__title { margin: 0; font-weight: 800; line-height: 1.25; }
    .mjkn-welcome__tagline { margin: 0; color: #475569; font-weight: 500; }
    .mjkn-welcome--dark .mjkn-welcome__tagline { color: #cbd5e1; }
    .mjkn-welcome__foot { width: 100%; max-width: 200px; display: flex; flex-direction: column; gap: 6px; align-items: center; }
    .mjkn-welcome__track { width: 100%; height: 4px; border-radius: 999px; background: #e2e8f0; overflow: hidden; }
    .mjkn-welcome--dark .mjkn-welcome__track { background: rgba(255,255,255,0.15); }
    .mjkn-welcome__bar { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #0e64df 0%, #009b4d 100%); width: 0%; animation: bpjsBloomProgress 3.55s cubic-bezier(0.4, 0, 0.2, 1) 0.1s forwards; }
    .mjkn-welcome__hint { font-size: 10px; font-weight: 600; color: #64748b; }
    .mjkn-welcome--dark .mjkn-welcome__hint { color: #cbd5e1; }
    @keyframes bpjsBloomCore { 0% { opacity: 0; transform: scale(0.45) rotate(-26deg); } 70% { opacity: 1; transform: scale(1.06) rotate(3deg); } 100% { opacity: 1; transform: scale(1) rotate(0deg); } }
    @keyframes bpjsBloomFigure { 0% { opacity: 0; transform: scale(0.58); } 72% { opacity: 1; transform: scale(1.05); } 100% { opacity: 1; transform: scale(1); } }
    @keyframes bpjsBloomHalo { 0% { opacity: 0; transform: scale(0.6); } 55% { opacity: 1; transform: scale(1.18); } 100% { opacity: 0.75; transform: scale(1.05); } }
    @keyframes bpjsBloomRise { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
    @keyframes bpjsBloomProgress { 0% { width: 0%; } 100% { width: 100%; } }
    .bpjs-bloom-core { opacity: 0; animation: bpjsBloomCore 0.48s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards; }
    .bpjs-bloom-fig { opacity: 0; animation: bpjsBloomFigure 0.46s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .bpjs-bloom-fig-1 { animation-delay: 0.34s; }
    .bpjs-bloom-fig-2 { animation-delay: 0.43s; }
    .bpjs-bloom-fig-3 { animation-delay: 0.52s; }
    .bpjs-bloom-fig-4 { animation-delay: 0.61s; }
    .bpjs-bloom-rise { opacity: 0; animation: bpjsBloomRise 0.48s cubic-bezier(0.22, 1, 0.36, 1) 0.88s forwards; }
    @media (prefers-reduced-motion: reduce) { .bpjs-bloom-core, .bpjs-bloom-fig, .mjkn-welcome__halo, .bpjs-bloom-rise { animation: none !important; opacity: 1 !important; transform: none !important; } }`;

function wrapMarkupByFormat(
  bodyHtml: string,
  format: Exclude<CodeGenFormat, "json" | "flutter">,
  pageTitle: string,
  maxWidthPx = 1200
): string {
  if (format === "html") {
    return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(pageTitle)}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />
  <link rel="stylesheet" href="/bpjs.css" />
  <style>
${BPJS_GENERATED_STYLES}
  </style>
</head>
<body class="bpjs-page">
  <main style="max-width: ${maxWidthPx}px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
${indent(bodyHtml, 4)}
  </main>
</body>
</html>`;
  }

  if (format === "react") {
    const compName = toSafeComponentName(pageTitle);
    const jsx = htmlToJsx(bodyHtml);
    return `"use client";

import React from "react";
import "@bpjs/design-system/dist/bpjs.css";

export default function ${compName}() {
  return (
    <main className="bpjs-page" style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
${indent(jsx, 6)}
    </main>
  );
}`;
  }

  if (format === "vue") {
    return `<script setup lang="ts">
// Komponen hasil Code Generator BPJS Design System
import "@bpjs/design-system/dist/bpjs.css";
</script>

<template>
  <main class="bpjs-page" style="max-width: 1200px; margin: 0 auto; padding: 24px; display: flex; flex-direction: column; gap: 16px;">
${indent(bodyHtml, 4)}
  </main>
</template>`;
  }

  // Laravel Blade
  return `@extends('layouts.bpjs')

@section('title', '${pageTitle.replace(/'/g, "\\'")}')

@section('content')
<main class="bpjs-page" style="max-width: 1200px; margin: 0 auto; padding: 24px; display: flex; flex-direction: column; gap: 16px;">
${indent(bodyHtml, 2)}
</main>
@endsection`;
}
