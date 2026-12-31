# Screed-UI — Laravel + Inertia + React Starter Blueprint

Drop-in starter files for a Laravel (Inertia v2/v3 + React 19 + Tailwind v4) project consuming the exact same `@screed` registry blocks.

## Quick Setup

```bash
# 1. Start from Laravel React starter kit (with Inertia + Fortify/Wayfinder if desired)

# 2. Merge components.json from this folder (already pointed at https://screed-ui.vercel.app)

# 3. Install core Screed-UI blocks straight into resources/js/
pnpm dlx shadcn@latest add @screed/dashboard-shell @screed/kpi-cards @screed/area-chart-card @screed/data-table @screed/auth-card

# 4. Copy resources/js/pages/* and routes/web.php snippets below
```
