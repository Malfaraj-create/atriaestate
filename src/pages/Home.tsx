import { useEffect } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { HeroSearch } from '../components/home/HeroSearch';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { HowItWorks } from '../components/home/HowItWorks';
import { AIValueSection } from '../components/home/AIValueSection';
import { MatchScoreExplainer } from '../components/home/MatchScoreExplainer';
import { Link } from 'react-router-dom';

export default function Home() {
  useEffect(() => {
    document.title = 'Atria Estate — Find your next home with intelligent search';
  }, []);

  return (
    <PageShell navVariant="dark" noTopPadding>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />

        <div className="relative container-wide pt-32 pb-24 sm:pt-44 sm:pb-32">
          <div className="text-center reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white/60 backdrop-blur-sm">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              AI-first property discovery
            </div>

            <h1 className="mt-8 display-serif text-5xl sm:text-7xl lg:text-[88px] text-white max-w-4xl mx-auto">
              Find your next home
              <br />
              <span className="italic text-white/90">with intelligent search.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/60">
              Tell Atria what you're looking for, and discover properties that match your lifestyle, budget, and preferences.
            </p>
          </div>

          <div className="mt-14">
            <HeroSearch />
          </div>

          {/* Trust strip */}
          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm reveal">
            {[
              { k: 'Listings', v: 'Hand-curated' },
              { k: 'Search', v: 'Natural language' },
              { k: 'Matching', v: '0–100 score' },
              { k: 'Designed for', v: 'A calmer search' },
            ].map((s) => (
              <div key={s.k} className="bg-ink-950 p-5 sm:p-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">{s.k}</p>
                <p className="mt-2 text-sm font-medium text-white">{s.v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="pointer-events-none absolute bottom-6 inset-x-0 flex justify-center text-white/30 text-[10px] uppercase tracking-[0.22em]">
          <span className="inline-flex items-center gap-2">
            Scroll <span className="inline-block h-px w-6 bg-white/30" />
          </span>
        </div>
      </section>

      {/* FEATURED */}
      <FeaturedSection />

      {/* AI VALUE */}
      <AIValueSection />

      {/* HOW IT WORKS */}
      <HowItWorks />

      {/* MATCH SCORE */}
      <MatchScoreExplainer />

      {/* QUALITY / TRUST */}
      <section className="container-wide mt-32">
        <div className="rounded-[36px] bg-ink-950 text-white p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 hero-grid opacity-50" aria-hidden="true" />
          <div className="relative max-w-3xl mx-auto">
            <p className="eyebrow !text-white/40">Built for the way you live</p>
            <h2 className="mt-5 display-serif text-4xl sm:text-5xl">
              Designed for renters, buyers, students,
              <br className="hidden sm:block" />
              <span className="italic">professionals, and anyone</span> who wants a smarter way to find a home.
            </h2>
            <p className="mt-6 text-white/60 max-w-xl mx-auto">
              Atria sits between you and the noise. No spammy emails, no endless filters — just a calm, intelligent search built around what actually matters.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/browse"
                className="btn bg-white text-ink-950 hover:bg-ink-100 px-6 py-3.5 text-base"
              >
                Browse properties
              </Link>
              <Link
                to="/register"
                className="btn border border-white/20 text-white hover:bg-white/10 px-6 py-3.5 text-base"
              >
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
