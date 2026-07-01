import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { categories } from '@/data';

export default function Obras() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return categories;
    const q = query.toLowerCase();
    return categories.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.namePlural.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="bg-white">
      {/* ─── Page header ──────────────────────────────────────────── */}
      <section className="bg-forest text-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <p className="overline-label text-gold-light">Portafolio</p>
          <h1 className="font-display text-5xl md:text-7xl text-white mt-3 leading-tight">
            Nuestras obras
          </h1>
          <span className="block w-12 h-px bg-gold mt-5" />
          <p className="font-sans text-base lg:text-lg text-cream/70 mt-6 max-w-2xl leading-relaxed">
            Más de 50 años tallando piedra en Galicia. Explora nuestras 10 categorías de obra:
            desde cruceiros y hórreos tradicionales hasta escultura contemporánea y construcción
            en piedra para arquitectura.
          </p>
        </div>
      </section>

      {/* ─── Search bar ───────────────────────────────────────────── */}
      <section className="border-b border-stone-border sticky top-16 bg-white z-30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="relative max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Buscar categoría..."
              className="w-full pl-10 pr-4 py-2.5 border border-stone-border bg-white font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
            />
          </div>
        </div>
      </section>

      {/* ─── Category grid ────────────────────────────────────────── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          {filtered.length === 0 ? (
            <p className="text-center font-sans text-muted-foreground py-20">
              No se encontraron categorías para «{query}».
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filtered.map((cat, index) => {
                const isFirst = index === 0;
                return (
                  <Link
                    key={cat.id}
                    to={`/obras/${cat.slug}`}
                    className={`group block relative overflow-hidden ${isFirst ? 'md:col-span-2 md:row-span-2' : ''}`}
                  >
                    <div className={`relative overflow-hidden bg-stone ${isFirst ? 'aspect-[3/4] md:aspect-auto md:h-full md:min-h-[600px]' : 'aspect-[3/4]'}`}>
                      <img
                        src={cat.coverImage}
                        alt={cat.namePlural}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 overlay-dark-bottom opacity-90" />
                    </div>

                    {/* Number badge */}
                    <span className="absolute top-5 left-5 font-display text-2xl text-gold">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Bottom content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className={`font-display text-white ${isFirst ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
                        {cat.namePlural}
                      </h3>
                      <p className="font-sans text-xs text-cream/70 mt-2 line-clamp-2 leading-relaxed">
                        {cat.description}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <span className="font-sans text-[11px] text-gold-light uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>
                          {cat.workCount} obras
                        </span>
                        <ArrowRight size={14} className="text-gold-light opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
