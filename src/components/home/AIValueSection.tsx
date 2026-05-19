export function AIValueSection() {
  return (
    <section className="container-wide mt-32 sm:mt-40">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
        <div className="md:col-span-5">
          <p className="eyebrow">Search the way you think</p>
          <h2 className="mt-4 display-serif text-4xl sm:text-5xl text-ink-950">
            One sentence in.
            <br />
            <span className="italic">A home that fits</span> out.
          </h2>
          <p className="mt-5 max-w-md text-base text-ink-500 leading-relaxed">
            Atria reads natural language. Tell it your budget, your neighbourhood, the kind of light you want in the morning — it interprets the brief and ranks every property by how well it actually fits.
          </p>
        </div>

        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ChatBubble side="user">
            Two bedroom apartment in Bristol under £1,500, ideally with a balcony.
          </ChatBubble>
          <ChatBubble side="atria">
            <span className="text-ink-500">I'll prioritise:</span>{' '}
            <span className="text-ink-950">Bristol · 2 bed · ≤ £1,500 · balcony</span>
            <br />
            <span className="text-ink-500">Top match found: </span>
            <span className="text-ink-950">Luxury Riverside Flat — </span>
            <span className="text-accent-deep font-medium">94% match</span>
          </ChatBubble>
          <ChatBubble side="user">
            Quiet apartment for a student couple, close to campus.
          </ChatBubble>
          <ChatBubble side="atria">
            <span className="text-ink-500">Reading: </span>
            <span className="text-ink-950">quiet · couple · near university</span>
            <br />
            <span className="text-ink-500">Showing 4 results, ranked by quietness, proximity, and value.</span>
          </ChatBubble>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({ side, children }: { side: 'user' | 'atria'; children: React.ReactNode }) {
  const isUser = side === 'user';
  return (
    <div
      className={`rounded-3xl border p-5 text-sm leading-relaxed ${
        isUser
          ? 'border-ink-200 bg-white text-ink-950'
          : 'border-ink-950 bg-ink-950 text-white'
      }`}
    >
      <div className="mb-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em]">
        {isUser ? (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-ink-400" /> <span className="text-ink-400">You</span>
          </>
        ) : (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> <span className="text-white/50">Atria</span>
          </>
        )}
      </div>
      <div className={isUser ? '' : 'text-white/85'}>{children}</div>
    </div>
  );
}
