import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { apiErrorMessage } from '../../api/axios';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { ErrorMessage } from '../common/ErrorMessage';

export function RegisterForm() {
  const { register, login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErr, setFieldErr] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErr({});

    const errs: Record<string, string> = {};
    if (!name || name.trim().length < 2) errs.name = 'Please enter your name';
    if (!email) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Please enter a valid email';
    if (!password) errs.password = 'Choose a password';
    else if (password.length < 6) errs.password = 'Use at least 6 characters';
    if (confirm !== password) errs.confirm = 'Passwords do not match';
    if (Object.keys(errs).length > 0) {
      setFieldErr(errs);
      return;
    }

    setSubmitting(true);
    try {
      await register(name, email, password);
      // If register doesn't auto-login (no token), try login
      try {
        if (!localStorage.getItem('atria.token')) {
          await login(email, password);
        }
      } catch {
        // ignore — user can sign in manually
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err, 'We could not create your account. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && <ErrorMessage inline title="Sign-up error" message={error} />}

      <Input
        label="Full name"
        autoComplete="name"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={fieldErr.name}
        required
      />

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={fieldErr.email}
        required
      />

      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 6 characters"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={fieldErr.password}
        required
      />

      <Input
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        placeholder="Repeat your password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        error={fieldErr.confirm}
        required
      />

      <Button type="submit" fullWidth loading={submitting} size="lg">
        Create your account
      </Button>

      <p className="text-center text-sm text-ink-500">
        Already on Atria?{' '}
        <Link to="/login" className="font-medium text-ink-950 underline-offset-2 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
