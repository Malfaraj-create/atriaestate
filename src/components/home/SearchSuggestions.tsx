interface SearchSuggestionsProps {
  prompts: string[];
  onPick: (prompt: string) => void;
  variant?: 'dark' | 'light';
}

export function SearchSuggestions({ prompts, onPick, variant = 'dark' }: SearchSuggestionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className={`text-xs uppercase tracking-[0.22em] ${variant === 'dark' ? 'text-white/40' : 'text-ink-400'}`}>
        Try
      </span>
      {prompts.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPick(p)}
          className={variant === 'dark' ? 'chip-dark' : 'chip'}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
