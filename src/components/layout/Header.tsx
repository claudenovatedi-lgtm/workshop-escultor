import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/obras', label: 'Obras' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/exposicion', label: 'Exposición' },
  { href: '/sobre-nicanor-carballo', label: 'El maestro' },
  { href: '/prensa', label: 'Prensa' },
  { href: '/blog', label: 'Blog' },
  { href: '/contacto', label: 'Contacto' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white border-b border-stone-border shadow-sm'
            : 'bg-white/95 border-b border-stone-border'
        )}
        style={{ height: 64 }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <Logo variant="dark" size="sm" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'font-sans text-[13px] font-medium tracking-wide uppercase transition-colors gold-link',
                  location.pathname.startsWith(link.href)
                    ? 'text-gold'
                    : 'text-foreground/70 hover:text-foreground'
                )}
                style={{ letterSpacing: '0.08em', fontSize: 12 }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/encargo"
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-gold-hover"
              style={{ letterSpacing: '0.12em' }}
            >
              Cuéntanos tu encargo
            </Link>
            <button
              className="lg:hidden p-2 text-foreground"
              onClick={() => setMenuOpen(m => !m)}
              aria-label="Menú"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col" style={{ paddingTop: 64 }}>
          <nav className="flex flex-col px-6 py-8 gap-0 border-t border-stone-border">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="py-4 border-b border-stone-border font-display text-2xl text-foreground hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/encargo"
              className="mt-8 text-center py-4 bg-gold text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              Cuéntanos tu encargo
            </Link>
          </nav>
        </div>
      )}

      {/* Spacer */}
      <div style={{ height: 64 }} />
    </>
  );
}
