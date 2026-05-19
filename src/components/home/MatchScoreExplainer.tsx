import { MatchScore } from '../listings/MatchScore';

export function MatchScoreExplainer() {
  return (
    <section className="container-wide mt-32">
      <div className="rounded-[36px] border border-ink-200 bg-gradient-to-br from-white via-white to-ink-50/40 p-8 sm:p-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <p className="eyebrow">Atria Match Score</p>
            <h2 className="mt-4 display-serif text-4xl sm:text-5xl text-ink-950">
              Your strongest matches,
              <br />
              <span className="italic">ranked by what matters to you.</span>
            </h2>
            <p className="mt-5 max-w-md text-base text-ink-500 leading-relaxed">
              Every listing carries a 0–100 score based on how well it fits your search — location, budget, bedrooms, lifestyle, and the kind of place you described. Nothing is hidden behind a black box.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {['Location', 'Budget', 'Bedrooms', 'Type', 'Lifestyle'].map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-3xl border border-ink-200 bg-white p-6 shadow-soft">
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Example match</p>
              <p className="display-serif text-2xl text-ink-950 mt-2 leading-tight">
                Luxury Riverside Flat
              </p>
              <p className="text-sm text-ink-500 mt-1">Bristol · 2 bed · £1,600/mo</p>

              <div className="mt-5 space-y-3">
                <MatchScore score={94} variant="bar" />
              </div>

              <p className="mt-5 border-t border-ink-100 pt-4 text-xs text-ink-500">
                <span className="text-ink-900 font-medium">Why: </span>
                Strong location match · Within budget · Has balcony, gym, river view
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
