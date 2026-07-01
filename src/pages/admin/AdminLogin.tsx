import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/layout/Logo';

export default function AdminLogin() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = login(email, password);
    if (!success) {
      setError('Credenciales incorrectas. Verifica tu email y contraseña.');
      return;
    }

    // Role-based redirect: clients go to /cuenta, staff go to /admin/dashboard
    // We need to re-read the user from localStorage since login() sets state
    // but we can't access it synchronously here. Check the email against appUsers.
    const stored = localStorage.getItem('carballo_user');
    if (stored) {
      try {
        const user = JSON.parse(stored);
        if (user.role === 'cliente') {
          navigate('/cuenta', { replace: true });
          return;
        }
      } catch { /* ignore */ }
    }
    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-forest">
      {/* Top bar with logo */}
      <div className="px-6 py-5">
        <Link to="/">
          <Logo variant="light" size="sm" />
        </Link>
      </div>

      {/* Centered login card */}
      <div className="flex-1 flex items-center justify-center px-6 pb-16">
        <div className="w-full max-w-md">
          <div className="bg-white p-8 md:p-10">
            <span className="greca-rule" />
            <p className="overline-label mb-2">Acceso</p>
            <h1 className="font-display text-3xl text-foreground mb-2">Zona privada</h1>
            <p className="font-sans text-sm text-muted-foreground mb-8">
              Inicia sesión para acceder al panel de administración o a tu cuenta de cliente.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-sans text-xs uppercase tracking-widest text-muted-foreground mb-2" style={{ letterSpacing: '0.12em' }}>
                  Email
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-stone-border bg-background font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block font-sans text-xs uppercase tracking-widest text-muted-foreground mb-2" style={{ letterSpacing: '0.12em' }}>
                  Contraseña
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-stone-border bg-background font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <p className="font-sans text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-2.5">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-gold text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
                style={{ letterSpacing: '0.12em' }}
              >
                Iniciar sesión
                <ArrowRight size={16} />
              </button>
            </form>

            {/* Demo credentials hint */}
            <div className="mt-8 pt-6 border-t border-stone-border">
              <p className="font-sans text-xs text-muted-foreground mb-3">Credenciales de prueba:</p>
              <div className="space-y-1.5 font-sans text-xs text-foreground/70">
                <p><span className="text-gold font-medium">Admin:</span> admin@escultorcarballo.com / admin1234</p>
                <p><span className="text-gold font-medium">Cliente:</span> maria.gonzalez@gmail.com / cliente1234</p>
              </div>
            </div>
          </div>

          <p className="font-sans text-xs text-cream/40 text-center mt-6">
            <Link to="/" className="hover:text-cream/70 transition-colors">← Volver al inicio</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
