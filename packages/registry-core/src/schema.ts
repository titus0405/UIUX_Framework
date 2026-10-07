import { z } from "zod"

/**
 * ------------------------------------------------------------------
 * UIUX Framework registry schema (extension of the shadcn/ui registry)
 * ------------------------------------------------------------------
 * Every entry stays compatible with the shadcn registry JSON format
 * (`name`, `type`, `files`, `dependencies`, `registryDependencies`,
 * `cssVars`, `css`, `tailwind`) while adding platform metadata:
 * source attribution, taxonomy, framework targets and preview info.
 *
 * The schema is intentionally framework agnostic: `frameworks` and
 * per-file `targetMap` allow the same entry to ship React, Vue or
 * plain-HTML files in the future without changing the shape.
 */

export const REGISTRY_ITEM_TYPES = [
  "registry:ui",
  "registry:block",
  "registry:component",
  "registry:lib",
  "registry:hook",
  "registry:page",
  "registry:template",
  "registry:style",
  "registry:example",
] as const

/** File-level types (allowed on `files[].type`). Superset of item types. */
export const REGISTRY_FILE_TYPES = [
  ...REGISTRY_ITEM_TYPES,
  "registry:tsx",
  "registry:css",
  "registry:mdx",
] as const

export const FRAMEWORKS = ["react", "vue", "html"] as const

/** Known upstream sources for harvested components. */
export const SOURCES = ["magicui", "tailkit", "shadcn", "uif"] as const

export const CATEGORIES = [
  "sections",
  "components",
  "animations",
  "text",
  "patterns",
  "mockups",
  "navigation",
  "forms",
  "commerce",
  "data",
  "layout",
  "templates",
  "styles",
] as const

export const RegistryFileSchema = z.object({
  /** Path relative to the registry root (used as unique key inside the item). */
  path: z.string().min(1),
  /** Raw file content. Inlined only in the built `/r/{name}.json` artifacts. */
  content: z.string().optional(),
  type: z.enum(REGISTRY_FILE_TYPES),
  /**
   * Install target relative to the consumer alias root, e.g.
   * `components/magicui/bento-grid.tsx`.
   */
  target: z.string().optional(),
  /**
   * Framework specific install targets. Keys are framework ids
   * (react | vue | html). Falls back to `target`.
   */
  targetMap: z.record(z.string()).optional(),
  /**
   * Optional platform-only path: the file participates in the registry but
   * is not written to disk on install (used for previews/demos metadata).
   */
  platformOnly: z.boolean().optional(),
})

export type RegistryFile = z.infer<typeof RegistryFileSchema>

export const RegistryItemSchema = z.object({
  /** Kebab-case unique id, also the shadcn item name. */
  name: z.string().regex(/^[a-z0-9][a-z0-9-]*$/, "name must be kebab-case"),
  type: z.enum(REGISTRY_ITEM_TYPES),
  title: z.string().min(1),
  description: z.string().default(""),

  /** Upstream author of the code. */
  source: z.enum(SOURCES),
  /** Unified taxonomy — independent from upstream grouping. */
  category: z.enum(CATEGORIES),
  /** Free-form sub-grouping, e.g. tail-kit's `cta` inside `sections`. */
  subcategory: z.string().optional(),
  tags: z.array(z.string()).default([]),

  /**
   * Frameworks this entry can be installed into. React today; vue/html
   * become populated as adapters land.
   */
  frameworks: z.array(z.enum(FRAMEWORKS)).default(["react"]),

  /** npm dependencies required by the files. */
  dependencies: z.array(z.string()).default([]),
  /** Other registry items this entry depends on (names or absolute URLs). */
  registryDependencies: z.array(z.string()).default([]),

  files: z.array(RegistryFileSchema).min(1),

  /**
   * Path of the file that renders the live preview for this item
   * (a demo component or a generated wrapper). Platform metadata —
   * never shipped to consumers.
   */
  preview: z.string().optional(),
  /** Relative path of the item's primary source file. */
  entry: z.string().optional(),

  cssVars: z.record(z.record(z.string())).optional(),
  /**
   * Raw CSS contributions (keyframes, utility classes). Values may be a
   * plain CSS string or a nested rule object depending on the upstream.
   */
  css: z.record(z.unknown()).optional(),
  tailwind: z
    .object({
      config: z.record(z.unknown()).optional(),
    })
    .optional(),
  meta: z.record(z.string()).optional(),
  homepage: z.string().optional(),
})

export type RegistryItem = z.infer<typeof RegistryItemSchema>
export type RegistryItemType = RegistryItem["type"]
export type Framework = (typeof FRAMEWORKS)[number]
export type Source = RegistryItem["source"]
export type Category = RegistryItem["category"]

/** Catalog entry returned by `/r/index.json` — metadata only, no file bodies. */
export interface RegistryIndexItem {
  name: string
  type: RegistryItemType
  title: string
  description: string
  source: Source
  category: Category
  subcategory?: string
  tags: string[]
  frameworks: Framework[]
  dependencies: string[]
  registryDependencies: string[]
  fileCount: number
  hasPreview: boolean
}

export interface RegistryIndex {
  name: string
  homepage: string
  version: string
  items: RegistryIndexItem[]
  generatedAt: string
}

/** A file resolved for installation by CLI/target adapters. */
export interface ResolvedFile {
  path: string
  target: string
  content: string
  type: RegistryFile["type"]
}

export interface ResolvedItem {
  item: RegistryItem
  files: ResolvedFile[]
  dependencies: string[]
  registryDependencies: string[]
}
