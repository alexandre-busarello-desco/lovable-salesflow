# SalesFlow CRM — Dashboard

Build the Dashboard screen only, with full sidebar navigation shell. Other routes (Leads, Clientes, etc.) will be placeholder routes for now so the sidebar links are valid.

## Design system (src/styles.css)

- Primary: `#6C63FF` (oklch equivalent), with `--primary-foreground` white
- Sidebar tokens: dark navy `#1a1d29` background, muted foreground for inactive items, primary tint for active
- Main content background: `#f7f8fa` light gray, cards `#ffffff`
- Success green and destructive red tokens for KPI badges
- Font: Inter via Google Fonts in `__root.tsx` head
- Border radius default: `rounded-xl` (1rem)
- Subtle card shadow token: `--shadow-card`

## Routes

- `src/routes/__root.tsx` — wrap `<Outlet />` in a `SidebarProvider` + `AppSidebar` + main area
- `src/routes/index.tsx` — Dashboard (real content, replace placeholder)
- Stub routes (each renders a simple "Em breve" page so sidebar links work):
  `leads.tsx`, `clientes.tsx`, `oportunidades.tsx`, `atividades.tsx`, `relatorios.tsx`, `configuracoes.tsx`

## Components

- `src/components/AppSidebar.tsx` — dark sidebar
  - SalesFlow wordmark logo (text + small purple square icon)
  - Nav items with lucide icons: `LayoutDashboard, UserPlus, Users, Target, Activity, BarChart3, Settings`
  - Active state: primary background tint + primary text, using `useRouterState` pathname
  - Bottom: avatar (initials) + name "Ana Silva" + role "Sales Manager"
- `src/components/dashboard/TopBar.tsx` — title, date-range tabs (Hoje/7/30/90 dias) using shadcn Tabs, "Nova Atividade" Button (primary, with Plus icon)
- `src/components/dashboard/KpiCard.tsx` — props: icon, label, value, delta, deltaPositive
  - Renders 4 cards in a responsive grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-4`)
- `src/components/dashboard/RevenueChart.tsx` — Recharts `BarChart`, 6 months Jan–Jun, primary color bars with linear gradient fill, custom tooltip formatted as BRL
- `src/components/dashboard/LeadsChart.tsx` — Recharts `LineChart` with 2 lines (leads purple, converted green), legend, grid, tooltip
- `src/components/dashboard/ActivityFeed.tsx` — list of 6 hardcoded items from spec
  - Each row: colored circular icon badge (color per type), bold contact name, description, relative timestamp right-aligned, divider between

## Data

All hardcoded in component files for now (sample arrays for charts and activities matching the spec exactly).

## Libraries

- `recharts` (add via bun)
- lucide-react (already present)
- shadcn `button`, `card`, `tabs`, `avatar`, `badge` (already present)

## Layout

```text
┌───────────┬─────────────────────────────────────────┐
│           │ TopBar (title + date tabs + CTA)        │
│  Sidebar  ├─────────────────────────────────────────┤
│  (dark)   │ KPI x4                                  │
│           ├──────────────────┬──────────────────────┤
│           │ Revenue (bar)    │ Leads (line)         │
│           ├──────────────────┴──────────────────────┤
│           │ Últimas Atividades (feed)               │
└───────────┴─────────────────────────────────────────┘
```

## Out of scope

Backend, auth, real data, other screens' interiors.