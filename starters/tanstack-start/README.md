# Screed-UI — TanStack Start Starter Blueprint

Drop-in starter files for a lightweight TanStack Start + Vite + Tailwind v4 app wired to the `@screed` registry.

## Quick Setup

```bash
# 1. Create a new TanStack Start app (or copy these files into an existing one)
pnpm dlx shadcn@latest create --template start

# 2. Merge components.json from this folder (already pointed at https://screed-ui.vercel.app)

# 3. Install core Screed-UI dashboard & auth blocks
pnpm dlx shadcn@latest add @screed/dashboard-shell @screed/kpi-cards @screed/area-chart-card @screed/data-table @screed/auth-card

# 4. Copy src/routes/* from this folder into your project
```
