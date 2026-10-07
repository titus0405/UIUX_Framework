import type { RegistryItem } from "@uif/registry-core"
import type { AdapterContext, AdapterPlan, TargetAdapter } from "./types"

/**
 * Vue adapter — contract-ready skeleton.
 *
 * Same posture as the HTML adapter: the registry can describe Vue targets
 * today, but sources are React/TSX and an SFC conversion pipeline is
 * future work, so the adapter reports `supported: false`.
 */
export function createVueAdapter(): TargetAdapter {
  return {
    id: "vue",
    label: "Vue 3 (SFC)",
    plan(item: RegistryItem, _ctx: AdapterContext): AdapterPlan {
      return {
        supported: false,
        notes: [
          `Sources for "${item.name}" (${item.source}) are React/TSX — no React→Vue SFC converter yet.`,
          "Once one lands, registry-core `resolveTarget` honors targetMap.vue for per-file targets.",
        ],
        files: [],
        dependencies: [],
        registryDependencies: [],
      }
    },
  }
}