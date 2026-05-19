import { matchTone } from '../../utils/matchScore';

interface MatchScoreProps {
  score: number;
  reasons?: string[];
  variant?: 'badge' | 'bar' | 'circle';
  showReasons?: boolean;
  className?: string;
}

export function MatchScore({
  score,
  reasons = [],
  variant = 'badge',
  showReasons = false,
  className = '',
}: MatchScoreProps) {
  const tone = matchTone(score);
  const dotColor =
    tone === 'high' ? 'bg-accent' : tone === 'mid' ? 'bg-ink-900' : 'bg-ink-400';
  const textColor =
    tone === 'high' ? 'text-accent-deep' : tone === 'mid' ? 'text-ink-900' : 'text-ink-500';

  if (variant === 'circle') {
    const radius = 18;
    const circumference = 2 * Math.PI * radius;
    const dash = (score / 100) * circumference;
    const stroke =
      tone === 'high' ? '#EF4444' : tone === 'mid' ? '#09090b' : '#a1a1aa';
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <div className="relative h-12 w-12">
          <svg viewBox="0 0 44 44" className="h-12 w-12 -rotate-90">
            <circle cx="22" cy="22" r={radius} stroke="#e4e4e7" strokeWidth="3" fill="none" />
            <circle
              cx="22"
              cy="22"
              r={radius}
              stroke={stroke}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circumference}`}
              style={{ transition: 'stroke-dasharray 0.6s ease-out' }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold text-ink-950">
            {score}
          </span>
        </div>
        <div className="leading-tight">
          <p className="text-[11px] uppercase tracking-[0.18em] text-ink-500">Atria Match</p>
          <p className={`text-sm font-medium ${textColor}`}>{score}%</p>
        </div>
      </div>
    );
  }

  if (variant === 'bar') {
    return (
      <div className={className}>
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.18em] text-ink-500">Atria Match</span>
          <span className={`text-sm font-medium ${textColor}`}>{score}%</span>
        </div>
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-ink-100">
          <div
            className={`h-full ${tone === 'high' ? 'bg-accent' : tone === 'mid' ? 'bg-ink-900' : 'bg-ink-400'}`}
            style={{ width: `${score}%`, transition: 'width 0.6s ease-out' }}
          />
        </div>
        {showReasons && reasons.length > 0 && (
          <p className="mt-2 text-xs text-ink-500">{reasons.join(' · ')}</p>
        )}
      </div>
    );
  }

  // default 'badge'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white/95 px-2.5 py-1 text-[11px] font-medium ${textColor} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      <span className="uppercase tracking-[0.14em] text-ink-500">Atria</span>
      <span>{score}%</span>
    </span>
  );
}
