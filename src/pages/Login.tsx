import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { LoginForm } from '../components/forms/LoginForm';
import { useAuth } from '../hooks/useAuth';
import { AuthLayout } from '../components/layout/AuthLayout';

export default function Login() {
  const { isAuthenticated } = useAuth();
  useEffect(() => {
    document.title = 'Sign in — Atria Estate';
  }, []);
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <AuthLayout
      eyebrow="Sign in"
      title="Welcome back."
      subtitle="Pick up where you left off — your saved homes, inquiries, and matches."
    >
      <LoginForm />
    </AuthLayout>
  );
}
