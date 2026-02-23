'use client';

import { KPICards } from '@/components/dashboard/kpi-cards';
import { TrendChart } from '@/components/dashboard/trend-chart';
import { DeclineDistribution } from '@/components/dashboard/decline-distribution';
import { CountryBreakdown } from '@/components/dashboard/country-breakdown';
import { CardBrandChart } from '@/components/dashboard/card-brand-chart';
import { MerchantChart } from '@/components/dashboard/merchant-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { FilterBar } from '@/components/filters/filter-bar';
import { useFilters } from '@/lib/filter-context';
import { SearchX } from 'lucide-react';

function EmptyState() {
  const { resetFilters } = useFilters();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <SearchX className="h-12 w-12 text-muted mb-4" />
      <h3 className="text-lg font-semibold text-foreground">No transactions match your filters</h3>
      <p className="text-sm text-muted mt-1 max-w-md">
        Try adjusting or clearing your filters to see transaction data.
      </p>
      <button
        onClick={resetFilters}
        className="mt-4 rounded-lg bg-accent/10 px-4 py-2 text-sm font-medium text-accent hover:bg-accent/20 transition-colors"
      >
        Clear all filters
      </button>
    </div>
  );
}

export default function DashboardPage() {
  const { filteredTransactions } = useFilters();
  const isEmpty = filteredTransactions.length === 0;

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

      {isEmpty ? (
        <EmptyState />
      ) : (
        <>
          {/* KPI Cards */}
          <KPICards />

          {/* Trend Chart - Full width */}
          <TrendChart />

          {/* Distribution + Country - Side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <DeclineDistribution />
            <CountryBreakdown />
          </div>

          {/* Card Brand + Merchant Category - Side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <CardBrandChart />
            <MerchantChart />
          </div>

          {/* Recent Transactions Table */}
          <RecentTransactions />
        </>
      )}
    </div>
  );
}
