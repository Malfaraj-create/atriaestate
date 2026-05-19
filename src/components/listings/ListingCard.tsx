import { Link } from 'react-router-dom';
import type { ListingFilters, Property } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';
import { calculateMatchScore } from '../../utils/matchScore';
import { SmartImage } from '../common/SmartImage';
import { FavoriteButton } from './FavoriteButton';
import { MatchScore } from './MatchScore';

interface ListingCardProps {
  property: Property;
  query?: string;
  filters?: ListingFilters;
  showMatch?: boolean;
}

export function ListingCard({
  property,
  query = '',
  filters = {},
  showMatch = true,
}: ListingCardProps) {
  const match = calculateMatchScore(property, query, filters);
  const primaryImage =
    property.images?.[0] ?? property.image;

  return (
    <Link
      to={`/properties/${property.id}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-950 focus-visible:ring-offset-2 rounded-3xl"
      aria-label={`${property.title} — ${property.location ?? ''}`}
    >
      <article className="card card-hover overflow-hidden p-0">
        <div className="relative">
          <SmartImage src={primaryImage} alt={property.title} ratio="card" />
          <div className="absolute left-3 top-3 right-3 flex items-start justify-between gap-2">
            {showMatch ? (
              <MatchScore score={match.score} variant="badge" />
            ) : <span />}
            <FavoriteButton propertyId={property.id} variant="icon" />
          </div>
          {property.propertyType && (
            <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-ink-950/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              {property.propertyType}
            </span>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="display-serif text-xl text-ink-950 leading-tight line-clamp-2">
                {property.title}
              </h3>
              {(property.location || property.city) && (
                <p className="mt-1 text-sm text-ink-500 flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {property.location || property.city}
                </p>
              )}
            </div>
            <div className="text-right shrink-0">
              <p className="text-lg font-semibold text-ink-950">
                {formatCurrency(property.price)}
              </p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-ink-400">per month</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-3 text-xs text-ink-600">
            {property.bedrooms != null && (
              <span className="inline-flex items-center gap-1">
                <span className="font-medium text-ink-900">{property.bedrooms}</span> bed
              </span>
            )}
            {property.bathrooms != null && (
              <span className="inline-flex items-center gap-1">
                <span className="font-medium text-ink-900">{property.bathrooms}</span> bath
              </span>
            )}
            {property.availableFrom && (
              <span className="text-ink-500">
                · Available {new Date(property.availableFrom).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>

          {property.amenities && property.amenities.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {property.amenities.slice(0, 3).map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center rounded-full border border-ink-200 px-2 py-0.5 text-[11px] text-ink-600"
                >
                  {a}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="text-[11px] text-ink-400 self-center">
                  +{property.amenities.length - 3} more
                </span>
              )}
            </div>
          )}

          {showMatch && match.reasons.length > 0 && (
            <p className="mt-4 border-t border-ink-100 pt-3 text-xs text-ink-500">
              <span className="text-ink-900 font-medium">Why it matches: </span>
              {match.reasons.join(' · ')}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="card overflow-hidden p-0">
      <div className="aspect-[4/3] skeleton" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-3/4 skeleton rounded" />
        <div className="h-4 w-1/2 skeleton rounded" />
        <div className="h-4 w-2/3 skeleton rounded" />
      </div>
    </div>
  );
}
