import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..")
const REGISTRY_PATH = path.join(ROOT, "registry.json")
const OUT_CORE = path.join(ROOT, "public", "r")
const OUT_NEXT = path.join(ROOT, "public", "r", "next")

const FORBIDDEN_PATTERNS = [
  /from\s+["']next\//,
  /from\s+["']@tanstack\/react-router["']/,
  /from\s+["']@inertiajs\/react["']/,
  /from\s+["']react-router-dom["']/,
  /^\s*["']use server["']/m,
]

const CLIENT_TRIGGER_PATTERN =
  /\b(useState|useEffect|useRef|useMemo|useCallback|useReducer|useContext|onClick|onChange|onSubmit|window\.|document\.)\b/

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function rewriteRegistryImports(source) {
  return source
    .replaceAll("@/registry/lib/utils", "@/lib/utils")
    .replaceAll("@/registry/ui/", "@/components/ui/")
    .replaceAll("@/registry/blocks/", "@/components/blocks/")
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf-8"))
  const items = manifest.items ?? []

  fs.rmSync(OUT_CORE, { recursive: true, force: true })
  ensureDir(OUT_CORE)
  ensureDir(OUT_NEXT)

  const violations = []
  const coreIndex = []
  const nextIndex = []

  for (const item of items) {
    const coreFiles = []
    const nextFiles = []

    for (const file of item.files) {
      const fullPath = path.join(ROOT, file.path)
      if (!fs.existsSync(fullPath)) {
        violations.push(`${item.name}: missing file ${file.path}`)
        continue
      }

      const raw = fs.readFileSync(fullPath, "utf-8")

      for (const pattern of FORBIDDEN_PATTERNS) {
        if (pattern.test(raw)) {
          violations.push(
            `${item.name} (${file.path}): forbidden framework import matched ${pattern}`
          )
        }
      }

      const rewritten = rewriteRegistryImports(raw)
      const needsClient =
        file.path.endsWith(".tsx") && CLIENT_TRIGGER_PATTERN.test(rewritten)
      const nextContent =
        needsClient && !rewritten.trimStart().startsWith('"use client"')
          ? `"use client"\n\n${rewritten}`
          : rewritten

      coreFiles.push({
        path: file.target ?? file.path,
        content: rewritten,
        type: file.type,
        target: file.target,
      })

      nextFiles.push({
        path: file.target ?? file.path,
        content: nextContent,
        type: file.type,
        target: file.target,
      })
    }

    const basePayload = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      dependencies: item.dependencies ?? [],
      registryDependencies: item.registryDependencies ?? [],
    }

    fs.writeFileSync(
      path.join(OUT_CORE, `${item.name}.json`),
      JSON.stringify({ ...basePayload, files: coreFiles }, null, 2) + "\n"
    )
    fs.writeFileSync(
      path.join(OUT_NEXT, `${item.name}.json`),
      JSON.stringify({ ...basePayload, files: nextFiles }, null, 2) + "\n"
    )

    coreIndex.push({ name: item.name, type: item.type, title: item.title })
    nextIndex.push({ name: item.name, type: item.type, title: item.title })
  }

  if (violations.length > 0) {
    console.error("Registry coupling violations found:")
    for (const v of violations) console.error("  -", v)
    process.exit(1)
  }

  fs.writeFileSync(
    path.join(OUT_CORE, "registry.json"),
    JSON.stringify({ name: "screed-ui", target: "react-tanstack-laravel", items: coreIndex }, null, 2) + "\n"
  )
  fs.writeFileSync(
    path.join(OUT_NEXT, "registry.json"),
    JSON.stringify({ name: "screed-ui-next", target: "nextjs-app-router", items: nextIndex }, null, 2) + "\n"
  )

  console.log(
    `Built ${items.length} registry items -> public/r/ (@screed) and public/r/next/ (@screed-next)`
  )
}

main()
