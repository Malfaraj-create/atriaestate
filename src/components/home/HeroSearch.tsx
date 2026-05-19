import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchSuggestions } from './SearchSuggestions';

const PROMPTS = [
  '2 bedroom apartment near University of Essex',
  'Modern flat under £1,200 in Colchester',
  'Quiet apartment for a student couple',
  'Luxury apartment with parking',
  'Affordable apartment close to transport',
];

const ROTATING_HINTS = [
  'a quiet two-bed near the river…',
  'a modern flat under £1,200…',
  'something walkable, near transport…',
  'a luxury apartment with parking…',
  'a calm space for a working couple…',
];

export function HeroSearch() {
  const [value, setValue] = useState('');
  const [hint, setHint] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Rotate placeholder hints
  useEffect(() => {
    const id = setInterval(() => setHint((h) => (h + 1) % ROTATING_HINTS.length), 3200);
    return () => clearInterval(id);
  }, []);

  const submit = (query: string) => {
    const q = query.trim();
    if (!q) {
      inputRef.current?.focus();
      return;
    }
    navigate(`/browse?q=${encodeURIComponent(q)}`);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit(value);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit(value);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={onSubmit} className="reveal">
        <div className="relative rounded-[28px] border border-white/15 bg-white/[0.04] p-2 backdrop-blur-md shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] transition-all focus-within:border-white/30 focus-within:bg-white/[0.06]">
          <div className="relative">
            <textarea
              ref={inputRef}
              rows={2}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={`Tell Atria what you're looking for — ${ROTATING_HINTS[hint]}`}
              aria-label="Describe what you're looking for"
              className="w-full resize-none rounded-2xl bg-transparent px-5 py-5 pr-32 text-base sm:text-lg text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-ink-950 transition-all hover:bg-ink-100 hover:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Search</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Footer row */}
          <div className="flex items-center justify-between gap-4 px-3 pb-1 pt-1.5">
            <div className="flex items-center gap-2 text-[11px] text-white/40">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>Atria assistant · ready</span>
            </div>
            <span className="hidden sm:block text-[11px] text-white/40">
              Press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono">↵</kbd> to send
            </span>
          </div>
        </div>
      </form>

      <div className="mt-8 reveal">
        <SearchSuggestions prompts={PROMPTS} onPick={submit} variant="dark" />
      </div>
    </div>
  );
}
