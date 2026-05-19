import type { ReactNode } from 'react';
import { PageShell } from './PageShell';

export function DashboardLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <div className="container-wide pt-12 pb-20">
        <header className="mb-10">
          <p className="eyebrow">Dashboard</p>
          <h1 className="mt-3 display-serif text-5xl sm:text-6xl text-ink-950">{title}</h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-base text-ink-500">{subtitle}</p>
          )}
        </header>
        {children}
      </div>
    </PageShell>
  );
}
