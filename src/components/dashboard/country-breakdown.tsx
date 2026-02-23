'use client';

import { useMemo } from 'react';
import { useFilters } from '@/lib/filter-context';
import { computeCountryBreakdown } from '@/lib/data';
import { countryFlag, formatNumber, formatPercent } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-card-border bg-card p-3 shadow-xl text-xs">
      <p className="font-medium text-foreground mb-1.5">{countryFlag(label)} {label}</p>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-muted">Approved:</span>
          <span className="font-medium text-emerald-400">{payload[0]?.value}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="text-muted">Declined:</span>
          <span className="font-medium text-red-400">{payload[1]?.value}</span>
        </div>
      </div>
    </div>
  );
}

export function CountryBreakdown() {
  const { filteredTransactions } = useFilters();
  const breakdown = useMemo(() => computeCountryBreakdown(filteredTransactions), [filteredTransactions]);

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Country Breakdown</h3>
        <p className="text-xs text-muted">Transaction volume by country</p>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={breakdown} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="country" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
            <Bar dataKey="approved" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} name="Approved" />
            <Bar dataKey="declined" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} name="Declined" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Country stats */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {breakdown.map(b => (
          <div key={b.country} className="text-center">
            <span className="text-lg">{countryFlag(b.country)}</span>
            <p className="text-xs text-muted mt-0.5">{b.country}</p>
            <p className="text-sm font-semibold text-foreground">{formatPercent(b.approvalRate)}</p>
            <p className="text-xs text-muted">{formatNumber(b.total)} txns</p>
          </div>
        ))}
      </div>
    </div>
  );
}
