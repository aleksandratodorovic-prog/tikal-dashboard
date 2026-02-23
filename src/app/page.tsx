'use client';

import { KPICards } from '@/components/dashboard/kpi-cards';
import { TrendChart } from '@/components/dashboard/trend-chart';
import { DeclineDistribution } from '@/components/dashboard/decline-distribution';
import { CountryBreakdown } from '@/components/dashboard/country-breakdown';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { FilterBar } from '@/components/filters/filter-bar';

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-xl font-bold text-foreground">Payment Overview</h2>
        <p className="text-sm text-muted mt-1">
          Monitor transaction performance and decline patterns across all regions
        </p>
      </div>

      {/* Filters */}
      <FilterBar />

      {/* KPI Cards */}
      <KPICards />

      {/* Trend Chart - Full width */}
      <TrendChart />

      {/* Distribution + Country - Side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DeclineDistribution />
        <CountryBreakdown />
      </div>

      {/* Recent Transactions Table */}
      <RecentTransactions />
    </div>
  );
}
