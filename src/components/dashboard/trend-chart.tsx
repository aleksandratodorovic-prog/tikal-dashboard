'use client';

import { useMemo } from 'react';
import { useFilters } from '@/lib/filter-context';
import { computeDailyMetrics, detectAnomalies } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot,
} from 'recharts';

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-card-border bg-card p-3 shadow-xl text-xs">
      <p className="font-medium text-foreground mb-1.5">{formatDate(label)}</p>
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
        {payload[2] && (
          <div className="flex items-center gap-2 pt-1 border-t border-card-border">
            <span className="text-muted">Approval Rate:</span>
            <span className="font-medium text-foreground">{payload[2]?.value?.toFixed(1)}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function TrendChart() {
  const { filteredTransactions } = useFilters();
  const dailyMetrics = useMemo(() => computeDailyMetrics(filteredTransactions), [filteredTransactions]);
  const anomalies = useMemo(() => detectAnomalies(dailyMetrics), [dailyMetrics]);

  const anomalyDays = anomalies.filter(a => a.isAnomaly);

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Transaction Trend</h3>
          <p className="text-xs text-muted">Approved vs Declined over 30 days</p>
        </div>
        {anomalyDays.length > 0 && (
          <div className="flex items-center gap-1.5 rounded-full bg-red-400/10 px-2.5 py-1 text-xs text-red-400">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400 pulse-dot" />
            {anomalyDays.length} anomal{anomalyDays.length === 1 ? 'y' : 'ies'} detected
          </div>
        )}
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dailyMetrics} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <defs>
              <linearGradient id="gradApproved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradDeclined" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              stroke="#475569"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#475569"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="approved"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#gradApproved)"
              dot={false}
              activeDot={{ r: 4, fill: '#10b981', stroke: '#0b0f1a', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="declined"
              stroke="#ef4444"
              strokeWidth={2}
              fill="url(#gradDeclined)"
              dot={false}
              activeDot={{ r: 4, fill: '#ef4444', stroke: '#0b0f1a', strokeWidth: 2 }}
            />
            {/* Anomaly markers */}
            {anomalyDays.map(a => {
              const dataPoint = dailyMetrics.find(d => d.date === a.date);
              if (!dataPoint) return null;
              return (
                <ReferenceDot
                  key={a.date}
                  x={a.date}
                  y={dataPoint.declined}
                  r={6}
                  fill="#ef4444"
                  stroke="#fca5a5"
                  strokeWidth={2}
                  className="pulse-dot"
                />
              );
            })}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
