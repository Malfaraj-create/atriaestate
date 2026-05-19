import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';
import { FilterSidebar } from '../components/listings/FilterSidebar';
import { SortDropdown } from '../components/listings/SortDropdown';
import { ListingCard, ListingCardSkeleton } from '../components/listings/ListingCard';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { Button } from '../components/common/Button';
import { useListings } from '../hooks/useListings';
import { interpretQuery } from '../utils/filters';
import type { ListingFilters, SortOption } from '../types';
import { Input } from '../components/common/Input';

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialSort = (searchParams.get('sort') as SortOption) || (initialQuery ? 'match-desc' : 'newest');

  const [query, setQuery] = useState(initialQuery);
  const [draftQuery, setDraftQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<ListingFilters>({});
  const [sort, setSort] = useState<SortOption>(initialSort);

  useEffect(() => {
    document.title = query
      ? `${query} — Atria Estate`
      : 'Browse properties — Atria Estate';
  }, [query]);

  // Keep URL in sync with query/sort (light)
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (query) next.set('q', query);
    else next.delete('q');
    if (sort !== 'newest') next.set('sort', sort);
    else next.delete('sort');
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, sort]);

  const { filtered, isLoading, error, fromFallback, refetch, properties } = useListings(
    query,
    filters,
    sort
  );

  const interpretation = useMemo(() => interpretQuery(query), [query]);

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(draftQuery.trim());
  };

  const onResetFilters = () => setFilters({});

  return (
    <PageShell>
      <div className="container-wide pt-10 pb-20">
        {/* Search bar at top */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="eyebrow">Browse</p>
            <h1 className="mt-3 display-serif text-4xl sm:text-5xl text-ink-950">
              {query ? (
                <>
                  Results for <span className="italic">"{query}"</span>
                </>
              ) : (
                'Every Atria property.'
              )}
            </h1>
          </div>

          <form onSubmit={onSearchSubmit} className="max-w-2xl">
            <div className="relative">
              <Input
                inputSize="lg"
                value={draftQuery}
                onChange={(e) => setDraftQuery(e.target.value)}
                placeholder="Refine your search — try '2 bed in Bristol under £1,500'"
                aria-label="Search listings"
                leftIcon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path strokeLinecap="round" d="m20 20-3-3" />
                  </svg>
                }
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary btn-sm"
              >
                Search
              </button>
            </div>
          </form>

          {/* AI interpretation card */}
          {query && (
            <div className="rounded-3xl border border-ink-200 bg-gradient-to-br from-white to-ink-50/40 p-5 sm:p-6 animate-fade-up">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-950 text-white text-[10px] font-semibold">
                  AI
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Atria's reading</p>
                  <p className="mt-1.5 text-base text-ink-950">
                    You're looking for: <span className="italic">{query}</span>
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                    {interpretation.location && (
                      <span className="chip">📍 {interpretation.location}</span>
                    )}
                    {interpretation.bedrooms && (
                      <span className="chip">{interpretation.bedrooms} bed</span>
                    )}
                    {interpretation.budget && (
                      <span className="chip">Under £{interpretation.budget.toLocaleString()}</span>
                    )}
                    {interpretation.type && (
                      <span className="chip capitalize">{interpretation.type}</span>
                    )}
                    {interpretation.lifestyle.map((l) => (
                      <span key={l} className="chip capitalize">{l}</span>
                    ))}
                  </div>

                  <p className="mt-3 text-xs text-ink-500">
                    Ranking by location, price, bedrooms, lifestyle keywords, and property features.
                  </p>
                </div>
              </div>
            </div>
          )}

          {fromFallback && !isLoading && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
              Showing example listings while we connect to the Atria catalogue.
            </div>
          )}
        </div>

        {/* Body */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[280px,1fr] gap-6 lg:gap-10">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={onResetFilters}
            totalCount={filtered.length}
          />

          <div>
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-sm text-ink-500">
                <span className="font-medium text-ink-950">{filtered.length}</span> of {properties.length} properties
              </p>
              <SortDropdown value={sort} onChange={setSort} />
            </div>

            <div className="lg:hidden flex items-center justify-end mb-4">
              <SortDropdown value={sort} onChange={setSort} />
            </div>

            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <ListingCardSkeleton key={i} />
                ))}
              </div>
            )}

            {!isLoading && error && (
              <ErrorMessage
                title="We couldn't load properties right now"
                message={error}
                action={<Button onClick={refetch} size="sm">Try again</Button>}
              />
            )}

            {!isLoading && !error && filtered.length === 0 && (
              <EmptyState
                title="No matches yet"
                description="Try a broader search or clear some filters to see more results."
                action={
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setDraftQuery(''); }}>
                      Clear search
                    </Button>
                    <Button variant="primary" size="sm" onClick={onResetFilters}>
                      Reset filters
                    </Button>
                  </div>
                }
              />
            )}

            {!isLoading && !error && filtered.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 reveal">
                {filtered.map((p) => (
                  <ListingCard key={String(p.id)} property={p} query={query} filters={filters} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
