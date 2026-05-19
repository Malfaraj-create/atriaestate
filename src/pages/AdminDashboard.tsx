import { useEffect, useState } from 'react';
import { AdminLayout } from '../components/layout/AdminLayout';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { EmptyState } from '../components/common/EmptyState';
import { Badge } from '../components/common/Badge';
import {
  fetchAdminStats,
  fetchAdminUsers,
  fetchAdminProperties,
  fetchAdminLeads,
} from '../api/admin';
import type { AdminStats, Lead, Property, User } from '../types';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

type Tab = 'overview' | 'users' | 'properties' | 'leads';

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>('overview');

  useEffect(() => {
    document.title = 'Admin — Atria Estate';
  }, []);

  return (
    <AdminLayout
      tabs={[
        { id: 'overview', label: 'Overview', icon: <Dot /> },
        { id: 'users', label: 'Users', icon: <Dot /> },
        { id: 'properties', label: 'Properties', icon: <Dot /> },
        { id: 'leads', label: 'Leads', icon: <Dot /> },
      ]}
      activeTab={tab}
      onTabChange={(id) => setTab(id as Tab)}
    >
      {tab === 'overview' && <OverviewSection />}
      {tab === 'users' && <UsersSection />}
      {tab === 'properties' && <PropertiesSection />}
      {tab === 'leads' && <LeadsSection />}
    </AdminLayout>
  );
}

function Dot() {
  return <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />;
}

function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    fn()
      .then((d) => {
        if (cancelled) return;
        setData(d);
      })
      .catch(() => {
        if (cancelled) return;
        setError('Could not load data.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reload]);

  return { data, error, isLoading, refetch: () => setReload((r) => r + 1) };
}

function OverviewSection() {
  const { data, error, isLoading, refetch } = useAsync<AdminStats>(fetchAdminStats);

  return (
    <div>
      <h2 className="display-serif text-3xl text-ink-950">Platform health</h2>
      <p className="mt-1 text-sm text-ink-500">Live counts from the Atria API.</p>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatTile label="Total users" value={data?.totalUsers} loading={isLoading} error={!!error} />
        <StatTile label="Total properties" value={data?.totalProperties} loading={isLoading} error={!!error} />
        <StatTile label="Total leads" value={data?.totalLeads} loading={isLoading} error={!!error} />
        <StatTile label="Total favorites" value={data?.totalFavorites} loading={isLoading} error={!!error} />
      </div>

      {error && (
        <div className="mt-6">
          <ErrorMessage
            inline
            message="We couldn't load the latest stats. Try again."
          />
          <button onClick={refetch} className="btn-secondary btn-sm mt-3">Retry</button>
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        {[
          { t: 'Healthy', d: 'API is reachable and returning data.' },
          { t: 'Read-only', d: 'Admin views are scoped to viewing for now.' },
          { t: 'Live', d: 'Refresh the page to see the latest counts.' },
        ].map((x) => (
          <div key={x.t} className="rounded-3xl border border-ink-200 bg-white p-5">
            <p className="eyebrow">{x.t}</p>
            <p className="mt-2 text-ink-700">{x.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatTile({
  label,
  value,
  loading,
  error,
}: {
  label: string;
  value?: number;
  loading: boolean;
  error: boolean;
}) {
  return (
    <div className="rounded-3xl border border-ink-200 bg-white p-6">
      <p className="text-[10px] uppercase tracking-[0.22em] text-ink-400">{label}</p>
      <div className="mt-3 h-12 flex items-center">
        {loading ? (
          <div className="h-8 w-24 skeleton rounded" />
        ) : error ? (
          <span className="text-ink-300 text-2xl">—</span>
        ) : (
          <p className="display-serif text-5xl leading-none text-ink-950">{value ?? 0}</p>
        )}
      </div>
    </div>
  );
}

function UsersSection() {
  const { data, error, isLoading, refetch } = useAsync<User[]>(fetchAdminUsers);

  return (
    <DataSection title="Users" subtitle="Everyone on Atria">
      {isLoading ? (
        <LoadingRow />
      ) : error ? (
        <ErrorMessage inline message="Could not load users." />
      ) : !data || data.length === 0 ? (
        <EmptyState title="No users yet" description="When people sign up, they'll appear here." />
      ) : (
        <Table
          columns={['Name', 'Email', 'Role', 'Joined']}
          rows={data.map((u) => [
            <span key="n" className="font-medium text-ink-900">{u.name || '—'}</span>,
            u.email || '—',
            u.role === 'admin' ? <Badge tone="accent">admin</Badge> : <Badge>user</Badge>,
            formatDate(u.createdAt),
          ])}
        />
      )}
      {error && (
        <button onClick={refetch} className="btn-secondary btn-sm mt-4">Retry</button>
      )}
    </DataSection>
  );
}

function PropertiesSection() {
  const { data, error, isLoading, refetch } = useAsync<Property[]>(fetchAdminProperties);

  return (
    <DataSection title="Properties" subtitle="All listings in the catalogue">
      {isLoading ? (
        <LoadingRow />
      ) : error ? (
        <ErrorMessage inline message="Could not load properties." />
      ) : !data || data.length === 0 ? (
        <EmptyState title="No properties yet" description="Listings will appear once they're added." />
      ) : (
        <Table
          columns={['Title', 'Location', 'Price', 'Bedrooms', 'Status']}
          rows={data.map((p) => [
            <span key="t" className="font-medium text-ink-900">{p.title || '—'}</span>,
            p.location || '—',
            formatCurrency(p.price),
            p.bedrooms ?? '—',
            <Badge key="s" tone={p.status === 'available' ? 'success' : 'neutral'}>{p.status ?? 'available'}</Badge>,
          ])}
        />
      )}
      {error && (
        <button onClick={refetch} className="btn-secondary btn-sm mt-4">Retry</button>
      )}
    </DataSection>
  );
}

function LeadsSection() {
  const { data, error, isLoading, refetch } = useAsync<Lead[]>(fetchAdminLeads);

  return (
    <DataSection title="Leads" subtitle="Inquiries sent to property teams">
      {isLoading ? (
        <LoadingRow />
      ) : error ? (
        <ErrorMessage inline message="Could not load leads." />
      ) : !data || data.length === 0 ? (
        <EmptyState title="No leads yet" description="When users send inquiries, they'll appear here." />
      ) : (
        <Table
          columns={['Name', 'Email', 'Property', 'Message', 'Status', 'Date']}
          rows={data.map((l) => [
            <span key="n" className="font-medium text-ink-900">{l.name || '—'}</span>,
            l.email || '—',
            l.property?.title || (l.propertyId ? `#${l.propertyId}` : '—'),
            <span key="m" className="line-clamp-1 max-w-[260px] inline-block text-ink-600">{l.message || '—'}</span>,
            <Badge key="s" tone={l.status === 'new' ? 'accent' : 'neutral'}>{l.status ?? 'new'}</Badge>,
            formatDate(l.createdAt),
          ])}
        />
      )}
      {error && (
        <button onClick={refetch} className="btn-secondary btn-sm mt-4">Retry</button>
      )}
    </DataSection>
  );
}

function DataSection({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <header className="mb-6">
        <h2 className="display-serif text-3xl text-ink-950">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}

function LoadingRow() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-ink-200 bg-white p-6 text-sm text-ink-500">
      <LoadingSpinner size={16} />
      <span>Loading…</span>
    </div>
  );
}

function Table({ columns, rows }: { columns: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-ink-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/60 border-b border-ink-200">
            <tr>
              {columns.map((c) => (
                <th
                  key={c}
                  className="px-5 py-3 text-left text-[10px] uppercase tracking-[0.22em] text-ink-500 font-medium"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-ink-50/50">
                {r.map((cell, j) => (
                  <td key={j} className="px-5 py-3.5 text-ink-700 align-middle">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
