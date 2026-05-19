import { api, unwrap } from './axios';
import type { Lead } from '../types';

export interface CreateLeadPayload {
  propertyId?: string | number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  subject?: string;
}

export async function createLead(payload: CreateLeadPayload): Promise<Lead> {
  const res = await api.post('/api/v1/leads', payload);
  const raw = unwrap<Record<string, unknown>>(res.data) ?? {};
  return {
    id: (raw.id as string | number) ?? 'unknown',
    propertyId: (raw.propertyId as string | number) ?? payload.propertyId,
    name: (raw.name as string) ?? payload.name,
    email: (raw.email as string) ?? payload.email,
    phone: (raw.phone as string) ?? payload.phone,
    message: (raw.message as string) ?? payload.message,
    status: (raw.status as string) ?? 'new',
    createdAt: (raw.createdAt as string) ?? new Date().toISOString(),
  };
}
