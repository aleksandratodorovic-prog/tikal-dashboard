'use client';

import { useMemo } from 'react';
import { useFilters } from '@/lib/filter-context';
import { computeSummary } from '@/lib/data';
import { formatNumber, formatPercent } from '@/lib/utils';
import { TrendingUp, TrendingDown, AlertTriangle, CreditCard, CheckCircle2, XCircle } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  trend?: { value: number; label: string };
  color: string;
  glowClass: string;
  delay: string;
}

function KPICard({ title, value, subtitle, icon, trend, color, glowClass, delay }: KPICardProps) {
  return (
    <div className={`rounded-xl border border-card-border bg-card p-5 ${glowClass} animate-fade-in opacity-0 ${delay}`}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted uppercase tracking-wider">{title}</p>
          <p className={`text-2xl font-bold tracking-tight ${color}`}>{value}</p>
          <p className="text-xs text-muted">{subtitle}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color} bg-current/10`} style={{ background: `color-mix(in srgb, currentColor 10%, transparent)` }}>
          {icon}
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1 text-xs">
          {trend.value >= 0 ? (
            <TrendingUp className="h-3 w-3 text-success" />
          ) : (
            <TrendingDown className="h-3 w-3 text-danger" />
          )}
          <span className={trend.value >= 0 ? 'text-success' : 'text-danger'}>
            {trend.value >= 0 ? '+' : ''}{trend.value.toFixed(1)}%
          </span>
          <span className="text-muted">{trend.label}</span>
        </div>
      )}
    </div>
  );
}

export function KPICards() {
  const { filteredTransactions } = useFilters();
  const summary = useMemo(() => computeSummary(filteredTransactions), [filteredTransactions]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPICard
        title="Total Transactions"
        value={formatNumber(summary.total)}
        subtitle="Last 30 days"
        icon={<CreditCard className="h-5 w-5" />}
        color="text-accent"
        glowClass="glow-blue"
        delay="stagger-1"
      />
      <KPICard
        title="Approval Rate"
        value={formatPercent(summary.approvalRate)}
        subtitle={`${formatNumber(summary.approved)} approved`}
        icon={<CheckCircle2 className="h-5 w-5" />}
        trend={{ value: 2.3, label: 'vs prior period' }}
        color="text-success"
        glowClass="glow-green"
        delay="stagger-2"
      />
      <KPICard
        title="Declined"
        value={formatNumber(summary.declined)}
        subtitle={formatPercent(100 - summary.approvalRate) + ' decline rate'}
        icon={<XCircle className="h-5 w-5" />}
        trend={{ value: -1.8, label: 'vs prior period' }}
        color="text-danger"
        glowClass="glow-red"
        delay="stagger-3"
      />
      <KPICard
        title="Top Decline Reason"
        value={summary.topDecline.name}
        subtitle={`${summary.topDecline.count} occurrences (${formatPercent(summary.topDecline.percentage)})`}
        icon={<AlertTriangle className="h-5 w-5" />}
        color="text-warning"
        glowClass=""
        delay="stagger-4"
      />
    </div>
  );
}
