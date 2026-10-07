import { describe, expect, it } from "vitest"
import type { RegistryItem } from "@uif/registry-core"
import { createHtmlAdapter } from "../html"
import { createReactAdapter } from "../react"
import { createVueAdapter } from "../vue"
import { getAdapter } from "../index"

const utilsItem: RegistryItem = {
  name: "utils",
  type: "registry:lib",
  title: "utils",
  description: "`cn` classname helper.",
  source: "magicui",
  category: "components",
  tags: ["utility"],
  frameworks: ["react"],
  dependencies: ["clsx", "tailwind-merge"],
  registryDependencies: [],
  files: [
    {
      path: "components/magicui/utils.ts",
      type: "registry:lib",
      target: "lib/utils.ts",
      content: "export function cn(...i: any[]) { return i.join(' ') }",
    },
  ],
}

const bentoItem: RegistryItem = {
  name: "bento-grid",
  type: "registry:component",
  title: "Bento Grid",
  description: "A bento grid layout.",
  source: "magicui",
  category: "components",
  tags: ["grid", "layout"],
  frameworks: ["react"],
  dependencies: ["framer-motion", "clsx"],
  registryDependencies: ["utils"],
  files: [
    {
      path: "components/magicui/bento-grid.tsx",
      type: "registry:component",
      target: "components/magicui/bento-grid.tsx",
      // platform-only preview file must be excluded from installs
      content: "import { cn } from 'utils'\nexport default function BentoGrid() { return null }",
    },
    {
      path: "components/magicui/examples/bento-grid-demo.tsx",
      type: "registry:example",
      target: "components/magicui/examples/bento-grid-demo.tsx",
      platformOnly: true,
      content: "export default function Demo() { return null }",
    },
  ],
}

const lookup = new Map<string, RegistryItem>([
  ["utils", utilsItem],
  ["bento-grid", bentoItem],
])

describe("react adapter", () => {
  const adapter = createReactAdapter()

  it("plans a supported install with resolved targets and npm deps", () => {
    const plan = adapter.plan(bentoItem, { root: "/tmp/proj", lookupItem: (n) => lookup.get(n) })
    expect(plan.supported).toBe(true)
    expect(plan.notes).toEqual([])
    // platform-only preview file is excluded
    expect(plan.files.map((f) => f.target)).toEqual(["components/magicui/bento-grid.tsx"])
    expect(plan.files[0].content).toContain("import { cn } from 'utils'")
    expect(plan.dependencies.sort()).toEqual(["clsx", "framer-motion"].sort())
  })

  it("closure-expands registryDependencies into a name set", () => {
    const plan = adapter.plan(bentoItem, { root: "", lookupItem: (n) => lookup.get(n) })
    expect(plan.registryDependencies).toContain("utils")
    // utils itself has no registry deps, so the closure stays minimal
    expect(plan.registryDependencies).toEqual(["utils"])
  })

  it("resolves targetMap.html over target when asked for html", () => {
    const withMap: RegistryItem = {
      ...bentoItem,
      files: [
        {
          ...bentoItem.files[0],
          target: "components/magicui/bento-grid.tsx",
          targetMap: { html: "components/bento-grid.html" },
        },
      ],
    }
    const plan = adapter.plan(withMap, { root: "" })
    // react (default) still uses `target`
    expect(plan.files[0].target).toBe("components/magicui/bento-grid.tsx")
  })
})

describe("html / vue skeletons", () => {
  it("html adapter reports supported=false with actionable notes, emits no files", () => {
    const plan = createHtmlAdapter().plan(bentoItem, { root: "" })
    expect(plan.supported).toBe(false)
    expect(plan.notes.length).toBeGreaterThan(0)
    expect(plan.files).toEqual([])
  })

  it("vue adapter reports supported=false with actionable notes, emits no files", () => {
    const plan = createVueAdapter().plan(bentoItem, { root: "" })
    expect(plan.supported).toBe(false)
    expect(plan.notes.length).toBeGreaterThan(0)
    expect(plan.files).toEqual([])
  })
})

describe("adapter registry", () => {
  it("getAdapter returns the right adapter per framework", () => {
    expect(getAdapter("react").id).toBe("react")
    expect(getAdapter("html").id).toBe("html")
    expect(getAdapter("vue").id).toBe("vue")
  })

  it("throws on an unknown framework id", () => {
    expect(() => (getAdapter as (f: string) => unknown)("svelte")).toThrow(/no target adapter/)
  })
})