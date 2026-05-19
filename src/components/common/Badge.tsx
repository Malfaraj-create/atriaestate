import type { ReactNode } from 'react';

type Tone = 'neutral' | 'dark' | 'accent' | 'success' | 'warn';

const toneClasses: Record<Tone, string> = {
  neutral: 'bg-ink-100 text-ink-700 border-ink-200',
  dark: 'bg-ink-950 text-white border-ink-950',
  accent: 'bg-accent-soft text-accent-deep border-accent/20',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warn: 'bg-amber-50 text-amber-700 border-amber-200',
};

export function Badge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-5 ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
