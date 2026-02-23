# Tikal Electronics — Payment Decline Monitor

An interactive dashboard for support agents to understand payment decline reasons across Mexico, Guatemala, and Colombia. Processes and visualizes 15,000+ daily payment attempts with real-time filtering, anomaly detection, and comprehensive decline code explanations.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

### Dashboard Overview (`/`)
- **KPI Cards**: Total transactions, approval rate, declined count, top decline reason — with trend indicators
- **30-Day Trend Chart**: Dual area chart (approved vs declined) with anomaly detection markers
- **Decline Code Distribution**: Horizontal bar chart of top decline reasons by frequency
- **Country Breakdown**: Grouped bar chart + stats for Mexico, Colombia, Guatemala
- **Transaction Table**: Sortable, paginated table with CSV export functionality

### Decline Code Reference (`/decline-codes`)
- Full-text search across 15 decline codes by code, name, category, or keyword
- Expandable cards with detailed description, common causes, and step-by-step resolution instructions
- Category/severity badges for quick triage
- Real-time frequency stats from the current (filtered) dataset

### Processor Comparison (`/processors`)
- Side-by-side performance cards for all 4 processors (Prosa, Credibanco, Visanet, Kushki)
- Approval rate bar chart comparison
- Radar chart for multi-dimensional performance analysis
- Top decline codes per processor

### Global Filtering
- Filter by **country**, **processor**, **card brand**, and **transaction status**
- All filters apply globally across every chart, table, and metric
- Active filter count indicator and one-click reset

### Stretch Goals
- **Anomaly Detection**: Automatically flags days where decline rate exceeds 2 standard deviations above the mean
- **Processor Comparison**: Full dedicated page with radar charts and side-by-side metrics
- **CSV Export**: Download filtered transaction data for offline analysis

## Dataset

Realistic mock data with:
- **600+ transactions** across 30 days (Jan 24 – Feb 22, 2026)
- **65-75% approval rate** with daily variance
- **15 distinct decline codes** with weighted frequency distribution
- **3 countries**: Mexico (50%), Colombia (30%), Guatemala (20%)
- **4 processors**: Prosa, Credibanco, Visanet, Kushki (mapped to regions)
- **3 card brands**: Visa, Mastercard, Amex
- **10 merchant categories** including recurring transactions
- Seeded PRNG for reproducible results

## Tech Stack & Decisions

| Choice | Rationale |
|--------|-----------|
| **Next.js 16 (App Router)** | Modern React framework with built-in routing, SSR, and optimized production builds |
| **TypeScript** | Type safety across the entire codebase — types defined once in `lib/types.ts` and shared everywhere |
| **Tailwind CSS** | Utility-first styling for rapid development with consistent dark theme |
| **Recharts** | React-native charting library with composable components, custom tooltips, and gradient fills |
| **Lucide React** | Lightweight, consistent icon set |
| **Client-side data** | All data generated deterministically at build time — no backend needed, instant interactivity |

### Architecture

```
src/
├── app/                     # Next.js App Router pages
│   ├── page.tsx             # Dashboard overview
│   ├── decline-codes/       # Decline code reference
│   └── processors/          # Processor comparison
├── components/
│   ├── dashboard/           # KPI cards, charts, table
│   ├── filters/             # Global filter bar
│   └── layout/              # Navigation
└── lib/
    ├── types.ts             # Shared TypeScript types
    ├── data.ts              # Mock data generation + computation functions
    ├── decline-codes.ts     # 15 decline codes with full metadata
    ├── filter-context.tsx   # React Context for global filter state
    └── utils.ts             # Formatting, color, and utility helpers
```

**Key design decisions:**
- **Filter Context**: Global React Context so all components react to filter changes simultaneously
- **Computed metrics**: Pure functions (`computeDailyMetrics`, `computeDeclineDistribution`, etc.) that derive from filtered data — memoized with `useMemo` for performance
- **Seeded PRNG**: Deterministic data generation ensures consistent results across sessions
- **Anomaly detection**: Statistical approach using mean + 2 standard deviations on decline rates

## Deployment

```bash
npm run build    # Production build
npx vercel       # Deploy to Vercel
```
