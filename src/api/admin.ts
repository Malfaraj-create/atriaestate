import { api, unwrap } from './axios';
import type { AdminStats, Lead, Property, User } from '../types';

export async function fetchAdminStats(): Promise<AdminStats> {
  const res = await api.get('/api/v1/admin/stats');
  const raw = unwrap<Record<string, unknown>>(res.data) ?? {};
  const n = (v: unknown): number => {
    const x = typeof v === 'string' ? Number(v) : (v as number);
    return typeof x === 'number' && !Number.isNaN(x) ? x : 0;
  };
  return {
    totalUsers: n(raw.totalUsers ?? raw.users ?? raw.userCount),
    totalProperties: n(raw.totalProperties ?? raw.properties ?? raw.propertyCount ?? raw.totalUnits ?? raw.units),
    totalLeads: n(raw.totalLeads ?? raw.leads ?? raw.leadCount),
    totalFavorites: n(raw.totalFavorites ?? raw.favorites ?? raw.favoriteCount),
  };
}

export async function fetchAdminUsers(): Promise<User[]> {
  const res = await api.get('/api/v1/admin/users');
  const raw = unwrap<unknown[]>(res.data);
  if (!Array.isArray(raw)) return [];
  return raw.map((u) => {
    const r = (u || {}) as Record<string, unknown>;
    return {
      id: (r.id as string | number) ?? 'unknown',
      name: (r.name as string) ?? '',
      email: (r.email as string) ?? '',
      role: (r.role as string) ?? 'user',
      createdAt: (r.createdAt as string) ?? (r.created_at as string) ?? '',
    } as User;
  });
}

export async function fetchAdminProperties(): Promise<Property[]> {
  const res = await api.get('/api/v1/admin/properties');
  const raw = unwrap<unknown[]>(res.data);
  if (!Array.isArray(raw)) return [];
  return raw.map((p) => {
    const r = (p || {}) as Record<string, unknown>;
    return {
      id: (r.id as string | number) ?? 'unknown',
      title: (r.title as string) ?? '',
      location: (r.location as string) ?? '',
      price: typeof r.price === 'number' ? (r.price as number) : Number(r.price) || undefined,
      bedrooms: typeof r.bedrooms === 'number' ? (r.bedrooms as number) : Number(r.bedrooms) || undefined,
      status: (r.status as string) ?? 'available',
    } as Property;
  });
}

export async function fetchAdminLeads(): Promise<Lead[]> {
  const res = await api.get('/api/v1/admin/leads');
  const raw = unwrap<unknown[]>(res.data);
  if (!Array.isArray(raw)) return [];
  return raw.map((l) => {
    const r = (l || {}) as Record<string, unknown>;
    return {
      id: (r.id as string | number) ?? 'unknown',
      name: (r.name as string) ?? '',
      email: (r.email as string) ?? '',
      propertyId: (r.propertyId as string | number) ?? (r.property_id as string),
      property: (r.property as Property) ?? undefined,
      message: (r.message as string) ?? '',
      status: (r.status as string) ?? 'new',
      createdAt: (r.createdAt as string) ?? (r.created_at as string) ?? '',
    } as Lead;
  });
}
