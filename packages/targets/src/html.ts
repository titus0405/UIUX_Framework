import type { RegistryItem } from "@uif/registry-core"
import type { AdapterContext, AdapterPlan, TargetAdapter } from "./types"

/**
 * HTML adapter — contract-ready skeleton.
 *
 * The registry schema already supports HTML targets (`FRAMEWORKS`
 * includes "html" and `targetMap.html` participates in target
 * resolution), but the harvested sources are React/TSX and no
 * JSX→HTML transpiler exists yet. This adapter is honest about that:
 * it reports `supported: false` and never emits files, while keeping the
 * interface consumers rely on.
 */
export function createHtmlAdapter(): TargetAdapter {
  return {
    id: "html",
    label: "HTML (static)",
    plan(item: RegistryItem, _ctx: AdapterContext): AdapterPlan {
      return {
        supported: false,
        notes: [
          `Sources for "${item.name}" (${item.source}) are React/TSX — no JSX→HTML transpiler yet.`,
          "Once a converter lands, registry-core `resolveTarget` honors targetMap.html for per-file targets.",
        ],
        files: [],
        dependencies: [],
        registryDependencies: [],
      }
    },
  }
}