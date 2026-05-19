import type { ListingFilters, Property, SortOption } from '../types';
import { calculateMatchScore } from './matchScore';

function lower(s: string | undefined | null): string {
  return (s ?? '').toString().toLowerCase();
}

export function applyFilters(
  properties: Property[],
  filters: ListingFilters,
  query: string
): Property[] {
  const q = lower(query).trim();
  return properties.filter((p) => {
    if (q) {
      const haystack = [
        p.title, p.description, p.location, p.city, p.address, p.propertyType,
        ...(p.amenities ?? []),
      ].map(lower).join(' | ');
      // Loose substring match — any whole-query OR any single token must hit
      const tokens = q.split(/\s+/).filter((t) => t.length > 2);
      const fullHit = haystack.includes(q);
      const tokenHit = tokens.some((t) => haystack.includes(t));
      if (!fullHit && !tokenHit && tokens.length > 0) {
        // permissive: don't filter out completely if matchScore picks it up
        const { score } = calculateMatchScore(p, q, filters);
        if (score < 30) return false;
      }
    }
    if (filters.location && !lower(p.location).includes(lower(filters.location)) && !lower(p.city).includes(lower(filters.location))) {
      return false;
    }
    if (filters.minPrice != null && p.price != null && p.price < filters.minPrice) return false;
    if (filters.maxPrice != null && p.price != null && p.price > filters.maxPrice) return false;
    if (filters.bedrooms != null && p.bedrooms != null && p.bedrooms < filters.bedrooms) return false;
    if (filters.bathrooms != null && p.bathrooms != null && p.bathrooms < filters.bathrooms) return false;
    if (filters.propertyType && !lower(p.propertyType).includes(lower(filters.propertyType))) return false;
    if (filters.amenities) {
      const wanted = lower(filters.amenities).split(/[, ]+/).filter(Boolean);
      const hay = (p.amenities ?? []).map(lower).join(' ');
      if (!wanted.every((w) => hay.includes(w))) return false;
    }
    return true;
  });
}

export function sortProperties(
  properties: Property[],
  sort: SortOption,
  query: string,
  filters: ListingFilters
): Property[] {
  const list = [...properties];
  switch (sort) {
    case 'price-asc':
      list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
      break;
    case 'price-desc':
      list.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
      break;
    case 'match-desc':
      list.sort(
        (a, b) =>
          calculateMatchScore(b, query, filters).score -
          calculateMatchScore(a, query, filters).score
      );
      break;
    case 'newest':
    default:
      list.sort((a, b) => {
        const ad = new Date(a.createdAt ?? 0).getTime();
        const bd = new Date(b.createdAt ?? 0).getTime();
        return bd - ad;
      });
  }
  return list;
}

export function interpretQuery(query: string): {
  bedrooms?: number;
  budget?: number;
  type?: string;
  location?: string;
  lifestyle: string[];
} {
  const q = (query || '').toLowerCase();
  const bedMatch = q.match(/(\d+|one|two|three|four|five)\s*(?:bed|bedroom|br)\b/i);
  const map: Record<string, number> = {
    one: 1, two: 2, three: 3, four: 4, five: 5,
    '1': 1, '2': 2, '3': 3, '4': 4, '5': 5,
  };
  const bedrooms = bedMatch ? map[bedMatch[1].toLowerCase()] : undefined;

  const budgetMatch =
    q.match(/under\s*£?\s*([\d,]+)\s*(k)?/i) ||
    q.match(/£\s*([\d,]+)\s*(k)?/i) ||
    q.match(/less\s*than\s*£?\s*([\d,]+)\s*(k)?/i);
  const budget = budgetMatch
    ? (() => {
        const v = parseFloat(budgetMatch[1].replace(/,/g, ''));
        return budgetMatch[2] ? v * 1000 : v;
      })()
    : undefined;

  const typeHints = ['apartment', 'flat', 'studio', 'house', 'penthouse', 'room'];
  const type = typeHints.find((t) => q.includes(t));

  // Naive location grab — known cities/areas mentioned in mock data
  const knownLocations = [
    'colchester', 'bristol', 'london', 'manchester', 'birmingham',
    'university of essex', 'city centre', 'wivenhoe',
  ];
  const location = knownLocations.find((l) => q.includes(l));

  const lifestyle = ['quiet', 'modern', 'luxury', 'student', 'family', 'parking', 'balcony', 'gym', 'pet']
    .filter((l) => q.includes(l));

  return { bedrooms, budget, type, location, lifestyle };
}
