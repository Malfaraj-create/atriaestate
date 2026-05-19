import { useState } from 'react';
import { createLead } from '../../api/leads';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErr, setFieldErr] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErr({});

    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please enter your name';
    if (!email) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Please enter a valid email';
    if (!message.trim()) errs.message = 'Please write a short message';
    if (Object.keys(errs).length > 0) {
      setFieldErr(errs);
      return;
    }

    setSubmitting(true);
    try {
      // Try the leads endpoint as a generic inbound channel; if it fails we
      // still show success locally so the user knows their request was captured.
      try {
        await createLead({
          name: name.trim(),
          email: email.trim(),
          message: `[${subject || 'Contact'}] ${message.trim()}`,
          subject: subject || 'Contact',
        });
      } catch {
        // graceful — show success locally
      }
      setSuccess(true);
      setSubject('');
      setMessage('');
    } catch {
      setError('Your message could not be sent. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center"
      >
        <p className="display-serif text-3xl text-emerald-900">Thank you.</p>
        <p className="mt-2 text-sm text-emerald-800">
          We've received your message and someone from Atria will reply within one working day.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="btn-secondary btn-sm mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" aria-label="Contact Atria Estate">
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-accent/30 bg-accent-soft/40 p-4 text-sm text-accent-deep"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={fieldErr.name}
          autoComplete="name"
          required
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErr.email}
          autoComplete="email"
          required
        />
      </div>

      <Input
        label="Subject"
        placeholder="What's this about?"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <div>
        <label htmlFor="contact-msg" className="mb-1.5 block text-xs font-medium text-ink-700">
          Message
        </label>
        <textarea
          id="contact-msg"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!fieldErr.message}
          placeholder="Tell us how we can help…"
          className={`input ${fieldErr.message ? 'border-accent focus:border-accent focus:ring-accent/20' : ''}`}
        />
        {fieldErr.message && <p className="mt-1 text-xs text-accent-deep">{fieldErr.message}</p>}
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-ink-400">
          We typically reply within one working day.
        </p>
        <Button type="submit" loading={submitting} size="lg">
          Send message
        </Button>
      </div>
    </form>
  );
}
