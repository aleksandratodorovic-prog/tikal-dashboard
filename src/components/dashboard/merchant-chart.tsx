'use client';

import { useMemo } from 'react';
import { useFilters } from '@/lib/filter-context';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-card-border bg-card p-3 shadow-xl text-xs">
      <p className="font-medium text-foreground">{label}</p>
      <div className="space-y-1 mt-1">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-muted">Approved: {payload[0]?.value}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="text-muted">Declined: {payload[1]?.value}</span>
        </div>
      </div>
    </div>
  );
}

export function MerchantChart() {
  const { filteredTransactions } = useFilters();

  const data = useMemo(() => {
    const catMap = new Map<string, { approved: number; declined: number }>();
    filteredTransactions.forEach(tx => {
      const cat = tx.merchantCategory;
      if (!catMap.has(cat)) catMap.set(cat, { approved: 0, declined: 0 });
      const entry = catMap.get(cat)!;
      if (tx.status === 'approved') entry.approved++;
      else entry.declined++;
    });
    return Array.from(catMap.entries())
      .map(([category, counts]) => ({
        category,
        approved: counts.approved,
        declined: counts.declined,
        total: counts.approved + counts.declined,
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 8);
  }, [filteredTransactions]);

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Merchant Categories</h3>
        <p className="text-xs text-muted">Transaction volume by merchant type</p>
      </div>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="category" stroke="#475569" fontSize={9} tickLine={false} axisLine={false} angle={-20} textAnchor="end" height={50} />
            <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
            <Bar dataKey="approved" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
            <Bar dataKey="declined" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
