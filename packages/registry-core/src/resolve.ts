import type { Framework, RegistryFile, RegistryItem, ResolvedFile, ResolvedItem } from "./schema"

/**
 * Resolve the on-disk target for a file given the consumer's framework.
 * Precedence: file.targetMap[framework] > file.target > derived from path.
 */
export function resolveTarget(file: RegistryFile, framework: Framework): string {
  const mapped = file.targetMap?.[framework]
  if (mapped) return mapped
  if (file.target) return file.target
  return file.path.replace(/^registry\//, "")
}

/**
 * Resolve an item for installation: every file gets its target for the
 * requested framework, npm deps and registry deps are deduplicated.
 */
export function resolveItem(item: RegistryItem, framework: Framework = "react"): ResolvedItem {
  const files: ResolvedFile[] = item.files
    .filter((f) => !f.platformOnly)
    .map((f) => ({
      path: f.path,
      target: resolveTarget(f, framework),
      content: f.content ?? "",
      type: f.type,
    }))

  return {
    item,
    files,
    dependencies: [...new Set(item.dependencies)],
    registryDependencies: [...new Set(item.registryDependencies)],
  }
}

/**
 * Expand a `registryDependencies` entry to a bare item name.
 * Accepts: "button", "https://host/r/button", "https://host/r/button.json".
 * Absolute URLs pointing at *other* registries are returned as-is so the
 * caller can decide whether to fetch them.
 */
export function toRegistryDependencyName(dep: string): string | null {
  if (!dep) return null
  if (/^https?:\/\//i.test(dep)) {
    try {
      const url = new URL(dep)
      const last = url.pathname.split("/").filter(Boolean).pop()
      return last ? last.replace(/\.json$/, "") : null
    } catch {
      return null
    }
  }
  return dep.replace(/\.json$/, "")
}

/** Build the full dependency closure of item names (local registry only). */
export function dependencyClosure(
  names: string[],
  lookup: (name: string) => RegistryItem | undefined,
): string[] {
  const seen = new Set<string>()
  const queue = [...names]
  while (queue.length > 0) {
    const name = queue.shift()!
    if (seen.has(name)) continue
    const item = lookup(name)
    if (!item) continue
    seen.add(name)
    for (const dep of item.registryDependencies) {
      const bare = toRegistryDependencyName(dep)
      if (bare && !seen.has(bare)) queue.push(bare)
    }
  }
  return [...seen]
}
