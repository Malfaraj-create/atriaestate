// Core domain types — written defensively (most fields optional) so the app
// stays resilient if the backend response shape varies.

export type UserRole = 'user' | 'admin' | string;

export interface User {
  id: string | number;
  name: string;
  email: string;
  role?: UserRole;
  createdAt?: string;
}

export interface Property {
  id: string | number;
  title: string;
  description?: string;
  location?: string;
  address?: string;
  city?: string;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType?: string;
  images?: string[];
  image?: string;
  amenities?: string[];
  availableFrom?: string;
  createdAt?: string;
  agentName?: string;
  agentPhone?: string;
  agentEmail?: string;
  status?: string;
}

export interface Favorite {
  id: string | number;
  userId?: string | number;
  propertyId?: string | number;
  property?: Property;
}

export interface Lead {
  id?: string | number;
  propertyId?: string | number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status?: string;
  createdAt?: string;
  property?: Property;
}

export interface AdminStats {
  totalUsers: number;
  totalProperties: number;
  totalLeads: number;
  totalFavorites: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ListingFilters {
  query?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType?: string;
  amenities?: string;
}

export type SortOption =
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'match-desc';

export interface MatchResult {
  score: number;
  reasons: string[];
}
