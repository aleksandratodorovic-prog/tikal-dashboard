'use client';

import { useFilters } from '@/lib/filter-context';
import { Country, Processor, CardBrand } from '@/lib/types';
import { cn, countryFlag } from '@/lib/utils';
import { Filter, X, RotateCcw } from 'lucide-react';

function ToggleChip({
  label,
  active,
  onClick,
  prefix,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  prefix?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 border',
        active
          ? 'bg-accent/15 text-accent border-accent/30'
          : 'bg-white/5 text-muted border-card-border hover:text-foreground hover:border-foreground/20'
      )}
    >
      {prefix && <span>{prefix}</span>}
      {label}
      {active && <X className="h-3 w-3 ml-0.5" />}
    </button>
  );
}

export function FilterBar() {
  const {
    filters, toggleCountry, toggleProcessor, toggleCardBrand,
    resetFilters, hasActiveFilters, filteredTransactions, setStatus,
  } = useFilters();

  const countries: Country[] = ['Mexico', 'Colombia', 'Guatemala'];
  const processors: Processor[] = ['Prosa', 'Credibanco', 'Visanet', 'Kushki'];
  const cardBrands: CardBrand[] = ['Visa', 'Mastercard', 'Amex'];

  return (
    <div className="rounded-xl border border-card-border bg-card/50 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Filter className="h-4 w-4 text-accent" />
          Filters
          {hasActiveFilters && (
            <span className="text-xs text-accent bg-accent/10 rounded-full px-2 py-0.5">
              {filteredTransactions.length} results
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Clear all
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-4">
        {/* Country */}
        <div className="space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">Country</span>
          <div className="flex flex-wrap gap-1.5">
            {countries.map(c => (
              <ToggleChip
                key={c}
                label={c}
                prefix={countryFlag(c)}
                active={filters.countries.includes(c)}
                onClick={() => toggleCountry(c)}
              />
            ))}
          </div>
        </div>

        {/* Processor */}
        <div className="space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">Processor</span>
          <div className="flex flex-wrap gap-1.5">
            {processors.map(p => (
              <ToggleChip
                key={p}
                label={p}
                active={filters.processors.includes(p)}
                onClick={() => toggleProcessor(p)}
              />
            ))}
          </div>
        </div>

        {/* Card Brand */}
        <div className="space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">Card Brand</span>
          <div className="flex flex-wrap gap-1.5">
            {cardBrands.map(b => (
              <ToggleChip
                key={b}
                label={b}
                active={filters.cardBrands.includes(b)}
                onClick={() => toggleCardBrand(b)}
              />
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">Status</span>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'approved', 'declined'] as const).map(s => (
              <ToggleChip
                key={s}
                label={s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
                active={filters.status === s}
                onClick={() => setStatus(s)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
