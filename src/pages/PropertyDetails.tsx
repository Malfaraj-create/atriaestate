import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProperty } from '../api/properties';
import { PageShell } from '../components/layout/PageShell';
import { PropertyGallery } from '../components/listings/PropertyGallery';
import { MatchScore } from '../components/listings/MatchScore';
import { FavoriteButton } from '../components/listings/FavoriteButton';
import { InquiryForm } from '../components/forms/InquiryForm';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { FullSectionSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import { calculateMatchScore } from '../utils/matchScore';
import type { Property } from '../types';

export default function PropertyDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fromFallback, setFromFallback] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    fetchProperty(id)
      .then(({ data, fromFallback }) => {
        if (cancelled) return;
        if (!data) {
          setError('Property not found.');
          return;
        }
        setProperty(data);
        setFromFallback(fromFallback);
        document.title = `${data.title} — Atria Estate`;
      })
      .catch(() => {
        if (cancelled) return;
        setError('We could not load this property right now.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <PageShell>
        <FullSectionSpinner label="Loading property" />
      </PageShell>
    );
  }

  if (error || !property) {
    return (
      <PageShell>
        <div className="container-wide py-20">
          <ErrorMessage
            title="Property not available"
            message={error || 'This listing could not be found.'}
            action={
              <Link to="/browse" className="btn-primary btn-sm">
                Back to browse
              </Link>
            }
          />
        </div>
      </PageShell>
    );
  }

  const match = calculateMatchScore(property, '', {});

  return (
    <PageShell>
      <div className="container-wide pt-8 pb-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink-500">
          <ol className="flex items-center gap-1.5">
            <li><Link to="/" className="hover:text-ink-950">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/browse" className="hover:text-ink-950">Browse</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-ink-950 truncate max-w-[200px]">{property.title}</li>
          </ol>
        </nav>

        {fromFallback && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            Showing example data while we connect to the Atria catalogue.
          </div>
        )}

        {/* Gallery */}
        <PropertyGallery images={property.images} title={property.title} />

        {/* Header */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start">
          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              {property.propertyType && (
                <span className="chip">{property.propertyType}</span>
              )}
              {property.status && (
                <span className="chip capitalize">{property.status}</span>
              )}
            </div>
            <h1 className="mt-3 display-serif text-4xl sm:text-5xl text-ink-950 leading-[1.05]">
              {property.title}
            </h1>
            {(property.location || property.address || property.city) && (
              <p className="mt-3 text-ink-500 inline-flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {[property.address, property.location || property.city].filter(Boolean).join(', ')}
              </p>
            )}
          </div>
          <div className="md:col-span-4 flex md:flex-col items-start md:items-end justify-between md:justify-start gap-4">
            <div className="md:text-right">
              <p className="display-serif text-4xl text-ink-950">
                {formatCurrency(property.price)}
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink-500">per month</p>
            </div>
            <FavoriteButton propertyId={property.id} variant="pill" />
          </div>
        </div>

        {/* Body */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr,380px] gap-10">
          <article>
            {/* Key facts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-3xl border border-ink-200 bg-ink-200">
              <Fact label="Bedrooms" value={property.bedrooms ?? '—'} />
              <Fact label="Bathrooms" value={property.bathrooms ?? '—'} />
              <Fact label="Type" value={property.propertyType || '—'} />
              <Fact label="Available" value={property.availableFrom ? formatDate(property.availableFrom) : 'Now'} />
            </div>

            {/* Atria Match */}
            <div className="mt-8 rounded-3xl border border-ink-200 bg-gradient-to-br from-white to-ink-50/40 p-6">
              <MatchScore score={match.score} reasons={match.reasons} variant="circle" />
              {match.reasons.length > 0 && (
                <p className="mt-4 text-sm text-ink-500">
                  <span className="font-medium text-ink-900">Why it matches: </span>
                  {match.reasons.join(' · ')}
                </p>
              )}
            </div>

            {/* Description */}
            {property.description && (
              <section className="mt-10">
                <h2 className="display-serif text-2xl text-ink-950">About this property</h2>
                <p className="mt-4 text-ink-700 leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
              </section>
            )}

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <section className="mt-10">
                <h2 className="display-serif text-2xl text-ink-950">What's included</h2>
                <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {property.amenities.map((a) => (
                    <li
                      key={a}
                      className="flex items-center gap-2 rounded-2xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-700"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 5 5L20 7" />
                      </svg>
                      {a}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Agent */}
            {(property.agentName || property.agentEmail || property.agentPhone) && (
              <section className="mt-10 rounded-3xl border border-ink-200 bg-white p-6">
                <p className="eyebrow">Property contact</p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-ink-950 text-white flex items-center justify-center text-lg display-serif">
                    {(property.agentName ?? 'A').charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-ink-950">{property.agentName ?? 'Property team'}</p>
                    <p className="text-sm text-ink-500">
                      {property.agentEmail && (
                        <a href={`mailto:${property.agentEmail}`} className="hover:text-ink-950">
                          {property.agentEmail}
                        </a>
                      )}
                      {property.agentPhone && property.agentEmail && <span> · </span>}
                      {property.agentPhone && (
                        <a href={`tel:${property.agentPhone}`} className="hover:text-ink-950">
                          {property.agentPhone}
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </section>
            )}
          </article>

          {/* Sticky inquiry */}
          <aside>
            <div className="lg:sticky lg:top-24 rounded-3xl border border-ink-200 bg-white p-6 shadow-soft">
              <p className="eyebrow">Inquire</p>
              <h2 className="mt-2 display-serif text-2xl text-ink-950">
                Ask about this property
              </h2>
              <p className="mt-1.5 text-sm text-ink-500">
                Get more details, arrange a viewing, or check availability.
              </p>
              <div className="mt-5">
                <InquiryForm
                  property={property}
                  defaultName={user?.name}
                  defaultEmail={user?.email}
                />
              </div>
            </div>
          </aside>
        </div>

        {/* CTA back to browse */}
        <div className="mt-16 flex justify-center">
          <Link to="/browse" className="btn-secondary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to browse
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="bg-white p-5">
      <p className="text-[10px] uppercase tracking-[0.22em] text-ink-400">{label}</p>
      <p className="mt-1.5 display-serif text-2xl text-ink-950 leading-none">{value}</p>
    </div>
  );
}
