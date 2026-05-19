import { useEffect, useMemo, useState } from 'react';
import { fetchUnits } from '../api/properties';
import type { ListingFilters, Property, SortOption } from '../types';
import { applyFilters, sortProperties } from '../utils/filters';

interface UseListingsResult {
  properties: Property[];
  filtered: Property[];
  isLoading: boolean;
  error: string | null;
  fromFallback: boolean;
  refetch: () => void;
}

export function useListings(
  query: string,
  filters: ListingFilters,
  sort: SortOption
): UseListingsResult {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fromFallback, setFromFallback] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchUnits()
      .then(({ data, fromFallback }) => {
        if (cancelled) return;
        setProperties(data);
        setFromFallback(fromFallback);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err?.message ?? 'Failed to load listings');
        setProperties([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const filtered = useMemo(() => {
    const list = applyFilters(properties, filters, query);
    return sortProperties(list, sort, query, filters);
  }, [properties, query, filters, sort]);

  return {
    properties,
    filtered,
    isLoading,
    error,
    fromFallback,
    refetch: () => setReloadKey((k) => k + 1),
  };
}
