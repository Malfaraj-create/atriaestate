import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { apiErrorMessage } from '../../api/axios';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { ErrorMessage } from '../common/ErrorMessage';

export function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErr, setFieldErr] = useState<{ email?: string; password?: string }>({});

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErr({});
    setError(null);

    const errs: typeof fieldErr = {};
    if (!email) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Please enter a valid email';
    if (!password) errs.password = 'Password is required';
    if (Object.keys(errs).length > 0) {
      setFieldErr(errs);
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
      const params = new URLSearchParams(location.search);
      const next = params.get('next') || (location.state as { from?: string } | null)?.from || '/dashboard';
      navigate(next, { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not sign you in. Check your details and try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && <ErrorMessage inline title="Sign-in error" message={error} />}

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
        autoComplete="current-password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={fieldErr.password}
        required
      />

      <Button type="submit" fullWidth loading={submitting} size="lg">
        Sign in to Atria
      </Button>

      <p className="text-center text-sm text-ink-500">
        New to Atria?{' '}
        <Link to="/register" className="font-medium text-ink-950 underline-offset-2 hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}
