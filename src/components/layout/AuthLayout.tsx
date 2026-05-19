import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Wordmark } from './Wordmark';

interface AuthLayoutProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function AuthLayout({ eyebrow, title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left — Form */}
      <div className="flex flex-col px-6 sm:px-12 py-8">
        <header>
          <Wordmark size="md" />
        </header>

        <div className="flex-1 flex items-center">
          <div className="w-full max-w-md mx-auto py-12">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 display-serif text-5xl text-ink-950">{title}</h1>
            {subtitle && <p className="mt-3 text-ink-500">{subtitle}</p>}

            <div className="mt-10">{children}</div>
          </div>
        </div>

        <footer className="text-xs text-ink-400">
          <p>
            <Link to="/" className="hover:text-ink-700">← Back to home</Link>
          </p>
        </footer>
      </div>

      {/* Right — Editorial visual */}
      <div className="hidden lg:flex relative bg-ink-950 text-white overflow-hidden">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="relative flex flex-col justify-between p-12 w-full">
          <p className="eyebrow !text-white/40">An AI-first way to find home</p>
          <div>
            <p className="display-serif text-5xl xl:text-6xl text-white leading-[0.95] max-w-md">
              "Search naturally.
              <br />
              <span className="italic">Compare intelligently.</span>
              <br />
              Inquire confidently."
            </p>
            <p className="mt-6 text-sm text-white/50 max-w-sm">
              Atria interprets the brief, ranks the matches, and surfaces the homes that actually fit the way you live.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span className="inline-block h-px w-12 bg-white/20" />
            <span className="uppercase tracking-[0.22em]">Atria · Estate</span>
          </div>
        </div>
      </div>
    </div>
  );
}
