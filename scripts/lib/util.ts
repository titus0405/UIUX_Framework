import { promises as fs } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const thisDir = path.dirname(fileURLToPath(import.meta.url))

/** Repository root (…/UIUX_Framework). */
export const ROOT = path.resolve(thisDir, "..", "..")
export const VENDOR_DIR = path.join(ROOT, "vendor")
export const REGISTRY_PKG = path.join(ROOT, "packages", "registry")
export const REGISTRY_FILES = path.join(REGISTRY_PKG, "src", "files")
export const REGISTRY_ITEMS = path.join(REGISTRY_PKG, "src", "items")
export const REGISTRY_DIST = path.join(REGISTRY_PKG, "dist")
export const WEB_DIR = path.join(ROOT, "apps", "web")

export async function ensureDir(dir: string): Promise<void> {
  await fs.mkdir(dir, { recursive: true })
}

export async function rmrf(target: string): Promise<void> {
  await fs.rm(target, { recursive: true, force: true })
}

/** Write a file only when its content changed. Returns true when written. */
export async function writeText(file: string, content: string): Promise<boolean> {
  await ensureDir(path.dirname(file))
  try {
    const current = await fs.readFile(file, "utf8")
    if (current === content) return false
  } catch {
    // missing file — fall through to write
  }
  await fs.writeFile(file, content, "utf8")
  return true
}

export async function readText(file: string): Promise<string> {
  return fs.readFile(file, "utf8")
}

export async function readJSON<T>(file: string): Promise<T> {
  return JSON.parse(await fs.readFile(file, "utf8")) as T
}

export async function writeJSON(file: string, value: unknown): Promise<boolean> {
  return writeText(file, `${JSON.stringify(value, null, 2)}\n`)
}

export async function exists(file: string): Promise<boolean> {
  try {
    await fs.access(file)
    return true
  } catch {
    return false
  }
}

/** Recursively collect files under `dir` matching any of `exts`. */
export async function walk(dir: string, exts?: string[]): Promise<string[]> {
  const out: string[] = []
  let entries
  try {
    entries = await fs.readdir(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue
      out.push(...(await walk(full, exts)))
    } else if (!exts || exts.includes(path.extname(entry.name))) {
      out.push(full)
    }
  }
  return out
}

/** Convert an arbitrary identifier/filename to kebab-case. */
export function kebab(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_./\\]+/g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
}

/** `bento grid` / `bento-grid` / `bentoGrid` → `BentoGrid`. */
export function pascal(input: string): string {
  return kebab(input)
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}

export function titleCase(input: string): string {
  return kebab(input)
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

/**
 * Allocates globally unique kebab-case item names across all sources.
 * On collision tries meaningful prefixes before numeric suffixes.
 */
export class NameAllocator {
  private taken = new Set<string>()

  isTaken(name: string): boolean {
    return this.taken.has(name)
  }

  reserve(name: string): void {
    this.taken.add(name)
  }

  alloc(base: string, prefixes: string[] = []): string {
    const clean = kebab(base) || "item"
    if (!this.taken.has(clean)) {
      this.taken.add(clean)
      return clean
    }
    for (const prefix of prefixes) {
      const candidate = kebab(`${prefix}-${clean}`)
      if (candidate && !this.taken.has(candidate)) {
        this.taken.add(candidate)
        return candidate
      }
    }
    let n = 2
    while (this.taken.has(`${clean}-${n}`)) n += 1
    const name = `${clean}-${n}`
    this.taken.add(name)
    return name
  }

  get size(): number {
    return this.taken.size
  }
}

const IMPORT_PATTERNS = [
  /(?:import|export)\s+(?:[\s\S]*?)\s+from\s*['"]([^'"]+)['"]/g,
  /import\s*['"]([^'"]+)['"]/g,
  /import\(\s*['"]([^'"]+)['"]\s*\)/g,
  /require\(\s*['"]([^'"]+)['"]\s*\)/g,
]

/**
 * Boolean mask marking every code offset that falls inside a template
 * literal (`` ` ... ` ``). Imports embedded in code samples/documented
 * strings must not be extracted as real dependencies.
 */
export function templateLiteralMask(code: string): boolean[] {
  const inside = new Array(code.length).fill(false)
  for (let i = 0; i < code.length; i++) {
    if (code.charCodeAt(i) !== 0x60) continue // `
    let j = i + 1
    while (j < code.length) {
      const c = code[j]
      if (c === "\\") {
        j += 2
        continue
      }
      if (c === "`") {
        j += 1
        break
      }
      if (c === "$" && code[j + 1] === "{") {
        // Skip a ${...} interpolation: braces may contain escaped chars;
        // nested backticks inside are rare — handled by the scan below.
        let depth = 1
        j += 2
        while (j < code.length && depth > 0) {
          const d = code[j]
          if (d === "{") depth += 1
          else if (d === "}") depth -= 1
          if (d === "\\") j += 1
          j += 1
        }
        continue
      }
      j += 1
    }
    if (j > code.length) j = code.length
    for (let k = i; k < j; k++) inside[k] = true
    i = j - 1
  }
  return inside
}

/** Extract every module specifier referenced by a source file. */
export function parseImports(code: string): string[] {
  const mask = templateLiteralMask(code)
  const specifiers = new Set<string>()
  for (const pattern of IMPORT_PATTERNS) {
    pattern.lastIndex = 0
    for (const match of code.matchAll(pattern)) {
      if (match[1] && !mask[match.index ?? 0]) specifiers.add(match[1])
    }
  }
  return [...specifiers]
}

export function isRelative(specifier: string): boolean {
  return specifier.startsWith("./") || specifier.startsWith("../") || specifier === "." || specifier === ".."
}

export function isAlias(specifier: string): boolean {
  return specifier.startsWith("@/")
}

/** npm package name for a bare specifier (`lodash/uniqueId` → `lodash`). */
export function npmPackageOf(specifier: string): string | null {
  if (isRelative(specifier) || isAlias(specifier)) return null
  if (specifier.startsWith("node:")) return null
  if (specifier.startsWith("#")) return null
  if (/[()]/.test(specifier)) return null // route-group artifacts, e.g. "@app/(auth)"
  const parts = specifier.split("/")
  if (specifier.startsWith("@")) return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : specifier
  return parts[0]
}

/** Modules guaranteed by the host framework — never emitted as npm deps. */
export const PLATFORM_MODULES = new Set([
  "react",
  "react-dom",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "next",
  "server-only",
  "client-only",
])

export function isPlatformModule(specifier: string): boolean {
  if (PLATFORM_MODULES.has(specifier)) return true
  return specifier.startsWith("next/")
}

/** Resolve an import path to an existing file, trying common extensions. */
export async function resolveImport(fromFile: string, specifier: string): Promise<string | null> {
  const base = path.resolve(path.dirname(fromFile), specifier)
  const candidates = [
    base,
    `${base}.tsx`,
    `${base}.ts`,
    `${base}.jsx`,
    `${base}.js`,
    `${base}.mjs`,
    path.join(base, "index.tsx"),
    path.join(base, "index.ts"),
    path.join(base, "index.jsx"),
    path.join(base, "index.js"),
  ]
  for (const candidate of candidates) {
    if (await exists(candidate)) {
      const stat = await fs.stat(candidate)
      if (stat.isFile()) return candidate
    }
  }
  return null
}

/** Parse npm dependencies out of source code (excluding platform + aliases). */
export function extractDependencies(code: string, extra: string[] = []): string[] {
  const deps = new Set(extra)
  for (const specifier of parseImports(code)) {
    if (isPlatformModule(specifier)) continue
    const pkg = npmPackageOf(specifier)
    if (pkg) deps.add(pkg)
  }
  return [...deps].sort()
}
