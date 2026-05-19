import { useEffect } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { ContactForm } from '../components/forms/ContactForm';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact — Atria Estate';
  }, []);

  return (
    <PageShell>
      <div className="container-wide pt-12 pb-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 display-serif text-5xl sm:text-6xl text-ink-950">
            Contact Atria Estate.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ink-500">
            Have a question about a property, partnership, or listing? Send us a message and we'll get back to you.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <aside className="lg:col-span-1 space-y-4">
            <ContactCard
              eyebrow="General"
              title="General inquiries"
              email="hello@atriaestate.dev"
              description="Press, careers, or anything else."
            />
            <ContactCard
              eyebrow="Properties"
              title="Property support"
              email="support@atriaestate.dev"
              description="Listings, viewings, and inquiries."
            />
            <ContactCard
              eyebrow="Partnerships"
              title="Partner with Atria"
              email="partners@atriaestate.dev"
              description="Agencies, landlords, and integrations."
            />
          </aside>

          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-ink-200 bg-white p-6 sm:p-10">
              <h2 className="display-serif text-3xl text-ink-950">Send us a message</h2>
              <p className="mt-2 text-sm text-ink-500">
                Fill in the form and someone from Atria will reply soon.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function ContactCard({
  eyebrow,
  title,
  email,
  description,
}: {
  eyebrow: string;
  title: string;
  email: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-ink-200 bg-white p-5 hover:border-ink-300 transition-colors">
      <p className="eyebrow">{eyebrow}</p>
      <p className="mt-2 display-serif text-xl text-ink-950">{title}</p>
      <p className="mt-1 text-xs text-ink-500">{description}</p>
      <a
        href={`mailto:${email}`}
        className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink-900 underline-offset-2 hover:underline"
      >
        {email}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M7 7h10v10" />
        </svg>
      </a>
    </div>
  );
}
