import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { RegisterForm } from '../components/forms/RegisterForm';
import { useAuth } from '../hooks/useAuth';
import { AuthLayout } from '../components/layout/AuthLayout';

export default function Register() {
  const { isAuthenticated } = useAuth();
  useEffect(() => {
    document.title = 'Create your account — Atria Estate';
  }, []);
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <AuthLayout
      eyebrow="Create an account"
      title="Begin your search."
      subtitle="Save listings, send inquiries, and let Atria learn what matters to you."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
