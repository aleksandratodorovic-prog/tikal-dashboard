'use client';

import { useMemo } from 'react';
import { useFilters } from '@/lib/filter-context';
import { computeDeclineDistribution } from '@/lib/data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e',
];

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="rounded-lg border border-card-border bg-card p-3 shadow-xl text-xs">
      <p className="font-medium text-foreground">{data.code}: {data.name}</p>
      <p className="text-muted mt-1">
        {data.count} occurrences ({data.percentage.toFixed(1)}%)
      </p>
    </div>
  );
}

export function DeclineDistribution() {
  const { filteredTransactions } = useFilters();
  const distribution = useMemo(
    () => computeDeclineDistribution(filteredTransactions).slice(0, 10),
    [filteredTransactions]
  );

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Decline Code Distribution</h3>
        <p className="text-xs text-muted">Top decline reasons by frequency</p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={distribution} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
            <XAxis type="number" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis
              dataKey="code"
              type="category"
              stroke="#475569"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              width={40}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={24}>
              {distribution.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-2">
        {distribution.slice(0, 5).map((item, i) => (
          <div key={item.code} className="flex items-center gap-1.5 text-xs text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: COLORS[i] }} />
            <span>{item.code}: {item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
