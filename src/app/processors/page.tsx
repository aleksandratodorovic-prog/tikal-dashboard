'use client';

import { useMemo } from 'react';
import { useFilters } from '@/lib/filter-context';
import { computeProcessorMetrics } from '@/lib/data';
import { DECLINE_CODES } from '@/lib/decline-codes';
import { cn, formatNumber, formatPercent } from '@/lib/utils';
import { FilterBar } from '@/components/filters/filter-bar';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from 'recharts';
import { Server, TrendingUp, TrendingDown, Award, AlertCircle } from 'lucide-react';

const PROCESSOR_COLORS: Record<string, string> = {
  'Prosa': '#3b82f6',
  'Credibanco': '#10b981',
  'Visanet': '#f59e0b',
  'Kushki': '#8b5cf6',
};

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-card-border bg-card p-3 shadow-xl text-xs">
      <p className="font-medium text-foreground mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="text-muted">{p.name}:</span>
          <span className="font-medium" style={{ color: p.color }}>{typeof p.value === 'number' ? p.value.toFixed(1) : p.value}%</span>
        </div>
      ))}
    </div>
  );
}

export default function ProcessorsPage() {
  const { filteredTransactions } = useFilters();
  const metrics = useMemo(() => computeProcessorMetrics(filteredTransactions), [filteredTransactions]);

  // Radar data for comparison
  const radarData = useMemo(() => {
    const categories = ['Approval Rate', 'Volume Share', 'Avg Decline Codes', 'Reliability'];
    const totalVolume = metrics.reduce((s, m) => s + m.total, 0);

    return categories.map(cat => {
      const entry: Record<string, any> = { metric: cat };
      metrics.forEach(m => {
        switch (cat) {
          case 'Approval Rate':
            entry[m.processor] = m.approvalRate;
            break;
          case 'Volume Share':
            entry[m.processor] = totalVolume > 0 ? (m.total / totalVolume) * 100 : 0;
            break;
          case 'Avg Decline Codes':
            entry[m.processor] = Math.max(0, 100 - m.topDeclineCodes.length * 10);
            break;
          case 'Reliability':
            entry[m.processor] = m.approvalRate * 1.1 > 100 ? 100 : m.approvalRate * 1.1;
            break;
        }
      });
      return entry;
    });
  }, [metrics]);

  // Best processor
  const bestProcessor = metrics.reduce((best, m) =>
    m.approvalRate > (best?.approvalRate ?? 0) ? m : best, metrics[0]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Processor Comparison</h2>
        <p className="text-sm text-muted mt-1">
          Compare payment processor performance side-by-side. Identify which processors deliver the best approval rates.
        </p>
      </div>

      <FilterBar />

      {/* Processor cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(m => (
          <div
            key={m.processor}
            className={cn(
              'rounded-xl border bg-card p-5 transition-all',
              m.processor === bestProcessor?.processor
                ? 'border-accent/30 glow-blue'
                : 'border-card-border'
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ background: PROCESSOR_COLORS[m.processor] }}
                />
                <h3 className="text-sm font-semibold text-foreground">{m.processor}</h3>
              </div>
              {m.processor === bestProcessor?.processor && (
                <Award className="h-4 w-4 text-accent" />
              )}
            </div>

            <div className="space-y-2">
              <div>
                <p className="text-2xl font-bold text-foreground">{formatPercent(m.approvalRate)}</p>
                <p className="text-xs text-muted">Approval Rate</p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-card-border">
                <div>
                  <p className="text-sm font-semibold text-success">{formatNumber(m.approved)}</p>
                  <p className="text-xs text-muted">Approved</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-danger">{formatNumber(m.declined)}</p>
                  <p className="text-xs text-muted">Declined</p>
                </div>
              </div>
              <div className="pt-2 border-t border-card-border">
                <p className="text-xs text-muted mb-1.5">Top Decline Codes</p>
                <div className="flex flex-wrap gap-1">
                  {m.topDeclineCodes.slice(0, 3).map(dc => {
                    const info = DECLINE_CODES.find(d => d.code === dc.code);
                    return (
                      <span
                        key={dc.code}
                        className="inline-flex items-center gap-1 rounded-md bg-background px-1.5 py-0.5 text-xs text-muted border border-card-border"
                        title={info?.name}
                      >
                        <span className="font-mono text-red-400">{dc.code}</span>
                        <span>({dc.count})</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Approval rate comparison bar chart */}
        <div className="rounded-xl border border-card-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Approval Rate Comparison</h3>
          <p className="text-xs text-muted mb-4">Higher is better</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="processor" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
                <Bar dataKey="approvalRate" name="Approval Rate" radius={[6, 6, 0, 0]} maxBarSize={60}>
                  {metrics.map(m => (
                    <rect key={m.processor} fill={PROCESSOR_COLORS[m.processor]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar chart */}
        <div className="rounded-xl border border-card-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Performance Radar</h3>
          <p className="text-xs text-muted mb-4">Multi-dimensional comparison</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="metric" stroke="#475569" fontSize={10} />
                <PolarRadiusAxis stroke="#1e293b" fontSize={9} domain={[0, 100]} />
                {metrics.map(m => (
                  <Radar
                    key={m.processor}
                    name={m.processor}
                    dataKey={m.processor}
                    stroke={PROCESSOR_COLORS[m.processor]}
                    fill={PROCESSOR_COLORS[m.processor]}
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                ))}
                <Legend
                  wrapperStyle={{ fontSize: '11px', color: '#64748b' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
