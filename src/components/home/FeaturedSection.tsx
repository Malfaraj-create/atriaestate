import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchUnits } from '../../api/properties';
import type { Property } from '../../types';
import { ListingCard, ListingCardSkeleton } from '../listings/ListingCard';

export function FeaturedSection() {
  const [items, setItems] = useState<Property[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchUnits()
      .then(({ data }) => {
        if (cancelled) return;
        setItems(data.slice(0, 3));
      })
      .catch(() => {
        if (cancelled) return;
        setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="container-wide mt-32">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
        <div>
          <p className="eyebrow">Featured</p>
          <h2 className="mt-3 section-title">A curated selection.</h2>
        </div>
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:gap-3 transition-all"
        >
          Browse all listings
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items === null && !error
          ? [0, 1, 2].map((i) => <ListingCardSkeleton key={i} />)
          : items?.map((p) => <ListingCard key={String(p.id)} property={p} showMatch={false} />)}
      </div>
    </section>
  );
}
