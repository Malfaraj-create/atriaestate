import type { ListingFilters, MatchResult, Property } from '../types';

const LIFESTYLE_HINTS = [
  'quiet', 'modern', 'luxury', 'student', 'family',
  'central', 'parking', 'balcony', 'gym', 'pet',
  'furnished', 'transport', 'view', 'garden',
];

const TYPE_HINTS = ['apartment', 'flat', 'studio', 'house', 'penthouse', 'room'];

const NUMERIC_BED_WORDS: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 6,
  '1': 1, '2': 2, '3': 3, '4': 4, '5': 5,
};

function lower(s: string | undefined | null): string {
  return (s ?? '').toString().toLowerCase();
}

function parseBudgetFromQuery(q: string): number | undefined {
  // Match patterns like "under 1200", "£1,200", "1k", "less than 1500"
  const m1 = q.match(/under\s*£?\s*([\d,]+)\s*(k)?/i);
  const m2 = q.match(/less\s*than\s*£?\s*([\d,]+)\s*(k)?/i);
  const m3 = q.match(/£\s*([\d,]+)\s*(k)?/i);
  const m4 = q.match(/(\d[\d,]*)\s*(k)?\s*(?:per\s*month|pcm|\/mo)?\s*budget/i);
  const m = m1 || m2 || m3 || m4;
  if (!m) return undefined;
  const n = parseFloat(m[1].replace(/,/g, ''));
  return m[2] ? n * 1000 : n;
}

function parseBedroomsFromQuery(q: string): number | undefined {
  const m = q.match(/(\d+|one|two|three|four|five)\s*(?:bed|bedroom|br)\b/i);
  if (!m) return undefined;
  const v = NUMERIC_BED_WORDS[m[1].toLowerCase()];
  return v ?? undefined;
}

/**
 * Calculate a 0–100 match score plus the reasons that contributed.
 * This is intentionally local & deterministic — not real AI — and framed
 * as Atria's "intelligent matching" feature.
 */
export function calculateMatchScore(
  property: Property,
  query: string = '',
  filters: ListingFilters = {}
): MatchResult {
  const q = lower(query).trim();
  const reasons: string[] = [];
  let score = 0;

  const haystack = [
    property.title, property.description, property.location,
    property.city, property.address, property.propertyType,
    ...(property.amenities ?? []),
  ].map(lower).join(' ');

  // 1) Location / city match (20)
  const queryHasLocation =
    (property.city && q.includes(lower(property.city))) ||
    (property.location && q.includes(lower(property.location)));
  if (queryHasLocation) {
    score += 20;
    reasons.push('Strong location match');
  } else if (filters.location && lower(property.location).includes(lower(filters.location))) {
    score += 18;
    reasons.push('Matches preferred location');
  } else if (q && (lower(property.location).includes(q.split(' ')[0]) || lower(property.city).includes(q.split(' ')[0]))) {
    score += 10;
    reasons.push('Partial location match');
  }

  // 2) Bedrooms (20)
  const queryBeds = parseBedroomsFromQuery(q);
  const targetBeds = filters.bedrooms ?? queryBeds;
  if (targetBeds != null && property.bedrooms != null) {
    if (property.bedrooms === targetBeds) {
      score += 20;
      reasons.push('Bedroom count matches');
    } else if (Math.abs(property.bedrooms - targetBeds) === 1) {
      score += 10;
      reasons.push('Close to your bedroom preference');
    }
  }

  // 3) Budget (20)
  const queryBudget = parseBudgetFromQuery(q);
  const maxBudget = filters.maxPrice ?? queryBudget;
  if (maxBudget != null && property.price != null) {
    if (property.price <= maxBudget) {
      score += 20;
      reasons.push('Within budget');
    } else if (property.price <= maxBudget * 1.1) {
      score += 12;
      reasons.push('Slightly above budget');
    } else if (property.price <= maxBudget * 1.25) {
      score += 6;
    }
  }

  // 4) Property type (20)
  const queryType = TYPE_HINTS.find((t) => q.includes(t));
  const targetType = filters.propertyType ?? queryType;
  if (targetType && property.propertyType && lower(property.propertyType).includes(lower(targetType))) {
    score += 20;
    reasons.push(`${property.propertyType} matches what you want`);
  } else if (queryType && haystack.includes(queryType)) {
    score += 12;
  }

  // 5) Lifestyle / amenity keywords (20)
  const matchedHints = LIFESTYLE_HINTS.filter((h) => q.includes(h) && haystack.includes(h));
  if (matchedHints.length > 0) {
    const points = Math.min(20, matchedHints.length * 6);
    score += points;
    reasons.push(`Matches: ${matchedHints.slice(0, 3).join(', ')}`);
  } else if (filters.amenities) {
    const wanted = lower(filters.amenities)
      .split(/[, ]+/)
      .filter(Boolean);
    const hit = wanted.filter((w) => haystack.includes(w));
    if (hit.length) {
      score += Math.min(20, hit.length * 6);
      reasons.push(`Has ${hit.slice(0, 3).join(', ')}`);
    }
  }

  // Baseline for properties when no query at all so cards don't show 0%
  if (!q && !filters.bedrooms && !filters.maxPrice && !filters.location && !filters.propertyType) {
    score = Math.max(score, 60 + ((Number(property.id?.toString().replace(/\D/g, '') || '0') % 30)));
    if (reasons.length === 0) reasons.push('Recommended for you');
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  return { score, reasons: reasons.slice(0, 3) };
}

export function matchTone(score: number): 'high' | 'mid' | 'low' {
  if (score >= 80) return 'high';
  if (score >= 50) return 'mid';
  return 'low';
}
