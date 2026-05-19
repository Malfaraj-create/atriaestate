import { api, unwrap } from './axios';
import type { AuthResponse, User } from '../types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

function normalizeAuth(raw: unknown): AuthResponse {
  const payload = unwrap<Record<string, unknown>>(raw) ?? (raw as Record<string, unknown>);
  const token =
    (payload?.token as string) ||
    (payload?.accessToken as string) ||
    (payload?.access_token as string) ||
    '';
  const user = (payload?.user as User) ||
    ({
      id: (payload?.id as string) ?? '',
      name: (payload?.name as string) ?? '',
      email: (payload?.email as string) ?? '',
      role: (payload?.role as string) ?? 'user',
    } as User);
  return { token, user };
}

export async function login(data: LoginPayload): Promise<AuthResponse> {
  const res = await api.post('/api/v1/auth/login', data);
  return normalizeAuth(res.data);
}

export async function register(data: RegisterPayload): Promise<AuthResponse> {
  const res = await api.post('/api/v1/auth/register', data);
  return normalizeAuth(res.data);
}

export async function me(): Promise<User | null> {
  try {
    const res = await api.get('/api/v1/auth/me');
    const data = unwrap<User>(res.data);
    return data ?? null;
  } catch {
    return null;
  }
}
