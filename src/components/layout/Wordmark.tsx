import { Link } from 'react-router-dom';

export function Wordmark({
  variant = 'light',
  size = 'md',
  asLink = true,
}: {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
}) {
  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };
  const text = variant === 'dark' ? 'text-white' : 'text-ink-950';
  const muted = variant === 'dark' ? 'text-white/55' : 'text-ink-500';

  const content = (
    <span className={`wordmark ${sizes[size]} ${text}`}>
      <span className="wordmark-atria">atria<span className="text-accent">.</span></span>
      <span className={`wordmark-estate ${muted}`}>Estate</span>
    </span>
  );

  if (!asLink) return content;
  return (
    <Link to="/" aria-label="Atria Estate — Home" className="inline-flex items-baseline">
      {content}
    </Link>
  );
}
