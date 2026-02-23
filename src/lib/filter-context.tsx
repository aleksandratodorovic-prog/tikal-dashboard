'use client';

import { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
import { FilterState, Country, Processor, CardBrand, TransactionStatus, Transaction } from './types';
import { transactions, filterTransactions } from './data';

const defaultFilters: FilterState = {
  countries: [],
  processors: [],
  cardBrands: [],
  dateRange: null,
  status: 'all',
};

interface FilterContextType {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  resetFilters: () => void;
  toggleCountry: (c: Country) => void;
  toggleProcessor: (p: Processor) => void;
  toggleCardBrand: (b: CardBrand) => void;
  setDateRange: (range: { start: string; end: string } | null) => void;
  setStatus: (s: TransactionStatus | 'all') => void;
  filteredTransactions: Transaction[];
  hasActiveFilters: boolean;
}

const FilterContext = createContext<FilterContextType | null>(null);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const resetFilters = useCallback(() => setFilters(defaultFilters), []);

  const toggleCountry = useCallback((c: Country) => {
    setFilters(prev => ({
      ...prev,
      countries: prev.countries.includes(c)
        ? prev.countries.filter(x => x !== c)
        : [...prev.countries, c],
    }));
  }, []);

  const toggleProcessor = useCallback((p: Processor) => {
    setFilters(prev => ({
      ...prev,
      processors: prev.processors.includes(p)
        ? prev.processors.filter(x => x !== p)
        : [...prev.processors, p],
    }));
  }, []);

  const toggleCardBrand = useCallback((b: CardBrand) => {
    setFilters(prev => ({
      ...prev,
      cardBrands: prev.cardBrands.includes(b)
        ? prev.cardBrands.filter(x => x !== b)
        : [...prev.cardBrands, b],
    }));
  }, []);

  const setDateRange = useCallback((range: { start: string; end: string } | null) => {
    setFilters(prev => ({ ...prev, dateRange: range }));
  }, []);

  const setStatus = useCallback((s: TransactionStatus | 'all') => {
    setFilters(prev => ({ ...prev, status: s }));
  }, []);

  const filteredTransactions = useMemo(() => filterTransactions(transactions, filters), [filters]);

  const hasActiveFilters = useMemo(() =>
    filters.countries.length > 0 ||
    filters.processors.length > 0 ||
    filters.cardBrands.length > 0 ||
    filters.dateRange !== null ||
    filters.status !== 'all',
    [filters]
  );

  return (
    <FilterContext.Provider value={{
      filters, setFilters, resetFilters,
      toggleCountry, toggleProcessor, toggleCardBrand,
      setDateRange, setStatus,
      filteredTransactions, hasActiveFilters,
    }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used within FilterProvider');
  return ctx;
}
