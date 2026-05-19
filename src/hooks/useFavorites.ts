import { useCallback, useEffect, useState } from 'react';
import * as favApi from '../api/favorites';
import type { Favorite } from '../types';
import { useAuth } from './useAuth';

interface UseFavoritesResult {
  favorites: Favorite[];
  isLoading: boolean;
  error: string | null;
  isFavorite: (propertyId: string | number) => boolean;
  toggle: (propertyId: string | number) => Promise<void>;
  refetch: () => void;
}

export function useFavorites(): UseFavoritesResult {
  const { isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      setFavorites([]);
      return;
    }
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    favApi.fetchFavorites()
      .then((favs) => {
        if (cancelled) return;
        setFavorites(favs);
      })
      .catch(() => {
        if (cancelled) return;
        // Silent fail — favorites are non-critical; surface message but keep UI usable
        setError('Could not load your saved properties.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, reloadKey]);

  const isFavorite = useCallback(
    (propertyId: string | number) => {
      return favorites.some(
        (f) => String(f.propertyId) === String(propertyId) || String(f.property?.id) === String(propertyId)
      );
    },
    [favorites]
  );

  const toggle = useCallback(
    async (propertyId: string | number) => {
      const existing = favorites.find(
        (f) => String(f.propertyId) === String(propertyId) || String(f.property?.id) === String(propertyId)
      );
      if (existing) {
        // Optimistic removal
        setFavorites((prev) => prev.filter((f) => f.id !== existing.id));
        try {
          await favApi.removeFavorite(existing.id);
        } catch {
          // Rollback
          setFavorites((prev) => [...prev, existing]);
          throw new Error('Could not remove favorite.');
        }
      } else {
        // Optimistic add
        const optimistic: Favorite = {
          id: `tmp-${Date.now()}`,
          propertyId,
        };
        setFavorites((prev) => [...prev, optimistic]);
        try {
          const created = await favApi.addFavorite(propertyId);
          setFavorites((prev) =>
            prev.map((f) => (f.id === optimistic.id ? { ...optimistic, ...created } : f))
          );
        } catch {
          setFavorites((prev) => prev.filter((f) => f.id !== optimistic.id));
          throw new Error('Could not save favorite.');
        }
      }
    },
    [favorites]
  );

  return {
    favorites,
    isLoading,
    error,
    isFavorite,
    toggle,
    refetch: () => setReloadKey((k) => k + 1),
  };
}
