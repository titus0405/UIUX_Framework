import type { Framework } from "@uif/registry-core"
import { createHtmlAdapter } from "./html"
import { createReactAdapter } from "./react"
import type { TargetAdapter } from "./types"
import { createVueAdapter } from "./vue"

export * from "./types"
export { planFiles, expandRegistryDependencies } from "./planner"
export { createReactAdapter } from "./react"
export { createHtmlAdapter } from "./html"
export { createVueAdapter } from "./vue"

/**
 * Built-in target adapter factories. Kept as factories (not singletons)
 * so callers may hold isolated instances per framework and tests stay
 * independent.
 */
const FACTORIES: Record<Framework, () => TargetAdapter> = {
  react: createReactAdapter,
  vue: createVueAdapter,
  html: createHtmlAdapter,
}

/** Framework -> adapter for the built-in targets. Throws on unknown ids. */
export function getAdapter(framework: Framework): TargetAdapter {
  const factory = FACTORIES[framework]
  if (!factory) throw new Error(`no target adapter registered for "${framework}"`)
  return factory()
}