import type { Data } from "@measured/puck";
import type { BpjsPuckProps } from "./puck-config";
import type { LayoutItem } from "@/lib/store/layout-store";
import type { FreeformNode } from "./freeform-utils";
import { BPJS_CATALOG_COMPONENTS } from "@/lib/bpjs-catalog";

export type CodeGenFormat = "html" | "react" | "vue" | "blade" | "json";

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
      return `<header class="bpjs-section-heading" style="margin-bottom: 12px;">\n  ${p.badge ? `<span class="bpjs-badge bpjs-badge--success">${escHtml(p.badge)}</span>\n  ` : ""}<h2 class="bpjs-heading">${escHtml(p.title || "Judul Bagian")}</h2>\n  ${p.description ? `<p class="bpjs-text-muted">${escHtml(p.description)}</p>` : ""}\n</header>`;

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
        .map(
          (s, i) =>
            `  <li class="bpjs-stepper__item" aria-current="${i + 1 === cur ? "step" : "false"}">${i + 1}. ${escHtml(s)}</li>`
        )
        .join("\n");
      return `<ol class="bpjs-stepper" style="display: flex; gap: 16px; list-style: none; padding: 0;">\n${items}\n</ol>`;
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
      return `<div class="bpjs-table-wrapper">\n  <table class="bpjs-table">\n    <caption>${escHtml(p.title || "Daftar Data JKN")}</caption>\n    <thead>\n      <tr>\n        <th>${escHtml(p.col1 || "No. Kartu")}</th>\n        <th>${escHtml(p.col2 || "Nama Peserta")}</th>\n        <th>${escHtml(p.col3 || "Faskes Tk. 1")}</th>\n        <th>${escHtml(p.col4 || "Status")}</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td>0001428910032</td>\n        <td>Budi Santoso</td>\n        <td>Puskesmas Depok II</td>\n        <td><span class="bpjs-badge bpjs-badge--success">Aktif</span></td>\n      </tr>\n    </tbody>\n  </table>\n</div>`;

    case "StatCard":
      return `<div class="bpjs-card bpjs-stat-card" style="padding: 16px; border-radius: 12px; border: 1px solid #e2e8f0; background: #ffffff;">\n  <div style="font-size: 12px; color: #64748b;">${escHtml(p.title || "Metrik")}</div>\n  <div style="font-size: 28px; font-weight: 800; color: #003366;">${escHtml(p.value || "0")}</div>\n  ${p.trendText ? `<div style="font-size: 12px; color: #009b4d;">${escHtml(p.trendText)}</div>` : ""}\n</div>`;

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
    case "Alert":
      return `<div class="bpjs-alert bpjs-alert--${escHtml(p.type || "info")}" role="alert" style="padding: 14px 16px; border-radius: 10px; border-left: 4px solid #009b4d; background: #f8fafc;">\n  <strong>${escHtml(p.title || "Informasi")}</strong>\n  <p style="margin: 4px 0 0;">${escHtml(p.message || "")}</p>\n</div>`;

    case "Toast":
      return `<div class="bpjs-toast bpjs-toast--${escHtml(p.type || "success")}" role="status" aria-live="polite">${escHtml(p.message || "Berhasil disimpan")}</div>`;

    case "ModalDialog":
      return `<div class="bpjs-modal" role="dialog" aria-modal="true" style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 14px; background: #ffffff;">\n  <h3>${escHtml(p.title || "Konfirmasi")}</h3>\n  <p>${escHtml(p.message || "")}</p>\n  <div style="display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px;">\n    <button type="button" class="bpjs-button bpjs-button--outline">${escHtml(p.cancelText || "Batal")}</button>\n    <button type="button" class="bpjs-button">${escHtml(p.confirmText || "Ya, Lanjutkan")}</button>\n  </div>\n</div>`;

    case "Drawer":
      return `<aside class="bpjs-drawer bpjs-drawer--${escHtml(p.openSide || "right")}" aria-label="${escHtml(p.title || "Panel Samping")}">\n  <h3>${escHtml(p.title || "Panel Detail")}</h3>\n  <p>${escHtml(p.description || "")}</p>\n</aside>`;

    case "Banner":
      return `<div class="bpjs-banner bpjs-banner--${escHtml(p.type || "info")}" style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-radius: 10px; background: #003366; color: #ffffff;">\n  <span>${escHtml(p.text || "Pengumuman BPJS Kesehatan")}</span>\n  ${p.ctaText ? `<button type="button" class="bpjs-button">${escHtml(p.ctaText)}</button>` : ""}\n</div>`;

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
// PUBLIC GENERATORS
// ============================================================================

export function generateCodeFromPuckData(
  data: Data<BpjsPuckProps>,
  format: CodeGenFormat,
  pageTitle = "Halaman Portal BPJS Kesehatan"
): string {
  if (format === "json") {
    return JSON.stringify(data, null, 2);
  }

  const content = (data.content || []) as unknown as PuckItem[];
  const zones = data.zones as unknown as Record<string, PuckItem[]> | undefined;
  const bodyHtml =
    content.length > 0
      ? content.map((item) => renderPuckItemToHtml(item, zones)).join("\n\n")
      : "<!-- Kanvas kosong: tambahkan komponen BPJS di BPJS Visual Studio -->";

  return wrapMarkupByFormat(bodyHtml, format, pageTitle);
}

export function generateCodeFromLayoutItems(
  items: LayoutItem[],
  format: CodeGenFormat,
  pageTitle = "Tata Letak BPJS Kesehatan"
): string {
  if (format === "json") {
    return JSON.stringify({ name: pageTitle, items }, null, 2);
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

  const positionedItems = nodes
    .slice()
    .sort((a, b) => a.z - b.z)
    .map((node) => {
      const innerHtml = renderPuckItemToHtml({
        type: node.type,
        props: node.props,
      });
      return `<div data-node-id="${escHtml(node.id)}" style="position: absolute; left: ${Math.round(node.x)}px; top: ${Math.round(node.y)}px; width: ${Math.round(node.w)}px; height: ${Math.round(node.h)}px; z-index: ${node.z}; overflow: auto;">\n${indent(innerHtml, 2)}\n</div>`;
    })
    .join("\n\n");

  const canvasHtml = `<div class="bpjs-freeform-canvas" style="position: relative; width: ${canvasWidth}px; min-height: ${canvasHeight}px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">\n${indent(positionedItems || "<!-- Kanvas kosong -->", 2)}\n</div>`;

  return wrapMarkupByFormat(canvasHtml, format, pageTitle);
}

function wrapMarkupByFormat(
  bodyHtml: string,
  format: Exclude<CodeGenFormat, "json">,
  pageTitle: string
): string {
  if (format === "html") {
    return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(pageTitle)}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" />
  <link rel="stylesheet" href="/bpjs.css" />
</head>
<body class="bpjs-page" style="background: #f8fafc; font-family: 'Plus Jakarta Sans', sans-serif; padding: 24px;">
  <main style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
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
