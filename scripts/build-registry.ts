/**
 * registry:build — compile the harvested registry (packages/registry/src)
 * into app-consumable artifacts under apps/web/lib/generated/:
 *
 *   registry.json     shadcn-compatible aggregate registry (content inlined)
 *   catalog.json      lightweight metadata catalog for the web UI
 *   deps.json         union of all npm dependencies across items
 *   preview-map.json  item -> preview module decision (magicui vs tailkit)
 *   magicui/<item>/   flat, self-contained source tree (imports rewritten)
 *   tailkit/**        mirrored Tail-Kit source tree (verbatim)
 *   ui/**             shadcn primitives copied from vendor/magicui
 *   previews/<name>.tsx  thin "use client" wrapper per item for live preview
 *   previews/stub.tsx    graceful fallback rendered on error/missing
 *
 * The generated dir is gitignored; every file is derived data.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  ROOT,
  REGISTRY_FILES,
  REGISTRY_ITEMS,
  WEB_DIR,
  ensureDir,
  rmrf,
  writeText,
  writeJSON,
  readJSON,
  walk,
  kebab,
  npmPackageOf,
} from "./lib/util";
import type { RegistryItem } from "../packages/registry-core/src/schema";
const GEN = path.join(WEB_DIR, "lib", "generated");
const MAGICUI_FLAT = path.join(GEN, "magicui");
const TAILKIT_TREE = path.join(GEN, "tailkit");
const PREVIEWS = path.join(GEN, "previews");

const MAGICUI_WWW = path.join(ROOT, "vendor/magicui/apps/www");
const MAGICUI_UI = path.join(MAGICUI_WWW, "components/ui");
const TAILKIT_KIT = path.join(ROOT, "vendor/tail-kit/components/kit");

const WARN: string[] = [];
const warn = (m: string) => WARN.push(m);

/* ------------------------------------------------------------------ *
 * helpers
 * ------------------------------------------------------------------ */

function resolveFileBody(content: string): string {
  if (!content.startsWith("@file:")) return content;
  const rel = content.slice("@file:".length);
  const abs = path.join(REGISTRY_FILES, rel);
  if (fs.existsSync(abs)) return fs.readFileSync(abs, "utf8");
  warn(`missing file body ${rel}`);
  return "";
}

function hasDefaultExport(code: string): boolean {
  return /export\s+default\b/.test(code);
}

const SPEC_RE =
  /(\bimport\b[\s\S]*?\bfrom\s*|import\s*|\bexport\s+[\s\S]*?\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*)(['"])([^'"]+?)\2/g;

/**
 * Rewrite module specifiers in `code`. `map` maps an exact specifier to its
 * replacement. Specifiers inside template literals (documented code samples)
 * are skipped. Returns [rewrittenCode, matched, skipped].
 */
function rewriteSpecifiers(
  code: string,
  map: Map<string, string>,
): { code: string; changed: number; skipped: string[] } {
  const mask = templateLiteralMaskFor(code);
  const edits: { start: number; end: number; text: string }[] = [];
  const skipped: string[] = [];
  let changed = 0;
  for (const m of code.matchAll(SPEC_RE)) {
    const spec = m[3];
    const idx = m.index ?? 0;
    if (m[1] && mask[idx]) continue;
    const repl = map.get(spec);
    if (!repl) continue;
    // Only rewrite the specifier token itself.
    const quoteStart = code.indexOf(m[2], m.index! + m[1].length);
    const specStart = quoteStart + 1;
    const specEnd = specStart + spec.length;
    edits.push({ start: specStart, end: specEnd, text: repl });
    changed += 1;
  }
  if (mask.some(Boolean)) skipped.push("template-literals");
  for (const e of edits.reverse()) {
    code = code.slice(0, e.start) + e.text + code.slice(e.end);
  }
  return { code, changed, skipped };
}

function templateLiteralMaskFor(code: string): boolean[] {
  const inside = new Array(code.length).fill(false);
  for (let i = 0; i < code.length; i++) {
    if (code.charCodeAt(i) !== 0x60) continue;
    let j = i + 1;
    while (j < code.length) {
      const c = code[j];
      if (c === "\\") { j += 2; continue; }
      if (c === "`") { j += 1; break; }
      if (c === "$" && code[j + 1] === "{") {
        let depth = 1;
        j += 2;
        while (j < code.length && depth > 0) {
          const d = code[j];
          if (d === "{") depth += 1;
          else if (d === "}") depth -= 1;
          if (d === "\\") j += 1;
          j += 1;
        }
        continue;
      }
      j += 1;
    }
    if (j > code.length) j = code.length;
    for (let k = i; k < j; k++) inside[k] = true;
    i = j - 1;
  }
  return inside;
}

function isBare(spec: string): boolean {
  return !spec.startsWith(".") && !spec.startsWith("@/") && !spec.startsWith("#");
}

/* ------------------------------------------------------------------ *
 * main
 * ------------------------------------------------------------------ */

async function main() {
  const started = Date.now();
  await rmrf(GEN);
  await ensureDir(GEN);
  await ensureDir(MAGICUI_FLAT);
  await ensureDir(TAILKIT_TREE);
  await ensureDir(PREVIEWS);

  const itemFiles = (await walk(REGISTRY_ITEMS, [".json"])).filter(
    (f) => !f.endsWith("index.json"),
  );
  const items: RegistryItem[] = [];
  for (const f of itemFiles) items.push(await readJSON<RegistryItem>(f));
  items.sort((a, b) => a.name.localeCompare(b.name));
  const byName = new Map(items.map((i) => [i.name, i]));
  const magicuiNames = new Set(
    items.filter((i) => i.source === "magicui" || i.files.some((f) => f.path.startsWith("components/magicui/"))).map((i) => i.name),
  );

  /* ---------- shadcn-compatible aggregate registry.json ---------- */
  const registryItems = items.map((item) => ({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    source: item.source,
    category: item.category,
    subcategory: item.subcategory,
    tags: item.tags,
    frameworks: item.frameworks,
    dependencies: item.dependencies,
    registryDependencies: item.registryDependencies,
    cssVars: item.cssVars,
    css: item.css,
    tailwind: item.tailwind,
    meta: item.meta,
    files: item.files.map((f) => ({
      path: f.path,
      type: f.type,
      target: f.target,
      content: resolveFileBody(f.content ?? ""),
    })),
  }));
  await writeJSON(
    path.join(GEN, "registry.json"),
    {
      name: "uif-framework",
      homepage: "https://uiuxframework.dev",
      version: "0.1.0",
      items: registryItems,
    },
  );

  /* ---------- catalog.json for the web UI ---------- */
  await writeJSON(path.join(GEN, "catalog.json"), {
    name: "uif-framework",
    version: "0.1.0",
    generatedAt: new Date().toISOString(),
    count: items.length,
    items: items.map((i) => ({
      name: i.name,
      type: i.type,
      title: i.title,
      description: i.description,
      source: i.source,
      category: i.category,
      subcategory: i.subcategory,
      tags: i.tags,
      frameworks: i.frameworks,
      dependencies: i.dependencies,
      registryDependencies: i.registryDependencies,
      fileCount: i.files.length,
      hasPreview: i.files.length > 0,
    })),
  });

  /* ---------- dependency union deps.json ---------- */
  const deps = new Set<string>();
  const PLATFORM = new Set(["react", "react-dom", "next", "server-only", "client-only"]);
  for (const item of items) {
    for (const d of item.dependencies) {
      // npmPackageOf rejects aliases, relative specifiers, platform
      // modules and route-group artifacts like "@app/(auth)" that never
      // correspond to a real npm package.
      const pkg = npmPackageOf(d);
      if (!pkg || PLATFORM.has(pkg)) continue;
      if (d === "utils" || magicuiNames.has(pkg)) continue;
      deps.add(pkg);
    }
  }
  // ui primitives copied from vendor/magicui may import from these.
  for (const d of [
    "lucide-react",
    "class-variance-authority",
    "clsx",
    "tailwind-merge",
    "@radix-ui/react-slot",
    "@radix-ui/react-icons",
    "tw-animate-css",
  ]) {
    deps.add(d);
  }
  await writeJSON(path.join(GEN, "deps.json"), [...deps].sort());

  /* ---------- magicui flat preview tree ---------- */
  const importsMap = new Map<string, string>(); // bare item name -> ./name
  for (const name of magicuiNames) importsMap.set(name, `./${name}`);

  const magicuiItems = items.filter((i) => magicuiNames.has(i.name));
  for (const item of magicuiItems) {
    const dir = path.join(MAGICUI_FLAT, item.name);
    await ensureDir(dir);
    const primary = item.files[0];
    const placed: string[] = [];
    let needsLocalUtils = false;
    for (const f of item.files) {
      const body = resolveFileBody(f.content ?? "");
      let rewrittenCode = body;
      // Map bare "utils" to local ./utils in the flat layout
      rewrittenCode = rewrittenCode
        .replace(/from\s+["']utils["']/g, 'from "./utils"')
        .replace(/from\s+["']@\/lib\/utils["']/g, 'from "./utils"')
        .replace(/from\s+["']@\/registry\/magicui\/utils["']/g, 'from "./utils"');
      const { code: rewritten, changed } = rewriteSpecifiers(rewrittenCode, importsMap);
      const relBase = f.path.replace(/^components\/magicui\//, "");
      const rel = relBase || `${kebab(item.name)}.tsx`;
      const abs = path.join(dir, rel);
      if (rewritten.includes('from "./utils"') || rewritten.includes("from './utils'")) {
        needsLocalUtils = true;
      }
      await writeText(abs, rewritten);
      placed.push(rel);
      void changed;
    }
    if (needsLocalUtils) {
      const utilsSrc = path.join(GEN, "magicui/utils/utils.ts");
      if (fs.existsSync(utilsSrc)) {
        const utilsBody = fs.readFileSync(utilsSrc, "utf8");
        await writeText(path.join(dir, "utils.ts"), utilsBody);
        // Also copy into any subdirs that contain .tsx files (examples/, etc.)
        for (const abs of placed) {
          const p = path.join(dir, abs);
          const subdir = path.dirname(p);
          if (subdir !== dir) {
            await ensureDir(subdir);
            await writeText(path.join(subdir, "utils.ts"), utilsBody);
          }
        }
      }
    }
    // index barrel: re-export primary (named + optional default)
    const rel = (primary.path.replace(/^components\/magicui\//, "") || `${kebab(item.name)}.tsx`);
    let index = `// generated barrel for registry item "${item.name}"\n`;
    index += `export * from "./${rel.replace(/\.(ts|tsx)$/, "")}"\n`;
    const body = resolveFileBody(primary.content ?? "");
    if (hasDefaultExport(body)) index += `import Primary from "./${rel.replace(/\.(ts|tsx)$/, "")}"\n`;
    index += `export const __registryName = ${JSON.stringify(item.name)}\n`;
    if (hasDefaultExport(body)) index += `export default Primary\n`;
    await writeText(path.join(dir, "index.tsx"), index);
    void placed;
  }

  /* ---------- tailkit mirrored tree (verbatim) ---------- */
  const kitFiles = await walk(TAILKIT_KIT);
  for (const abs of kitFiles) {
    const rel = path.relative(TAILKIT_KIT, abs);
    const dst = path.join(TAILKIT_TREE, rel);
    await ensureDir(path.dirname(dst));
    await writeText(dst, fs.readFileSync(abs, "utf8"));
  }

  /* ---------- ui primitives from vendor/magicui ---------- */
  if (fs.existsSync(MAGICUI_UI)) {
    const uiFiles = await walk(MAGICUI_UI, [".tsx", ".ts"]);
    for (const abs of uiFiles) {
      const rel = path.relative(MAGICUI_UI, abs);
      const dst = path.join(GEN, "ui", rel);
      await ensureDir(path.dirname(dst));
      const body = fs.readFileSync(abs, "utf8");
      // Keep relative imports intact; make sure local imports resolve.
      await writeText(dst, body);
    }
  }

  /* ---------- preview-map.json + preview wrappers ---------- */
  const previewMap: Record<
    string,
    { source: string; type: string; kind: "magicui" | "tailkit"; module: string }
  > = {};
  for (const item of items) {
    if (item.files.length === 0) continue;
    if (item.source === "magicui") {
      previewMap[item.name] = {
        source: item.source,
        type: item.type,
        kind: "magicui",
        module: `../../magicui/${item.name}/index`,
      };
    } else {
      const primary = item.files[0];
      const rel = primary.path.replace(/^components\/tailkit\//, "");
      previewMap[item.name] = {
        source: item.source,
        type: item.type,
        kind: "tailkit",
        module: `../../tailkit/${rel.replace(/\.(ts|tsx)$/, "")}`,
      };
    }
  }
  await writeJSON(path.join(GEN, "preview-map.json"), previewMap);

  /* ---------- preview marker file used by the app ---------- */
  await writeText(
    path.join(GEN, "README.md"),
    [
      "# generated",
      "",
      "Auto-generated by `pnpm registry:build`. Do not edit — run the build script to regenerate.",
      `${items.length} items · ${magicuiItems.length} magicui · ${items.length - magicuiItems.length} tailkit`,
      "",
      ...WARN.map((w) => `- warn: ${w}`),
    ].join("\n"),
  );

  console.log(`✓ registry build in ${Date.now() - started}ms`);
  console.log(`  items: ${items.length} (magicui ${magicuiItems.length}, tailkit ${items.length - magicuiItems.length})`);
  console.log(`  npm deps: ${deps.size}`);
  if (WARN.length) {
    console.log(`  warnings: ${WARN.length}`);
    for (const w of WARN.slice(0, 20)) console.log(`    - ${w}`);
  }
}

/* util shims — keep build-registry self-contained */

main().catch((err) => {
  console.error(err);
  process.exit(1);
});