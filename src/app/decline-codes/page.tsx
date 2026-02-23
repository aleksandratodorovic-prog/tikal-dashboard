'use client';

import { useState, useMemo } from 'react';
import { DECLINE_CODES, searchDeclineCodes } from '@/lib/decline-codes';
import { useFilters } from '@/lib/filter-context';
import { computeDeclineDistribution } from '@/lib/data';
import { cn, severityColor, categoryColor, formatNumber, formatPercent } from '@/lib/utils';
import { Search, Shield, AlertTriangle, Info, Wrench, ChevronDown, ChevronRight, Hash, Zap } from 'lucide-react';
import { FilterBar } from '@/components/filters/filter-bar';

export default function DeclineCodesPage() {
  const [query, setQuery] = useState('');
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const { filteredTransactions } = useFilters();

  const results = useMemo(() => {
    const codes = query ? searchDeclineCodes(query) : DECLINE_CODES;
    const distribution = computeDeclineDistribution(filteredTransactions);
    const distMap = new Map(distribution.map(d => [d.code, d]));

    return codes.map(code => ({
      ...code,
      frequency: distMap.get(code.code)?.count ?? 0,
      percentage: distMap.get(code.code)?.percentage ?? 0,
    }));
  }, [query, filteredTransactions]);

  // Category stats
  const categoryStats = useMemo(() => {
    const cats = ['issuer', 'network', 'processor', 'fraud', 'cardholder'] as const;
    return cats.map(cat => {
      const codes = results.filter(r => r.category === cat);
      const total = codes.reduce((s, c) => s + c.frequency, 0);
      return { category: cat, count: codes.length, total };
    }).filter(c => c.count > 0);
  }, [results]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground">Decline Code Reference</h2>
        <p className="text-sm text-muted mt-1">
          Search and understand payment decline codes. Each code includes detailed explanations and resolution steps for support agents.
        </p>
      </div>

      <FilterBar />

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
        <input
          type="text"
          placeholder="Search by code, name, category, or keyword (e.g. 'insufficient', 'fraud', 'D01')..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full rounded-xl border border-card-border bg-card pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all"
        />
      </div>

      {/* Category summary chips */}
      <div className="flex flex-wrap gap-2">
        {categoryStats.map(cs => (
          <button
            key={cs.category}
            onClick={() => setQuery(cs.category)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-all',
              categoryColor(cs.category)
            )}
          >
            {cs.category.charAt(0).toUpperCase() + cs.category.slice(1)}
            <span className="opacity-70">{cs.total} events</span>
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="space-y-3">
        <p className="text-xs text-muted">{results.length} decline codes found</p>
        {results.map(code => {
          const isExpanded = expandedCode === code.code;
          return (
            <div
              key={code.code}
              className={cn(
                'rounded-xl border bg-card transition-all duration-200',
                isExpanded ? 'border-accent/30 glow-blue' : 'border-card-border hover:border-card-border/80'
              )}
            >
              {/* Header row */}
              <button
                onClick={() => setExpandedCode(isExpanded ? null : code.code)}
                className="w-full flex items-center gap-4 p-4 text-left"
              >
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center h-10 w-14 rounded-lg bg-background font-mono text-sm font-bold text-accent border border-card-border">
                    {code.code}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-foreground">{code.name}</h3>
                    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border', categoryColor(code.category))}>
                      {code.category}
                    </span>
                    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border', severityColor(code.severity))}>
                      {code.severity}
                    </span>
                  </div>
                  <p className="text-xs text-muted mt-1 line-clamp-1">{code.description}</p>
                </div>
                <div className="flex-shrink-0 flex items-center gap-4">
                  {code.frequency > 0 && (
                    <div className="text-right">
                      <p className="text-sm font-bold text-foreground">{formatNumber(code.frequency)}</p>
                      <p className="text-xs text-muted">{formatPercent(code.percentage)}</p>
                    </div>
                  )}
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 text-muted" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-muted" />
                  )}
                </div>
              </button>

              {/* Expanded details */}
              {isExpanded && (
                <div className="border-t border-card-border p-4 space-y-4 animate-fade-in">
                  {/* Description */}
                  <div className="flex items-start gap-3">
                    <Info className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-medium text-accent uppercase tracking-wider mb-1">Description</h4>
                      <p className="text-sm text-foreground/90 leading-relaxed">{code.description}</p>
                    </div>
                  </div>

                  {/* Common causes */}
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-medium text-warning uppercase tracking-wider mb-1.5">Common Causes</h4>
                      <ul className="space-y-1">
                        {code.commonCauses.map((cause, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-warning/50 flex-shrink-0" />
                            {cause}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Resolution steps */}
                  <div className="flex items-start gap-3">
                    <Wrench className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-medium text-success uppercase tracking-wider mb-1.5">Resolution Steps</h4>
                      <ol className="space-y-1.5">
                        {code.resolutionSteps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                            <span className="flex-shrink-0 flex items-center justify-center h-5 w-5 rounded-full bg-success/10 text-success text-xs font-bold">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Impact stats */}
                  {code.frequency > 0 && (
                    <div className="flex items-start gap-3">
                      <Zap className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="text-xs font-medium text-accent uppercase tracking-wider mb-1">Impact in Current Dataset</h4>
                        <div className="flex items-center gap-4 mt-1">
                          <div className="rounded-lg bg-background px-3 py-2 border border-card-border">
                            <p className="text-lg font-bold text-foreground">{formatNumber(code.frequency)}</p>
                            <p className="text-xs text-muted">occurrences</p>
                          </div>
                          <div className="rounded-lg bg-background px-3 py-2 border border-card-border">
                            <p className="text-lg font-bold text-foreground">{formatPercent(code.percentage)}</p>
                            <p className="text-xs text-muted">of all declines</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
