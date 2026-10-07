import { resolveItem } from "@uif/registry-core"
import type { RegistryItem } from "@uif/registry-core"
import { expandRegistryDependencies } from "./planner"
import type { AdapterContext, AdapterPlan, TargetAdapter } from "./types"

/**
 * React adapter — the primary target.
 *
 * Every harvested item (magicui + tail-kit) is an idiomatic React/TSX
 * module, so sources install verbatim. Dependency resolution:
 *   - `dependencies`        npm packages declared by the item
 *   - `registryDependencies` closure-expanded via registry-core
 */
export function createReactAdapter(): TargetAdapter {
  return {
    id: "react",
    label: "React 19 (TSX)",
    plan(item: RegistryItem, ctx: AdapterContext): AdapterPlan {
      const resolved = resolveItem(item, "react")
      return {
        supported: true,
        notes: [],
        files: resolved.files.map((f) => ({
          target: f.target,
          content: f.content,
          type: f.type,
        })),
        dependencies: resolved.dependencies,
        registryDependencies: expandRegistryDependencies(
          item.registryDependencies,
          ctx.lookupItem,
        ),
      }
    },
  }
}