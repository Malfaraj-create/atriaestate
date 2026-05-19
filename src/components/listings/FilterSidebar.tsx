import { useState } from 'react';
import type { ListingFilters } from '../../types';
import { Input } from '../common/Input';

interface FilterSidebarProps {
  filters: ListingFilters;
  onChange: (next: ListingFilters) => void;
  onReset: () => void;
  totalCount: number;
}

const PROPERTY_TYPES = ['Apartment', 'Flat', 'Studio', 'House', 'Penthouse', 'Room'];

export function FilterSidebar({ filters, onChange, onReset, totalCount }: FilterSidebarProps) {
  const [collapsedOnMobile, setCollapsedOnMobile] = useState(true);

  const set = <K extends keyof ListingFilters>(key: K, value: ListingFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const activeCount = Object.entries(filters).filter(
    ([, v]) => v != null && v !== '' && !(typeof v === 'number' && Number.isNaN(v))
  ).length;

  const content = (
    <div className="space-y-6">
      <div>
        <p className="eyebrow mb-3">Location</p>
        <Input
          placeholder="City or area"
          value={filters.location ?? ''}
          onChange={(e) => set('location', e.target.value || undefined)}
          aria-label="Filter by location"
        />
      </div>

      <div>
        <p className="eyebrow mb-3">Price range</p>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Min"
            min={0}
            value={filters.minPrice ?? ''}
            onChange={(e) =>
              set('minPrice', e.target.value === '' ? undefined : Number(e.target.value))
            }
            aria-label="Minimum price"
          />
          <Input
            type="number"
            placeholder="Max"
            min={0}
            value={filters.maxPrice ?? ''}
            onChange={(e) =>
              set('maxPrice', e.target.value === '' ? undefined : Number(e.target.value))
            }
            aria-label="Maximum price"
          />
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Bedrooms</p>
        <div className="flex flex-wrap gap-1.5">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => set('bedrooms', filters.bedrooms === n ? undefined : n)}
              aria-pressed={filters.bedrooms === n}
              className={`min-w-[40px] rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.bedrooms === n
                  ? 'border-ink-950 bg-ink-950 text-white'
                  : 'border-ink-200 text-ink-700 hover:border-ink-950'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Bathrooms</p>
        <div className="flex flex-wrap gap-1.5">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => set('bathrooms', filters.bathrooms === n ? undefined : n)}
              aria-pressed={filters.bathrooms === n}
              className={`min-w-[40px] rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.bathrooms === n
                  ? 'border-ink-950 bg-ink-950 text-white'
                  : 'border-ink-200 text-ink-700 hover:border-ink-950'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Property type</p>
        <div className="flex flex-wrap gap-1.5">
          {PROPERTY_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() =>
                set('propertyType', filters.propertyType === t ? undefined : t)
              }
              aria-pressed={filters.propertyType === t}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                filters.propertyType === t
                  ? 'border-ink-950 bg-ink-950 text-white'
                  : 'border-ink-200 text-ink-700 hover:border-ink-950'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Amenities</p>
        <Input
          placeholder="e.g. parking, balcony"
          value={filters.amenities ?? ''}
          onChange={(e) => set('amenities', e.target.value || undefined)}
          hint="Comma-separated keywords"
        />
      </div>

      <button
        type="button"
        onClick={onReset}
        className="text-xs text-ink-500 underline-offset-2 hover:text-ink-950 hover:underline disabled:opacity-50"
        disabled={activeCount === 0}
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <div className="lg:hidden flex items-center justify-between rounded-2xl border border-ink-200 bg-white px-4 py-3">
        <button
          type="button"
          onClick={() => setCollapsedOnMobile((v) => !v)}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-900"
          aria-expanded={!collapsedOnMobile}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M6 12h12M10 18h4" />
          </svg>
          Filters
          {activeCount > 0 && (
            <span className="ml-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-medium text-white">
              {activeCount}
            </span>
          )}
        </button>
        <span className="text-xs text-ink-500">{totalCount} results</span>
      </div>

      <aside
        className={`${collapsedOnMobile ? 'hidden lg:block' : 'block'} rounded-3xl border border-ink-200 bg-white p-5 lg:p-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto`}
        aria-label="Listing filters"
      >
        <div className="hidden lg:flex items-center justify-between mb-5">
          <h2 className="text-sm font-semibold text-ink-950">Refine</h2>
          <span className="text-xs text-ink-500">{totalCount} results</span>
        </div>
        {content}
      </aside>
    </>
  );
}
