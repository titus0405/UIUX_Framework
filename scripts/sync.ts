/**
 * registry:sync — harvest every component from vendor/magicui and vendor/tail-kit
 * into a unified, normalized registry.
 *
 * Output:
 *   packages/registry/src/items/<name>.json   — normalized RegistryItem (no content)
 *   packages/registry/src/files/<hash>.ts     — verbatim file body (content lives here)
 *   packages/registry/src/index.json          — manifest { generatedAt, items: [...] }
 *
 * The manifest + items are the single source of truth consumed by
 * scripts/build-registry.ts (shadcn-format output) and apps/web.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import {
  ROOT,
  REGISTRY_ITEMS,
  REGISTRY_FILES,
  writeText,
  walk,
  NameAllocator,
  parseImports,
  extractDependencies,
  resolveImport,
  npmPackageOf,
  PLATFORM_MODULES,
  templateLiteralMask,
} from "./lib/util";
import { ensureVendors } from "./lib/vendor";
import {
  RegistryItemSchema,
  type RegistryItem,
  type RegistryFramework,
} from "../packages/registry-core/src/schema";

const MAGICUI_MANIFEST = path.join(ROOT, "vendor/magicui/registry.json");
const MAGICUI_ROOT = path.join(ROOT, "vendor/magicui/apps/www");
const TAILKIT_ROOT = path.join(ROOT, "vendor/tail-kit");
const TAILKIT_COMPONENTS = path.join(TAILKIT_ROOT, "components/kit");

interface RawItem {
  name: string;
  content: string;
  filePath: string;
  type: RegistryItem["type"];
  source: RegistryItem["source"];
  category: string;
  subcategory?: string;
  description?: string;
  dependencies: string[];
  registryDependencies: string[];
  cssVars?: Record<string, unknown>;
  css?: Record<string, unknown>;
  meta?: Record<string, unknown>;
}

const warnings: string[] = [];
const warn = (msg: string) => {
  warnings.push(msg);
  console.warn(`  ! ${msg}`);
};

/* ------------------------------------------------------------------ *
 * Taxonomy normalization (schema has a fixed CATEGORIES enum)
 * ------------------------------------------------------------------ */

const CANONICAL_CATEGORIES: Record<string, RegistryItem["category"]> = {
  // tail-kit top-level dirs
  commerce: "commerce",
  elements: "components",
  form: "forms",
  list: "components",
  navigation: "navigation",
  pagesection: "sections",
  profile: "components",
  templates: "templates",
  shared: "components",
  // magicui sidebar section titles
  "getting started": "components",
  showcase: "sections",
  components: "components",
  "special effects": "animations",
  particles: "patterns",
  animations: "animations",
  "text animations": "text",
  "device mocks": "mockups",
  buttons: "components",
  backgrounds: "patterns",
  charts: "data",
  forms: "forms",
  dashboard: "layout",
  "data display": "data",
  "data fetching": "data",
  lists: "components",
  inputs: "forms",
  navigationbar: "navigation",
  sidebar: "navigation",
  commmand: "components",
  heroes: "sections",
  newsletter: "sections",
  pricing: "commerce",
  faq: "sections",
  testimonials: "sections",
  logos: "sections",
  stats: "data",
  hero: "sections",
  text: "text",
  patterns: "patterns",
  mockups: "mockups",
  styles: "styles",
  layout: "layout",
  "landing page": "sections",
  uncategorized: "components",
};

function canonicalCategory(raw: string | undefined): RegistryItem["category"] {
  return (
    CANONICAL_CATEGORIES[(raw ?? "").trim().toLowerCase()] ?? "components"
  );
}

/* ------------------------------------------------------------------ *
 * Shared import rewriting
 * ------------------------------------------------------------------ */

interface ImportNode {
  specifier: string;
  start: number;
  end: number;
  clause: string;
  quote: string;
}

/** Same grammar as lib/util parseImports, but with match spans + clause. */
const IMPORT_FROM_RE = /(?:import|export)\s+([\s\S]*?)\s+from\s*['"]([^'"]+)['"]/g;
const IMPORT_SIDE_RE = /import\s*['"]([^'"]+)['"]/g;

function parseImportNodes(code: string): ImportNode[] {
  const mask = templateLiteralMask(code);
  const nodes: ImportNode[] = [];
  IMPORT_FROM_RE.lastIndex = 0;
  for (const m of code.matchAll(IMPORT_FROM_RE)) {
    if (mask[m.index ?? 0]) continue; // import-looking text inside a template
    const specifier = m[2];
    const start = m.index!;
    const end = start + m[0].length;
    const specStart = m[0].indexOf(specifier);
    const quote = m[0][specStart - 1] ?? '"';
    nodes.push({ specifier, start, end, clause: m[1].trim(), quote });
  }
  IMPORT_SIDE_RE.lastIndex = 0;
  for (const m of code.matchAll(IMPORT_SIDE_RE)) {
    if (mask[m.index ?? 0]) continue;
    const start = m.index!;
    nodes.push({ specifier: m[1], start, end: start + m[0].length, clause: "", quote: m[0][2] ?? '"' });
  }
  nodes.sort((a, b) => a.start - b.start);
  return nodes;
}

/**
 * Rewrite source-file imports so they point at the harvested registry
 * locations, accumulating registryDependencies along the way.
 */
function rewriteImports(
  code: string,
  ctx: {
    /** absolute path of the file being processed */
    filePath: string;
    /** absolute dir that maps to the registry root (imports under it resolve to registry items) */
    registryRoot: string;
    /** logical path (posix, relative to registryRoot) -> item name */
    byLogicalPath: Map<string, string>;
    /** import path -> registry item name (already-known fixed mappings) */
    byImport: Map<string, string>;
    registryDeps: Set<string>;
    /** resolve a relative import to a logical path under registryRoot, or null */
    resolveRel: (from: string, spec: string) => string | null;
  },
): string {
  const imports = parseImportNodes(code);
  if (imports.length === 0) return code;

  // Process back-to-front so offsets stay valid.
  const edits: { start: number; end: number; text: string }[] = [];

  for (const imp of imports) {
    const spec = imp.specifier;
    let newName: string | null = null;
    let newSpec: string | null = null;

    if (spec.startsWith(".")) {
      const logical = ctx.resolveRel(ctx.filePath, spec);
      if (logical !== null) {
        const found = ctx.byLogicalPath.get(logical);
        if (found) {
          newName = found;
          newSpec = found;
        }
      }
      // unresolved relative imports are left untouched (reported later)
    } else {
      const fixed = ctx.byImport.get(spec);
      if (fixed) {
        newName = fixed;
        newSpec = fixed;
      } else if (spec.startsWith("@/registry/")) {
        // registry-internal alias: map to the harvested item by logical path
        const rel = spec.slice("@/registry/".length); // e.g. "magicui/x" | "example/x"
        const candidates = [
          rel.replace(/^example\//, "components/magicui/examples/"),
          rel.replace(/^magicui\//, "components/magicui/"),
        ];
        for (const base of candidates) {
          for (const ext of ["", ".tsx", ".ts"]) {
            const found = ctx.byLogicalPath.get(base + ext);
            if (found) {
              newName = found;
              newSpec = found;
              break;
            }
          }
          if (newName) break;
        }
      }
    }

    if (newSpec !== null) {
      ctx.registryDeps.add(newName!);
      const quote = imp.quote;
      edits.push({
        start: imp.start,
        end: imp.end,
        text: `import ${imp.clause} from ${quote}${newSpec}${quote};`,
      });
    }
  }

  for (const edit of edits.reverse()) {
    code = code.slice(0, edit.start) + edit.text + code.slice(edit.end);
  }
  return code;
}

/* ------------------------------------------------------------------ *
 * magicui harvest
 * ------------------------------------------------------------------ */

interface MagicUiManifestEntry {
  name: string;
  type: string;
  title?: string;
  description?: string;
  author?: string;
  dependencies?: string[];
  registryDependencies?: string[] | string;
  files: { path: string; type?: string; target?: string }[];
  cssVars?: Record<string, unknown>;
  css?: Record<string, unknown>;
  meta?: Record<string, unknown>;
}

/** Category for each magicui item, derived from the docs sidebarNav. */
function loadMagicUiCategories(): Map<string, string> {
  const docsPath = path.join(MAGICUI_ROOT, "config/docs.ts");
  const src = fs.readFileSync(docsPath, "utf8");
  const cats = new Map<string, string>();
  const blockRe = /items:\s*\[([\s\S]*?)\]/g;
  let m: RegExpExecArray | null;
  while ((m = blockRe.exec(src)) !== null) {
    const preceding = src.slice(Math.max(0, m.index - 600), m.index);
    const catMatch = [...preceding.matchAll(/title:\s*"([^"]+)"/g)].pop();
    const category = catMatch ? catMatch[1] : "Uncategorized";
    for (const hrefMatch of m[1].matchAll(/href:\s*"\/docs\/components\/([^"]+)"/g)) {
      const slug = hrefMatch[1];
      const existing = cats.get(slug);
      // First (top-level Components) wins over the deeper duplicates.
      if (!existing || category === "Components") cats.set(slug, category);
    }
  }
  return cats;
}

async function harvestMagicUi(): Promise<Map<string, RawItem>> {
  console.log("→ magicui: reading registry.json manifest");
  const manifest = JSON.parse(fs.readFileSync(MAGICUI_MANIFEST, "utf8"));
  const entries: MagicUiManifestEntry[] = Array.isArray(manifest)
    ? manifest
    : (manifest.items ?? manifest.registry ?? []);
  const categories = loadMagicUiCategories();
  const items = new Map<string, RawItem>();
  const names = new NameAllocator();
  const seenPaths = new Set<string>();

  const depName = (d: string) => {
    if (d.includes("/r/")) return d.split("/r/").pop()!.replace(/\.json$/, "");
    if (/^https?:/.test(d)) return d.split("/").filter(Boolean).pop()!.replace(/\.json$/, "");
    return d;
  };

  for (const entry of entries) {
    const files = entry.files ?? [];
    if (files.length === 0) continue;

    const firstPath = files[0].path;
    const primary = firstPath.replace(/^registry\//, "");
    const slug = primary.split("/").pop()!.replace(/\.tsx?$/, "");
    const category = canonicalCategory(categories.get(slug));
    const isUi = entry.type === "registry:ui" || entry.type === "registry:lib";
    const dir = isUi ? "components/magicui" : "components/magicui/examples";

    let registryDeps = entry.registryDependencies
      ? Array.isArray(entry.registryDependencies)
        ? entry.registryDependencies.map(depName)
        : [depName(entry.registryDependencies)]
      : [];

    const srcFiles: { path: string; type?: string; target?: string }[] = [];
    for (const f of files) {
      const abs = path.join(MAGICUI_ROOT, f.path);
      if (!fs.existsSync(abs)) {
        warn(`magicui: missing source ${f.path} (item ${entry.name}) — skipped`);
        break;
      }
      srcFiles.push(f);
    }
    if (srcFiles.length === 0) continue;

    const name = names.alloc(entry.name);
    const primaryTarget = `${dir}/${path.basename(primary)}`;
    const outFiles = srcFiles.map((f, i) => ({
      path: i === 0 ? primaryTarget : `${dir}/examples/${path.basename(f.path)}`,
      content: fs.readFileSync(path.join(MAGICUI_ROOT, f.path), "utf8"),
      sourcePath: f.path,
      type: (f.type as RegistryItem["files"][number]["type"]) ?? "registry:tsx",
      target: f.target,
    }));
    outFiles.forEach((f) => seenPaths.add(path.join(MAGICUI_ROOT, f.sourcePath)));

    const npmDeps = new Set<string>([
      ...(entry.dependencies ?? []),
      ...outFiles.flatMap((f) => extractDependencies(f.content)),
    ]);
    registryDeps = [...new Set(registryDeps)];

    items.set(name, {
      name,
      type: entry.type as RegistryItem["type"],
      source: "magicui",
      category,
      description: entry.description,
      filePath: outFiles.map((f) => f.path).join(" | "),
      content: outFiles[0].content,
      dependencies: [...npmDeps].filter((d) => !PLATFORM_MODULES.has(d)),
      registryDependencies: registryDeps,
      cssVars: entry.cssVars as Record<string, unknown> | undefined,
      css: entry.css as Record<string, unknown> | undefined,
      meta: {
        title: entry.title,
        files: outFiles.map((f) => ({
          path: f.path,
          content: f.content,
          type: f.type,
          target: f.target,
          sourcePath: f.sourcePath,
        })),
      },
    });
  }

  // ---- disk-only files (examples missing from registry.json, barrels excluded) ----
  const registryDir = path.join(MAGICUI_ROOT, "registry");
  const barrels = new Set([
    "registry/index.ts",
    "registry/registry-ui.ts",
    "registry/registry-examples.ts",
    "registry/registry-lib.ts",
    "registry/__index__.tsx",
  ]);
  let diskOnly = 0;
  for (const abs of await walk(registryDir)) {
    if (!/\.(ts|tsx)$/.test(abs)) continue;
    const rel = "registry/" + path.relative(registryDir, abs).split(path.sep).join("/");
    if (barrels.has(rel) || seenPaths.has(abs)) continue;
    const base = path.basename(abs).replace(/\.tsx?$/, "");
    const inUiDir = rel.startsWith("registry/magicui/");
    const name = names.alloc(`${base}${inUiDir ? "" : "-demo"}`);
    const content = fs.readFileSync(abs, "utf8");
    const slug = base.replace(/-demo$/, "");
    diskOnly++;
    items.set(name, {
      name,
      type: inUiDir ? "registry:ui" : "registry:example",
      source: "magicui",
      category: canonicalCategory(categories.get(slug)),
      description: `Harvested from disk (no registry.json entry): ${rel}`,
      filePath: `${inUiDir ? "components/magicui" : "components/magicui/examples"}/${path.basename(abs)}`,
      content,
      dependencies: extractDependencies(content),
      registryDependencies: [],
      meta: {
        files: [
          {
            path: `${inUiDir ? "components/magicui" : "components/magicui/examples"}/${path.basename(abs)}`,
            content,
            type: "registry:tsx",
            sourcePath: rel,
          },
        ],
        harvest: "disk-only",
      },
    });
  }
  console.log(
    `  ✓ ${items.size} magicui items (${entries.length} from manifest, ${diskOnly} disk-only)`,
  );
  return items;
}

/* ------------------------------------------------------------------ *
 * tail-kit harvest
 * ------------------------------------------------------------------ */

/**
 * kit section (second path segment) -> { category, type, target dir }.
 * The source tree is components/kit/<group>/<section>/... where
 * group ∈ { components, templates }. We mirror the tree 1:1 under
 * components/tailkit/ so relative imports keep resolving verbatim.
 */
const TAILKIT_DIRS: Record<
  string,
  { category: string; type: RegistryItem["type"]; target: string }
> = {
  commerce: { category: "Commerce", type: "registry:component", target: "components/tailkit" },
  elements: { category: "Components", type: "registry:component", target: "components/tailkit" },
  form: { category: "Forms", type: "registry:component", target: "components/tailkit" },
  list: { category: "Components", type: "registry:component", target: "components/tailkit" },
  navigation: { category: "Navigation", type: "registry:component", target: "components/tailkit" },
  pagesection: { category: "Sections", type: "registry:component", target: "components/tailkit" },
  profile: { category: "Components", type: "registry:component", target: "components/tailkit" },
  templates: { category: "Templates", type: "registry:page", target: "components/tailkit" },
};

async function harvestTailKit(): Promise<Map<string, RawItem>> {
  console.log("→ tail-kit: scanning components/kit");
  const items = new Map<string, RawItem>();
  const names = new NameAllocator();
  const files = (await walk(TAILKIT_COMPONENTS)).filter(
    (f) => /\.tsx$/.test(f) && !f.endsWith("index.tsx"),
  );

  for (const abs of files) {
    const rel = path.relative(TAILKIT_COMPONENTS, abs).split(path.sep).join("/");
    // The tree is <group>/<section>/[...]/<file>; skip the redundant
    // "components/" group segment so section lookup matches TAILKIT_DIRS,
    // but keep the full rel so emitted paths mirror the source layout.
    const lookup = rel.startsWith("components/") ? rel.slice("components/".length) : rel;
    const [top, ...rest] = lookup.split("/");
    const conf = TAILKIT_DIRS[top];
    if (!conf) {
      warn(`tail-kit: no category mapping for components/kit/${rel} — skipped`);
      continue;
    }
    const sub = rest.length > 1 ? rest.slice(0, -1).join("/") : undefined;
    const base = path.basename(abs, ".tsx");
    const name = names.alloc(kebab(base));
    const content = fs.readFileSync(abs, "utf8");
    const deps = extractDependencies(content);
    const target = `components/tailkit/${rel}`;

    items.set(name, {
      name,
      type: conf.type,
      source: "tailkit",
      category: canonicalCategory(conf.category),
      subcategory: sub,
      description: `${top === "pagesection" ? "Page section" : top} component "${base}" from tail-kit`,
      filePath: target,
      content,
      dependencies: deps,
      registryDependencies: [],
      meta: {
        files: [
          { path: target, content, type: "registry:tsx", sourcePath: rel },
        ],
        originDir: top,
      },
    });
  }

  // Shared helper imported by 9 page sections — harvest it so imports resolve.
  const sharedAbs = path.join(TAILKIT_ROOT, "components/site/section/SectionDesc.tsx");
  if (fs.existsSync(sharedAbs) && !items.has("section-desc")) {
    const content = fs.readFileSync(sharedAbs, "utf8");
    items.set("section-desc", {
      name: "section-desc",
      type: "registry:ui",
      source: "tailkit",
      category: "components",
      description: "Shared section description helper used by tail-kit page sections",
      filePath: "components/tailkit/section-desc.tsx",
      content,
      dependencies: extractDependencies(content),
      registryDependencies: [],
      meta: {
        files: [
          {
            path: "components/tailkit/section-desc.tsx",
            content,
            type: "registry:tsx",
            sourcePath: "components/site/section/SectionDesc.tsx",
          },
        ],
        originDir: "shared",
      },
    });
  }

  console.log(`  ✓ ${items.size} tail-kit items`);
  return items;
}

/* ------------------------------------------------------------------ *
 * import rewriting pass (runs across the merged set)
 * ------------------------------------------------------------------ */

function buildIndexes(items: Map<string, RawItem>) {
  /** logical registry path (posix, e.g. "components/magicui/button.tsx") -> item name */
  const byLogicalPath = new Map<string, string>();
  for (const [name, item] of items) {
    const files = (item.meta?.files ?? []) as { path: string }[];
    if (files.length > 0) byLogicalPath.set(files[0].path, name);
    else if (item.filePath) byLogicalPath.set(item.filePath, name);
  }

  /** fixed alias/import -> item name */
  const byImport = new Map<string, string>();
  byImport.set("@/lib/utils", "utils");
  byImport.set("@/registry/magicui/utils", "utils");
  byImport.set("lodash/uniqueId", "lodash-unique-id");
  // Pinned mappings for dangling registry dependencies (resolved by item name)
  byImport.set("@magicui/code-comparison", "code-comparison");
  byImport.set("lens-demo", "lens");
  byImport.set("bento-demo", "bento-grid");
  byImport.set("code-comparison-demo", "code-comparison");

  /** map a physical source path to its logical path under the item's registry root */
  const magicUiFileToLogical = (abs: string) => {
    const rel = path.relative(MAGICUI_ROOT, abs).split(path.sep).join("/");
    if (!rel.startsWith("registry/")) return null;
    return rel
      .replace(/^registry\/magicui\//, "components/magicui/")
      .replace(/^registry\/example\//, "components/magicui/examples/")
      .replace(/^registry\/lib\//, "components/magicui/");
  };
  const tailKitFileToLogical = (abs: string) => {
    if (abs.startsWith(TAILKIT_COMPONENTS)) {
      const rel = path.relative(TAILKIT_COMPONENTS, abs).split(path.sep).join("/");
      return `components/tailkit/${rel}`;
    }
    if (abs === path.join(TAILKIT_ROOT, "components/site/section/SectionDesc.tsx"))
      return "components/tailkit/section-desc.tsx";
    return null;
  };

  return { byLogicalPath, byImport, magicUiFileToLogical, tailKitFileToLogical };
}

/** Purely-local tiny shim for `lodash/uniqueId` — avoids a runtime dep in previews. */
const LODASH_UNIQUE_ID_SHIM = `// Harvested shim for "lodash/uniqueId" (tail-kit uses it for stable list keys).
let counter = 0;
export default function uniqueId(prefix = ""): string {
  return \`\${prefix}\${++counter}\`;
}
`;

function rewriteAll(items: Map<string, RawItem>) {
  const { byLogicalPath, byImport, magicUiFileToLogical, tailKitFileToLogical } =
    buildIndexes(items);

  // Inject the lodash shim as a real registry item so imports resolve.
  if (!items.has("lodash-unique-id")) {
    items.set("lodash-unique-id", {
      name: "lodash-unique-id",
      type: "registry:lib",
      source: "tailkit",
      category: "components",
      description: 'Local shim for "lodash/uniqueId"',
      filePath: "components/tailkit/lodash-unique-id.ts",
      content: LODASH_UNIQUE_ID_SHIM,
      dependencies: [],
      registryDependencies: [],
      meta: {
        files: [
          {
            path: "components/tailkit/lodash-unique-id.ts",
            content: LODASH_UNIQUE_ID_SHIM,
            type: "registry:lib",
            sourcePath: "shim",
          },
        ],
      },
    });
    byLogicalPath.set("components/tailkit/lodash-unique-id.ts", "lodash-unique-id");
  }

  const unresolved: string[] = [];

  for (const [name, item] of items) {
    const files = (item.meta?.files ?? []) as {
      path: string;
      content: string;
      sourcePath: string;
    }[];
    if (files.length === 0) continue;

    const sourceAbs = (sp: string) =>
      sp === "shim"
        ? null
        : sp.startsWith("registry/") || sp.startsWith("apps/www/")
          ? path.join(MAGICUI_ROOT, sp.replace(/^apps\/www\//, ""))
          : path.join(TAILKIT_ROOT, sp);

    const regDeps = new Set(item.registryDependencies);
    const allNpm = new Set(item.dependencies);

    for (const f of files) {
      const abs = sourceAbs(f.sourcePath);
      const logical = abs
        ? (magicUiFileToLogical(abs) ?? tailKitFileToLogical(abs))
        : f.path;
      if (!logical) continue;
      const isMagicUi = f.sourcePath.startsWith("registry/") || f.sourcePath.startsWith("apps/");
      const registryRoot = isMagicUi ? MAGICUI_ROOT : TAILKIT_ROOT;

      const fileToLogical = isMagicUi ? magicUiFileToLogical : tailKitFileToLogical;

      const rewritten = rewriteImports(f.content, {
        filePath: abs ?? path.join(registryRoot, f.sourcePath),
        registryRoot,
        byLogicalPath,
        byImport,
        registryDeps: regDeps,
        resolveRel: (from, spec) => {
          const resolved = path.resolve(path.dirname(from), spec);
          const logicalPath = fileToLogical(resolved);
          if (logicalPath) return logicalPath;
          // also accept extensionless matches against the index
          for (const ext of [".ts", ".tsx"]) {
            const withExt = fileToLogical(resolved + ext);
            if (withExt) return withExt;
          }
          return null;
        },
      });

      if (rewritten !== f.content) {
        // Pick up npm deps introduced/confirmed by the rewritten file too.
        for (const d of extractDependencies(rewritten))
          if (!PLATFORM_MODULES.has(d)) allNpm.add(d);
        f.content = rewritten;
      }

      // Detect imports we could not resolve at all.
      for (const imp of parseImportNodes(f.content)) {
        const s = imp.specifier;
        const resolvable =
          !s.startsWith(".") ||
          (abs !== null && fileToLogical(path.resolve(path.dirname(abs), s)) !== null);
        const fixed = byImport.has(s) || s.startsWith("@/registry/");
        if (s.startsWith("@/") && !fixed) unresolved.push(`${name}: ${s}`);
        else if (s.startsWith(".") && !resolvable && abs !== null) {
          const r = path.resolve(path.dirname(abs), s);
          if (![".ts", ".tsx", ""].some((e) => fs.existsSync(r + e)))
            unresolved.push(`${name}: ${s}`);
        }
      }
    }

    // Persist rewritten content back into the item record.
    const danglingReg = [...regDeps].filter((d) => d !== name && !items.has(d));
    for (const d of danglingReg) unresolved.push(`${name}: registry dep "${d}" (no item)`);
    item.content = files[0].content;
    item.dependencies = [...allNpm].filter((d) => !PLATFORM_MODULES.has(d));
    item.registryDependencies = [...regDeps].filter(
      (d) => d !== name && items.has(d),
    );
    (item.meta as Record<string, unknown>).files = files;
  }

  const uniq = [...new Set(unresolved)];
  if (uniq.length > 0) {
    console.warn(`  ! unresolved imports (${uniq.length}):`);
    for (const u of uniq.slice(0, 25)) console.warn(`      ${u}`);
    if (uniq.length > 25) console.warn(`      … and ${uniq.length - 25} more`);
    if (process.env.UIUX_DIAGNOSTICS === "1") {
      const diagnostics = path.join(ROOT, "packages/registry/src/unresolved.txt");
      fs.mkdirSync(path.dirname(diagnostics), { recursive: true });
      fs.writeFileSync(diagnostics, uniq.join("\n") + "\n", "utf8");
    }
  }
}

/* ------------------------------------------------------------------ *
 * emission
 * ------------------------------------------------------------------ */

function kebab(s: string): string {
  return s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

async function emit(items: Map<string, RawItem>) {
  fs.rmSync(REGISTRY_ITEMS, { recursive: true, force: true });
  fs.rmSync(REGISTRY_FILES, { recursive: true, force: true });
  fs.mkdirSync(REGISTRY_ITEMS, { recursive: true });
  fs.mkdirSync(REGISTRY_FILES, { recursive: true });

  const manifest: unknown[] = [];

  for (const [name, raw] of items) {
    const files = (raw.meta?.files ?? []) as {
      path: string;
      content: string;
      type?: string;
      target?: string;
      sourcePath?: string;
    }[];

    // Store each file body content-addressed under src/files/.
    const stored: {
      path: string;
      type: string;
      target?: string;
      content: string;
      source: string;
      sourcePath?: string;
    }[] = [];
    for (const f of files) {
      const hash = crypto.createHash("sha1").update(f.content).digest("hex").slice(0, 12);
      const rel = `${name}-${path.basename(f.path).replace(/\.(tsx?|css)$/, "")}-${hash}.ts`;
      await writeText(path.join(REGISTRY_FILES, rel), f.content);
      stored.push({
        path: f.path,
        type: f.type ?? "registry:tsx",
        target: f.target,
        content: `@file:${rel}`,
        source: raw.source,
        sourcePath: f.sourcePath,
      });
    }

    const metaTitle = raw.meta?.title;
    const meta =
      typeof metaTitle === "string" && metaTitle.length > 0
        ? { title: metaTitle }
        : undefined;

    const item = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name,
      type: raw.type,
      title: metaTitle ?? titleize(name),
      description: raw.description ?? "",
      file: stored[0]?.path,
      source: raw.source,
      category: raw.category,
      subcategory: raw.subcategory,
      tags: [raw.source, raw.category, raw.subcategory].filter(Boolean) as string[],
      dependencies: raw.dependencies,
      registryDependencies: raw.registryDependencies,
      cssVars: raw.cssVars,
      css: raw.css,
      meta,
      files: stored,
    };

    const parsed = RegistryItemSchema.safeParse(item);
    if (!parsed.success) {
      warn(`schema violation for "${name}": ${parsed.error.issues[0]?.message}`);
      continue;
    }
    await writeText(path.join(REGISTRY_ITEMS, `${name}.json`), JSON.stringify(parsed.data, null, 2));
    manifest.push(parsed.data);
  }

  manifest.sort((a, b) => (a as { name: string }).name.localeCompare((b as { name: string }).name));
  await writeText(
    path.join(REGISTRY_ITEMS, "../index.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        count: manifest.length,
        items: manifest.map((i) => {
          const it = i as RegistryItem;
          return {
            name: it.name,
            type: it.type,
            title: it.title,
            source: it.source,
            category: it.category,
            subcategory: it.subcategory,
            description: it.description,
            dependencies: it.dependencies,
            registryDependencies: it.registryDependencies,
            files: it.files?.map((f) => ({ path: f.path, type: f.type })),
          };
        }),
      },
      null,
      2,
    ),
  );

  const bySource = manifest.reduce<Record<string, number>>((acc, i) => {
    const s = (i as RegistryItem).source;
    acc[s] = (acc[s] ?? 0) + 1;
    return acc;
  }, {});
  const byType = manifest.reduce<Record<string, number>>((acc, i) => {
    const t = (i as RegistryItem).type;
    acc[t] = (acc[t] ?? 0) + 1;
    return acc;
  }, {});
  console.log(`\n✓ ${manifest.length} items emitted`);
  console.log(`  by source: ${JSON.stringify(bySource)}`);
  console.log(`  by type:   ${JSON.stringify(byType)}`);
  console.log(`  warnings:  ${warnings.length}`);
}

function titleize(s: string): string {
  return s
    .split(/[-_]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/* ------------------------------------------------------------------ */

async function main() {
  console.log("registry:sync — harvesting components\n");
  await ensureVendors();

  const magicui = await harvestMagicUi();
  const tailkit = await harvestTailKit();

  const merged = new Map([...magicui, ...tailkit]);
  // name-collision guard across sources
  const dupes = [...tailkit.keys()].filter((k) => magicui.has(k));
  if (dupes.length > 0) warn(`cross-source name collisions: ${dupes.join(", ")}`);

  console.log("\n→ rewriting imports across merged set");
  rewriteAll(merged);

  await emit(merged);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
