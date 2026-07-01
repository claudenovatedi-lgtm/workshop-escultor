import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-forest text-cream/80">
      {/* Greca top border */}
      <div className="h-px bg-gold/40" />

      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <Logo variant="light" size="sm" />
          <p className="mt-4 text-sm text-cream/60 leading-relaxed font-sans">
            Desde 1980, más de 50 años de oficio, tradición e innovación al servicio de la piedra.
          </p>
          <Link
            to="/contacto"
            className="inline-block mt-4 text-xs font-sans font-semibold uppercase tracking-widest text-gold hover:text-gold-light transition-colors"
            style={{ letterSpacing: '0.15em' }}
          >
            Ver en el mapa →
          </Link>
        </div>

        {/* Taller */}
        <div>
          <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-4" style={{ letterSpacing: '0.18em' }}>Taller</p>
          <p className="text-sm font-sans leading-relaxed text-cream/70">
            Pol. de Barreiros, 33 A<br />
            32911 San Cibrao das Viñas<br />
            Ourense, Galicia
          </p>
          <p className="mt-3 text-xs text-cream/50 font-sans">
            Lun–Vie 9–13 / 15–18<br />
            Jul–Ago: 7–15
          </p>
        </div>

        {/* Contacto */}
        <div>
          <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-4" style={{ letterSpacing: '0.18em' }}>Contacto</p>
          <div className="space-y-2">
            <a href="tel:627558710" className="flex items-center gap-2 text-sm text-cream/70 hover:text-cream transition-colors font-sans">
              <Phone size={13} className="text-gold flex-shrink-0" />
              627 558 710
            </a>
            <a href="tel:988254120" className="flex items-center gap-2 text-sm text-cream/70 hover:text-cream transition-colors font-sans">
              <Phone size={13} className="text-gold flex-shrink-0" />
              988 254 120
            </a>
            <a href="mailto:info@escultorcarballo.com" className="flex items-center gap-2 text-sm text-cream/70 hover:text-cream transition-colors font-sans">
              <Mail size={13} className="text-gold flex-shrink-0" />
              info@escultorcarballo.com
            </a>
          </div>
        </div>

        {/* Síguenos + links */}
        <div>
          <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-4" style={{ letterSpacing: '0.18em' }}>Síguenos</p>
          <div className="flex gap-3 mb-6">
            {[
              { icon: Instagram, label: 'Instagram', href: '#' },
              { icon: Facebook, label: 'Facebook', href: '#' },
              { icon: Youtube, label: 'YouTube', href: '#' },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 border border-gold/30 flex items-center justify-center text-cream/60 hover:border-gold hover:text-gold transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
          <nav className="flex flex-col gap-1.5">
            {[
              { href: '/obras', label: 'Obras' },
              { href: '/servicios', label: 'Servicios' },
              { href: '/encargo', label: 'Encargo a medida' },
              { href: '/sobre-nicanor-carballo', label: 'El maestro' },
            ].map(link => (
              <Link key={link.href} to={link.href} className="text-xs font-sans text-cream/50 hover:text-cream/80 transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs font-sans text-cream/40">
            © {new Date().getFullYear()} Escultor Carballo. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            {['Aviso legal', 'Privacidad', 'Cookies'].map(label => (
              <Link key={label} to={`/${label.toLowerCase().replace(' ', '-')}`} className="text-xs font-sans text-cream/40 hover:text-cream/70 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
