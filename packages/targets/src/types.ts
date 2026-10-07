import type { Framework, RegistryFile, RegistryItem } from "@uif/registry-core"

/**
 * A file the adapter wants to materialize in the consumer project.
 *
 * `target` is the resolved install path, relative to the consumer's alias
 * root. It honors registry-core's framework-aware target resolution
 * (`targetMap[framework]` > `target` > derived from `path`), so the same
 * item can install to different locations per target without touching the
 * framework-agnostic schema.
 */
export interface PlannedFile {
  target: string
  content: string
  type: RegistryFile["type"]
}

/** Everything an adapter needs to plan an installation. */
export interface AdapterContext {
  /** Consumer project root. Empty string for plan-only / preview use. */
  root: string
  /** Resolve a registry item name to an item (for dependency closure). */
  lookupItem?: (name: string) => RegistryItem | undefined
  /** npm packages already present in the consumer project. */
  existingDependencies?: string[]
  /** Skip writing; only compute the plan. */
  dryRun?: boolean
}

/**
 * The outcome of asking an adapter to install an item.
 *
 * `supported: false` means the target cannot consume the item yet — the
 * `notes` list the conversion gaps (e.g. React/TSX -> Vue SFC). Consumers
 * should never write files for a plan with `supported: false`.
 */
export interface AdapterPlan {
  supported: boolean
  notes: string[]
  files: PlannedFile[]
  /** npm packages to install (platform modules excluded). */
  dependencies: string[]
  /** registry item names to install, closure-expanded (local registry). */
  registryDependencies: string[]
}

/**
 * Contract every target must implement.
 *
 * The registry schema stays framework-agnostic; adapters translate a
 * registry item into target-specific plans. New targets (html, vue, …)
 * register here and stay isolated behind this boundary.
 */
export interface TargetAdapter {
  /** One of registry-core's FRAMEWORKS ("react" | "vue" | "html"). */
  id: Framework
  /** Human-readable label, e.g. "React 19 (TSX)". */
  label: string
  plan(item: RegistryItem, ctx: AdapterContext): AdapterPlan
}