import { useState } from 'react';
import type { ReactNode } from 'react';
import { PageShell } from './PageShell';

export interface AdminTab {
  id: string;
  label: string;
  icon?: ReactNode;
}

export function AdminLayout({
  tabs,
  activeTab,
  onTabChange,
  children,
}: {
  tabs: AdminTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = tabs.find((t) => t.id === activeTab);

  return (
    <PageShell hideFooter>
      <div className="container-wide pt-10 pb-20">
        <header className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Admin</p>
            <h1 className="mt-2 display-serif text-4xl sm:text-5xl text-ink-950">Platform overview</h1>
          </div>
          <button
            className="md:hidden btn-secondary btn-sm"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? 'Hide menu' : 'Menu'}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[220px,1fr] gap-8">
          <aside className={`${mobileOpen ? 'block' : 'hidden'} md:block`}>
            <nav className="rounded-3xl border border-ink-200 bg-white p-2" aria-label="Admin sections">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onTabChange(t.id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition-colors ${
                    activeTab === t.id
                      ? 'bg-ink-950 text-white'
                      : 'text-ink-700 hover:bg-ink-100'
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </nav>
            <p className="mt-4 px-2 text-xs text-ink-400">
              Read-only views surfaced from the Atria API.
            </p>
          </aside>

          <section>
            {active && (
              <p className="eyebrow mb-3">{active.label}</p>
            )}
            {children}
          </section>
        </div>
      </div>
    </PageShell>
  );
}
