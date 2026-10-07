import {
  dependencyClosure,
  resolveItem,
  toRegistryDependencyName,
  type Framework,
  type RegistryItem,
} from "@uif/registry-core"
import type { PlannedFile } from "./types"

/**
 * Map a registry item's resolved files to planned install targets for a
 * framework. Delegates target resolution to registry-core (`resolveItem`),
 * which already honors `targetMap[framework]` > `target` > derived path.
 * Platform-only files are excluded.
 */
export function planFiles(item: RegistryItem, framework: Framework): PlannedFile[] {
  return resolveItem(item, framework).files.map((f) => ({
    target: f.target,
    content: f.content,
    type: f.type,
  }))
}

/**
 * Expand a list of `registryDependencies` entries (names or absolute URLs)
 * into the full local closure of registry item names. Unknown items are
 * skipped — the caller decides how to surface them.
 */
export function expandRegistryDependencies(
  names: string[],
  lookupItem?: (name: string) => RegistryItem | undefined,
): string[] {
  const lookup = lookupItem ?? (() => undefined)
  const bare = names
    .map(toRegistryDependencyName)
    .filter((n): n is string => Boolean(n))
  return dependencyClosure(bare, lookup)
}