import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { useAuth } from '../hooks/useAuth';
import { useFavorites } from '../hooks/useFavorites';
import { useListings } from '../hooks/useListings';
import { ListingCard, ListingCardSkeleton } from '../components/listings/ListingCard';
import { EmptyState } from '../components/common/EmptyState';
import { Button } from '../components/common/Button';
import { calculateMatchScore } from '../utils/matchScore';
import type { Property } from '../types';

export default function Dashboard() {
  const { user } = useAuth();
  const { favorites, isLoading: favLoading } = useFavorites();
  const { properties, isLoading: propsLoading } = useListings('', {}, 'newest');

  useEffect(() => {
    document.title = 'Your dashboard — Atria Estate';
  }, []);

  // Map favorites to actual properties (use favorite.property if present, else look up by id)
  const savedProperties: Property[] = useMemo(() => {
    return favorites
      .map((f) => f.property ?? properties.find((p) => String(p.id) === String(f.propertyId)))
      .filter((p): p is Property => Boolean(p));
  }, [favorites, properties]);

  // Recommended = top 3 by match score from the catalogue, excluding saved
  const recommended = useMemo(() => {
    if (propsLoading) return [];
    const savedIds = new Set(savedProperties.map((p) => String(p.id)));
    return properties
      .filter((p) => !savedIds.has(String(p.id)))
      .map((p) => ({ p, score: calculateMatchScore(p, '', {}).score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.p);
  }, [properties, savedProperties, propsLoading]);

  const firstName = (user?.name ?? user?.email ?? 'there').split(' ')[0];

  return (
    <DashboardLayout
      title={`Welcome back, ${firstName}.`}
      subtitle="Your saved homes, recent inquiries, and your strongest matches — all in one calm place."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StatCard
          label="Saved properties"
          value={savedProperties.length}
          hint="Homes you've kept an eye on"
        />
        <StatCard
          label="Recent inquiries"
          value={0}
          hint="Conversations you've started"
        />
        <StatCard
          label="Atria recommendations"
          value={recommended.length}
          hint="Tuned to your activity"
          accent
        />
      </div>

      {/* Saved properties */}
      <section className="mt-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="eyebrow">Saved</p>
            <h2 className="mt-2 display-serif text-3xl text-ink-950">Your shortlist</h2>
          </div>
          {savedProperties.length > 0 && (
            <Link to="/browse" className="text-sm font-medium text-ink-900 hover:underline">
              Find more
            </Link>
          )}
        </div>

        {favLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => <ListingCardSkeleton key={i} />)}
          </div>
        ) : savedProperties.length === 0 ? (
          <EmptyState
            title="You haven't saved any properties yet."
            description="Tap the heart on any listing you're interested in — they'll appear here."
            action={<Link to="/browse" className="btn-primary btn-sm">Browse properties</Link>}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {savedProperties.map((p) => (
              <ListingCard key={String(p.id)} property={p} showMatch={false} />
            ))}
          </div>
        )}
      </section>

      {/* Two-column: Inquiries + Preferences */}
      <section className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-3xl border border-ink-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Recent inquiries</p>
          <h2 className="mt-2 display-serif text-3xl text-ink-950">Your conversations</h2>
          <p className="mt-2 text-sm text-ink-500">
            When you send a message to a property team, it will appear here.
          </p>

          <div className="mt-6 rounded-2xl border border-dashed border-ink-200 bg-ink-50/30 p-6 text-center">
            <p className="display-serif text-xl text-ink-950">No inquiries yet</p>
            <p className="mt-1 text-xs text-ink-500">
              Find a property you love and send your first message.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-3xl border border-ink-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Search preferences</p>
          <h2 className="mt-2 display-serif text-2xl text-ink-950">Tune what Atria looks for</h2>
          <p className="mt-2 text-sm text-ink-500">
            These hints help refine your matches and recommendations.
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <PrefRow label="Preferred location" value="—" />
            <PrefRow label="Budget" value="—" />
            <PrefRow label="Bedrooms" value="—" />
            <PrefRow label="Lifestyle" value="—" />
          </dl>
          <p className="mt-6 text-[11px] text-ink-400">
            Preferences will sync from your searches once enabled.
          </p>
        </div>
      </section>

      {/* Recommendations */}
      <section className="mt-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="eyebrow">Recommended</p>
            <h2 className="mt-2 display-serif text-3xl text-ink-950">Your strongest matches</h2>
          </div>
        </div>

        {propsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => <ListingCardSkeleton key={i} />)}
          </div>
        ) : recommended.length === 0 ? (
          <p className="text-sm text-ink-500">No recommendations available yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {recommended.map((p) => (
              <ListingCard key={String(p.id)} property={p} />
            ))}
          </div>
        )}
      </section>

      {/* Next steps */}
      <section className="mt-14 rounded-3xl bg-ink-950 text-white p-8 sm:p-12 relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" aria-hidden="true" />
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <p className="eyebrow !text-white/40">Suggested next steps</p>
            <h2 className="mt-2 display-serif text-3xl">Keep moving forward</h2>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <NextStep title="Review your saved homes" href="#" />
            <NextStep title="Compare your strongest matches" href="/browse?sort=match-desc" />
            <NextStep title="Send your first inquiry" href="/browse" />
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

function StatCard({
  label,
  value,
  hint,
  accent = false,
}: {
  label: string;
  value: number | string;
  hint: string;
  accent?: boolean;
}) {
  return (
    <div className={`rounded-3xl border p-6 ${accent ? 'border-ink-950 bg-ink-950 text-white' : 'border-ink-200 bg-white'}`}>
      <p className={`text-[10px] uppercase tracking-[0.22em] ${accent ? 'text-white/50' : 'text-ink-400'}`}>{label}</p>
      <p className="mt-3 display-serif text-5xl leading-none">{value}</p>
      <p className={`mt-3 text-xs ${accent ? 'text-white/60' : 'text-ink-500'}`}>{hint}</p>
    </div>
  );
}

function PrefRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-ink-100 pb-2 last:border-0 last:pb-0">
      <dt className="text-ink-500">{label}</dt>
      <dd className="text-ink-900 font-medium">{value}</dd>
    </div>
  );
}

function NextStep({ title, href }: { title: string; href: string }) {
  return (
    <Link
      to={href}
      className="group rounded-2xl border border-white/15 bg-white/[0.04] p-5 transition-all hover:bg-white/[0.08] hover:border-white/30"
    >
      <p className="text-sm font-medium text-white">{title}</p>
      <p className="mt-2 text-xs text-white/40 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
        Open
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </p>
    </Link>
  );
}
