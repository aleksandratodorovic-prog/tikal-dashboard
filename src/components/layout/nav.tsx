'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Search, GitCompareArrows, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: BarChart3 },
  { href: '/decline-codes', label: 'Decline Codes', icon: Search },
  { href: '/processors', label: 'Processors', icon: GitCompareArrows },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-card-border bg-card/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-foreground">Tikal Electronics</h1>
              <p className="text-xs text-muted">Payment Decline Monitor</p>
            </div>
          </div>

          <nav className="flex items-center gap-1">
            {navItems.map(item => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-muted hover:text-foreground hover:bg-white/5'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="hidden md:inline">Last 30 days</span>
            <span className="inline-flex h-2 w-2 rounded-full bg-success pulse-dot" />
            <span className="hidden md:inline">Live</span>
          </div>
        </div>
      </div>
    </header>
  );
}
