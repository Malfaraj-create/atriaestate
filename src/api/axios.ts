import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://atriaestate-production.up.railway.app';

export const TOKEN_KEY = 'atria.token';
export const USER_KEY = 'atria.user';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 3500,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // localStorage may be unavailable in some environments
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      try {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        // Dispatch event so AuthContext can react without a tight import cycle
        window.dispatchEvent(new CustomEvent('atria:unauthorized'));
      } catch {
        // ignore
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Normalize an API error into a user-friendly message.
 */
export function apiErrorMessage(err: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as Record<string, unknown> | undefined;
    const msg =
      (data?.message as string) ||
      (data?.error as string) ||
      (data?.detail as string) ||
      err.message;
    if (typeof msg === 'string' && msg.length > 0) return msg;
  }
  if (err instanceof Error) return err.message || fallback;
  return fallback;
}

/**
 * Safely unwrap common response envelope shapes:
 *   - { data: [...] }
 *   - { results: [...] }
 *   - { items: [...] }
 *   - raw array / object
 */
export function unwrap<T = unknown>(payload: unknown): T {
  if (payload == null) return payload as T;
  if (Array.isArray(payload)) return payload as T;
  if (typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    if (Array.isArray(obj.data)) return obj.data as T;
    if (Array.isArray(obj.results)) return obj.results as T;
    if (Array.isArray(obj.items)) return obj.items as T;
    if (Array.isArray(obj.units)) return obj.units as T;
    if (Array.isArray(obj.properties)) return obj.properties as T;
    if (obj.data && typeof obj.data === 'object') return obj.data as T;
  }
  return payload as T;
}
