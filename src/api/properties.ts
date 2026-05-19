import { api, unwrap } from './axios';
import type { Property } from '../types';
import { MOCK_PROPERTIES, findMockProperty } from './mockData';

function normalizeProperty(raw: unknown): Property {
  if (!raw || typeof raw !== 'object') {
    return { id: 'unknown', title: 'Untitled property' };
  }
  const p = raw as Record<string, unknown>;

  // Defensive image handling
  let images: string[] | undefined;
  if (Array.isArray(p.images)) {
    images = (p.images as unknown[])
      .map((i) => (typeof i === 'string' ? i : (i as { url?: string })?.url))
      .filter((s): s is string => typeof s === 'string' && s.length > 0);
  }
  if ((!images || images.length === 0) && typeof p.image === 'string') {
    images = [p.image];
  }
  if ((!images || images.length === 0) && typeof p.imageUrl === 'string') {
    images = [p.imageUrl as string];
  }

  let amenities: string[] | undefined;
  if (Array.isArray(p.amenities)) {
    amenities = (p.amenities as unknown[])
      .map((a) => (typeof a === 'string' ? a : (a as { name?: string })?.name))
      .filter((s): s is string => typeof s === 'string' && s.length > 0);
  } else if (typeof p.amenities === 'string') {
    amenities = (p.amenities as string).split(',').map((s) => s.trim()).filter(Boolean);
  }

  const numeric = (v: unknown): number | undefined => {
    const n = typeof v === 'string' ? Number(v) : (v as number);
    return typeof n === 'number' && !Number.isNaN(n) ? n : undefined;
  };

  return {
    id: (p.id as string | number) ?? (p._id as string) ?? 'unknown',
    title: (p.title as string) || (p.name as string) || 'Untitled property',
    description: (p.description as string) ?? (p.summary as string) ?? '',
    location: (p.location as string) ?? (p.area as string) ?? (p.city as string) ?? '',
    address: (p.address as string) ?? '',
    city: (p.city as string) ?? '',
    price: numeric(p.price) ?? numeric(p.rent) ?? numeric(p.monthlyRent),
    bedrooms: numeric(p.bedrooms) ?? numeric(p.beds),
    bathrooms: numeric(p.bathrooms) ?? numeric(p.baths),
    propertyType: (p.propertyType as string) ?? (p.type as string) ?? '',
    images,
    amenities,
    availableFrom: (p.availableFrom as string) ?? (p.available_from as string) ?? '',
    createdAt: (p.createdAt as string) ?? (p.created_at as string) ?? '',
    agentName: (p.agentName as string) ?? ((p.agent as Record<string, unknown> | undefined)?.name as string),
    agentPhone: (p.agentPhone as string) ?? ((p.agent as Record<string, unknown> | undefined)?.phone as string),
    agentEmail: (p.agentEmail as string) ?? ((p.agent as Record<string, unknown> | undefined)?.email as string),
    status: (p.status as string) ?? 'available',
  };
}

export interface FetchUnitsOptions {
  query?: string;
}

export async function fetchUnits(_opts: FetchUnitsOptions = {}): Promise<{
  data: Property[];
  fromFallback: boolean;
}> {
  try {
    const res = await api.get('/api/v1/units');
    const raw = unwrap<unknown[]>(res.data);
    const list = Array.isArray(raw) ? raw.map(normalizeProperty) : [];
    if (list.length === 0) {
      return { data: MOCK_PROPERTIES, fromFallback: true };
    }
    return { data: list, fromFallback: false };
  } catch {
    return { data: MOCK_PROPERTIES, fromFallback: true };
  }
}

export async function fetchProperty(id: string | number): Promise<{
  data: Property | null;
  fromFallback: boolean;
}> {
  try {
    const res = await api.get(`/api/v1/properties/${id}`);
    const raw = unwrap(res.data);
    if (!raw) {
      const m = findMockProperty(id);
      return { data: m ?? null, fromFallback: true };
    }
    return { data: normalizeProperty(raw), fromFallback: false };
  } catch {
    const m = findMockProperty(id);
    return { data: m ?? null, fromFallback: true };
  }
}
