'use client';

import { useMemo, useState } from 'react';
import { useFilters } from '@/lib/filter-context';
import { cn, formatCurrency, countryFlag, statusColor } from '@/lib/utils';
import { ChevronDown, ChevronUp, ArrowUpDown, Download } from 'lucide-react';
import { Transaction } from '@/lib/types';

type SortKey = 'date' | 'amount' | 'country' | 'status';
type SortDir = 'asc' | 'desc';

export function RecentTransactions() {
  const { filteredTransactions } = useFilters();
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(0);
  const pageSize = 15;

  const sorted = useMemo(() => {
    const txns = [...filteredTransactions];
    txns.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'date': cmp = a.date.localeCompare(b.date); break;
        case 'amount': cmp = a.amount - b.amount; break;
        case 'country': cmp = a.country.localeCompare(b.country); break;
        case 'status': cmp = a.status.localeCompare(b.status); break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return txns;
  }, [filteredTransactions, sortKey, sortDir]);

  const paginated = sorted.slice(page * pageSize, (page + 1) * pageSize);
  const totalPages = Math.ceil(sorted.length / pageSize);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
    setPage(0);
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className="h-3 w-3 text-muted" />;
    return sortDir === 'asc'
      ? <ChevronUp className="h-3 w-3 text-accent" />
      : <ChevronDown className="h-3 w-3 text-accent" />;
  }

  function exportCSV() {
    const headers = ['ID', 'Date', 'Amount', 'Currency', 'Country', 'Processor', 'Card Brand', 'Card Last 4', 'Status', 'Decline Code', 'Decline Reason', 'Merchant Category'];
    const rows = sorted.map(t => [
      t.id, t.date, t.amount, t.currency, t.country, t.processor, t.cardBrand,
      t.cardLast4, t.status, t.declineCode || '', t.declineReason || '', t.merchantCategory,
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-xl border border-card-border bg-card">
      <div className="flex items-center justify-between p-5 pb-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Recent Transactions</h3>
          <p className="text-xs text-muted">{sorted.length} total transactions</p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-muted hover:text-foreground hover:bg-white/10 transition-colors border border-card-border"
        >
          <Download className="h-3 w-3" />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-y border-card-border bg-background/50">
              <th className="px-4 py-2.5 text-left font-medium text-muted">ID</th>
              <th className="px-4 py-2.5 text-left font-medium text-muted cursor-pointer" onClick={() => toggleSort('date')}>
                <span className="flex items-center gap-1">Date <SortIcon col="date" /></span>
              </th>
              <th className="px-4 py-2.5 text-left font-medium text-muted cursor-pointer" onClick={() => toggleSort('amount')}>
                <span className="flex items-center gap-1">Amount <SortIcon col="amount" /></span>
              </th>
              <th className="px-4 py-2.5 text-left font-medium text-muted cursor-pointer" onClick={() => toggleSort('country')}>
                <span className="flex items-center gap-1">Country <SortIcon col="country" /></span>
              </th>
              <th className="px-4 py-2.5 text-left font-medium text-muted">Processor</th>
              <th className="px-4 py-2.5 text-left font-medium text-muted">Card</th>
              <th className="px-4 py-2.5 text-left font-medium text-muted cursor-pointer" onClick={() => toggleSort('status')}>
                <span className="flex items-center gap-1">Status <SortIcon col="status" /></span>
              </th>
              <th className="px-4 py-2.5 text-left font-medium text-muted">Decline Code</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-card-border">
            {paginated.map(tx => (
              <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-4 py-2.5 font-mono text-muted">{tx.id}</td>
                <td className="px-4 py-2.5 text-foreground">
                  {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  <span className="text-muted ml-1">
                    {new Date(tx.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </td>
                <td className="px-4 py-2.5 font-medium text-foreground">
                  {formatCurrency(tx.amount, tx.currency)}
                  <span className="text-muted ml-1">{tx.currency}</span>
                </td>
                <td className="px-4 py-2.5">
                  <span className="flex items-center gap-1.5">
                    {countryFlag(tx.country)}
                    <span className="text-foreground">{tx.country}</span>
                  </span>
                </td>
                <td className="px-4 py-2.5 text-foreground">{tx.processor}</td>
                <td className="px-4 py-2.5">
                  <span className="text-foreground">{tx.cardBrand}</span>
                  <span className="text-muted ml-1">****{tx.cardLast4}</span>
                </td>
                <td className="px-4 py-2.5">
                  <span className={cn(
                    'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
                    statusColor(tx.status)
                  )}>
                    {tx.status}
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  {tx.declineCode ? (
                    <span className="text-red-400 font-mono">{tx.declineCode}</span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                  {tx.declineReason && (
                    <span className="text-muted ml-1">({tx.declineReason})</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3 border-t border-card-border">
          <p className="text-xs text-muted">
            Showing {page * pageSize + 1}-{Math.min((page + 1) * pageSize, sorted.length)} of {sorted.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="rounded-md px-2.5 py-1 text-xs text-muted hover:text-foreground hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-xs text-muted px-2">
              {page + 1} / {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="rounded-md px-2.5 py-1 text-xs text-muted hover:text-foreground hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
