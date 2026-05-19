import { Link } from 'react-router-dom';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="mt-32 border-t border-ink-100 bg-white">
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Wordmark size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500">
              An AI-first property discovery platform — designed for a calmer, more considered way of finding home.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.22em] text-ink-400">
              Built with intention · 2026
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Discover</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="text-ink-700 hover:text-ink-950">Home</Link></li>
              <li><Link to="/browse" className="text-ink-700 hover:text-ink-950">Browse</Link></li>
              <li><Link to="/browse?sort=match-desc" className="text-ink-700 hover:text-ink-950">Top matches</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/contact" className="text-ink-700 hover:text-ink-950">Contact</Link></li>
              <li><a href="#" className="text-ink-700 hover:text-ink-950">Press</a></li>
              <li><a href="#" className="text-ink-700 hover:text-ink-950">Partnerships</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">Account</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/login" className="text-ink-700 hover:text-ink-950">Log in</Link></li>
              <li><Link to="/register" className="text-ink-700 hover:text-ink-950">Create an account</Link></li>
              <li><Link to="/dashboard" className="text-ink-700 hover:text-ink-950">Your dashboard</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-ink-100 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center">
          <p>© 2026 Atria Estate. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-ink-700">Privacy</a>
            <a href="#" className="hover:text-ink-700">Terms</a>
            <a href="#" className="hover:text-ink-700">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
