import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useFavorites } from '../../hooks/useFavorites';

interface FavoriteButtonProps {
  propertyId: string | number;
  variant?: 'icon' | 'pill';
  className?: string;
}

export function FavoriteButton({
  propertyId,
  variant = 'icon',
  className = '',
}: FavoriteButtonProps) {
  const { isAuthenticated } = useAuth();
  const { isFavorite, toggle } = useFavorites();
  const navigate = useNavigate();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saved = isAuthenticated && isFavorite(propertyId);

  const onClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login?next=' + encodeURIComponent(window.location.pathname + window.location.search));
      return;
    }
    setIsPending(true);
    setError(null);
    try {
      await toggle(propertyId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save');
    } finally {
      setIsPending(false);
    }
  };

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={isPending}
        className={`btn-secondary ${saved ? 'border-accent text-accent-deep' : ''} ${className}`}
        aria-pressed={saved}
        aria-label={saved ? 'Remove from saved' : 'Save property'}
      >
        <HeartIcon filled={saved} />
        <span>{saved ? 'Saved' : 'Save'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isPending}
      title={error ?? (saved ? 'Remove from saved' : 'Save property')}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from saved' : 'Save property'}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white/95 backdrop-blur-sm transition-all hover:scale-105 ${
        saved
          ? 'border-accent text-accent-deep'
          : 'border-ink-200 text-ink-700 hover:border-ink-950 hover:text-ink-950'
      } ${className}`}
    >
      <HeartIcon filled={saved} />
    </button>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      />
    </svg>
  );
}
