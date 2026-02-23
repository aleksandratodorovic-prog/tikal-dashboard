'use client';

import { useMemo } from 'react';
import { useFilters } from '@/lib/filter-context';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const BRAND_COLORS: Record<string, string> = {
  'Visa': '#1a1f71',
  'Mastercard': '#eb001b',
  'Amex': '#006fcf',
};

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="rounded-lg border border-card-border bg-card p-3 shadow-xl text-xs">
      <p className="font-medium text-foreground">{data.name}</p>
      <p className="text-muted mt-1">{data.value} transactions ({data.percentage.toFixed(1)}%)</p>
      <p className="text-muted">Approval rate: {data.approvalRate.toFixed(1)}%</p>
    </div>
  );
}

export function CardBrandChart() {
  const { filteredTransactions } = useFilters();

  const data = useMemo(() => {
    const brands = ['Visa', 'Mastercard', 'Amex'] as const;
    const total = filteredTransactions.length;
    return brands.map(brand => {
      const txns = filteredTransactions.filter(t => t.cardBrand === brand);
      const approved = txns.filter(t => t.status === 'approved').length;
      return {
        name: brand,
        value: txns.length,
        percentage: total > 0 ? (txns.length / total) * 100 : 0,
        approvalRate: txns.length > 0 ? (approved / txns.length) * 100 : 0,
      };
    }).filter(d => d.value > 0);
  }, [filteredTransactions]);

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Card Brand Mix</h3>
        <p className="text-xs text-muted">Transaction share by card network</p>
      </div>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={BRAND_COLORS[entry.name] || '#64748b'} fillOpacity={0.85} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '11px' }}
              formatter={(value: string) => <span className="text-muted">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
