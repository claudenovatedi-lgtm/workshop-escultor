import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ClipboardList, MessageSquare, User, MapPin, Settings, LogOut, Menu, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { useApp } from '../../context/AppContext';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { cn } from '@/lib/utils';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return parts[0].slice(0, 2).toUpperCase();
}

const navItems = [
  { href: '/cuenta', label: 'Mis encargos', icon: ClipboardList },
  { href: '/cuenta/solicitudes', label: 'Solicitudes', icon: MessageSquare },
  { href: '#', label: 'Mensajes', icon: MessageSquare },
  { href: '#', label: 'Mis datos', icon: User },
  { href: '#', label: 'Direcciones', icon: MapPin },
  { href: '#', label: 'Preferencias', icon: Settings },
];

export default function CuentaLayout({ children }: { children: ReactNode }) {
  const { currentUser, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Breadcrumb bar */}
      <div className="border-b border-stone-border bg-white">
        <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between">
          <nav className="flex items-center gap-2 font-sans text-xs text-muted-foreground" aria-label="Navegación">
            <Link to="/" className="hover:text-gold transition-colors">Inicio</Link>
            <span className="text-stone-border">/</span>
            <span className="text-foreground font-medium">Mi cuenta</span>
          </nav>
          {/* Avatar dropdown */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-forest text-cream flex items-center justify-center font-sans text-xs font-semibold">
              {getInitials(currentUser.name)}
            </div>
            <span className="hidden sm:inline font-sans text-xs text-foreground font-medium">{currentUser.name.split(' ')[0]}</span>
          </div>
        </div>
      </div>

      {/* Mobile nav toggle */}
      <div className="lg:hidden border-b border-stone-border bg-white px-6 py-3">
        <button
          onClick={() => setMobileNavOpen(o => !o)}
          className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-foreground"
          style={{ letterSpacing: '0.12em' }}
        >
          {mobileNavOpen ? <X size={16} /> : <Menu size={16} />}
          {mobileNavOpen ? 'Cerrar menú' : 'Mi cuenta'}
        </button>
      </div>

      {/* Two-column layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className={cn('lg:w-56 flex-shrink-0', mobileNavOpen ? 'block' : 'hidden lg:block')}>
          <div className="lg:sticky lg:top-20">
            {/* Section label */}
            <p className="overline-label mb-4">Mi cuenta</p>

            {/* Nav */}
            <nav className="space-y-0.5 mb-8">
              {navItems.map(({ href, label, icon: Icon }) => {
                const isActive = href === '/cuenta'
                  ? location.pathname === '/cuenta'
                  : href !== '#' && location.pathname.startsWith(href);
                return (
                  <Link
                    key={label}
                    to={href}
                    className={cn(
                      'flex items-center gap-3 px-4 py-2.5 font-sans text-sm transition-colors border-l-2',
                      isActive
                        ? 'bg-cream/40 text-gold border-gold font-medium'
                        : 'text-foreground/70 border-transparent hover:bg-cream/20 hover:text-foreground'
                    )}
                  >
                    <Icon size={16} />
                    {label}
                  </Link>
                );
              })}
            </nav>

            {/* User card + logout */}
            <div className="border-t border-stone-border pt-4">
              <p className="font-display text-base text-foreground leading-tight">{currentUser.name}</p>
              <p className="font-sans text-xs text-muted-foreground mt-0.5 break-all mb-3">{currentUser.email}</p>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2.5 border border-stone-border font-sans text-xs font-semibold uppercase tracking-widest text-foreground hover:bg-forest hover:text-cream hover:border-forest transition-colors w-full"
                style={{ letterSpacing: '0.12em' }}
              >
                <LogOut size={14} />
                Cerrar sesión
              </button>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
