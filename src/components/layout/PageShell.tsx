import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageShellProps {
  children: ReactNode;
  navVariant?: 'light' | 'dark';
  hideFooter?: boolean;
  noTopPadding?: boolean;
}

export function PageShell({
  children,
  navVariant = 'light',
  hideFooter = false,
  noTopPadding = false,
}: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar variant={navVariant} />
      <main className={`flex-1 ${noTopPadding ? '' : 'pt-16'}`}>{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
