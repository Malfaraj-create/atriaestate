import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Wordmark } from './Wordmark';

interface NavbarProps {
  variant?: 'light' | 'dark';
}

export function Navbar({ variant = 'light' }: NavbarProps) {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isDark = variant === 'dark';
  const baseBg = isDark
    ? (scrolled ? 'bg-ink-950/85 backdrop-blur-md border-white/10' : 'bg-transparent border-transparent')
    : (scrolled ? 'bg-white/85 backdrop-blur-md border-ink-200' : 'bg-white border-ink-100');
  const linkBase = isDark ? 'text-white/75 hover:text-white' : 'text-ink-600 hover:text-ink-950';
  const linkActive = isDark ? 'text-white' : 'text-ink-950';

  const navLink = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${isActive ? linkActive : linkBase} ${isActive ? 'font-medium' : ''}`;

  const onLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = (
    <>
      <NavLink to="/" end className={navLink}>Home</NavLink>
      <NavLink to="/browse" className={navLink}>Browse</NavLink>
      {isAuthenticated && <NavLink to="/dashboard" className={navLink}>Dashboard</NavLink>}
      <NavLink to="/contact" className={navLink}>Contact</NavLink>
      {isAdmin && <NavLink to="/admin" className={navLink}>Admin</NavLink>}
    </>
  );

  return (
    <header className={`fixed top-0 inset-x-0 z-40 border-b transition-colors ${baseBg}`}>
      <nav className="container-wide flex h-16 items-center justify-between gap-6" aria-label="Primary">
        <Wordmark variant={isDark ? 'dark' : 'light'} size="md" />

        <div className="hidden md:flex items-center gap-7">{navLinks}</div>

        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <span className={`text-xs ${isDark ? 'text-white/60' : 'text-ink-500'}`}>
                {user?.name || user?.email}
              </span>
              <button
                onClick={onLogout}
                className={isDark ? 'btn-ghost text-white/80 hover:text-white hover:bg-white/10' : 'btn-ghost'}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={isDark ? 'btn-ghost text-white/80 hover:text-white hover:bg-white/10' : 'btn-ghost'}>
                Log in
              </Link>
              <Link to="/register" className={isDark ? 'btn bg-white text-ink-950 hover:bg-ink-100 px-4 py-2 text-sm' : 'btn-primary btn-sm'}>
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className={`md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border ${isDark ? 'border-white/20 text-white' : 'border-ink-200 text-ink-700'}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18 18 6" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className={`md:hidden border-t ${isDark ? 'bg-ink-950 border-white/10' : 'bg-white border-ink-100'} animate-fade-in`}
        >
          <div className="container-wide flex flex-col gap-1 py-4">
            <div className="flex flex-col gap-1 [&_a]:py-2.5 [&_a]:px-2 [&_a]:rounded-xl">{navLinks}</div>
            <div className="mt-3 flex flex-col gap-2 pt-3 border-t border-ink-100">
              {isAuthenticated ? (
                <button onClick={onLogout} className="btn-secondary">Log out</button>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary">Log in</Link>
                  <Link to="/register" className="btn-primary">Get started</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
