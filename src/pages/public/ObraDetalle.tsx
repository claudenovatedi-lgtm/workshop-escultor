import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { X, ChevronRight, ArrowRight } from 'lucide-react';
import { works, categories } from '@/data';

const statusConfig: Record<string, { label: string; className: string }> = {
  disponible: { label: 'Disponible', className: 'bg-green-100 text-green-800 border-green-300' },
  reproducible: { label: 'Reproducible', className: 'bg-gold/15 text-gold border-gold/40' },
  encargo: { label: 'Bajo encargo', className: 'bg-forest/10 text-forest border-forest/30' },
};

export default function ObraDetalle() {
  const { slug } = useParams<{ slug: string }>();
  const [activeImage, setActiveImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  const work = works.find(w => w.slug === slug);

  if (!work) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <p className="font-display text-3xl text-foreground">Obra no encontrada</p>
        <Link to="/obras" className="mt-4 font-sans text-sm text-gold hover:text-gold-hover transition-colors gold-link">
          Ver todas las obras →
        </Link>
      </div>
    );
  }

  const category = categories.find(c => c.id === work.categoryId);
  const relatedWorks = works
    .filter(w => w.categoryId === work.categoryId && w.id !== work.id)
    .slice(0, 3);
  const status = statusConfig[work.status] ?? statusConfig.encargo;

  return (
    <div className="bg-white">
      {/* ── Breadcrumb ──────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex items-center gap-2 text-xs font-sans text-muted-foreground">
          <Link to="/obras" className="hover:text-gold transition-colors">Obras</Link>
          <ChevronRight size={12} />
          {category && (
            <>
              <Link to={`/obras/${category.slug}`} className="hover:text-gold transition-colors">
                {category.namePlural}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          <span className="text-foreground/60">{work.title}</span>
        </div>
      </div>

      {/* ── Main image with title overlay ───────────────────────────────── */}
      <section className="mt-6 relative w-full overflow-hidden">
        <div className="aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-stone">
          <img
            src={work.images[activeImage]}
            alt={work.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 overlay-dark-bottom" />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="max-w-7xl mx-auto">
            {category && (
              <Link
                to={`/obras/${category.slug}`}
                className="font-sans text-xs uppercase tracking-widest text-gold-light hover:text-gold transition-colors"
                style={{ letterSpacing: '0.15em' }}
              >
                {category.namePlural}
              </Link>
            )}
            <h1 className="font-display text-3xl lg:text-5xl text-white mt-2 leading-tight">
              {work.title}
            </h1>
          </div>
        </div>
      </section>

      {/* ── Two-column: thumbnails + technical sheet ────────────────────── */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: thumbnail strip */}
          <div>
            <p className="overline-label">Galería</p>
            {work.images.length > 1 ? (
              <div className="mt-4 flex gap-3 flex-wrap">
                {work.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-24 h-24 overflow-hidden border-2 transition-colors ${
                      i === activeImage ? 'border-gold' : 'border-stone-border hover:border-gold/50'
                    }`}
                  >
                    <img src={img} alt={`${work.title} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="font-sans text-sm text-muted-foreground mt-4">
                Pieza con una única imagen.
              </p>
            )}
          </div>

          {/* Right: technical sheet */}
          <div>
            <p className="overline-label">Ficha técnica</p>
            <div className="mt-4 border border-stone-border">
              <dl className="divide-y divide-stone-border">
                {category && (
                  <div className="flex justify-between px-5 py-3">
                    <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Categoría</dt>
                    <dd className="font-sans text-sm text-foreground">{category.namePlural}</dd>
                  </div>
                )}
                <div className="flex justify-between px-5 py-3">
                  <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Material</dt>
                  <dd className="font-sans text-sm text-foreground text-right">{work.material}</dd>
                </div>
                <div className="flex justify-between px-5 py-3">
                  <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Dimensiones</dt>
                  <dd className="font-sans text-sm text-foreground text-right">{work.dimensions}</dd>
                </div>
                <div className="flex justify-between px-5 py-3">
                  <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Año</dt>
                  <dd className="font-sans text-sm text-foreground">{work.year}</dd>
                </div>
                <div className="flex justify-between px-5 py-3">
                  <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Ubicación</dt>
                  <dd className="font-sans text-sm text-foreground text-right">{work.location}</dd>
                </div>
                <div className="flex justify-between items-center px-5 py-3">
                  <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Estado</dt>
                  <dd>
                    <span className={`inline-block px-3 py-1 border text-xs font-sans font-semibold uppercase tracking-wider ${status.className}`} style={{ letterSpacing: '0.08em' }}>
                      {status.label}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── Story text ──────────────────────────────────────────────────── */}
      {work.story && (
        <section className="py-12 lg:py-16 border-t border-stone-border">
          <div className="max-w-3xl mx-auto px-6">
            <p className="overline-label">La historia</p>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-2">
              Detrás de la piedra
            </h2>
            <span className="greca-rule mt-4" />
            <div className="mt-6 space-y-4">
              {work.story.split('\n\n').filter(Boolean).map((para, i) => (
                <p key={i} className="font-sans text-base text-foreground/80 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Related works ───────────────────────────────────────────────── */}
      {relatedWorks.length > 0 && (
        <section className="py-16 lg:py-20 border-t border-stone-border">
          <div className="max-w-7xl mx-auto px-6">
            <p className="overline-label">Más del taller</p>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-2">
              Obras relacionadas
            </h2>
            <span className="greca-rule mt-4" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              {relatedWorks.map(rw => (
                <Link key={rw.id} to={`/obra/${rw.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                    <img
                      src={rw.images[0]}
                      alt={rw.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 overlay-dark-bottom opacity-80" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-display text-lg text-white leading-tight">{rw.title}</h3>
                      <p className="font-sans text-[11px] text-cream/60 mt-1">
                        {rw.year} · {rw.material}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Dual CTA ────────────────────────────────────────────────────── */}
      <section className="bg-forest text-cream py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setShowContactForm(true)}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors w-full sm:w-auto justify-center"
            style={{ letterSpacing: '0.12em' }}
          >
            Me interesa esta pieza
          </button>
          <Link
            to="/encargo"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-gold text-gold font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold hover:text-white transition-colors w-full sm:w-auto justify-center"
            style={{ letterSpacing: '0.12em' }}
          >
            Encargar algo similar
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── Contact form modal ──────────────────────────────────────────── */}
      {showContactForm && (
        <div
          className="fixed inset-0 z-[100] bg-forest/90 flex items-center justify-center p-6"
          onClick={() => setShowContactForm(false)}
        >
          <div
            className="bg-white max-w-lg w-full p-8"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="overline-label">Contacto</p>
                <h3 className="font-display text-2xl text-foreground mt-1">
                  Me interesa esta pieza
                </h3>
              </div>
              <button
                onClick={() => setShowContactForm(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Cerrar"
              >
                <X size={22} />
              </button>
            </div>

            <p className="font-sans text-sm text-muted-foreground mb-6 leading-relaxed">
              Cuéntanos qué te interesa de <strong className="text-foreground">{work.title}</strong> y te responderemos en 24-72 h.
            </p>

            <form className="space-y-4" onSubmit={e => { e.preventDefault(); setShowContactForm(false); }}>
              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1.5" style={{ letterSpacing: '0.08em' }}>
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2.5 border border-stone-border font-sans text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1.5" style={{ letterSpacing: '0.08em' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2.5 border border-stone-border font-sans text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1.5" style={{ letterSpacing: '0.08em' }}>
                  Mensaje
                </label>
                <textarea
                  rows={4}
                  required
                  defaultValue={`Hola, me interesa la pieza "${work.title}". ¿Podéis darme más información?`}
                  className="w-full px-4 py-2.5 border border-stone-border font-sans text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-gold text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
                style={{ letterSpacing: '0.12em' }}
              >
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
