import path from "node:path"
import { execFileSync } from "node:child_process"
import { VENDOR_DIR, exists, ensureDir } from "./util"

export interface VendorRepo {
  name: string
  url: string
  dir: string
}

export const VENDORS: VendorRepo[] = [
  { name: "tail-kit", url: "https://github.com/Charlie85270/tail-kit.git", dir: path.join(VENDOR_DIR, "tail-kit") },
  { name: "magicui", url: "https://github.com/magicuidesign/magicui.git", dir: path.join(VENDOR_DIR, "magicui") },
]

/** Clone missing vendor repositories (shallow) so `registry:sync` is idempotent. */
export async function ensureVendors(): Promise<void> {
  await ensureDir(VENDOR_DIR)
  for (const repo of VENDORS) {
    const marker = path.join(repo.dir, ".git")
    if (await exists(marker)) continue
    console.log(`[sync] cloning ${repo.name} …`)
    execFileSync("git", ["clone", "--depth", "1", repo.url, repo.dir], { stdio: "inherit" })
  }
}
