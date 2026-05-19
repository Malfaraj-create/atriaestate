import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Not found — Atria Estate';
  }, []);

  return (
    <PageShell>
      <div className="container-narrow min-h-[70vh] flex flex-col items-center justify-center text-center py-20">
        <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent">404</p>
        <h1 className="mt-6 display-serif text-6xl sm:text-7xl text-ink-950 leading-[0.95]">
          Lost in the listings?
        </h1>
        <p className="mt-6 max-w-md text-base text-ink-500">
          The page you're looking for doesn't exist — but your next home might. Let's get you back to it.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link to="/" className="btn-primary btn-lg">
            Back to home
          </Link>
          <Link to="/browse" className="btn-secondary btn-lg">
            Browse properties
          </Link>
        </div>

        <div className="mt-20 inline-flex items-center gap-3 text-xs text-ink-400">
          <span className="inline-block h-px w-10 bg-ink-200" />
          <span className="uppercase tracking-[0.22em]">Atria · Estate</span>
          <span className="inline-block h-px w-10 bg-ink-200" />
        </div>
      </div>
    </PageShell>
  );
}
