import type { ReactNode } from 'react';

export function ErrorMessage({
  title = 'Something went wrong',
  message,
  action,
  inline = false,
}: {
  title?: string;
  message: string;
  action?: ReactNode;
  inline?: boolean;
}) {
  if (inline) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent-soft/40 p-3 text-sm text-accent-deep"
      >
        <span aria-hidden="true">●</span>
        <span>{message}</span>
      </div>
    );
  }
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-3xl border border-ink-200 bg-white px-6 py-16 text-center"
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent-deep">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" d="M12 9v4m0 4h.01" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.4 0Z" />
        </svg>
      </div>
      <h3 className="display-serif text-2xl text-ink-950">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-ink-500">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
