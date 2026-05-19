import { api, unwrap } from './axios';
import type { Favorite, Property } from '../types';

function normalize(raw: unknown): Favorite {
  if (!raw || typeof raw !== 'object') {
    return { id: 'unknown' };
  }
  const f = raw as Record<string, unknown>;
  return {
    id: (f.id as string | number) ?? (f._id as string) ?? 'unknown',
    userId: (f.userId as string | number) ?? (f.user_id as string),
    propertyId:
      (f.propertyId as string | number) ??
      (f.property_id as string) ??
      (f.unitId as string) ??
      (f.unit_id as string),
    property: (f.property as Property) ?? (f.unit as Property) ?? undefined,
  };
}

export async function fetchFavorites(): Promise<Favorite[]> {
  const res = await api.get('/api/v1/favorites');
  const raw = unwrap<unknown[]>(res.data);
  return Array.isArray(raw) ? raw.map(normalize) : [];
}

export async function addFavorite(propertyId: string | number): Promise<Favorite> {
  // Send several common shapes to maximise backend compatibility
  const res = await api.post('/api/v1/favorites', {
    propertyId,
    property_id: propertyId,
    unitId: propertyId,
    unit_id: propertyId,
  });
  return normalize(unwrap(res.data));
}

export async function removeFavorite(favoriteOrPropertyId: string | number): Promise<void> {
  await api.delete(`/api/v1/favorites/${favoriteOrPropertyId}`);
}
