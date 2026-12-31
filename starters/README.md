# Starters & Framework Adapters

UI primitives, sections, and layout blocks live once in `src/registry/` (pure React, zero router coupling).

This directory is reserved for thin starter templates and framework-specific wiring:
- `tanstack-start/` — TanStack Start starter shell with typed routes & loader conventions
- `laravel-inertia/` — Laravel + Inertia + React (`useForm`, Wayfinder, Fortify) starter shell
- `nextjs/` (optional) — Next.js App Router adapter using `@screed-next`
