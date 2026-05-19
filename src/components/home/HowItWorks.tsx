const STEPS = [
  {
    n: '01',
    title: 'Tell Atria what you want',
    body: 'Type a sentence, paste a brief, or pick a prompt. Atria reads location, budget, lifestyle, and the small things that matter.',
  },
  {
    n: '02',
    title: 'Compare intelligent matches',
    body: 'Every property is ranked with an Atria Match Score and a plain-English reason — not just filtered into a grid.',
  },
  {
    n: '03',
    title: 'Inquire or save your favourites',
    body: 'Save what fits. Send a message directly to the property team when you find a place worth visiting.',
  },
];

export function HowItWorks() {
  return (
    <section className="container-wide mt-32">
      <div className="max-w-2xl">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-4 section-title">A calmer way to find a home.</h2>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px overflow-hidden rounded-3xl border border-ink-200 bg-ink-200">
        {STEPS.map((s) => (
          <div key={s.n} className="bg-white p-8 sm:p-10 hover:bg-ink-50/50 transition-colors">
            <p className="font-mono text-xs tracking-[0.2em] text-accent">{s.n}</p>
            <h3 className="mt-6 display-serif text-2xl text-ink-950">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
