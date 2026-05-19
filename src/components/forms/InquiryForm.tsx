import { useState } from 'react';
import { createLead } from '../../api/leads';
import { apiErrorMessage } from '../../api/axios';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import type { Property } from '../../types';

interface InquiryFormProps {
  property: Property;
  defaultName?: string;
  defaultEmail?: string;
}

const DEFAULT_MESSAGE =
  "Hi, I'm interested in this property. Could you please send me more information?";

export function InquiryForm({ property, defaultName = '', defaultEmail = '' }: InquiryFormProps) {
  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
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
    if (!message.trim()) errs.message = 'Please add a short message';
    if (Object.keys(errs).length > 0) {
      setFieldErr(errs);
      return;
    }

    setSubmitting(true);
    try {
      await createLead({
        propertyId: property.id,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        message: message.trim(),
      });
      setSuccess(true);
      setMessage(DEFAULT_MESSAGE);
      setPhone('');
      // Auto-dismiss the success state after a while so user can send another
      setTimeout(() => setSuccess(false), 8000);
    } catch (err) {
      setError(apiErrorMessage(err, 'Your inquiry could not be sent. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label={`Inquire about ${property.title}`}>
      {success && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <p className="font-medium">Your inquiry was sent.</p>
          <p className="mt-0.5 text-emerald-700/85">
            The property team will reach out to you shortly.
          </p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-accent/30 bg-accent-soft/40 p-4 text-sm text-accent-deep"
        >
          {error}
        </div>
      )}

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

      <Input
        label="Phone (optional)"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        autoComplete="tel"
      />

      <div>
        <label htmlFor="inq-message" className="mb-1.5 block text-xs font-medium text-ink-700">
          Message
        </label>
        <textarea
          id="inq-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!fieldErr.message}
          className={`input ${fieldErr.message ? 'border-accent focus:border-accent focus:ring-accent/20' : ''}`}
        />
        {fieldErr.message && <p className="mt-1 text-xs text-accent-deep">{fieldErr.message}</p>}
      </div>

      <Button type="submit" loading={submitting} fullWidth>
        Send inquiry
      </Button>

      <p className="text-center text-[11px] text-ink-400">
        Your inquiry will be sent directly to the property team.
      </p>
    </form>
  );
}
